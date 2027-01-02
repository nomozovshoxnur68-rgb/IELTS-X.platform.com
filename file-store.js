'use strict';
/* ====
   file-store.js -- the recordings of the Listening tests in UzCloud (S3). Server only (BLOCKED_FILES, middleware.js).

   The address of a recording in a test (data.audioUrl, listening-src) never changes: it stays the address in Supabase
   Storage. This module copies the files behind those addresses into a PRIVATE UzCloud bucket under the same name
   (audio/<time>-<name>.mp3) and, when the switch is on, gives the exam page a signed link that stops working after some
   hours. This module never deletes anything in Supabase: the page gets the old address as a spare, and a recording that is
   not copied yet (or everything, when the switch is off) plays from there as before.

   The owner deleted some originals in Supabase after they were copied (January 2027): those play only from UzCloud. So the
   switch goes off only when every original is really there (onlyHere), otherwise their tests would have no sound.

   Admin -> UzCloud files (admin-files.js): check the connection, copy, switch on / off.
   Keys: S3_BUCKET, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY (+ S3_ENDPOINT, S3_REGION) in the server environment only.
   Without them nothing here runs and the website works as before.
   ==== */
const crypto = require('crypto');

const SETTING = 'file-store';                                            // { bucket, on, files: { "<name>": { size, sha256, at } } }
const MEDIA = '/storage/v1/object/public/ieltsx-media/';
const HOME = 'https://crdlbgmrroewgjdrnriu.supabase.co';                 // the built-in tests (listening-src) name their recordings at this address
const NAME = /^audio\/[A-Za-z0-9][A-Za-z0-9._-]{0,150}\.(mp3|wav|m4a|aac|ogg)$/i;
const MIME = { mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg' };
const MAX_BYTES = 100 * 1024 * 1024;

/* A link works for 6 to 12 hours: longer than any test stays open. It changes only every 6 hours, so a student who opens the
   same test again gets the same address and the browser does not download the recording a second time. */
const LINK_STEP_MS = 6 * 3600000, LINK_SECONDS = 12 * 3600, CLOCK_MS = 5 * 60000;
/* One batch of copying: Vercel stops a request after 60 seconds, so no new file is started after 30 and all must end by 52. */
const START_MS = 30000, END_MS = 52000, CALL_MS = 25000, LANES = 3;

class FileError extends Error { constructor(code, detail) { super(code); this.code = code; this.detail = detail || ''; } }
const FATAL = new Set(['AUTH', 'DENIED', 'BUCKET', 'QUOTA', 'UNREACHABLE', 'PUBLIC']);   // the same for every file: the others need not be tried
const TEXT = {
  NOT_SET: 'UzCloud is not connected yet: add its keys in Vercel, then redeploy.',
  AUTH: 'UzCloud refused the keys. Check S3_ACCESS_KEY_ID (20 capital letters and digits) and S3_SECRET_ACCESS_KEY in Vercel, then redeploy.',
  DENIED: 'These keys may not use this bucket. Make the keys in the same storage as the bucket.',
  BUCKET: 'There is no bucket with this name. Check S3_BUCKET in Vercel: only the name, without a link.',
  QUOTA: 'The UzCloud storage is full.',
  UNREACHABLE: 'UzCloud did not answer. Try again in a few minutes.',
  PUBLIC: 'The bucket is open to everybody. Make it private in the UzCloud console: nothing is copied until then.',
  RANGE: 'UzCloud did not give a part of the file, so a recording could not be rewound.',
  MISMATCH: 'The copy was not identical to the original. It is not used; copy it again.',
  SOURCE: 'The original could not be read from Supabase.',
  ORIGINALS: 'Supabase did not answer, so it is not clear whether all originals are still there. Nothing was changed. Try again in a few minutes.',
  SLOW: 'There was not enough time in this round.',
  FAILED: 'UzCloud gave an unexpected answer.'
};
const textOf = (e) => (e instanceof FileError ? TEXT[e.code] + (e.detail ? ` (${e.detail})` : '') : 'Something went wrong. Try again.');

/* ───────── configuration ───────── */
const val = (env, k) => String(env[k] || '').trim();
/* what is missing or wrong in the environment (names only, never a value) */
function problems(env) {
  const out = ['S3_BUCKET', 'S3_ACCESS_KEY_ID', 'S3_SECRET_ACCESS_KEY'].filter((k) => !val(env, k)).map((k) => k + ' is not set');
  if (val(env, 'S3_BUCKET') && !/^[A-Za-z0-9][A-Za-z0-9._:-]{1,99}$/.test(val(env, 'S3_BUCKET'))) out.push('S3_BUCKET must be only the name of the bucket');
  if (/[\s/]/.test(val(env, 'S3_ACCESS_KEY_ID'))) out.push('S3_ACCESS_KEY_ID looks wrong: it has only letters and digits (the longer one is the secret key)');
  if (!endpointOf(env)) out.push('S3_ENDPOINT must be an https:// address');
  return out;
}
function endpointOf(env) {
  try { const u = new URL(val(env, 'S3_ENDPOINT') || 'https://s3.uzcstorage.uz'); return u.protocol === 'https:' || u.hostname === '127.0.0.1' ? u.origin : ''; }
  catch (e) { return ''; }
}
function s3From(env) {
  if (problems(env).length) return null;
  return { endpoint: endpointOf(env), region: val(env, 'S3_REGION') || 'default', bucket: val(env, 'S3_BUCKET'), accessKeyId: val(env, 'S3_ACCESS_KEY_ID'), secretAccessKey: val(env, 'S3_SECRET_ACCESS_KEY') };
}

/* ───────── S3 (AWS Signature V4, the signature is in the address) ───────── */
const sha256 = (v) => crypto.createHash('sha256').update(v).digest('hex');
const hmac = (key, v) => crypto.createHmac('sha256', key).update(v).digest();
const encode = (v) => encodeURIComponent(v).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());
const bucketUrl = (s3) => `${s3.endpoint}/${encode(s3.bucket)}`;
const objectUrl = (s3, name) => `${bucketUrl(s3)}/${name.split('/').map(encode).join('/')}`;

