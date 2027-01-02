/*
 * IELTSX admin: UzCloud files (admin.html#files).
 * The recordings of the Listening tests in the site's own private UzCloud storage (server: file-store.js). Three steps:
 * check the connection, copy the recordings (in rounds, the server compares every copy with the original), switch on.
 * The keys are typed in Vercel only: this page never shows or asks for them. Nothing is deleted in Supabase from here.
 * When originals are gone from Supabase (st.only), the switch cannot go off: the server refuses it too.
 */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  let st = null, error = '', busy = '', stop = false, checked = false, broken = false, failed = [], note = '';

  async function api(path, body) {
    const r = await fetch('/api/admin/file-store' + (path || ''), { credentials: 'same-origin', cache: 'no-store', ...(body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}) });
    const d = await r.json().catch(() => ({}));
    if (r.status === 401) { location.replace('/login?next=' + encodeURIComponent('/admin')); throw new Error('Please sign in.'); }
    if (!r.ok) throw new Error(d.error || (r.status === 504 ? 'This round took too long. Press Copy again: it goes on from where it stopped.' : 'Request failed (' + r.status + ')'));
    return d;
  }
  const size = (n) => (n >= 1073741824 ? (n / 1073741824).toFixed(2) + ' GB' : n >= 1048576 ? Math.round(n / 1048576) + ' MB' : Math.round(n / 1024) + ' KB');
  const badge = (kind, text) => `<span class="badge badge-${kind}">${esc(text)}</span>`;
  const row = (level, icon, title, detail, button) => `<div class="sc-finding ${level}"><span class="sc-ico" style="font-family:inherit;font-style:normal">${icon}</span><div class="sc-body"><div class="sc-title">${title}</div><div class="muted sm">${detail}</div></div>${button ? `<div class="btn-row">${button}</div>` : ''}</div>`;
  const btn = (act, label, primary, off) => `<button class="btn${primary ? ' btn-primary' : ''}" data-fs="${act}" type="button"${off ? ' disabled' : ''}>${esc(label)}</button>`;

  function render() {
    const mount = $('#content-files'); if (!mount) return;
    if (!st) { mount.innerHTML = `<div class="card"><div class="empty">${error ? esc(error) + '<br>' + btn('reload', 'Try again') : 'Loading…'}</div></div>`; return; }
    const working = !!busy, pct = st.total ? Math.round(st.copied / st.total * 100) : 0;
    const only = st.only || 0, them = only === 1 ? '1 recording is' : only + ' recordings are';   // without an original in Supabase
    const head = !st.connected ? badge('warn', 'Not connected') : st.on ? badge('ok', 'On: tests play from UzCloud') : badge('free', 'Off: tests play from Supabase');
    const steps = [
      st.connected
        ? row(...(busy === 'check' ? ['info', '1'] : broken ? ['fail', '✕'] : checked || st.copied ? ['ok', '✓'] : ['info', '1']), 'Connection', `Bucket <b>${esc(st.bucket)}</b> at ${esc(st.endpoint)}. The check writes a small file, reads it back, makes sure that the bucket is private, and removes the file.`, btn('check', busy === 'check' ? 'Checking…' : 'Check connection', !checked && !st.copied, working))
        : row('warn', '1', 'Connection', `Add the keys in Vercel → Settings → Environment Variables, then redeploy. Never type them anywhere else.<ul style="margin:6px 0 0;padding-left:18px">${st.problems.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`),
      row(st.total && !st.left ? 'ok' : 'info', st.total && !st.left ? '✓' : '2', 'Copy the recordings',
        `${busy === 'copy' ? '<b>Copying… keep this page open.</b> ' : ''}${st.copied} of ${st.total} recordings are in UzCloud${st.bytes ? ' (' + size(st.bytes) + ')' : ''}. Every copy is compared with its original. Copying deletes nothing in Supabase.${st.elsewhere ? ` ${st.elsewhere} more play from other websites and stay there.` : ''}
         <div class="sc-bar" style="margin-top:8px;background:var(--line)" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Copied"><i class="ok" style="width:${pct}%"></i></div>`,
        busy === 'copy' ? btn('stop', stop ? 'Stopping…' : 'Stop after this round', false, stop) : btn('copy', st.left ? `Copy ${st.left}` : 'All copied', st.connected && st.left > 0 && (checked || st.copied > 0), !st.connected || !st.left || working)),
      row(st.on ? 'ok' : only ? 'fail' : 'info', st.on ? '✓' : only ? '✕' : '3', 'Play from UzCloud',
        st.on
          ? 'Students get a link that stops working after some hours. A recording that is not copied yet plays from Supabase, and so does one that UzCloud does not give, if its original is still there.'
            + (only ? `<br><b>${them} only in UzCloud.</b> The originals are no longer in Supabase, so this cannot be switched off: these tests would have no sound.` : st.only === null ? '<br>Supabase did not answer, so it is not known whether all originals are still there. Switching off checks this first.' : '')
          : only ? `<b>${them} only in UzCloud.</b> The originals are no longer in Supabase, so these tests have no sound until you switch on.`
            : 'Students do not notice the change. You can switch it off again as long as the originals are in Supabase.',
        btn('switch', busy === 'switch' ? 'Saving…' : st.on ? 'Switch off' : 'Switch on', !st.on && st.copied > 0 && (!st.left || only > 0), !st.connected || working || (st.on ? only > 0 : !st.copied)))
    ].join('');
    const waiting = st.copied && st.left && !working ? `<details class="sc-items"><summary>Not copied yet (${st.left})</summary><ul>${st.waiting.map((t) => `<li>${esc(t)}</li>`).join('')}${st.left > st.waiting.length ? '<li>…</li>' : ''}</ul></details>` : '';
    const bad = failed.length ? `<details class="sc-items" open><summary>Could not be copied (${failed.length})</summary><ul>${failed.map((f) => `<li>${esc(f.title)}: ${esc(f.error)}</li>`).join('')}</ul></details>` : '';
    mount.innerHTML = `<div class="card"><div class="section-head"><div><div class="section-title">UzCloud files</div><div class="muted sm">The recordings of the Listening tests in your own private storage in Uzbekistan.</div></div><div class="btn-row">${head}</div></div>
      <div role="status" aria-live="polite">${error ? `<div class="sc-finding fail"><span class="sc-ico">✕</span><div class="sc-body"><div class="sc-title">${esc(error)}</div></div></div>` : note ? `<div class="sc-finding ok"><span class="sc-ico">✓</span><div class="sc-body"><div class="sc-title">${esc(note)}</div></div></div>` : ''}</div>
      <div class="sc-list">${steps}</div>${bad}${waiting}</div>`;
  }

  async function run(name, job) {
    if (busy) return;
    busy = name; error = ''; note = ''; render();
    try { await job(); } catch (e) { error = e.message || 'Request failed'; }
    busy = ''; stop = false; render();
  }
  const load = () => run('load', async () => { st = await api(''); });
  const check = () => run('check', async () => { checked = false; broken = true; st = await api('/check', {}); checked = true; broken = false; note = 'The connection works and the bucket is private.'; });
  const copy = () => run('copy', async () => {
    failed = []; let idle = 0; note = '';
    // a round takes up to a minute: meanwhile the number is asked for every few seconds, so the page does not look stuck
    const live = setInterval(async () => { try { const now = await api(''); if (busy === 'copy' && now.copied > st.copied) { st = now; render(); } } catch (e) { /* the round itself tells what is wrong */ } }, 4000);
    try {
      while (st.left && !stop) {
        st = await api('/copy', {}); failed = st.failed || [];
        if (st.error) throw new Error(st.error);
        if (st.copiedNow) idle = 0; else if (++idle > 1) break;   // only files that cannot be copied are left
        render();
      }
    } finally { clearInterval(live); }
    if (!st.left) { checked = true; note = 'All recordings are copied and compared.'; }
    else if (!stop) throw new Error(`${st.left} recordings could not be copied. They go on playing from Supabase.`);
  });
  const flip = () => {
    const on = !st.on;
    if (on && !confirm(st.left ? `${st.left} recordings are not copied yet: they go on playing from Supabase. Switch on for the others?` : 'Play the Listening recordings from UzCloud on the live website?')) return;
    return run('switch', async () => { st = await api('/switch', { on }); note = on ? 'On. Open a Listening test and press play to hear it.' : 'Off. The tests play from Supabase again.'; });
  };

  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('[data-fs]'); if (!t) return;
    const a = t.dataset.fs;
    if (a === 'stop') { stop = true; render(); } else if (a === 'reload') load(); else if (a === 'check') check(); else if (a === 'copy') copy(); else if (a === 'switch') flip();
  });
  window.addEventListener('beforeunload', (e) => { if (busy === 'copy') { e.preventDefault(); e.returnValue = ''; } });
  const onHash = () => { if ((location.hash || '').slice(1).split('?')[0] === 'files' && !st) load(); };
  window.addEventListener('hashchange', onHash);
  window.addEventListener('DOMContentLoaded', () => {
    render(); onHash();
    const rf = $('#refresh'); if (rf) rf.addEventListener('click', () => { if ($('#view-files.active')) load(); });
  });
})();
