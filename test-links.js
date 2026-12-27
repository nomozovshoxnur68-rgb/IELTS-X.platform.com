'use strict';
/* ====
   test-links.js -- the addresses of the Reading and Listening tests: /reading/?id=<id> and /listening/?id=<id>, like /writing/?id=<id>.

   A test keeps its inner address (/pessages/test-97, /sections/test-8, /full-tests/reading/test-v7-1, /exam/listening/<id>): the saved
   results, the "Completed" marks, the Access rules, the allowance of a plan and the interface settings are all kept under it.
   Only the address the student sees is the new one:
     * publicHref(inner)  inner address -> new address. The id is worked out from the inner address, so nothing has to be stored and
                          it never changes. assets/js/loading.js and middleware.js have the same testId() (the self-test compares them).
     * route(...)         finds the inner address of ?id= (the id of a test in the admin panel works too)
     * page(html, inner)  the same page for the new address: window.IX_PAGE = its inner address, "../" links made absolute
   A browser that opens an inner address is sent to the new one.
   ==== */
const fs = require('fs');
const path = require('path');

function testId(p) {
  let out = '';
  for (let s = 0; s < 4; s++) {
    let h = (2166136261 ^ Math.imul(s + 1, 0x9e3779b1)) >>> 0;
    for (let i = 0; i < p.length; i++) h = Math.imul(h ^ p.charCodeAt(i), 16777619);
    h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
    out += ('0000000' + (h >>> 0).toString(16)).slice(-8);
  }
  return out.slice(0, 8) + '-' + out.slice(8, 12) + '-4' + out.slice(13, 16) + '-a' + out.slice(17, 20) + '-' + out.slice(20);
}
const inner = (p) => { let x = String(p || '').split(/[?#]/)[0]; try { x = decodeURIComponent(x); } catch (e) { /* keep */ } return x.replace(/\/+$/, '').replace(/\.html$/i, '').toLowerCase(); };
const TEST = /^\/(pessages\/test-\d{1,5}|sections\/test-\d{1,5}|full-tests\/(?:reading|listening)\/test-[a-z0-9-]{1,40})$/;
const EXAM = /^\/exam\/(reading|listening)(?:-part|-full)?\/([a-z0-9_-]{1,80})$/;
function publicHref(p) {
  const x = inner(p); const e = EXAM.exec(x);
  if (e) return '/' + e[1] + '/?id=' + e[2];
  return TEST.test(x) ? (/^\/(pessages|full-tests\/reading)\//.test(x) ? '/reading/' : '/listening/') + '?id=' + testId(x) : '';
}

let files = null;
function handMade(root) {   // the tests that are files: they never change while the server runs
  if (files) return files;
  files = new Map();
  for (const dir of ['pessages', 'sections', 'full-tests/reading', 'full-tests/listening']) {
    try { for (const f of fs.readdirSync(path.join(root, dir))) { const m = /^(test-[a-z0-9-]+)\.html$/i.exec(f); const p = m && inner('/' + dir + '/' + m[1]); if (p && TEST.test(p)) files.set(testId(p), p); } } catch (e) { /* folder missing */ }
  }
  return files;
}
const LIST = { reading: '/practice/passages', listening: '/practice/sections' };
/* ctx = { root, store }  ->  { redirect } | { inner } | { missing } | null (not one of these addresses) */
async function route(req, url, ctx) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return null;
  const m = /^\/(reading|listening)\/?$/i.exec(url.pathname);
  if (!m) {
    // only a page opened by a visitor: a script (or an older frame) that asks for the inner address still gets the test itself
    if (req.headers['sec-fetch-dest'] !== 'document') return null;
    const to = publicHref(url.pathname); if (!to) return null;
    url.searchParams.delete('id'); const rest = url.searchParams.toString();
    return { redirect: to + (rest ? '&' + rest : '') };
  }
  const kind = m[1].toLowerCase(); const id = String(url.searchParams.get('id') || '').toLowerCase();
  if (!id) return { redirect: LIST[kind] };
  if (!/^[a-z0-9_-]{1,80}$/.test(id)) return { missing: true };
  const hit = handMade(ctx.root).get(id);
  if (hit) return publicHref(hit).startsWith('/' + kind) ? { inner: hit } : { redirect: publicHref(hit) };
  const { hrefFor } = require(kind === 'reading' ? './reading-router' : './listening-router');
  const x = (await ctx.store.listMaterials(kind)).find((t) => String(t.id).toLowerCase() === id || testId(inner(hrefFor(t))) === id);
  return x ? { inner: hrefFor(x) } : { missing: true };
}
/* "../reading.js" of a page that used to sit two folders deep -> "/reading.js"; ?n=2 so that no browser keeps using an older copy of a
   script that does not know window.IX_PAGE */
function page(html, at) {
  const p = inner(at);
  return String(html).replace(/<(?:script|link|img|audio|source|a)\b[^>]*>/gi, (tag) => tag.replace(/(\s(?:src|href)\s*=\s*)(["'])([^"']*)\2/i, (all, pre, q, u) => {
    let v = u;
    if (/^\.\.?\//.test(v)) { const x = new URL(v, 'http://x' + p); v = x.pathname + x.search + x.hash; }
    if (/^<script/i.test(tag) && /^\/[^/]/.test(v) && !/[?&]n=/.test(v)) v += (v.includes('?') ? '&' : '?') + 'n=2';
    return pre + q + v + q;
  })).replace(/<head\b[^>]*>/i, (h) => h + '<script>window.IX_PAGE=' + JSON.stringify(p).replace(/</g, '\\u003c') + '</script>');
}

module.exports = { testId, publicHref, route, page };