/* an address that works for a limited time: who, what and until when are signed; the secret key itself is not in it */
function presign(s3, method, target, now, seconds) {
  const url = new URL(target);
  const stamp = new Date(now).toISOString().replace(/[-:]|\.\d{3}/g, '');
  const scope = `${stamp.slice(0, 8)}/${s3.region}/s3/aws4_request`;
  const query = [...url.searchParams, ['X-Amz-Algorithm', 'AWS4-HMAC-SHA256'], ['X-Amz-Credential', `${s3.accessKeyId}/${scope}`], ['X-Amz-Date', stamp],
    ['X-Amz-Expires', String(seconds)], ['X-Amz-SignedHeaders', 'host']].map(([k, v]) => `${encode(k)}=${encode(v)}`).sort().join('&');
  const request = [method, url.pathname, query, 'host:' + url.host, '', 'host', 'UNSIGNED-PAYLOAD'].join('\n');
  const key = scope.split('/').reduce((k, part) => hmac(k, part), 'AWS4' + s3.secretAccessKey);
  const signature = hmac(key, ['AWS4-HMAC-SHA256', stamp, scope, sha256(request)].join('\n')).toString('hex');
  return `${url.origin}${url.pathname}?${query}&X-Amz-Signature=${signature}`;
}
const linkTo = (s3, name, now) => presign(s3, 'GET', objectUrl(s3, name), Math.floor((now - CLOCK_MS) / LINK_STEP_MS) * LINK_STEP_MS, LINK_SECONDS);

function codeOf(status, code) {
  if (/^(InvalidAccessKeyId|SignatureDoesNotMatch|InvalidToken|InvalidArgument)$/.test(code)) return 'AUTH';   // InvalidArgument: a "/" in the access key (the secret key was put there)
  if (code === 'NoSuchBucket') return 'BUCKET';
  if (/Quota|EntityTooLarge|InsufficientStorage/i.test(code) || status === 507) return 'QUOTA';
  return status === 401 || status === 403 ? 'DENIED' : status >= 500 ? 'UNREACHABLE' : 'FAILED';
}
/* one request to UzCloud, read to the end; a broken connection or a 5xx answer is tried twice more while there is time */
async function s3Call(s3, method, target, { body, headers, until } = {}) {
  for (let i = 0; ; i++) {
    let err;
    const time = (until || Infinity) - Date.now(); if (time < 500) throw new FileError('SLOW');
    try {
      const r = await fetch(presign(s3, method, target, Date.now(), 300), { method, body, headers, redirect: 'error', signal: AbortSignal.timeout(Math.min(CALL_MS, time)) });
      const data = Buffer.from(await r.arrayBuffer());
      if (r.ok || (method === 'DELETE' && r.status === 404)) return { status: r.status, headers: r.headers, data };
      const code = (/<Code>([A-Za-z0-9]+)<\/Code>/.exec(data.toString('utf8').slice(0, 4000)) || [])[1] || '';
      err = new FileError(codeOf(r.status, code), `${method} ${r.status} ${code}`.trim());
      if (r.status < 500) throw err;
    } catch (e) { if (e instanceof FileError) throw e; err = new FileError('UNREACHABLE', method); }
    const wait = [500, 1500][i];
    if (!wait) throw err;
    if (until && until - Date.now() < wait + 500) throw new FileError('SLOW');
    await new Promise((done) => setTimeout(done, wait));
  }
}
/* writes a file, reads it back and compares it with what was sent */
async function putVerified(s3, name, data, mime, until) {
  const url = objectUrl(s3, name), sum = sha256(data);
  await s3Call(s3, 'PUT', url, { body: data, headers: { 'Content-Type': mime, 'Cache-Control': 'private, max-age=43200' }, until });
  if (sha256((await s3Call(s3, 'GET', url, { until })).data) !== sum) throw new FileError('MISMATCH');
  return sum;
}
/* writes, reads, reads a part (rewinding a recording), and makes sure that nobody gets in without a signature */
async function checkStore(s3, until) {
  const name = `check/${crypto.randomBytes(8).toString('hex')}.txt`, url = objectUrl(s3, name);
  await putVerified(s3, name, Buffer.from('ieltsx connection check'), 'text/plain', until);
  try {
    const part = await s3Call(s3, 'GET', url, { headers: { Range: 'bytes=0-5' }, until });
    if (part.status !== 206 || part.data.toString() !== 'ieltsx') throw new FileError('RANGE');
    for (const open of [url, bucketUrl(s3)]) {
      let r; try { r = await fetch(open, { redirect: 'manual', signal: AbortSignal.timeout(CALL_MS) }); await r.arrayBuffer(); } catch (e) { throw new FileError('UNREACHABLE'); }
      if (r.ok) throw new FileError('PUBLIC');
    }
  } finally { await s3Call(s3, 'DELETE', url, { until: Date.now() + 6000 }).catch(() => null); }
}

/* ───────── which recordings there are ───────── */
/* "audio/<name>" of an address in our own Supabase bucket; '' for everything else (GitHub, other websites, uploads/) */
function nameOf(origin, url) {
  const u = String(url || '');
  for (const o of [origin, HOME]) if (o && u.startsWith(o + MEDIA)) { const n = u.slice((o + MEDIA).length); return NAME.test(n) && !n.includes('..') ? n : ''; }
  return '';
}
async function recordings(ctx) {
  const out = new Map(); let elsewhere = 0;
  for (const m of await ctx.store.listMaterials('listening')) {
    const url = m && m.data && m.data.audioUrl; if (!url) continue;
    const name = nameOf(ctx.origin, url); if (!name) { elsewhere++; continue; }
    if (!out.has(name)) out.set(name, { name, url, title: m.title || name });
  }
  return { list: [...out.values()], elsewhere };
}
/* the copied recordings that have no original in Supabase any more: they play only from UzCloud. Asks for every file (HEAD, no
   download; the number in the address goes past the cache, which may still hold a deleted file). When one answer is unclear it
   throws: "not known" must never count as "the original is there". Kept for a minute, the admin page asks often while it copies. */
const ORIGINAL_LANES = 12, ORIGINAL_MS = 20000, KEEP_MS = 60000;
let lastLook = null;   // { key, at, gone }
async function onlyHere(copied, fresh) {
  const key = copied.map((f) => f.url).sort().join('\n');
  if (!fresh && lastLook && lastLook.key === key && Date.now() - lastLook.at < KEEP_MS) return lastLook.gone;
  const todo = [...copied], until = Date.now() + ORIGINAL_MS, gone = []; let unclear = false;
  const look = async (f) => {
    for (let i = 0; i < 2 && Date.now() < until; i++) {
      try {
        const r = await fetch(`${f.url}?look=${Date.now()}`, { method: 'HEAD', redirect: 'error', signal: AbortSignal.timeout(Math.max(1, Math.min(8000, until - Date.now()))) });
        if (r.ok) return true;
        if (r.status === 404 || r.status === 400) return false;   // Supabase answers 400 for a file that is not there
      } catch (e) { /* once more */ }
    }
    return null;
  };
  await Promise.all(Array.from({ length: ORIGINAL_LANES }, async () => {
    while (todo.length && !unclear) { const f = todo.shift(), there = await look(f); if (there === null) unclear = true; else if (!there) gone.push(f); }
  }));
  if (unclear) throw new FileError('ORIGINALS');
  lastLook = { key, at: Date.now(), gone };
  return gone;
}
/* what is saved; another bucket in the environment = nothing is copied there yet and the switch is off */
async function read(ctx, s3, fresh) {
  const v = await ctx.store.getSetting(SETTING, { fresh: !!fresh });
  return v && v.bucket === s3.bucket ? { bucket: v.bucket, on: !!v.on, files: { ...(v.files || {}) } } : { bucket: s3.bucket, on: false, files: {} };
}

/* ───────── for the exam pages ───────── */
/* where a page plays a recording from: { src, spare }. Never throws: when anything is unclear the old address is used. */
async function audio(ctx, url) {
  const plain = { src: String(url || ''), spare: '' };
  try {
    const s3 = s3From(process.env), name = s3 && nameOf(ctx.origin, url); if (!name) return plain;
    const st = await read(ctx, s3);
    return st.on && st.files[name] ? { src: linkTo(s3, name, Date.now()), spare: plain.src } : plain;
  } catch (e) { console.error('file-store:', e.message); return plain; }
}

/* ───────── the admin panel: /api/admin/file-store … ───────── */
async function status(ctx, extra) {
  const wrong = problems(process.env), s3 = s3From(process.env), { list, elsewhere } = await recordings(ctx);
  const st = s3 ? await read(ctx, s3, true) : { on: false, files: {} };
  const copied = list.filter((f) => st.files[f.name]), left = list.filter((f) => !st.files[f.name]);
  const only = copied.length ? await onlyHere(copied).then((g) => g.length, () => null) : 0;   // null = Supabase did not say
  return { connected: !!s3, problems: wrong, only, bucket: s3 ? s3.bucket : '', endpoint: s3 ? s3.endpoint.replace(/^https?:\/\//, '') : '', on: st.on, total: list.length, copied: copied.length,
    bytes: copied.reduce((n, f) => n + (st.files[f.name].size || 0), 0), left: left.length, waiting: left.slice(0, 30).map((f) => f.title), elsewhere, ...(extra || {}) };
}
async function copyOne(s3, f, until) {
  let r, data; const time = until - Date.now(); if (time < 500) throw new FileError('SLOW');
  try { r = await fetch(f.url, { redirect: 'error', signal: AbortSignal.timeout(Math.min(CALL_MS, time)) }); data = Buffer.from(await r.arrayBuffer()); }
  catch (e) { throw new FileError(Date.now() >= until - 500 ? 'SLOW' : 'SOURCE'); }
  if (!r.ok) throw new FileError('SOURCE', String(r.status));
  if (!data.length || data.length > MAX_BYTES || /^text\/html/i.test(r.headers.get('content-type') || '')) throw new FileError('SOURCE', 'not a recording');
  const sum = await putVerified(s3, f.name, data, MIME[f.name.split('.').pop().toLowerCase()], until);
  return { size: data.length, sha256: sum, at: new Date().toISOString() };
}
/* copies as many recordings as fit in one request; the admin page asks again until none is left */
async function copyBatch(ctx, s3) {
  const t0 = Date.now(), until = t0 + END_MS, failed = []; let copied = 0, fatal = null;
  await checkStore(s3, until);   // never a file into a bucket that is open to everybody
  const st = await read(ctx, s3, true), todo = (await recordings(ctx)).list.filter((f) => !st.files[f.name]);
  let saving = Promise.resolve();
  const save = (name, info) => (saving = saving.catch(() => {}).then(async () => {   // one after the other, on what is really saved: the switch may have been used meanwhile
    const now = await read(ctx, s3, true); now.files[name] = info;
    await ctx.store.setSetting(SETTING, { ...now, updatedAt: new Date().toISOString() }, { minimal: true });
  }));
  const lane = async () => {
    while (todo.length && !fatal && Date.now() - t0 < START_MS) {
      const f = todo.shift();
      try { await save(f.name, await copyOne(s3, f, until)); copied++; }
      catch (e) {
        if (!(e instanceof FileError)) console.error('file-store:', f.name, e.message);
        if (e.code === 'SLOW') continue;   // not a fault of the file: the next round starts with it
        if (FATAL.has(e.code)) fatal = e; else failed.push({ title: f.title, error: textOf(e) });
      }
    }
  };
  await Promise.all(Array.from({ length: LANES }, lane));
  return { copiedNow: copied, failed: failed.slice(0, 30), error: fatal ? textOf(fatal) : '' };
}
async function adminRoute(req, res, p, method, ctx) {
  const { send, HttpError, admin } = ctx, nc = { 'Cache-Control': 'no-store' }, act = p.slice('/api/admin/file-store'.length);
  if (method === 'GET' && !act) return send(res, 200, await status(ctx), nc);
  if (method !== 'POST' || !['/check', '/copy', '/switch'].includes(act)) throw new HttpError(404, 'Not found.');
  ctx.rateLimit('file-store:' + admin.id, 600, 3600000);
  const s3 = s3From(process.env), b = act === '/switch' ? await ctx.readJson(req) : {};
  if (!s3) throw new HttpError(409, TEXT.NOT_SET);
  try {
    if (act === '/check') { await checkStore(s3, Date.now() + END_MS); return send(res, 200, await status(ctx, { checked: true }), nc); }
    if (act === '/copy') {
      const r = await copyBatch(ctx, s3);
      if (r.copiedNow) await ctx.audit(admin, 'files.copy', s3.bucket, { files: r.copiedNow });
      return send(res, 200, await status(ctx, r), nc);
    }
    const on = !!(b && b.on);
    if (on) {   // the switch changes the live pages: first make sure that a real recording plays through the link that students get
      const st = await read(ctx, s3, true), name = (await recordings(ctx)).list.map((f) => f.name).find((n) => st.files[n]);
      if (!name) throw new HttpError(409, 'Copy the recordings first.');
      await checkStore(s3, Date.now() + END_MS);
      let r; try { r = await fetch(linkTo(s3, name, Date.now()), { headers: { Range: 'bytes=0-99' }, signal: AbortSignal.timeout(CALL_MS) }); await r.arrayBuffer(); } catch (e) { throw new FileError('UNREACHABLE'); }
      if (r.status !== 206) throw new FileError('FAILED', 'GET ' + r.status);
    } else {   // back to Supabase: only when every original is still there
      const st = await read(ctx, s3, true), gone = await onlyHere((await recordings(ctx)).list.filter((f) => st.files[f.name]), true);
      if (gone.length) throw new HttpError(409, `It stays on: ${gone.length} recording${gone.length === 1 ? ' is' : 's are'} only in UzCloud, the original${gone.length === 1 ? ' is' : 's are'} no longer in Supabase. Switched off, ${gone.length === 1 ? 'its test' : 'their tests'} would have no sound.`);
    }
    await ctx.store.setSetting(SETTING, { ...(await read(ctx, s3, true)), on, updatedAt: new Date().toISOString() });
    await ctx.audit(admin, on ? 'files.on' : 'files.off', s3.bucket);
    return send(res, 200, await status(ctx), nc);
  } catch (e) { if (e instanceof FileError) throw new HttpError(502, textOf(e)); throw e; }
}

module.exports = { audio, adminRoute, presign, linkTo, nameOf, problems, s3From, LINK_SECONDS, LINK_STEP_MS };
