'use strict';
/* Self-test: starts the server on a temporary database and checks accounts, premium, admin and file protection. */
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), assert = require('assert');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ieltsx-'));
process.env.DATA_DIR = tmp; process.env.UPLOAD_DIR = path.join(tmp, 'uploads');
process.env.ADMIN_EMAILS = 'boss@example.com'; process.env.SESSION_SECRET = 'test-secret-test-secret-test-secret-123456';
process.env.PAYMENT_WEBHOOK_SECRET = 'hook-secret';
// Payme (payme.js) in test mode with made-up merchant settings; the optional ones start empty (a real .env never leaks in)
process.env.PAYME_MERCHANT_ID = 'test-merchant-5e0f'; process.env.PAYME_MERCHANT_KEY = 'TestKey-' + require('crypto').randomBytes(12).toString('hex'); process.env.PAYME_TEST_MODE = 'true';
for (const k of ['PAYME_ALLOWED_IPS', 'PAYME_IKPU', 'PAYME_PACKAGE_CODE', 'PAYME_CHECKOUT_URL', 'PAYME_ACCOUNT_FIELD', 'PAYME_VAT_PERCENT']) process.env[k] = '';
for (const k of ['RESEND_API_KEY', 'SMTP_USER', 'SMTP_PASS', 'MAIL_FROM', 'S3_BUCKET', 'S3_ACCESS_KEY_ID', 'S3_SECRET_ACCESS_KEY', 'S3_ENDPOINT', 'S3_REGION']) process.env[k] = '';   // set before server.js reads .env: the tests never send a real mail
const mails = []; const realLog = console.log;
console.log = (...a) => { const t = a.join(' '); if (t.includes('[mail not configured]')) mails.push(t); else realLog(...a); };
const handler = require('../server');
for (const k of ['OPENAI_API_KEY', 'GEMINI_API_KEY', 'GOOGLE_API_KEY', 'AI_PROVIDER', 'AI_MODEL', 'AI_AUDIO_MODEL', 'AI_TRANSCRIBE_MODEL']) delete process.env[k];   // server.js has read .env: a real key is never used by the tests
const crypto = require('crypto');

const server = http.createServer(handler);
server.listen(0, async () => {
  const base = 'http://127.0.0.1:' + server.address().port;
  const jar = () => { let c = ''; return { get: () => c, set: (v) => { c = v; } }; };
  async function call(method, url, { body, jar: j, headers = {}, raw } = {}) {
    const h = { ...headers }; if (j && j.get()) h.cookie = j.get();
    if (body && !raw) h['content-type'] = 'application/json';
    let r = await fetch(base + url, { method, headers: h, body: raw || (body ? JSON.stringify(body) : undefined), redirect: 'manual' });
    // "/x.html" is redirected (301) to the clean "/x": follow that one hop, the tests care about the page itself
    if (r.status === 301 && method === 'GET' && /\.html(\?|$)/i.test(url)) r = await fetch(base + r.headers.get('location'), { method, headers: h, redirect: 'manual' });
    const sc = r.headers.get('set-cookie'); if (sc && j) j.set(sc.split(';')[0]);
    const text = await r.text(); let json = null; try { json = JSON.parse(text); } catch (e) {}
    return { status: r.status, json, text, headers: r.headers };
  }
  let n = 0; const ok = (name) => realLog('  ok  ' + name, ++n);
  try {
    // --- files that must never be downloadable
    for (const p of ['/data/db.json', '/data/.session-secret', '/server.js', '/package.json', '/.env.example', '/ADMIN_ACCESS.md', '/supabase-schema.sql', '/vercel.json', '/scripts/make-admin.js', '/api/../server.js', '/%2e%2e/server.js', '/..%2fserver.js', '/node_modules/x.js',
      '/ai-provider.js', '/ai-generator.js', '/ai-examiner.js', '/ai-store.js', '/mock-tests.js', '/full-mock/js/tests.js', '/data/ai-reports/x.json', '/speaking-src/topics.js', '/speaking-src/reports.js', '/writing-src/index.js', '/writing-src/tasks.js', '/writing-src/task2.js', '/reading-router.js', '/listening-router.js', '/reading-exam.js', '/reading-pdf.js', '/study-pdf.js', '/listening-exam.js', '/middleware.js', '/site-check.js']) {
      const r = await call('GET', p); assert.ok([403, 404].includes(r.status), p + ' -> ' + r.status);
    }
    ok('server code, database and docs are not downloadable');
    assert.equal((await call('GET', '/index.html')).status, 200); assert.equal((await call('GET', '/')).status, 200);
    assert.equal((await call('GET', '/listening.html')).status, 200, 'alias'); ok('pages + old links (aliases) still work');
    assert.equal((await call('POST', '/index.html')).status, 405); ok('POST to a page is rejected');

    // --- register / login
    const user = jar(), boss = jar();
    assert.equal((await call('POST', '/api/auth/register', { body: { name: 'A', email: 'bad', password: '12345678' } })).status, 400);
    assert.equal((await call('POST', '/api/auth/register', { body: { name: 'A', email: 'a@x.com', password: 'short' } })).status, 400);
    let r = await call('POST', '/api/auth/register', { body: { name: ' Alice  <b> ', email: 'Alice@Example.com', password: 'Tr1cky-pass-77' }, jar: user });
    assert.equal(r.status, 201); assert.equal(r.json.user.email, 'alice@example.com'); assert.equal(r.json.user.name, 'Alice b'); assert.equal(r.json.user.isAdmin, false); assert.equal(r.json.user.premiumActive, false);
    assert.ok(/HttpOnly/.test(r.headers.get('set-cookie')) && !/Secure/.test(r.headers.get('set-cookie')), 'cookie flags on http');
    assert.equal((await call('POST', '/api/auth/register', { body: { name: 'Alice', email: 'alice@example.com', password: 'Tr1cky-pass-77' } })).status, 409);
    r = await call('POST', '/api/auth/register', { body: { name: 'Boss', email: 'boss@example.com', password: 'Tr1cky-pass-77' }, jar: boss });
    assert.equal(r.json.user.isAdmin, true); ok('register (normalised email, ADMIN_EMAILS -> admin, duplicate blocked)');
    r = await call('GET', '/api/auth/me', { jar: user }); assert.equal(r.json.user.email, 'alice@example.com');
    assert.equal((await call('GET', '/api/auth/me')).json.user, null);
    assert.equal((await call('GET', '/api/auth/me', { headers: { cookie: 'ieltsx_session=garbage.garbage' } })).status, 200);
    assert.equal((await call('GET', '/api/auth/me', { headers: { cookie: 'ieltsx_session=%E0%A4%A' } })).status, 200); ok('bad / broken cookies are treated as signed out (no crash)');
    assert.equal((await call('POST', '/api/auth/login', { body: { email: 'alice@example.com', password: 'wrong-one' } })).status, 401);
    r = await call('POST', '/api/auth/login', { body: { email: 'ALICE@example.com', password: 'Tr1cky-pass-77' } }); assert.equal(r.status, 200); ok('login');

    // --- admin API
    assert.equal((await call('GET', '/api/admin/users')).status, 401);
    assert.equal((await call('GET', '/api/admin/users', { jar: user })).status, 403);
    r = await call('GET', '/api/admin/users', { jar: boss }); assert.equal(r.status, 200); assert.equal(r.json.users.length, 2);
    const aliceId = r.json.users.find((u) => u.email === 'alice@example.com').id;
    ok('admin API: 401 anonymous, 403 normal user, 200 admin');

    // --- premium
    assert.equal((await call('GET', '/api/premium/status', { jar: user })).json.premium, false);
    // the Mock Tests page lists every mock for everybody; taking one needs its plan (the built-in one: any paid plan)
    let m = await call('GET', '/Mock%20tests.html'); assert.equal(m.status, 200);
    const startMock = (j) => call('POST', '/api/mocks/random/start', { jar: j ? { get: j.get, set: () => {} } : undefined, body: { mode: 'practice' } });   // the attempt cookie is not kept in these one-cookie jars
    assert.equal((await startMock()).status, 401); assert.equal((await startMock(user)).status, 403);
    assert.equal((await call('GET', '/api/access/check?page=' + encodeURIComponent('/premium-audio/x.mp3'), { jar: user })).json.allowed, false);
    // --- vocabulary collections: Free / Premium unlock enforced by the server
    {
      const adm = boss;
      const words = [{ word: 'altogether', pos: 'adverb', definition: 'completely', example: 'x', synonyms: ['wholly'], opposites: ['partly'] }, { word: 'Altogether', pos: '', definition: 'dup' }, { word: 'nodef' }];
      let r = await call('POST', '/api/admin/materials', { jar: adm, body: { type: 'vocab', title: 'B2 - Part 2', premium: true, data: { kind: 'collection', level: 'Intermediate', source: 'Oxford', words } } });
      assert.equal(r.status, 201); const vid = r.json.item.id; assert.equal(r.json.item.data.words.length, 1, 'duplicates and empty definitions are dropped');
      const free = user;   // alice is still a Free member here
      r = await call('GET', '/api/materials?type=vocab', { jar: free }); const it = r.json.items.find((x) => x.id === vid);
      assert.ok(it && it.locked === true && it.wordCount === 1 && !it.data, 'list shows a locked card without words');
      assert.equal((await call('GET', '/api/materials/' + vid, { jar: free })).status, 403); assert.equal((await call('GET', '/api/materials/' + vid)).status, 401);
      r = await call('GET', '/api/materials/' + vid, { jar: adm }); assert.equal(r.status, 200); assert.equal(r.json.item.data.words[0].word, 'altogether');
      assert.equal((await call('PATCH', '/api/admin/materials/' + vid, { jar: adm, body: { premium: false } })).status, 200);
      r = await call('GET', '/api/materials/' + vid, { jar: free }); assert.equal(r.status, 200); assert.equal(r.json.item.data.words.length, 1);
      assert.equal((await call('GET', '/vocabulary')).status, 200); assert.equal((await call('GET', '/vocabulary/study')).status, 200);
      await call('DELETE', '/api/admin/materials/' + vid, { jar: adm });
      ok('vocabulary: lock/unlock by admin, words never sent to Free users while locked');
    }
    r = await call('POST', `/api/admin/users/${aliceId}/premium`, { body: { plan: 'Premium', days: 30 }, jar: boss }); assert.equal(r.json.user.premiumActive, true);
    assert.equal((await call('GET', '/api/premium/status', { jar: user })).json.premium, true);
    assert.equal((await startMock(user)).status, 200);
    assert.equal((await startMock(boss)).status, 200);
    await call('DELETE', `/api/admin/users/${aliceId}/premium`, { jar: boss });
    assert.equal((await startMock(user)).status, 403); ok('premium: grant, mock unlocked, revoke, mock locked again');
    // expired premium
    const dbf = path.join(tmp, 'db.json'); const db = JSON.parse(fs.readFileSync(dbf)); db.users.find((u) => u.email === 'alice@example.com').premiumActive = true; db.users.find((u) => u.email === 'alice@example.com').premiumExpiresAt = new Date(Date.now() - 1000).toISOString(); fs.writeFileSync(dbf, JSON.stringify(db));
    assert.equal((await call('GET', '/api/premium/status', { jar: user })).json.premium, false); ok('expired premium counts as free');

    // --- admin pages
    assert.equal((await call('GET', '/admin')).status, 302);
    assert.equal((await call('GET', '/admin', { jar: user })).headers.get('location'), '/?admin=denied');
    assert.equal((await call('GET', '/admin', { jar: boss })).status, 200);
    assert.equal((await call('GET', '/admin.html', { jar: boss })).status, 200); ok('admin pages: only admins can open them');

    // --- roles
    r = await call('POST', `/api/admin/users/${aliceId}/role`, { body: { role: 'admin' }, jar: boss }); assert.equal(r.json.user.isAdmin, true);
    assert.equal((await call('GET', '/api/admin/users', { jar: user })).status, 200);
    r = await call('POST', `/api/admin/users/${aliceId}/role`, { body: { role: 'user' }, jar: boss }); assert.equal(r.json.user.isAdmin, false);
    const bossId = (await call('GET', '/api/auth/me', { jar: boss })).json.user.id;
    assert.equal((await call('POST', `/api/admin/users/${bossId}/role`, { body: { role: 'user' }, jar: boss })).status, 400);
    assert.equal((await call('DELETE', `/api/admin/users/${bossId}`, { jar: boss })).status, 400); ok('roles: promote/demote, cannot demote or delete yourself');

    // --- profile + password (old sessions end)
    r = await call('POST', '/api/auth/profile', { body: { name: 'Alice Smith' }, jar: user }); assert.equal(r.json.user.name, 'Alice Smith');
    const second = jar(); await call('POST', '/api/auth/login', { body: { email: 'alice@example.com', password: 'Tr1cky-pass-77' }, jar: second });
    r = await call('POST', '/api/auth/password', { body: { currentPassword: 'nope', newPassword: 'Fresh-pass-88' }, jar: user }); assert.equal(r.status, 401);
    r = await call('POST', '/api/auth/password', { body: { currentPassword: 'Tr1cky-pass-77', newPassword: 'Fresh-pass-88' }, jar: user }); assert.equal(r.status, 200);
    assert.equal((await call('GET', '/api/auth/me', { jar: user })).json.user.email, 'alice@example.com', 'this device stays signed in');
    assert.equal((await call('GET', '/api/auth/me', { jar: second })).json.user, null, 'other device signed out'); ok('profile + password change (other devices signed out)');

    // --- materials + upload
    r = await call('POST', '/api/admin/materials', { body: { type: 'reading', title: 'Test 1', premium: true }, jar: boss }); assert.equal(r.status, 201);
    assert.equal((await call('GET', '/api/materials?type=reading', { jar: user })).json.items[0].locked, true);
    assert.equal((await call('GET', '/api/materials?type=reading', { jar: boss })).json.items[0].locked, false);
    await call('DELETE', '/api/admin/materials/' + r.json.item.id, { jar: boss });
    { // the built-in Reading Part tests (reading-src/part) were added once, as ordinary admin tests, numbered after pessages/test-21
      const { LIST } = require('../reading-src/part');
      const left = (await call('GET', '/api/admin/materials', { jar: boss })).json.items;
      assert.ok(!left.some((m) => m.id === r.json.item.id), 'the removed test is gone');
      const bi = left.filter((m) => m.type === 'reading' && m.data.mode === 'part' && !m.data.links);
      // a "choose TWO / THREE" entry is two / three numbered questions: every passage has 13 (Passage 3: 14)
      // … except the papers that have fewer questions in the source PDF itself
      const fewer = { 'Musical Maladies': 10, 'Elephant Communication': 13, 'Quantitative Research in Education': 13, 'Company Innovation': 13, 'The Concept of Childhood in the Western Countries': 13, 'Texting the Television': 13, 'Is Graffiti Art or Crime?': 14,
        'Understanding the Lessons of the Past': 17, 'Marketing and Mind Control': 14, 'Why Do Singers Lose Their Voices?': 16, 'Are We Born Able to Imitate?': 16, 'Coinage in Ancient Greece': 12, 'The Strange World of Sight': 14, 'The Placebo Effect: The Power of Nothing': 14 };
      const numbered = (m) => m.data.questions.reduce((n, q) => n + (q.type === 'mcq-multi' ? q.answer.split(',').length : 1), 0);
      assert.equal(bi.length, LIST.length); const withPlan = new Set(LIST.filter((t) => t.plan).map((t) => t.title)); assert.ok(withPlan.size >= 75);
      assert.ok(bi.every((m) => m.published && m.premium === withPlan.has(m.title) && m.data.no >= 22 && numbered(m) === (fewer[m.title] || (m.data.passageLabel === 'Passage 3' ? 14 : 13))));
      assert.deepEqual(bi.map((m) => m.data.no).sort((a, b) => a - b), LIST.map((_, i) => 22 + i));
      const amb = bi.find((m) => m.title === LIST[0].title); assert.equal(amb.data.no, 22, 'the first file is test-22');
      let pg = await call('GET', '/pessages/test-22'); assert.equal(pg.status, 200); assert.ok(pg.text.includes('Ambergris') && pg.text.includes('const PONLY = 1') && pg.text.includes('"noteTitle": "How ambergris is formed"'));
      const dc = bi.find((m) => m.title === LIST[1].title);
      pg = await call('GET', '/pessages/test-' + dc.data.no); assert.ok(pg.text.includes('const PONLY = 2') && pg.text.includes('"id": 14') && pg.text.includes('"id": 26') && !pg.text.includes('"id": 27') && pg.text.includes('QTOTAL = 13'), 'Passage 2 = Questions 14–26');
      assert.ok(pg.text.includes('"bankLabel": "List of People or Organisations"'));
      assert.equal((await call('GET', '/reading-src/part/01-ambergris.js')).status, 404, 'test sources (answers) are not downloadable');
      const keep = (await call('GET', '/api/admin/materials', { jar: boss })).json.items.length;
      await call('DELETE', '/api/admin/materials/' + amb.id, { jar: boss });
      assert.equal((await call('GET', '/api/admin/materials', { jar: boss })).json.items.length, keep - 1, 'a removed built-in test is not added again');
      ok('built-in Reading Part tests: added once, numbered 22+, Passage 2 = Q14–26, removable');
      // the built-in Listening sections (listening-src/part): Hidden until an admin adds the audio, numbered after sections/test-5
      const LL = require('../listening-src/part').LIST;
      const lall = (await call('GET', '/api/admin/materials?type=listening', { jar: boss })).json.items;
      const ls = lall.filter((m) => m.data.mode === 'part' && !m.data.links);
      assert.equal(ls.length, LL.length); assert.ok(ls.every((m) => m.published === (!!m.data.audioUrl && !LL.find((t) => t.title === m.title).hidden) && m.data.no >= 6 && m.data.mode === 'part'));
      assert.deepEqual(ls.map((m) => m.data.no).sort((a, b) => a - b), LL.map((_, i) => 6 + i));
      assert.ok(!(await call('GET', '/api/materials?type=listening')).json.items.some((m) => ls.some((x) => x.id === m.id && !x.data.audioUrl)), 'without a recording: hidden from students');
      for (const m of ls) {   // every section has its own ten numbers, a question text and (files 31+) an answer for each
        const b = require('../listening-exam').buildBlocks(m); const src = LL.find((t) => t.title === m.title); const from = src.from || (src.section - 1) * 10 + 1; const video = /^video-/.test(src.key);   // the videos: some have only 5 or 6 questions of the section
        assert.equal(b.from, from, m.title); if (LL.indexOf(src) >= 30) { if (video) assert.ok(b.to <= src.section * 10 && b.to - from >= 4, m.title); else assert.equal(b.to, from + 9, m.title); assert.ok(Object.values(b.answers).every(Boolean), m.title); }
        (m.data.images || []).forEach((im) => assert.ok(fs.existsSync(path.join(__dirname, '..', im.url)), im.url));
      }
      const glow = ls.find((m) => m.title === 'Fly Glow Worms');
      assert.equal((await call('GET', '/sections/test-' + glow.data.no)).status, 404, 'a hidden section does not open for students');
      pg = await call('GET', '/sections/test-' + glow.data.no, { jar: boss }); assert.equal(pg.status, 200);
      assert.ok(pg.text.includes('Fly Glow Worms') && pg.text.includes('"from":31') && pg.text.includes('"to":40'), 'Section 4 = Questions 31–40');
      assert.equal((await call('GET', '/listening-src/part/01-tinned-food.js')).status, 404, 'listening sources are not downloadable');
      ok('built-in Listening sections: added once as Hidden, numbered after sections/test-5, Section 4 = Q31–40');
      // the built-in Full Listening tests (listening-src/full.js): 40 questions in four parts, an answer to every question
      const LF = require('../listening-src/full'); const lfull = lall.filter((m) => m.data.mode === 'full' && !m.data.links); assert.equal(lfull.length, LF.LIST.length);
      for (const m of lfull) {
        const { cfg } = require('../listening-exam').buildConfig(m); assert.ok(['Volume 7', 'Volume 9', 'Pack 1', 'Pack 2', 'Pack 3', 'Pack 4'].includes(m.pack)); assert.equal(m.published, !!m.data.audioUrl);
        assert.deepEqual(cfg.parts.map((p) => [p.from, p.to]), [[1, 10], [11, 20], [21, 30], [31, 40]], m.title);
        for (let n = 1; n <= 40; n++) assert.ok(cfg.answers[n], m.title + ' Q' + n);
        (m.data.images || []).forEach((im) => assert.ok(fs.existsSync(path.join(__dirname, '..', im.url)), im.url));
        assert.equal((await call('GET', '/exam/listening/' + m.id)).status, m.published ? 302 : 404, 'locked, or hidden without a recording');
      }
      ok('built-in Full Listening tests: 40 questions in four parts, each with an answer');
    }
    const bd = '----x'; const mp = (name, data, type) => Buffer.from(`--${bd}\r\nContent-Disposition: form-data; name="type"\r\n\r\n${type}\r\n--${bd}\r\nContent-Disposition: form-data; name="file"; filename="${name}"\r\nContent-Type: application/octet-stream\r\n\r\n${data}\r\n--${bd}--\r\n`);
    r = await call('POST', '/api/admin/uploads', { raw: mp('Read ../me.html', '<h1>hi</h1>', 'reading'), headers: { 'content-type': 'multipart/form-data; boundary=' + bd }, jar: boss });
    assert.equal(r.status, 201, JSON.stringify(r.json)); assert.ok(!/\.\./.test(r.json.filename));
    let f = await call('GET', r.json.url); assert.equal(f.status, 200); assert.ok(/sandbox/.test(f.headers.get('content-security-policy')) && f.text.includes('hi'));
    assert.equal((await call('POST', '/api/admin/uploads', { raw: mp('evil.exe', 'x', 'reading'), headers: { 'content-type': 'multipart/form-data; boundary=' + bd }, jar: boss })).status, 400);
    assert.equal((await call('POST', '/api/admin/uploads', { raw: mp('a.html', 'x', 'reading'), headers: { 'content-type': 'multipart/form-data; boundary=' + bd }, jar: user })).status, 403); ok('materials + uploads (admin only, type-checked, sandboxed)');

    // --- audio range
    const audio = '/listening/audio/Pacific_tapa_cloth_IELTS_LISTENING_Vol_3_Test_4_Section_3IELTS.mp3';
    if (fs.existsSync(path.join(__dirname, '..', audio))) { const a = await call('GET', audio, { headers: { range: 'bytes=0-99' } }); assert.equal(a.status, 206); ok('audio supports Range (seeking)'); }


    // --- health, cross-site protection
    assert.equal((await call('GET', '/api/health')).json.ok, true);
    r = await call('POST', '/api/auth/logout', { headers: { origin: 'https://evil.example' } }); assert.equal(r.status, 403);
    r = await call('POST', '/api/auth/logout', { headers: { origin: base } }); assert.equal(r.status, 200); ok('health + cross-site POST blocked');

    // --- email verification
    const vmail = mails.find((m) => /To: alice@example.com/.test(m) && /verify\.html\?token=/.test(m)); assert.ok(vmail, 'verification mail');
    const vtoken = decodeURIComponent(/token=([^\s]+)/.exec(vmail)[1]);
    assert.equal((await call('GET', '/api/auth/me', { jar: user })).json.user.emailVerified, false);
    assert.equal((await call('POST', '/api/auth/verify', { body: { token: 'nope' } })).status, 400);
    assert.equal((await call('POST', '/api/auth/verify', { body: { token: vtoken } })).status, 200);
    assert.equal((await call('GET', '/api/auth/me', { jar: user })).json.user.emailVerified, true); ok('email verification link');

    // --- forgot / reset password
    const before = mails.length;
    assert.equal((await call('POST', '/api/auth/forgot', { body: { email: 'nobody@example.com' } })).status, 200);
    assert.equal(mails.length, before, 'no mail for unknown account, same answer');
    assert.equal((await call('POST', '/api/auth/forgot', { body: { email: 'alice@example.com' } })).status, 200);
    const rmail = mails.slice(before).find((m) => /reset\.html\?token=/.test(m)); assert.ok(rmail);
    const rtoken = decodeURIComponent(/token=([^\s]+)/.exec(rmail)[1]);
    const sessionTok = decodeURIComponent(user.get().split('=')[1]);
    assert.equal((await call('POST', '/api/auth/reset', { body: { token: sessionTok, newPassword: 'another-pass-1' } })).status, 400, 'a session token is not a reset token');
    assert.equal((await call('POST', '/api/auth/reset', { body: { token: rtoken, newPassword: 'short' } })).status, 400);
    const fresh = jar(); r = await call('POST', '/api/auth/reset', { body: { token: rtoken, newPassword: 'brand-new-pass-1' }, jar: fresh }); assert.equal(r.status, 200);
    assert.equal((await call('GET', '/api/auth/me', { jar: fresh })).json.user.email, 'alice@example.com');
    assert.equal((await call('POST', '/api/auth/reset', { body: { token: rtoken, newPassword: 'again-new-pass-2' } })).status, 400, 'reset link works once');
    assert.equal((await call('POST', '/api/auth/login', { body: { email: 'alice@example.com', password: 'Fresh-pass-88' } })).status, 401);
    assert.equal((await call('POST', '/api/auth/login', { body: { email: 'alice@example.com', password: 'brand-new-pass-1' } })).status, 200); ok('forgot + reset password (single use, no account enumeration)');
    Object.assign(user, { get: fresh.get, set: fresh.set });

    // --- results + progress
    const res1 = { testKey: '/pessages/test-1.html', section: 'Reading', scoreCorrect: 7, scoreTotal: 10, pageLabel: 'Cakes' };
    assert.equal((await call('POST', '/api/results', { body: res1 })).status, 401);
    assert.equal((await call('POST', '/api/results', { body: { ...res1, scoreCorrect: 11 }, jar: user })).status, 400);
    assert.equal((await call('POST', '/api/results', { body: { ...res1, testKey: 'x' }, jar: user })).status, 400);
    r = await call('POST', '/api/results', { body: res1, jar: user }); assert.equal(r.status, 201); assert.equal(r.json.result.band, 6.5, 'the official table: 7 of 10 = 28 of 40');
    assert.equal((await call('POST', '/api/results', { body: res1, jar: user })).json.duplicate, true);
    await call('POST', '/api/results', { body: { ...res1, testKey: '/sections/test-1.html', section: 'Listening', scoreCorrect: 5, scoreTotal: 10 }, jar: user });
    assert.equal((await call('GET', '/api/results', { jar: user })).json.results.length, 2);
    assert.deepEqual((await call('GET', '/api/progress', { jar: user })).json.completed.sort(), ['/pessages/test-1.html', '/sections/test-1.html']);
    assert.deepEqual((await call('GET', '/api/progress', { jar: boss })).json.completed, []); ok('results + progress are per account');

    // --- plans + orders + admin approval + webhook
    assert.ok((await call('GET', '/api/plans')).json.plans.length >= 2);
    assert.equal((await call('POST', '/api/orders', { body: { plan: 'max', months: 3 } })).status, 401);
    assert.equal((await call('POST', '/api/orders', { body: { plan: 'max', months: 5 }, jar: user })).status, 400);
    r = await call('POST', '/api/orders', { body: { plan: 'max', months: 3 }, jar: user }); assert.equal(r.status, 201); assert.equal(r.json.order.amount, 264000); assert.ok(/^IX-[0-9A-F]{6}$/.test(r.json.order.ref));
    const order1 = r.json.order;
    assert.equal((await call('POST', '/api/orders', { body: { plan: 'max', months: 3 }, jar: user })).json.order.id, order1.id, 'same open order is reused');
    assert.equal((await call('POST', `/api/admin/orders/${order1.id}/approve`, { jar: user })).status, 403);
    r = await call('POST', `/api/admin/orders/${order1.id}/approve`, { jar: boss }); assert.equal(r.status, 200); assert.equal(r.json.user.plan, 'Max'); assert.equal(r.json.user.premiumActive, true);
    const exp1 = new Date(r.json.user.premiumExpiresAt).getTime(); assert.ok(Math.abs(exp1 - Date.now() - 90 * 86400000) < 60000);
    assert.equal((await call('POST', `/api/admin/orders/${order1.id}/approve`, { jar: boss })).status, 400, 'cannot approve twice');
    const o2 = (await call('POST', '/api/orders', { body: { plan: 'standard', months: 1 }, jar: user })).json.order;
    r = await call('POST', `/api/admin/orders/${o2.id}/approve`, { jar: boss }); const exp2 = new Date(r.json.user.premiumExpiresAt).getTime(); assert.ok(exp2 - exp1 > 29 * 86400000, 'extends an active plan');
    const o3 = (await call('POST', '/api/orders', { body: { plan: 'standard', months: 6 }, jar: user })).json.order;
    assert.equal((await call('POST', `/api/orders/${o3.id}/cancel`, { jar: user })).json.order.status, 'cancelled');
    const o4 = (await call('POST', '/api/orders', { body: { plan: 'standard', months: 3 }, jar: user })).json.order;
    const hook = (body, sig) => call('POST', '/api/payments/webhook', { raw: body, headers: { 'content-type': 'application/json', 'x-signature': sig } });
    const body4 = JSON.stringify({ reference: o4.ref, status: 'paid', amount: o4.amount });
    assert.equal((await hook(body4, 'deadbeef')).status, 401);
    assert.equal((await hook(JSON.stringify({ reference: o4.ref, status: 'paid', amount: 1 }), crypto.createHmac('sha256', 'hook-secret').update(JSON.stringify({ reference: o4.ref, status: 'paid', amount: 1 })).digest('hex'))).status, 400, 'amount too low');
    assert.equal((await hook(body4, crypto.createHmac('sha256', 'hook-secret').update(body4).digest('hex'))).json.status, 'paid');
    assert.equal((await hook(body4, crypto.createHmac('sha256', 'hook-secret').update(body4).digest('hex'))).json.status, 'paid', 'idempotent');
    assert.equal((await call('GET', '/api/admin/orders?status=paid', { jar: boss })).json.orders.length, 3); ok('orders: create, approve (extends plan), cancel, signed webhook');

    // --- audit log
    r = await call('GET', '/api/admin/audit', { jar: boss }); assert.equal(r.status, 200);
    const acts = r.json.entries.map((e) => e.action); assert.ok(acts.includes('premium.grant') && acts.includes('order.approve') && acts.includes('role.admin') && acts.includes('upload'));
    assert.equal((await call('GET', '/api/admin/audit', { jar: user })).status, 403); ok('admin audit log');

    // --- site logo (admin panel -> Logo)
    assert.deepEqual(Object.values((await call('GET', '/api/branding')).json).slice(0, 2), ['', ''], 'no logo by default');
    assert.equal((await call('POST', '/api/admin/branding', { jar: user, body: { logoUrl: 'https://cdn.example.com/x.png' } })).status, 403);
    r = await call('POST', '/api/admin/branding', { jar: boss, body: { logoUrl: 'https://cdn.example.com/logo.png', iconUrl: 'javascript:alert(1)' } });
    assert.equal(r.status, 200); assert.equal(r.json.branding.logoUrl, 'https://cdn.example.com/logo.png'); assert.equal(r.json.branding.iconUrl, '');
    // no-cache: a stale cached answer used to take a just-saved logo off the next page
    r = await call('GET', '/api/branding'); assert.equal(r.json.logoUrl, 'https://cdn.example.com/logo.png'); assert.ok(/no-cache/.test(r.headers.get('cache-control')));
    await call('POST', '/api/admin/branding', { jar: boss, body: { logoUrl: '', iconUrl: '' } });
    assert.equal((await call('GET', '/api/branding')).json.logoUrl, ''); ok('site logo: admin only, links checked, public read');

    // --- the look of the Reading tests (assets/js/reading-ui.js): the default, a student's choice, the look and the words of a test
    {
      r = await call('GET', '/api/reading-ui'); assert.deepEqual([r.json.default, r.json.choice, r.json.pref, r.json.signedIn], ['classic', true, '', false], 'classic until the admin changes it');
      assert.equal((await call('POST', '/api/account/reading-ui', { body: { ui: 'modern' } })).status, 401);
      assert.equal((await call('POST', '/api/account/reading-ui', { jar: user, body: { ui: 'modern' } })).json.pref, 'modern');
      assert.equal((await call('GET', '/api/reading-ui', { jar: user })).json.pref, 'modern'); assert.equal((await call('GET', '/api/reading-ui', { jar: boss })).json.pref, '', 'each account has its own');
      assert.equal((await call('POST', '/api/account/reading-ui', { jar: user, body: { ui: '"><script>' } })).json.pref, '', 'an unknown look is no choice');
      assert.equal((await call('POST', '/api/admin/reading-ui', { jar: user, body: { default: 'modern' } })).status, 403); assert.equal((await call('GET', '/api/admin/reading-ui', { jar: user })).status, 403);
      r = await call('POST', '/api/admin/reading-ui', { jar: boss, body: { default: 'modern', choice: false, pages: { '/full-tests/reading/test-1.html': 'classic', '/pessages/test-19': 'modern', '/full-tests/reading/test-2': 'x', '/admin': 'modern' } } });
      assert.equal(r.status, 200); assert.deepEqual(r.json.config.pages, { '/full-tests/reading/test-1': 'classic', '/pessages/test-19': 'modern' }, 'only reading pages and known looks are kept');
      r = await call('GET', '/api/reading-ui', { jar: user }); assert.deepEqual([r.json.default, r.json.choice], ['modern', false]);
      assert.equal((await call('POST', '/api/account/reading-ui', { jar: user, body: { ui: 'classic' } })).status, 403, 'no choice while the admin keeps it');
      await call('POST', '/api/admin/reading-ui', { jar: boss, body: {} });
      assert.deepEqual((await call('GET', '/api/reading-ui')).json.default, 'classic');
      r = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'reading', title: 'Look test', published: true, data: { mode: 'part', passage: 'Resin is a sticky substance.', ui: 'modern', vocabText: 'resin (n) | a sticky substance | smola | The resin hardens.\nsticky | yopishqoq\nresin | again', questions: [{ type: 'tfng', prompt: 'Resin is sticky.', answer: 'TRUE' }] } } });
      const look = r.json.item; assert.equal(look.data.ui, 'modern');
      const lookPage = async () => (await call('GET', '/exam/reading/' + look.id)).text;
      let lp = await lookPage(); assert.ok(lp.includes('<html data-rui-test="modern"') && lp.includes('/assets/js/reading-ui.js') && lp.includes('/assets/css/reading-modern.css'));
      const words = require('../reading-exam').buildData(look).VOCAB[1].words;
      assert.deepEqual(words.map((w) => [w.word, w.pos, w.def, w.uz, w.model]), [['resin', 'n', 'a sticky substance', 'smola', 'The resin hardens.'], ['sticky', '', '', 'yopishqoq', '']]);
      assert.equal((await call('PATCH', '/api/admin/materials/' + look.id, { jar: user, body: { ui: 'classic' } })).status, 403);
      r = await call('PATCH', '/api/admin/materials/' + look.id, { jar: boss, body: { ui: 'classic' } }); assert.equal(r.json.item.data.ui, 'classic'); assert.equal(r.json.item.data.questions.length, 1, 'only the look changes'); assert.equal(r.json.item.data.no, look.data.no);
      assert.ok((await lookPage()).includes('<html data-rui-test="classic"'));
      await call('PATCH', '/api/admin/materials/' + look.id, { jar: boss, body: { ui: 'nonsense' } }); assert.ok(!(await lookPage()).includes('data-rui-test'), 'no look of its own: the default');
      await call('DELETE', '/api/admin/materials/' + look.id, { jar: boss });
      // the built-in Full tests (reading-src/full.js) are tests of the panel: own address, English + Uzbek explanations, words; an edit keeps the address, a copy gets its own
      {
        const all = (await call('GET', '/api/admin/materials?type=reading', { jar: boss })).json.items; const src = require('../reading-src/full').LIST;
        assert.deepEqual(src.filter((t) => !all.some((m) => m.data.slug === t.slug && m.data.questions.length && m.pack === t.pack)).map((t) => t.key), []);
        for (const m of all.filter((x) => x.data.slug)) {
          const b = require('../reading-exam').buildData(m); assert.equal(b.total, 40, m.title);
          for (let n = 1; n <= 40; n++) assert.ok(b.expl[n] && b.expl[n].en && b.expl[n].uz, m.title + ' Q' + n);
          for (const p of [1, 2, 3]) assert.ok(b.VOCAB[p].words.length >= 10 && b.VOCAB[p].words.every((w) => w.def && w.uz && w.model), m.title + ' P' + p);
        }
        const v = all.find((m) => m.data.slug === 'test-v7-1'); const at = '/full-tests/reading/test-v7-1';
        // the question middleware.js asks on Vercel gives the same plan as the card, and a test the panel made free is open to everybody
        const cards = (await call('GET', '/api/materials?type=reading&mode=full')).json.items.filter((x) => /\/test-(?:p3|v[789]|v10)-/.test(x.href)); assert.equal(cards.length, src.length);
        assert.deepEqual([...new Set(cards.filter((x) => /-v10-/.test(x.href)).map((x) => x.plan + x.locked))], ['ultratrue'], 'Volume 10 needs the Ultra plan');
        for (const x of cards) { const c = (await call('GET', '/api/access/check?page=' + encodeURIComponent(x.href))).json; assert.deepEqual([c.locked, c.plan, c.allowed], [x.locked, x.plan, !x.locked], x.href); }
        await call('PATCH', '/api/admin/materials/' + v.id, { jar: boss, body: { premium: false } });
        { const x = (await call('GET', '/api/materials?type=reading&mode=full')).json.items.find((y) => y.href === at); assert.equal((await call('GET', '/api/access/check?page=' + at)).json.allowed, !x.locked); }
        await call('PATCH', '/api/admin/materials/' + v.id, { jar: boss, body: { premium: true } });
        assert.equal((await call('GET', at)).status, 302); assert.ok((await call('GET', at, { jar: boss })).text.includes('"cdi_reading_v3_volume_7_test_1"'));
        const d = { ...v.data, slug: 'test-x-1', questions: v.data.questions.map((q, i) => (i ? q : { ...q, explanationUz: 'Yangi izoh' })) };
        r = await call('PATCH', '/api/admin/materials/' + v.id, { jar: boss, body: { data: d } }); assert.equal(r.json.item.data.slug, 'test-v7-1');
        assert.ok((await call('GET', at, { jar: boss })).text.includes('Yangi izoh'));
        r = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'reading', title: 'Copy', pack: v.pack, published: false, data: d } }); assert.equal(r.json.item.data.slug, undefined);
        await call('DELETE', '/api/admin/materials/' + r.json.item.id, { jar: boss });
      }
      // tests made of the passages of other tests (reading-src/linked.js): the same passage in both places, kept once
      {
        const K = require('../reading-src/linked'); const list = async () => (await call('GET', '/api/admin/materials?type=reading', { jar: boss })).json.items; const one = async (id) => (await call('GET', '/api/admin/materials/' + id, { jar: boss })).json.item;
        const rows = () => { const db = JSON.parse(fs.readFileSync(path.join(tmp, 'db.json'), 'utf8')); return db.materials; };
        const lk = (await list()).filter((m) => m.data.links); const parts = lk.filter((m) => m.data.mode === 'part'), fulls = lk.filter((m) => m.data.mode === 'full');
        assert.ok(parts.length >= 70 && fulls.length >= 40, parts.length + ' / ' + fulls.length); assert.ok(lk.length <= K.LIST.length && lk.every((m) => m.data.passage === undefined && m.data.passages === undefined), 'the list of the panel stays small');
        const num = (m) => m.data.questions.reduce((n, q) => n + (q.type === 'mcq-multi' ? String(q.answer).split(/[^A-Z]+/i).filter(Boolean).length : 1), 0);
        const E = require('../reading-exam');
        for (const x of lk) {
          const m = await one(x.id); const b = E.buildData(m); const full = m.data.mode === 'full'; const slot = full ? 1 : Number(m.data.passageLabel.slice(-1));
          assert.equal(num(m), full ? 40 : slot === 3 ? 14 : 13, m.title); assert.equal(b.total, num(m), m.title);
          const ids = [1, 2, 3].flatMap((p) => b.SECTIONS[p].flatMap((s) => (JSON.stringify(s).match(/"id":\d+|\{\{\d+\}\}/g) || []).map((z) => Number(z.replace(/\D/g, ''))))); const from = full ? 1 : { 1: 1, 2: 14, 3: 27 }[slot];
          assert.deepEqual([...new Set(ids)].sort((a, c) => a - c), Array.from({ length: num(m) }, (_, i) => from + i), m.title + ': the question numbers');
          assert.ok(m.data.questions.every((q) => String(q.answer).trim()) && (full ? m.data.passages.every((p) => p.title && p.passage.length > 1500) : m.data.passage.length > 1500), m.title);
          for (const q of m.data.questions) { const z = /passage ([1-3])\b/i.exec(q.group || ''); if (z) assert.equal(Number(z[1]), full ? q.passage : slot, m.title + ': ' + q.group); }
        }
        const cards = (await call('GET', '/api/materials?type=reading')).json.items; assert.ok(lk.every((m) => { const c = cards.find((x) => x.id === m.id); return c.premium && c.locked && c.questionCount > 0 && c.types.length; }), 'locked, with the question types');
        const ultra = new Set(K.LIST.filter((t) => t.plan === 'ultra').map((t) => t.key)); assert.ok(ultra.size > 60);
        const p1 = parts[0]; const srcId = p1.data.links[0].id; const no = p1.data.links[0].p; const src0 = await one(srcId);
        const open = await call('GET', '/pessages/test-' + p1.data.no, { jar: boss }); assert.equal(open.status, 200); assert.ok(open.text.includes(src0.data.passages[no - 1].title)); assert.equal((await call('GET', '/pessages/test-' + p1.data.no)).status, 302, 'locked for a guest');
        const f1 = fulls[0]; assert.equal((await call('GET', '/full-tests/reading/test-' + f1.data.no, { jar: boss })).status, 200);
        // a correction of the source is seen in the test made of it; a new look keeps the link
        const q0 = src0.data.questions.findIndex((q) => q.passage === no); const d0 = { ...src0.data, questions: src0.data.questions.map((q, i) => (i === q0 ? { ...q, explanation: 'Corrected once' } : q)) };
        await call('PATCH', '/api/admin/materials/' + srcId, { jar: boss, body: { data: d0 } }); assert.equal((await one(p1.id)).data.questions[0].explanation, 'Corrected once');
        await call('PATCH', '/api/admin/materials/' + p1.id, { jar: boss, body: { ui: 'modern' } }); let row = rows().find((m) => m.id === p1.id); assert.ok(row.data.links && row.data.ui === 'modern' && !row.data.passage && !row.data.questions, 'only the link is kept');
        // edited in the panel: its own copy, the source is not touched
        const own = await one(p1.id); await call('PATCH', '/api/admin/materials/' + p1.id, { jar: boss, body: { data: { ...own.data, questions: own.data.questions.map((q, i) => (i ? q : { ...q, explanation: 'Only here' })) } } });
        row = rows().find((m) => m.id === p1.id); assert.ok(!row.data.links && row.data.passage.length > 1500 && row.data.no === p1.data.no); assert.equal((await one(srcId)).data.questions[q0].explanation, 'Corrected once');
        // the source is removed: the test made of it keeps its passage
        const gone = f1.data.links[1].id; const before = await one(f1.id); await call('DELETE', '/api/admin/materials/' + gone, { jar: boss }); const after = await one(f1.id);
        assert.ok(!after.data.links && after.published !== false); assert.deepEqual([after.data.passages.map((p) => p.passage), after.data.questions.map((q) => q.answer)], [before.data.passages.map((p) => p.passage), before.data.questions.map((q) => q.answer)]);
        ok('Reading tests made of the passages of other tests: ' + parts.length + ' Part, ' + fulls.length + ' Full, linked, numbered and locked');
      }
      { // a finished Part test does not mark the Full test with the same number as completed
        const src = fs.readFileSync(path.join(__dirname, '..', 'assets/js/full-tests.js'), 'utf8'); const pick = (n) => { const i = src.indexOf('    function ' + n + '('); return src.slice(i, src.indexOf('\n    }', i) + 6); };
        const line = src.split('\n').find((l) => l.includes('function norm(')); const f = new Function(line + '\n' + pick('isDone') + '\nreturn function (t, keys) { return isDone(t, keys.map(norm)); };')(); const t68 = { source: 'Pack 7 | Full Test 1', href: '/full-tests/reading/test-68' };
        const byNo = new Function(pick('inNumberOrder') + '\nreturn inNumberOrder;')(); const T = (s) => ({ material: true, adminTitle: s });
        assert.deepEqual(byNo(['Pack 2 Full Test 4', 'Other', 'Pack 2 Full Test 10', 'Pack 2 Full Test 1', 'Full test 13'].map(T)).map((x) => x.adminTitle), ['Pack 2 Full Test 1', 'Other', 'Pack 2 Full Test 4', 'Pack 2 Full Test 10', 'Full test 13'], 'a series stands by its number');
        assert.equal(f(t68, ['/pessages/test-68.html', 'Bristlecone Pines']), false); assert.equal(f(t68, ['/full-tests/reading/test-68']), true); assert.equal(f(t68, ['/full-tests/reading/test-68.html']), true); assert.equal(f(t68, ['/full-tests/reading/test-681']), false);
      }
      // the same for Listening (listening-src/linked.js): a part plays its own piece of the recording of the Full test
      {
        const K = require('../listening-src/linked'), X = require('../listening-exam'); const one = async (id) => (await call('GET', '/api/admin/materials/' + id, { jar: boss })).json.item;
        const lk = (await call('GET', '/api/admin/materials?type=listening', { jar: boss })).json.items.filter((m) => m.data.links); const parts = lk.filter((m) => m.data.mode === 'part');
        assert.ok(parts.length >= 70 && parts.length === new Set(parts.map((m) => m.data.no)).size, String(parts.length)); assert.equal(new Set(K.LIST.map((t) => t.key)).size, K.LIST.length);
        for (const t of K.LIST.filter((x) => x.mode === 'part')) assert.ok(t.title && t.start >= 0 && (t.end ? t.end - t.start > 240 && t.end - t.start < 600 : t.from[0][1] === 4), t.key);
        for (const f of K.LIST.filter((x) => x.mode === 'full')) assert.ok(/^https:\/\/.+\.mp3$/.test(f.audio) && f.at.length === 4 && f.at[0] === 0 && f.at.every((s, i) => !i || s - f.at[i - 1] > 150), f.title);
        for (const x of lk) {
          const m = await one(x.id), d = m.data, full = d.mode === 'full'; const b = X.buildBlocks(m); const p = full ? 1 : d.links[0].p; const src = await one(d.links[0].id);
          assert.deepEqual([b.from, b.to], full ? [1, 40] : [(p - 1) * 10 + 1, p * 10], m.title); assert.ok(Object.keys(b.answers).length === (full ? 40 : 10) && Object.values(b.answers).every(Boolean), m.title);
          if (!full) { assert.equal(d.audioUrl, src.data.audioUrl); assert.deepEqual(d.questions.map((q) => q.answer), src.data.questions.filter((q) => q.passage === p).map((q) => q.answer)); if (d.questions.some((q) => q.type === 'map')) assert.ok(d.images.length, m.title + ': the map'); }
          if (!full && src.data.transcript) assert.ok(d.transcript.length > 800 && d.transcript.length < src.data.transcript.length * 0.6, m.title + ': its part of the transcript');
        }
        const cards = (await call('GET', '/api/materials?type=listening')).json.items; assert.ok(lk.every((m) => { const c = cards.find((x) => x.id === m.id); return c.premium && c.locked && c.hasAudio && c.types.length; }));
        const a = parts.find((m) => m.data.links[0].p === 2); const pg = await call('GET', '/sections/test-' + a.data.no, { jar: boss }); assert.equal(pg.status, 200); assert.ok(pg.text.includes('"audioStart":' + a.data.audioStart) && pg.text.includes('"audioEnd":' + a.data.audioEnd));
        assert.equal((await call('GET', '/sections/test-' + a.data.no)).status, 302);
        const row = () => JSON.parse(fs.readFileSync(path.join(tmp, 'db.json'), 'utf8')).materials.find((m) => m.id === a.id).data; assert.ok(row().links && !row().questions && row().audioUrl === undefined);
        await call('PATCH', '/api/admin/materials/' + a.id, { jar: boss, body: { ui: 'modern' } }); assert.ok(row().links && row().ui === 'modern' && !row().questions);
        const was = await one(a.id); await call('DELETE', '/api/admin/materials/' + a.data.links[0].id, { jar: boss }); assert.ok(!row().links && row().audioUrl === was.data.audioUrl && row().questions.length === was.data.questions.length && row().audioStart === was.data.audioStart, 'its own copy when the Full test is removed');
        ok('Listening tests made of the parts of other tests: ' + parts.length + ' Part, ' + (lk.length - parts.length) + ' Full');
      }
      // every page of the shared engine loads the two files, after reading.css
      const pagesDir = path.join(__dirname, '..');
      for (const f of ['pessages/test-19.html', 'full-tests/reading/test-1.html', 'full-tests/reading/test-2.html', 'full-tests/reading/test-p6-7.html']) {
        const t = fs.readFileSync(path.join(pagesDir, f), 'utf8'); assert.ok(t.indexOf('reading.css') < t.indexOf('/assets/css/reading-modern.css') && t.includes('<script src="/assets/js/reading-ui.js"></script>'), f);
      }
      ok('reading interface: default, choice of a student, look and words of a test, admin only');
    }

    // --- the look of the Listening tests (assets/js/listening-ui.js): the same rules, its own setting; the transcript, words and explanations of a test
    {
      r = await call('GET', '/api/listening-ui'); assert.deepEqual([r.json.default, r.json.choice, r.json.pref], ['classic', true, '']);
      assert.equal((await call('POST', '/api/account/listening-ui', { body: { ui: 'modern' } })).status, 401);
      assert.equal((await call('POST', '/api/account/listening-ui', { jar: user, body: { ui: 'modern' } })).json.pref, 'modern');
      assert.equal((await call('GET', '/api/listening-ui', { jar: user })).json.pref, 'modern'); assert.equal((await call('GET', '/api/reading-ui', { jar: user })).json.pref, '', 'Reading keeps its own choice');
      assert.equal((await call('POST', '/api/admin/listening-ui', { jar: user, body: { default: 'modern' } })).status, 403); assert.equal((await call('GET', '/api/admin/listening-ui', { jar: user })).status, 403);
      r = await call('POST', '/api/admin/listening-ui', { jar: boss, body: { default: 'modern', choice: false, pages: { '/sections/test-1.html': 'classic', '/full-tests/listening/test-1': 'modern', '/pessages/test-19': 'modern', '/sections/test-2': 'x' } } });
      assert.deepEqual(r.json.config.pages, { '/sections/test-1': 'classic', '/full-tests/listening/test-1': 'modern' }, 'only listening pages and known looks are kept');
      assert.equal((await call('GET', '/api/reading-ui')).json.default, 'classic', 'the Reading default is apart');
      assert.equal((await call('POST', '/api/account/listening-ui', { jar: user, body: { ui: 'classic' } })).status, 403, 'no choice while the admin keeps it');
      await call('POST', '/api/admin/listening-ui', { jar: boss, body: {} });
      r = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'listening', title: 'Look test', published: true, data: { mode: 'part', sectionLabel: 'Section 1', audioUrl: 'https://example.com/a.mp3', ui: 'modern',
        vocabText: 'deposit (n) | money paid first | garov | You pay a deposit.\nrack | tokcha',
        transcript: '[00:05] Tom: Good morning.\n[01:25] Tom: The deposit is two hundred pounds, that is 200 in all.\nAnn: 10:30 suits me.',
        questions: [{ type: 'gap', prompt: 'Deposit: £ ____', answer: '200', explanation: 'He says "that is 200 in all".' }, { type: 'mcq', prompt: 'When?', options: ['A 9:30', 'B 10:30'], answer: 'B', evidence: '10:30 suits me' }] } } });
      const lt = r.json.item; assert.equal(lt.data.ui, 'modern'); assert.equal(lt.data.questions[1].evidence, '10:30 suits me', 'a listening question keeps its words of the transcript');
      let page = (await call('GET', '/exam/listening/' + lt.id)).text;
      assert.ok(page.includes('<html data-lui-test="modern"') && page.includes('/assets/js/listening-ui.js') && page.includes('/assets/css/listening-modern.css'));
      const cfg = require('../listening-exam').buildConfig(lt).cfg;
      assert.deepEqual(cfg.transcript.filter((x) => x.tx).map((x) => [x.t, x.sp, x.tx.slice(0, 12)]), [[5, 'Tom', 'Good morning'], [85, 'Tom', 'The deposit '], [undefined, 'Ann', '10:30 suits ']], 'a time in front of a line, never inside one');
      assert.deepEqual(cfg.vocab[1].map((w) => [w.word, w.uz]), [['deposit', 'garov'], ['rack', 'tokcha']]);
      assert.deepEqual(cfg.explanations[1].evidence, ['that is 200 in all']); assert.deepEqual(cfg.explanations[2].evidence, ['10:30 suits me']);
      assert.ok(cfg.explanations[1].en.includes('&quot;that is 200 in all&quot;'), 'an explanation is text, never markup');
      r = await call('PATCH', '/api/admin/materials/' + lt.id, { jar: boss, body: { ui: 'classic' } }); assert.equal(r.json.item.data.ui, 'classic'); assert.equal(r.json.item.data.questions.length, 2, 'only the look changes');
      assert.ok((await call('GET', '/exam/listening/' + lt.id)).text.includes('<html data-lui-test="classic"'));
      await call('PATCH', '/api/admin/materials/' + lt.id, { jar: boss, body: { ui: '' } }); assert.ok(!(await call('GET', '/exam/listening/' + lt.id)).text.includes('data-lui-test'), 'no look of its own: the default');
      r = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'listening', title: 'Full look', published: true, data: { mode: 'full', audioUrl: 'https://example.com/a.mp3', vocabs: ['', 'tide (n) | suv ko‘tarilishi', '', ''], questions: [{ type: 'gap', passage: 2, prompt: 'x ____', answer: 'y' }] } } });
      assert.deepEqual(Object.keys(require('../listening-exam').buildConfig(r.json.item).cfg.vocab), ['2'], 'a full paper has a word list per part');
      await call('DELETE', '/api/admin/materials/' + r.json.item.id, { jar: boss }); await call('DELETE', '/api/admin/materials/' + lt.id, { jar: boss });
      // every page of the shared engine loads the two files, after its own style sheet
      for (const f of ['sections/test-1.html', 'sections/test-4.html', 'listening/exam-template.html', 'full-tests/listening/test-1.html']) {
        const t = fs.readFileSync(path.join(__dirname, '..', f), 'utf8'); assert.ok(/listening\/css\/(listening|style)\.css">\s*<link rel="stylesheet" href="\/assets\/css\/listening-modern\.css">\s*<script src="\/assets\/js\/listening-ui\.js"><\/script>/.test(t), f);
      }
      ok('listening interface: default, choice of a student, look, transcript times, words and explanations of a test');
    }

    // --- site design (Admin -> Design, the Settings page, assets/js/site-design.js)
    r = await call('GET', '/api/design');
    assert.equal(r.status, 200); assert.equal(r.json.default, 'classic'); assert.equal(r.json.defaultEffect, ''); assert.deepEqual(r.json.themes, []);
    assert.deepEqual(Object.keys(r.json.builtins), ['cosmic', 'snow', 'garland']); assert.ok(Object.values(r.json.builtins).every((b) => b.access === 'free' && b.allowed), 'all free by default');
    assert.equal(r.json.accents.length, 6, 'the standard accent colours'); assert.ok(/no-cache/.test(r.headers.get('cache-control')));
    assert.equal((await call('POST', '/api/admin/design', { body: { default: 'cosmic' } })).status, 401);
    assert.equal((await call('POST', '/api/admin/design', { jar: user, body: { default: 'cosmic' } })).status, 403);
    r = await call('POST', '/api/admin/design', { jar: boss, body: { default: 't-ocean1', cosmicVisible: false,
      colors: { accent: '#1A2', sidebarLight: 'red', cardDark: '#1a1a1a', bgDark: 'url(x)' },
      themes: [{ id: 't-ocean1', name: '<b>Ocean</b>', bgLight: 'javascript:alert(1)', bgDark: 'https://cdn.example.com/night.jpg', accent: '#0EA5E9', veil: 500, stars: 1 }, { id: 'bad id', name: '' }],
      accents: [{ name: 'Sky', color: '#38bdf8' }, { name: 'Same', color: '#38BDF8' }, { name: 'Bad', color: 'blue' }] } });
    assert.equal(r.status, 200); const ds = r.json.design;
    assert.equal(ds.default, 't-ocean1'); assert.equal(ds.builtins.cosmic.access, 'hidden', 'cosmicVisible: false of the first version = hidden');
    assert.deepEqual(ds.colors, { accent: '#11aa22', sidebarLight: '', sidebarDark: '', cardLight: '', cardDark: '#1a1a1a', bgLight: '', bgDark: '' }, 'colours: hex only');
    assert.equal(ds.themes.length, 2); assert.equal(ds.themes[0].name, 'bOcean/b'); assert.equal(ds.themes[0].bgLight, '', 'no javascript: picture');
    assert.equal(ds.themes[0].bgDark, 'https://cdn.example.com/night.jpg'); assert.equal(ds.themes[0].accent, '#0ea5e9'); assert.equal(ds.themes[0].veil, 80); assert.equal(ds.themes[0].stars, true);
    assert.ok(/^t-[a-z0-9]{4,16}$/.test(ds.themes[1].id) && ds.themes[1].name === 'Custom design', 'a bad id gets a new one');
    assert.deepEqual(ds.accents, [{ name: 'Sky', color: '#38bdf8' }], 'accent colours: hex only, no copies');
    r = await call('GET', '/api/design'); assert.equal(r.json.themes[0].id, 't-ocean1'); assert.ok(r.json.updatedAt);
    r = await call('POST', '/api/admin/design', { jar: boss, body: { default: 't-gone99', themes: [] } }); assert.equal(r.json.design.default, 'classic', 'a default that is not there falls back to classic');
    assert.equal((await call('GET', '/api/account/design')).status, 401);
    r = await call('POST', '/api/account/design', { jar: user, body: { design: 'cosmic', accent: '#ABCDEF', motion: false, at: 1234 } });
    assert.equal(r.status, 200); assert.deepEqual(r.json.pref, { design: 'cosmic', effect: '', accent: '#abcdef', motion: false, at: 1234 });
    assert.equal((await call('POST', '/api/account/design', { jar: user, body: { design: '"><script>', accent: 'red' } })).json.pref.design, '');
    await call('POST', '/api/account/design', { jar: user, body: { design: 'cosmic', at: 99 } });
    r = await call('GET', '/api/account/design', { jar: user }); assert.equal(r.json.pref.design, 'cosmic'); assert.equal(r.json.pref.at, 99);
    assert.equal((await call('GET', '/api/account/design', { jar: boss })).json.pref, null, 'each account has its own');
    await call('POST', '/api/admin/design', { jar: boss, body: {} });
    // the holiday decoration: on for everybody until an admin turns it off, or until its last day
    assert.equal((await call('GET', '/api/design')).json.holiday, true); assert.equal((await call('GET', '/assets/css/holiday.css')).status, 200);
    r = await call('POST', '/api/admin/design', { jar: boss, body: { holiday: { on: false } } }); assert.deepEqual(r.json.design.holiday, { on: false, until: '' });
    assert.equal((await call('GET', '/api/design')).json.holiday, false, 'off for everybody');
    await call('POST', '/api/admin/design', { jar: boss, body: { holiday: { on: true, until: '2020-01-10' } } }); assert.equal((await call('GET', '/api/design')).json.holiday, false, 'its last day is over');
    r = await call('POST', '/api/admin/design', { jar: boss, body: { holiday: { on: true, until: '2099-01-10' } } }); assert.equal((await call('GET', '/api/design')).json.holiday, true);
    assert.equal((await call('POST', '/api/admin/design', { jar: user, body: { holiday: { on: false } } })).status, 403);
    for (const m of fs.readFileSync(path.join(__dirname, '..', 'assets/css/holiday.css'), 'utf8').matchAll(/url\((\/assets[^)]+)\)/g)) assert.ok(fs.existsSync(path.join(__dirname, '..', m[1])), m[1]);
    await call('POST', '/api/admin/design', { jar: boss, body: {} });
    r = await call('GET', '/settings'); assert.equal(r.status, 200); assert.ok(r.text.includes('site-design.js') && r.text.includes('settings-page.js') && r.text.includes('id="ixs-designs"'));
    assert.equal((await call('GET', '/assets/js/site-design.js')).status, 200);
    ok('site design: admin only, colours and pictures checked, public read, each visitor\'s own choice with the account, Settings page');
    {
      // --- designs and animations: free / locked (a plan) / hidden, kept by the server (not only by the Settings page)
      const mkU = async (name, email, plan) => {
        const { salt, hash } = handler.hashPassword('Tr1cky-pass-77');
        const row = await handler.store.insertUser({ id: crypto.randomUUID(), name, email, role: 'user', plan: 'Free', premiumActive: false, premiumExpiresAt: null, passwordHash: hash, passwordSalt: salt, emailVerified: true, createdAt: new Date().toISOString() });
        const j = jar(); assert.equal((await call('POST', '/api/auth/login', { body: { email, password: 'Tr1cky-pass-77' }, jar: j })).status, 200, 'login ' + email);
        if (plan) await call('POST', `/api/admin/users/${row.id}/premium`, { body: { plan, days: 30 }, jar: boss });
        return { j, id: row.id };
      };
      const free = await mkU('Dee', 'dee@example.com'), std = await mkU('Sid', 'sid@example.com', 'Standard'), mx = await mkU('Mia', 'mia@example.com', 'Max');
      // a choice made while everything was free
      assert.equal((await call('POST', '/api/account/design', { jar: free.j, body: { design: 'cosmic', effect: 'snow', at: 5 } })).status, 200);
      assert.equal((await call('POST', '/api/account/design', { jar: std.j, body: { design: 'cosmic', at: 5 } })).status, 200);
      const setup = { default: 'cosmic', defaultEffect: 'garland',
        builtins: { cosmic: { access: 'locked', plan: 'standard' }, snow: { access: 'hidden' }, garland: { access: 'free' } },
        themes: [{ id: 't-gold01', name: 'Gold', bgLight: '/uploads/images/gold.webp', bgDark: '/uploads/images/gold-night.webp', accent: '#d97706', access: 'locked', plan: 'max' },
          { id: 't-draft1', name: 'Draft', bgLight: '/uploads/images/draft.webp', access: 'hidden' },
          { id: 't-free01', name: 'Open', bgLight: '/uploads/images/open.webp', access: 'free' },
          { id: 't-old001', name: 'Old', visible: false }] };
      assert.equal((await call('POST', '/api/admin/design', { jar: user, body: setup })).status, 403, 'only admins set who may use what');
      r = await call('POST', '/api/admin/design', { jar: boss, body: setup });
      assert.equal(r.status, 200); const sd = r.json.design;
      assert.deepEqual(sd.builtins, { cosmic: { access: 'locked', plan: 'standard' }, snow: { access: 'hidden', plan: 'standard' }, garland: { access: 'free', plan: 'standard' } });
      assert.deepEqual(sd.themes.map((t) => t.access), ['locked', 'hidden', 'free', 'hidden'], '"visible: false" of the first version = hidden');
      assert.equal(sd.themes[0].plan, 'max'); assert.equal(sd.default, 'cosmic'); assert.equal(sd.defaultEffect, 'garland');

      // what a visitor without a plan is sent
      r = await call('GET', '/api/design'); let v = r.json;
      assert.ok(/private/.test(r.headers.get('cache-control')) && /cookie/i.test(r.headers.get('vary') || ''), 'one answer per visitor, never shared by a cache');
      assert.equal(v.default, 'classic', 'a locked default design: a visitor without the plan gets Classic');
      assert.equal(v.defaultEffect, 'garland');
      assert.deepEqual(Object.keys(v.builtins), ['cosmic', 'garland'], 'a hidden animation is not even named');
      assert.equal(v.builtins.cosmic.allowed, false); assert.equal(v.builtins.cosmic.plan, 'standard'); assert.equal(v.builtins.garland.allowed, true);
      assert.deepEqual(v.themes.map((t) => t.id), ['t-gold01', 't-free01'], 'hidden designs are not listed');
      assert.equal(v.themes[0].allowed, false); assert.equal(v.themes[0].bgLight + v.themes[0].bgDark, '', 'a locked design comes without its pictures');
      assert.equal(v.themes[1].allowed, true); assert.equal(v.themes[1].bgLight, '/uploads/images/open.webp');
      assert.ok(!/gold\.webp|gold-night|draft/.test(JSON.stringify(v)), 'nothing of a locked or hidden design leaks');
      // the code of Cosmic and of the animations: only for who may use it
      // asked for without ".js" (Vercel takes ".js" off /api/ addresses); the old address with ".js" still works
      const fx = (id, j) => call('GET', '/api/design/fx/' + id, { jar: j });
      r = await call('GET', '/api/design/fx/garland.js'); assert.equal(r.status, 200, 'the address with ".js" still works'); assert.ok(r.text.includes("defineFx('garland'"));
      const sdCode = fs.readFileSync(path.join(__dirname, '..', 'assets/js/site-design.js'), 'utf8'); assert.ok(sdCode.includes("FX_URL = '/api/design/fx/'") && sdCode.includes("s.src = FX_URL + id + (cat.fxVersion") && sdCode.includes("FX_URL + 'cosmic' + (job.v") && !/fx\/' \+ id \+ '\.js'|cosmic\.js' \+/.test(sdCode), 'the pages ask for the animation code without ".js"');
      r = await fx('cosmic'); assert.equal(r.status, 403); assert.ok(!r.text.includes('defineFx') && r.json.price.includes('plan=standard')); assert.ok(/no-store/.test(r.headers.get('cache-control')));
      assert.equal((await fx('cosmic', free.j)).status, 403);
      r = await fx('cosmic', std.j); assert.equal(r.status, 200); assert.ok(/javascript/.test(r.headers.get('content-type')) && r.text.includes("defineFx('cosmic'"), 'Standard member gets Cosmic');
      assert.ok(/private/.test(r.headers.get('cache-control')));
      assert.equal((await fx('snow', mx.j)).status, 404, 'hidden: not even for a paying member');
      r = await fx('snow', boss); assert.equal(r.status, 200, 'an admin can try a hidden one'); assert.ok(r.text.includes("defineFx('snow'"));
      r = await fx('garland'); assert.equal(r.status, 200, 'a free animation for everybody'); assert.ok(r.text.includes("defineFx('garland'"));
      assert.equal((await fx('nothing', boss)).status, 404); assert.equal((await fx('../server', boss)).status, 404);
      for (const pth of ['/design-src/snow.js', '/design-src/cosmic.js', '/design-src/garland.js', '/DESIGN-SRC/snow.js']) assert.ok([403, 404].includes((await call('GET', pth)).status), pth + ' is not a public file');
      // the choice kept with the account
      r = await call('GET', '/api/account/design', { jar: free.j }); assert.equal(r.json.pref.design, '', 'a choice that is locked now is not handed back'); assert.equal(r.json.pref.effect, '', 'nor a hidden animation');
      r = await call('POST', '/api/account/design', { jar: free.j, body: { design: 'cosmic' } }); assert.equal(r.status, 403, 'a locked design is refused'); assert.ok(r.json.price.includes('plan=standard'));
      assert.equal((await call('POST', '/api/account/design', { jar: free.j, body: { design: 't-gold01' } })).status, 403);
      assert.equal((await call('POST', '/api/account/design', { jar: free.j, body: { design: 't-draft1' } })).status, 404, 'a hidden design cannot be chosen');
      assert.equal((await call('POST', '/api/account/design', { jar: free.j, body: { effect: 'snow' } })).status, 404, 'nor a hidden animation');
      r = await call('POST', '/api/account/design', { jar: free.j, body: { design: 't-free01', effect: 'garland' } }); assert.equal(r.status, 200); assert.equal(r.json.pref.effect, 'garland');
      assert.equal((await call('POST', '/api/account/design', { jar: free.j, body: { design: 'classic', effect: 'none' } })).json.pref.effect, 'none');
      // Standard and Max members
      v = (await call('GET', '/api/design', { jar: std.j })).json;
      assert.equal(v.default, 'cosmic'); assert.equal(v.builtins.cosmic.allowed, true); assert.equal(v.themes[0].allowed, false); assert.equal(v.themes[0].bgLight, '', 'a Max design for a Standard member: no pictures');
      assert.equal((await call('GET', '/api/account/design', { jar: std.j })).json.pref.design, 'cosmic');
      assert.equal((await call('POST', '/api/account/design', { jar: std.j, body: { design: 't-gold01' } })).status, 403, 'Max design, Standard member');
      v = (await call('GET', '/api/design', { jar: mx.j })).json;
      assert.equal(v.themes[0].allowed, true); assert.equal(v.themes[0].bgLight, '/uploads/images/gold.webp', 'a Max member gets the pictures');
      assert.equal((await call('POST', '/api/account/design', { jar: mx.j, body: { design: 't-gold01' } })).status, 200);
      // admins see the hidden ones too (to try them), marked as hidden
      v = (await call('GET', '/api/design', { jar: boss })).json;
      assert.deepEqual(Object.keys(v.builtins), ['cosmic', 'snow', 'garland']); assert.equal(v.builtins.snow.access, 'hidden'); assert.equal(v.builtins.snow.allowed, true);
      assert.deepEqual(v.themes.map((t) => t.id), ['t-gold01', 't-draft1', 't-free01', 't-old001']);
      // made free: at once for everybody; a plan that ends: locked again at once
      await call('POST', '/api/admin/design', { jar: boss, body: { ...sd, builtins: { ...sd.builtins, cosmic: { access: 'free' } } } });
      assert.equal((await fx('cosmic', free.j)).status, 200, 'made free: sent at once');
      await call('POST', '/api/admin/design', { jar: boss, body: sd });
      await call('DELETE', `/api/admin/users/${std.id}/premium`, { jar: boss });
      assert.equal((await fx('cosmic', std.j)).status, 403, 'the plan ended: no more Cosmic');
      assert.equal((await call('GET', '/api/account/design', { jar: std.j })).json.pref.design, '', 'nor the choice');
      // bad values from the admin panel
      r = await call('POST', '/api/admin/design', { jar: boss, body: { default: 't-draft1', defaultEffect: 'snow', builtins: { cosmic: { access: 'public', plan: 'gold' }, snow: { access: 'hidden' } }, themes: [{ id: 't-draft1', access: 'hidden' }] } });
      assert.equal(r.json.design.default, 'classic', 'a hidden default design: Classic'); assert.equal(r.json.design.defaultEffect, '', 'a hidden default animation: none');
      assert.deepEqual(r.json.design.builtins.cosmic, { access: 'free', plan: 'standard' }, 'unknown access / plan -> free / standard');
      await call('POST', '/api/admin/design', { jar: boss, body: {} });
      ok('designs and animations: free / locked for a plan / hidden, kept by the server (list per visitor, no pictures or code when locked, choices refused, plan ends, admins try hidden ones)');

      // the speed rules of the moving designs (assets/js/site-design.js and design-src/)
      const code = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
      const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
      const sdc = strip(code('assets/js/site-design.js'));
      assert.ok(!/backdrop-filter/.test(sdc), 'no blur under the glass cards (it made scrolling over a moving background slow)');
      assert.equal((sdc.match(/requestAnimationFrame\(/g) || []).length, 2, 'one animation loop');
      assert.ok(/visibilitychange/.test(sdc) && /prefers-reduced-motion/.test(sdc) && /saveData|deviceMemory/.test(sdc), 'asleep in a hidden tab, still with reduced motion, lighter on a slow device');
      assert.ok(!/class="ixd-sp"|ixd-shoot/.test(sdc), 'no DOM node per twinkle');
      assert.ok(!/clusters|ellipse\(/.test(sdc), 'the picture of Cosmic is not in the public file');
      assert.ok(/new Worker\(/.test(sdc) && /OffscreenCanvas/.test(sdc) && /caches\.open/.test(sdc), 'the picture of Cosmic is drawn off the page\'s thread and kept for the next pages');
      for (const id of ['cosmic', 'snow', 'garland']) {
        const c = code('design-src/' + id + '.js'); assert.ok(c.includes("defineFx('" + id + "'"));
        const fps = (c.match(/fps:\s*(\d+)/) || [])[1]; assert.ok(id === 'cosmic' || (fps && Number(fps) <= 30), id + ': at most 30 frames a second');
      }
      for (const d of ['reading-src', 'listening-src', 'speaking-src', 'writing-src', 'news-src']) assert.equal(code('middleware.js').split(d).length, 3, d + ': private on Vercel (the matcher and the check)');
      assert.ok(/design-src/.test(code('middleware.js')) && /(design|\{[^{}]*\bdesign\b[^{}]*\})-src\/\*\*/.test(code('vercel.json')), 'design-src: private on Vercel, but in the function');
      ok('moving designs: one loop, at most 30 fps, asleep when hidden, no backdrop blur, art and animations outside the public file');
    }
    {
      // the design is on the ordinary pages only: never on a test or exam page (it would move behind the test)
      const ROOT = path.join(__dirname, '..'), pages = [];
      const walk = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { if (['node_modules', '.git', '.claude', 'data', 'uploads'].includes(e.name)) continue; const f = path.join(dir, e.name); if (e.isDirectory()) walk(f); else if (/\.html$/i.test(e.name)) pages.push(path.relative(ROOT, f).replace(/\\/g, '/')); } };
      walk(ROOT);
      const TEST = /^(full-tests\/[^/]+\/test-|pessages?\/|sections\/|full-mock\/|exam\/|writing\/|listening\/|test\.html$|game|speaking|reading with Answers\/)/i;
      const withDesign = pages.filter((p) => fs.readFileSync(path.join(ROOT, p), 'utf8').includes('site-design.js'));
      const onTests = withDesign.filter((p) => TEST.test(p)); assert.deepEqual(onTests, [], 'no test page loads the design');
      // the dashboard (dashboard.html) carries the design; the landing page (index.html) keeps its own look
      for (const p of ['dashboard.html', 'settings.html', 'Predictions.html', 'Mock tests.html', 'Price.html', 'account.html', 'vocabulary.html', 'practice/passages.html', 'practice/sections.html', 'full/reading.html', 'articles.html', 'performance.html', 'pdf-materials.html'])
        assert.ok(withDesign.includes(p), p + ' loads the design');
      ok('the design is on ' + withDesign.length + ' ordinary pages and on no test or exam page');
    }

    // --- Website check (admin panel) + speed: versioned styles/scripts, prefetch never opens a locked test
    assert.equal((await call('GET', '/api/admin/site-check', { jar: user })).status, 403);
    r = await call('GET', '/api/admin/site-check?fresh=1', { jar: boss }); assert.equal(r.status, 200);
    assert.ok(r.json.score >= 0 && r.json.score <= 100 && r.json.sections.length >= 4, 'site check report');
    assert.ok(r.json.sections.every((x) => x.items.every((i) => ['ok', 'info', 'warn', 'fail'].includes(i.level) && i.title)));
    r = await call('GET', '/'); const vsrc = (r.text.match(/src="([^"]*loading\.js\?v=[0-9a-z]+)"/) || [])[1]; assert.ok(vsrc, 'scripts of a page carry ?v=');
    r = await call('GET', vsrc); assert.equal(r.status, 200); assert.ok(/immutable/.test(r.headers.get('cache-control')), 'versioned script is kept');
    assert.ok(/no-cache/.test((await call('GET', '/assets/js/loading.js')).headers.get('cache-control')), 'plain address is checked again');
    r = await call('GET', '/full-tests/reading/test-1', { jar: user, headers: { 'sec-purpose': 'prefetch' } }); assert.equal(r.status, 503, 'prefetch of a locked test');
    ok('website check (admin only) + versioned assets + no prefetch of locked tests');

    // --- promo codes (Price control): the strip code is public, the server checks every code and makes the order with the discount
    const buyer = boss;   // an account with no orders yet (orders are rate limited per account)
    r = await call('GET', '/api/plans'); assert.deepEqual(r.json.promo, { code: 'MAY10', percent: 10, endsAt: '', plans: [] }, 'MAY10 works out of the box');
    const std1 = r.json.plans.find((x) => x.id === 'standard').prices['1'];
    assert.equal((await call('POST', '/api/promo/check', { body: { code: ' may10 ' } })).json.promo.percent, 10);
    assert.equal((await call('POST', '/api/promo/check', { body: { code: 'NOPE99' } })).status, 404);
    assert.equal((await call('POST', '/api/orders', { jar: buyer, body: { plan: 'standard', months: 1, promo: 'NOPE99' } })).status, 400, 'a wrong code is refused');
    r = await call('POST', '/api/orders', { jar: buyer, body: { plan: 'standard', months: 1, promo: 'may10' } });
    assert.equal(r.status, 201); assert.equal(r.json.order.promoCode, 'MAY10');
    assert.equal(r.json.order.amount, Math.round(std1 * 0.9 / 100) * 100); assert.equal(r.json.order.discount, std1 - r.json.order.amount); assert.equal(r.json.order.fullAmount, std1);
    const promoOrder = r.json.order;
    r = await call('POST', '/api/orders', { jar: buyer, body: { plan: 'standard', months: 1, promo: 'MAY10' } }); assert.equal(r.json.order.id, promoOrder.id, 'the same order again');
    r = await call('POST', '/api/orders', { jar: buyer, body: { plan: 'standard', months: 1 } }); assert.equal(r.json.order.amount, std1, 'without the code: full price');
    assert.ok((await call('GET', '/api/orders', { jar: buyer })).json.orders.some((o) => o.id === promoOrder.id && o.status === 'cancelled'), 'the order with the code is replaced');
    await call('POST', '/api/orders/' + r.json.order.id + '/cancel', { jar: buyer });
    r = await call('GET', '/api/admin/orders', { jar: boss }); assert.ok(r.json.orders.some((o) => o.promoCode === 'MAY10'), 'admin sees the code');
    // admin: a code for Max only, ending in the future, shown in the strip; an ended code does nothing
    assert.equal((await call('POST', '/api/admin/pricing', { jar: user, body: { pricing: { promos: [] } } })).status, 403);
    const soon = new Date(Date.now() + 3 * 86400000).toISOString();
    r = await call('POST', '/api/admin/pricing', { jar: boss, body: { pricing: { promos: [
      { code: 'max-20', percent: 20, active: true, banner: true, endsAt: soon, plans: ['max'] },
      { code: 'OLD5', percent: 5, active: true, banner: true, endsAt: '2020-01-01T00:00:00Z', plans: [] },
      { code: 'x', percent: 50 }, { code: 'TOOBIG', percent: 95 }] } } });
    assert.equal(r.status, 200); assert.deepEqual(r.json.pricing.promos.map((p) => p.code), ['MAX-20', 'OLD5'], 'bad codes are dropped');
    assert.equal(r.json.pricing.promos.filter((p) => p.banner).length, 1, 'one code in the strip');
    assert.equal((await call('GET', '/api/plans')).json.promo.code, 'MAX-20');
    assert.equal((await call('POST', '/api/promo/check', { body: { code: 'OLD5' } })).status, 404, 'an ended code');
    r = await call('POST', '/api/orders', { jar: buyer, body: { plan: 'standard', months: 1, promo: 'MAX-20' } }); assert.equal(r.status, 400); assert.ok(/Max/.test(r.json.error));
    await call('POST', '/api/admin/pricing', { jar: boss, body: { pricing: { promos: [] } } });
    assert.equal((await call('GET', '/api/plans')).json.promo, null, 'no code: no strip');
    await call('POST', '/api/admin/pricing', { jar: boss, body: { reset: true } });
    assert.equal((await call('GET', '/api/plans')).json.promo.code, 'MAY10');
    ok('promo codes: checked by the server, discount on the order, one code in the strip, plan-only and ended codes');

    // --- numbered tests: /pessages/test-N, /sections/test-N, /full-tests/...
    for (const u of ['/pessages/test-1.html', '/pessages/test-3.html', '/pessages/test-21.html', '/sections/test-1.html', '/sections/test-4.html', '/full/reading', '/full/listening', '/practice/passages', '/pessage6.html', '/free/section-2/library-services', '/full-tests/reading.html']) {
      const x = await call('GET', u); assert.equal(x.status, 200, u + ' -> ' + x.status);
    }
    assert.ok((await call('GET', '/pessages/test-3.html')).text.includes('being prepared'));
    const anon = await call('GET', '/full-tests/reading/test-1.html'); assert.equal(anon.status, 302);
    const guest = jar(); await call('POST', '/api/auth/register', { body: { name: 'Free', email: 'free@example.com', password: 'Tr1cky-pass-77' }, jar: guest });
    assert.equal((await call('GET', '/full-tests/reading/test-1.html', { jar: guest })).status, 302);
    assert.equal((await call('GET', '/full-tests/reading/test-1.html', { jar: boss })).status, 200);
    assert.equal((await call('GET', '/full-tests/reading/test-1.html', { jar: user })).status, 200, 'premium member'); ok('numbered test links + premium full tests');

    // --- the addresses the visitor sees: short page names, /reading/?id=… and /listening/?id=… for every test
    const TL = require('../test-links');
    {
      const SITE = path.join(__dirname, '..'), src = (f) => fs.readFileSync(path.join(SITE, f), 'utf8'), nav = { 'sec-fetch-dest': 'document' };
      for (const f of ['assets/js/loading.js', 'middleware.js']) {   // the browser and Vercel work out the same id
        const same = new Function(src(f).match(/^( *)function testId\(p\) \{[\s\S]+?\n\1\}/m)[0] + '; return testId;')();
        for (const p of ['/pessages/test-1', '/sections/test-28', '/full-tests/reading/test-v10-9']) assert.equal(same(p), TL.testId(p), f);
      }
      const ids = new Set(); for (const d of ['/pessages/test-', '/sections/test-', '/full-tests/reading/test-']) for (let i = 1; i <= 3000; i++) ids.add(TL.testId(d + i)); assert.equal(ids.size, 9000, 'no two tests share an id');
      assert.ok(/^\/reading\/\?id=[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-a[0-9a-f]{3}-[0-9a-f]{12}$/.test(TL.publicHref('/pessages/test-1.html'))); assert.equal(TL.publicHref('/practice/passages'), '');
      // the same page as before, known by its inner address (results, access), nothing relative left
      let x = await call('GET', TL.publicHref('/pessages/test-19')); assert.equal(x.status, 200);
      assert.ok(x.text.includes('window.IX_PAGE="/pessages/test-19"') && /src="\/reading\.js\?[^"]*n=2"/.test(x.text) && !/\s(src|href)="\.\.\//.test(x.text), 'test-19 at its new address');
      x = await call('GET', TL.publicHref('/sections/test-1')); assert.ok(x.status === 200 && x.text.includes('window.IX_PAGE="/sections/test-1"'));
      // a visitor who opens the inner address goes to the new one (with the rest of the query); a script still reads the page
      x = await call('GET', '/pessages/test-19?ui=modern', { headers: nav }); assert.equal(x.status, 302); assert.equal(x.headers.get('location'), TL.publicHref('/pessages/test-19') + '&ui=modern');
      x = await call('GET', '/reading/?id=' + TL.testId('/sections/test-1')); assert.equal(x.headers.get('location'), TL.publicHref('/sections/test-1'), 'the id of a Listening test leads to Listening');
      assert.equal((await call('GET', '/reading/?id=nope')).status, 404); x = await call('GET', '/listening/'); assert.equal(x.headers.get('location'), '/practice/sections');
      // the rules stay: a locked full test sends a guest to sign in, a member of the plan opens it
      const full = TL.publicHref('/full-tests/reading/test-1'); assert.equal((await call('GET', full)).status, 302); assert.equal((await call('GET', full, { jar: guest })).status, 302); assert.equal((await call('GET', full, { jar: user })).status, 200);
      // a test of the admin panel: by its worked-out id and by its own id
      const made = (await call('GET', '/api/materials?type=reading&mode=part')).json.items.find((m) => !m.locked && /^\/pessages\//.test(m.href));
      if (made) for (const u of [TL.publicHref(made.href), '/reading/?id=' + made.id]) { x = await call('GET', u); assert.ok(x.status === 200 && x.text.includes('window.IX_PAGE=' + JSON.stringify(made.href)), u); }
      // the old addresses of the pages, here and on Vercel
      const V = JSON.parse(src('vercel.json')); const to = (s) => (V.redirects.find((r) => r.source === s) || {}).destination;
      for (const [a, b] of [['/part/practice/reading', '/practice/passages'], ['/part/practice/listening', '/practice/sections'], ['/part/practice/writing', '/practice/writing'], ['/study/Tools/Performance', '/performance'], ['/study/Tools/Pdf%20materials', '/pdf-materials'], ['/study/Tools/Articles', '/articles'], ['/full-tests/reading/', '/full/reading'], ['/full-tests/speaking', '/full/speaking']]) {
        x = await call('GET', a); assert.equal(x.status, 301, a); assert.equal(x.headers.get('location'), b, a); assert.equal(to(a), b, a + ' on Vercel'); assert.equal((await call('GET', b)).status, 200, b);
      }
      assert.equal((await call('GET', '/full-tests/reading/pack-5')).headers.get('location'), '/full/reading/pack-5');
      assert.ok(!V.redirects.some((r) => V.redirects.some((q) => q.source === r.destination)), 'no redirect leads to another one (no loops)');
      for (const s of ['/reading/', '/listening/']) assert.equal(V.rewrites.find((r) => r.source === s).destination, '/api'); assert.ok(!fs.existsSync(path.join(SITE, 'listening/index.html')), 'a file there would hide the tests on Vercel');
      const spread = (g) => { const m = g.match(/\{([^{}]*)\}/); return m ? m[1].split(',').flatMap((x) => spread(g.replace(m[0], () => x))) : [g]; };   // {a,b}/c → a/c, b/c (the list is written short: Vercel's limit)
      const list = V.functions['api/index.js'].includeFiles.slice(1, -1).split(/,(?![^{}]*\})/).flatMap(spread);
      for (const f of ['pessages/test-*.html', 'sections/test-*.html', 'full-tests/listening/test-*.html']) assert.ok(list.includes(f), f + ' is in the function');
      ok('short addresses: pages, /reading/?id= and /listening/?id= for every test, same access rules, old links lead to the new ones');
    }

    // --- search engines
    r = await call('GET', '/robots.txt'); assert.ok(r.text.includes('Disallow: /admin') && /Sitemap: http/.test(r.text));
    assert.ok(r.text.includes('Allow: /api/materials') && !/Disallow: \/(login|account)/.test(r.text), 'robots.txt: pages drawn from the API stay readable, noindex pages are not hidden');
    r = await call('GET', '/sitemap.xml'); assert.ok(r.text.includes(TL.publicHref('/pessages/test-1')) && r.text.includes('/full/reading') && r.text.includes('/practice/passages') && !r.text.includes('/pessages/') && !r.text.includes(TL.publicHref('/pessages/test-3')) && !r.text.includes('/admin'));
    assert.ok(!r.text.includes(TL.publicHref('/sections/test-5')) && !r.text.includes('<lastmod>'), 'sitemap: no noindex page, no made-up dates');
    assert.ok(/<link rel="canonical" href="https:\/\/ielts-x\.uz\/">/.test((await call('GET', '/')).text) && /name="robots" content="noindex"/.test((await call('GET', '/login')).text), 'home page canonical, sign-in page noindex');
    ok('robots.txt + sitemap.xml (no placeholders, no admin)');


    // --- v3: password policy, suspend, notes, details, stats, csv, extend, headers
    r = await call('POST', '/api/auth/register', { body: { name: 'Weak', email: 'weak@example.com', password: 'password123' } }); assert.equal(r.status, 400, 'common password refused');
    r = await call('POST', '/api/auth/register', { body: { name: 'Weak', email: 'weakling@example.com', password: 'weakling99' } }); assert.equal(r.status, 400, 'password containing the e-mail name refused');
    r = await call('POST', '/api/auth/register', { body: { name: 'Weak', email: 'weak2@example.com', password: 'onlyletters' } }); assert.equal(r.status, 400, 'letters only refused');
    const vj = jar(); r = await call('POST', '/api/auth/register', { body: { name: 'Vera', email: 'vera@example.com', password: 'Tr1cky-pass-77' }, jar: vj }); assert.equal(r.status, 201);
    const veraId = r.json.user.id;
    await call('POST', '/api/results', { body: { testKey: '/pessages/test-1.html', section: 'Reading', scoreCorrect: 30, scoreTotal: 40, band: 7 }, jar: vj });
    await call('POST', '/api/results', { body: { testKey: '/sections/test-1.html', section: 'Listening', scoreCorrect: 20, scoreTotal: 40 }, jar: vj });
    r = await call('GET', '/api/admin/users', { jar: boss }); const vu = r.json.users.find((x) => x.id === veraId);
    assert.equal(vu.testsCount, 2); assert.ok(vu.avgBand > 0); assert.equal(vu.blocked, false);
    r = await call('GET', '/api/admin/users/' + veraId, { jar: boss }); assert.equal(r.status, 200); assert.equal(r.json.results.length, 2); assert.equal(r.json.user.email, 'vera@example.com');
    assert.equal((await call('GET', '/api/admin/users/' + veraId, { jar: vj })).status, 403);
    r = await call('POST', `/api/admin/users/${veraId}/note`, { body: { note: 'paid in cash' }, jar: boss }); assert.equal(r.json.user.note, 'paid in cash');
    r = await call('GET', '/api/admin/stats', { jar: boss }); assert.ok(r.json.testsTotal >= 2 && r.json.chart.days.length === 14 && r.json.chart.signups.length === 14 && typeof r.json.revenue === 'object');
    r = await call('GET', '/api/admin/results', { jar: boss }); assert.ok(r.json.results.some((x) => x.userEmail === 'vera@example.com'));
    r = await call('GET', '/api/admin/users.csv', { jar: boss }); assert.ok(r.text.includes('vera@example.com') && /text\/csv/.test(r.headers.get('content-type')));
    assert.equal((await call('GET', '/api/admin/users.csv', { jar: vj })).status, 403);
    // premium is extended, never shortened
    await call('POST', `/api/admin/users/${veraId}/premium`, { body: { plan: 'Premium', days: 30 }, jar: boss });
    r = await call('POST', `/api/admin/users/${veraId}/premium`, { body: { plan: 'Premium', days: 30 }, jar: boss });
    assert.ok(Math.abs(new Date(r.json.user.premiumExpiresAt).getTime() - Date.now() - 60 * 86400000) < 60000, 'second grant adds 30 days on top');
    r = await call('POST', `/api/admin/users/${veraId}/premium`, { body: { plan: 'Premium', days: 0 }, jar: boss }); assert.equal(r.json.user.premiumExpiresAt, null);
    r = await call('POST', `/api/admin/users/${veraId}/premium`, { body: { plan: 'Premium', days: 30 }, jar: boss }); assert.equal(r.json.user.premiumExpiresAt, null, 'lifetime is not turned into a short plan');
    // suspend: session dies at once and login is refused; unsuspend restores it
    assert.equal((await call('GET', '/api/auth/me', { jar: vj })).json.user.email, 'vera@example.com');
    r = await call('POST', `/api/admin/users/${veraId}/block`, { body: { blocked: true, reason: 'abuse' }, jar: boss }); assert.equal(r.json.user.blocked, true);
    assert.equal((await call('GET', '/api/auth/me', { jar: vj })).json.user, null, 'suspended session is dead');
    assert.equal((await call('POST', '/api/auth/login', { body: { email: 'vera@example.com', password: 'Tr1cky-pass-77' } })).status, 403);
    assert.equal((await call('POST', `/api/admin/users/${bossId}/block`, { body: { blocked: true }, jar: boss })).status, 400, 'cannot suspend yourself');
    await call('POST', `/api/admin/users/${veraId}/block`, { body: { blocked: false }, jar: boss });
    assert.equal((await call('POST', '/api/auth/login', { body: { email: 'vera@example.com', password: 'Tr1cky-pass-77' }, jar: vj })).status, 200);
    r = await call('GET', '/api/admin/users/' + veraId, { jar: boss }); assert.ok(r.json.user.loginCount >= 1 && r.json.user.lastLoginAt, 'last login is recorded');
    // force sign-out everywhere
    r = await call('POST', `/api/admin/users/${veraId}/logout-all`, { jar: boss }); assert.equal(r.status, 200);
    assert.equal((await call('GET', '/api/auth/me', { jar: vj })).json.user, null, 'all sessions ended');
    // material edit
    r = await call('POST', '/api/admin/materials', { body: { type: 'reading', title: 'Edit me' }, jar: boss }); const mid = r.json.item.id;
    r = await call('PATCH', '/api/admin/materials/' + mid, { body: { premium: true, title: 'Edited' }, jar: boss }); assert.equal(r.json.item.premium, true); assert.equal(r.json.item.title, 'Edited');
    await call('DELETE', '/api/admin/materials/' + mid, { jar: boss });
    // browsers without Origin still send Sec-Fetch-Site: cross-site is refused
    assert.equal((await call('POST', '/api/auth/logout', { headers: { 'sec-fetch-site': 'cross-site' } })).status, 403);
    assert.equal((await call('POST', '/api/auth/logout', { headers: { 'sec-fetch-site': 'same-origin' } })).status, 200);
    // admin pages: strict headers
    r = await call('GET', '/admin', { jar: boss }); assert.ok(/frame-ancestors 'none'/.test(r.headers.get('content-security-policy')) && r.headers.get('x-frame-options') === 'DENY' && /noindex/.test(r.headers.get('x-robots-tag')));
    // deleting an account removes its results too
    await call('DELETE', `/api/admin/users/${veraId}`, { jar: boss });
    assert.ok(!(await call('GET', '/api/admin/results', { jar: boss })).json.results.some((x) => x.userEmail === 'vera@example.com'));
    ok('v3: password policy, suspend, notes, details, stats, csv, extend premium, headers');

    // --- tests made in the admin panel (reading / listening / writing)
    await call('DELETE', `/api/admin/users/${aliceId}/premium`, { jar: boss }); const freeU = user;
    const rd = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'reading', title: 'Bees test', premium: false, data: { durationMin: 20, passage: 'Bees make honey.\n\nBees dance.',
      images: [{ url: '/uploads/images/x.png', caption: 'bee' }, { url: 'javascript:alert(1)' }],
      questions: [{ type: 'short', prompt: 'What do bees make?', answer: 'Honey|honey' }, { type: 'tfng', prompt: 'Bees dance.', answer: 'True' }, { type: 'mcq', prompt: 'Pick', options: ['a', 'b'], answer: 'B' }] } } });
    assert.equal(rd.status, 201); const rid = rd.json.item.id; assert.equal(rd.json.item.data.images.length, 1);
    assert.equal(rd.json.item.data.questions.length, 3);
    const pubList = await call('GET', '/api/materials?type=reading'); assert.ok(pubList.json.items.some((x) => x.id === rid && x.questionCount === 3));
    const pubOne = await call('GET', '/api/materials/' + rid); assert.equal(pubOne.status, 200);
    assert.ok(!JSON.stringify(pubOne.json).includes('Honey'), 'answers must not be sent to students');
    const gr = await call('POST', '/api/materials/' + rid + '/grade', { body: { answers: { q1: ' honey ', q2: 't', q3: 'b' }, durationSec: 60 } });
    assert.equal(gr.json.correct, 3); assert.equal(gr.json.saved, false);
    const gr2 = await call('POST', '/api/materials/' + rid + '/grade', { jar: freeU, body: { answers: { q1: 'wax' } } });
    assert.equal(gr2.json.correct, 0); assert.equal(gr2.json.saved, true);
    { // reading router: PART (1 passage) and FULL (3 passages) tests made in the admin panel open in the real-exam pages
      const partNo = rd.json.item.data.no; assert.ok(partNo >= 22, 'part tests continue after pessages/test-21');
      const ex = await call('GET', '/exam/reading/' + rid); assert.equal(ex.status, 200);
      assert.ok(ex.text.includes('window.READING_TEST') && ex.text.includes('reading.js') && ex.text.includes('reading.css') && ex.text.includes('Bees test') && ex.text.includes('/practice/passages'));
      assert.ok(!/(href|src)="\.\.\//.test(ex.text), 'relative ../ paths are made absolute');
      const viaNo = await call('GET', '/pessages/test-' + partNo); assert.equal(viaNo.status, 200); assert.ok(viaNo.text.includes('Bees test'));
      assert.equal((await call('GET', '/pessages/test-' + (partNo + 50))).status, 404, 'unknown number is a 404');
      const fl = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'reading', title: 'Full demo paper', data: { mode: 'full', durationMin: 60,
        passages: [{ title: 'One', passage: 'First text.' }, { title: 'Two', passage: 'Second text.' }, { title: '', passage: '' }],
        images: [{ url: '/uploads/images/y.png', passage: 2 }],
        questions: [{ type: 'short', passage: 1, prompt: 'qa', answer: 'x' }, { type: 'tfng', passage: 2, prompt: 'qb', answer: 'TRUE' }, { type: 'short', passage: 2, prompt: 'qc', answer: 'y' }] } } });
      assert.equal(fl.status, 201); const fno = fl.json.item.data.no; assert.ok(fno >= 7, 'full tests continue after full-tests/reading/test-6');
      assert.equal(fl.json.item.data.mode, 'full'); assert.equal(fl.json.item.data.questions[2].passage, 2);
      const fp = await call('GET', '/full-tests/reading/test-' + fno); assert.equal(fp.status, 200);
      assert.ok(fp.text.includes('QTOTAL = 3') && fp.text.includes('MINUTES: 60') && fp.text.includes('Full demo paper') && fp.text.includes('/full/reading'));
      assert.ok(fp.text.includes('Second text.') && fp.text.includes('"id": 3') && fp.text.includes('y.png'));
      const pl = (await call('GET', '/api/materials?type=reading')).json.items;
      assert.ok(pl.some((x) => x.id === fl.json.item.id && x.mode === 'full' && x.href === '/full-tests/reading/test-' + fno) && pl.some((x) => x.id === rid && x.mode === 'part' && x.href === '/pessages/test-' + partNo));
      const back = await call('PATCH', '/api/admin/materials/' + fl.json.item.id, { jar: boss, body: { data: { ...fl.json.item.data, title: 'x' } } });
      assert.equal(back.json.item.data.no, fno, 'the number never changes when a test is edited');
      assert.equal((await call('DELETE', '/api/admin/materials/' + fl.json.item.id, { jar: boss })).status, 200);
      // cards of the Reading practice page: picture, passage tag, question-type chips come with the test
      const cd = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'reading', title: 'Card demo', pack: 'Starter Pack', data: { mode: 'part', coverUrl: '/uploads/images/c.png', passageLabel: 'Passage 2', cardTypes: ['Matching Headings', 'Summary Completion'], passage: 'Text.', questions: [{ type: 'tfng', prompt: 'a', answer: 'TRUE' }] } } });
      const cdPub = (await call('GET', '/api/materials?type=reading')).json.items.find((x) => x.id === cd.json.item.id);
      assert.equal(cdPub.coverUrl, '/uploads/images/c.png'); assert.equal(cdPub.passageLabel, 'Passage 2'); assert.deepEqual(cdPub.types, ['Matching Headings', 'Summary Completion']);
      const cd2 = await call('PATCH', '/api/admin/materials/' + cd.json.item.id, { jar: boss, body: { data: { ...cd.json.item.data, cardTypes: [] } } });
      assert.deepEqual((await call('GET', '/api/materials?type=reading')).json.items.find((x) => x.id === cd.json.item.id).types, ['True False Not Given'], 'chips come from the questions when none are typed');
      await call('DELETE', '/api/admin/materials/' + cd.json.item.id, { jar: boss });
      // packs made in the admin panel
      assert.ok([401, 403].includes((await call('POST', '/api/admin/packs', { body: { skill: 'reading', title: 'Hack' } })).status));
      const pk = await call('POST', '/api/admin/packs', { jar: boss, body: { skill: 'reading', title: 'Pack 9', tier: 'Tier 2', plan: 'max', group: 'Recent Exams', premium: true } });
      assert.equal(pk.status, 201); assert.equal(pk.json.pack.slug, 'pack-9'); assert.equal(pk.json.pack.plan, 'MAX');
      assert.equal((await call('POST', '/api/admin/packs', { jar: boss, body: { skill: 'reading', title: 'Pack 9' } })).status, 409);
      assert.ok((await call('GET', '/api/packs?skill=reading')).json.packs.some((x) => x.title === 'Pack 9' && x.group === 'Recent Exams'));
      assert.equal((await call('GET', '/api/packs?skill=listening')).json.packs.length, 0);
      assert.ok((await call('GET', '/api/admin/access', { jar: boss })).json.skills.find((x) => x.skill === 'reading').packs.some((x) => x.slug === 'pack-9'), 'the pack can be locked / unlocked in Access');
      await call('PATCH', '/api/admin/packs/' + pk.json.pack.id, { jar: boss, body: { published: false } });
      assert.ok(!(await call('GET', '/api/packs?skill=reading')).json.packs.some((x) => x.title === 'Pack 9'), 'hidden packs are not public');
      assert.equal((await call('DELETE', '/api/admin/packs/' + pk.json.pack.id, { jar: boss })).status, 200);
    }
    { // every IELTS question type is stored and graded
      const qs = [
        { type: 'completion', prompt: 'Name: ____', answer: 'smith|smyth' }, { type: 'tfng', prompt: 'a', answer: 'NOT GIVEN' }, { type: 'ynng', prompt: 'b', answer: 'NO' },
        { type: 'mcq-multi', prompt: 'Choose two', options: ['x', 'y', 'z', 'w'], answer: 'A,C' }, { type: 'matching', prompt: 'Heading for para B', options: ['i. Cost', 'ii. Risk', 'iv. Hope'], answer: 'iv' },
        { type: 'map', prompt: 'Library', options: ['A', 'B', 'C'], answer: 'B' } ];
      const mr = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'listening', title: 'All types', data: { audioUrl: '', questions: qs } } });
      assert.equal(mr.status, 201); assert.equal(mr.json.item.data.questions.length, 6);
      assert.equal(mr.json.item.data.questions[3].options.length, 4);
      const g = await call('POST', '/api/materials/' + mr.json.item.id + '/grade', { body: { answers: { q1: 'Smith', q2: 'ng', q3: 'no', q4: 'c, a', q5: 'iv', q6: 'b' } } });
      assert.equal(g.json.correct, 6, JSON.stringify(g.json).slice(0, 300));
    }
    const wr = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'writing', title: 'Task 1 chart', premium: true, data: { tasks: [{ title: 'Task 1', prompt: 'Describe the chart', minWords: 150, minutes: 20, sample: 'secret sample' }, { prompt: 'Essay', minWords: 250 }] } } });
    assert.equal(wr.status, 201); const wid = wr.json.item.id;
    assert.equal((await call('GET', '/api/materials/' + wid)).status, 401);            // premium + guest
    assert.equal((await call('GET', '/api/materials/' + wid, { jar: freeU })).status, 403); // premium + free user
    const wBoss = await call('GET', '/api/materials/' + wid, { jar: boss }); assert.equal(wBoss.status, 200);
    assert.ok(!JSON.stringify(wBoss.json).includes('secret sample') && wBoss.json.item.data.tasks[0].hasSample);
    assert.equal((await call('POST', '/api/materials/' + wid + '/grade', { jar: boss, body: {} })).status, 400);
    // writing: line graph from numbers, task type, long titles
    const longTitle = '[Demo] Test 2 - T1: Changes in car ownership in European households between 1971 and 2001 (long title)';
    const wc = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'writing', title: longTitle, data: { tasks: [
      { prompt: 'Describe', kind: 'task1', chart: { unit: '%', years: [1961, 1971], series: [{ name: 'No car', values: [70, '39'] }, { name: 'bad', values: [1] }] } }, { prompt: 'Essay', kind: 'nonsense' }] } } });
    assert.equal(wc.status, 201); assert.equal(wc.json.item.title, longTitle);
    const ch = wc.json.item.data.tasks[0].chart;
    assert.deepEqual(ch.years, ['1961', '1971']); assert.equal(ch.series.length, 1); assert.deepEqual(ch.series[0].values, [70, 39]);
    assert.equal(wc.json.item.data.tasks[1].kind, 'task2');
    await call('DELETE', '/api/admin/materials/' + wc.json.item.id, { jar: boss });
    // articles: text + vocabulary + grammar saved in one go
    const ar = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'article', title: 'How to clean a beach', data: { topic: 'Environment', level: 'Passage 9', lead: 'Oil spills', body: 'A slick <b>x</b>',
      imageUrl: 'javascript:alert(1)', vocabulary: [{ word: 'slick', definition: 'oil layer', definition_uz: 'neft dog‘i', synonyms: 'oil slick, sheen' }, { definition: 'no word' }], grammar: [{ title: 'Inversion', match: 'should another spill occur' }] } } });
    assert.equal(ar.status, 201); const ad = ar.json.item.data;
    assert.equal(ad.level, 'Passage 1'); assert.equal(ad.imageUrl, ''); assert.deepEqual(ad.vocabulary[0].synonyms, ['oil slick', 'sheen']);
    assert.equal(ad.vocabulary.length, 1); assert.equal(ad.grammar.length, 1);
    const card = (await call('GET', '/api/materials?type=article')).json.items.find((x) => x.id === ar.json.item.id);
    assert.equal(card.vocabCount, 1); assert.equal(card.topic, 'Environment');
    assert.equal((await call('GET', '/api/materials/' + ar.json.item.id)).json.item.data.vocabulary[0].definition_uz, 'neft dog‘i');
    assert.equal((await call('POST', '/api/materials/' + ar.json.item.id + '/grade', { body: {} })).status, 400);
    assert.equal((await call('GET', '/collections/article')).status, 200); assert.equal((await call('GET', '/writing/')).status, 200);
    await call('DELETE', '/api/admin/materials/' + ar.json.item.id, { jar: boss });
    ok('admin-made articles (vocabulary + grammar in one form) and writing line graphs');
    const ls =await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'listening', title: 'Library', published: false, data: { audioUrl: '/uploads/audio/a.mp3', questions: [{ prompt: 'Name?', answer: 'Smith' }] } } });
    assert.equal(ls.status, 201); assert.equal(ls.json.item.data.audioUrl, '/uploads/audio/a.mp3');
    assert.ok(!(await call('GET', '/api/materials?type=listening')).json.items.some((x) => x.id === ls.json.item.id), 'drafts are hidden');
    assert.equal((await call('GET', '/api/materials/' + ls.json.item.id)).status, 404);
    assert.equal((await call('PATCH', '/api/admin/materials/' + ls.json.item.id, { jar: boss, body: { published: true } })).status, 200);
    assert.equal((await call('GET', '/api/materials/' + ls.json.item.id)).status, 200);
    assert.equal((await call('POST', '/api/admin/materials', { jar: freeU, body: { type: 'reading', title: 'x' } })).status, 403);
    // uploads: images + audio, anything else refused
    const boundary = 'XBOUNDARYX';
    const mpart = (name, bytes, type) => Buffer.concat([Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="type"\r\n\r\n${type}\r\n--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="${name}"\r\nContent-Type: application/octet-stream\r\n\r\n`), bytes, Buffer.from(`\r\n--${boundary}--\r\n`)]);
    const up = (name, type) => call('POST', '/api/admin/uploads', { jar: boss, raw: mpart(name, Buffer.from('abc'), type), headers: { 'content-type': 'multipart/form-data; boundary=' + boundary } });
    const upImg = await up('map one.png', 'image'); assert.equal(upImg.status, 201); assert.ok(upImg.json.url.startsWith('/uploads/images/'));
    const upAud = await up('sec3.mp3', 'audio'); assert.equal(upAud.status, 201); assert.ok(upAud.json.url.startsWith('/uploads/audio/'));
    assert.equal((await up('evil.exe', 'image')).status, 400);
    assert.equal((await call('GET', upImg.json.url)).status, 200);
    assert.equal((await call('POST', '/api/admin/upload-url', { jar: boss, body: { filename: 'a.mp3' } })).json.local, true);
    assert.equal((await call('POST', '/api/admin/upload-url', { jar: boss, body: { filename: 'a.sh' } })).status, 400);
    assert.equal((await call('DELETE', '/api/admin/materials/' + rid, { jar: boss })).status, 200);
    ok('admin-made tests: reading/listening/writing, grading, premium lock, drafts, image + audio uploads');
    // --- access rules: free / locked + plan for every pack and test (admin panel -> Access)
    {
      const vm = require('vm');
      // accounts are created straight in the store (sign-up is rate limited per address, earlier tests used it up) and then log in for real
      const mk = async (name, email) => {
        const { salt, hash } = handler.hashPassword('Tr1cky-pass-77');
        const row = await handler.store.insertUser({ id: crypto.randomUUID(), name, email, role: 'user', plan: 'Free', premiumActive: false, premiumExpiresAt: null, passwordHash: hash, passwordSalt: salt, emailVerified: true, createdAt: new Date().toISOString() });
        const j = jar(); const lr = await call('POST', '/api/auth/login', { body: { email, password: 'Tr1cky-pass-77' }, jar: j }); assert.equal(lr.status, 200, 'login ' + email);
        return { j, id: row.id };
      };
      const stdU = await mk('Stan', 'stan@example.com'), maxU = await mk('Maxi', 'maxi@example.com'), nobody = await mk('Nora', 'nora@example.com');
      await call('POST', `/api/admin/users/${stdU.id}/premium`, { body: { plan: 'Standard', days: 30 }, jar: boss });
      await call('POST', `/api/admin/users/${maxU.id}/premium`, { body: { plan: 'Max', days: 30 }, jar: boss });
      assert.equal((await call('GET', '/api/premium/status', { jar: stdU.j })).json.level, 1);
      assert.equal((await call('GET', '/api/premium/status', { jar: maxU.j })).json.level, 2);
      assert.equal((await call('GET', '/api/premium/status', { jar: nobody.j })).json.level, 0);
      assert.equal((await call('GET', '/api/access')).json.level, 0, 'guest level 0');
      ok('plan levels: Free 0, Standard 1, Max 2');

      // defaults: every full test is locked for Free, open to any paid plan
      const page = '/full-tests/reading/test-5.html';
      assert.equal((await call('GET', page, { jar: nobody.j })).status, 302);
      assert.equal((await call('GET', page, { jar: stdU.j })).status, 200);
      assert.equal((await call('GET', page, { jar: maxU.j })).status, 200);

      // admin only
      assert.equal((await call('GET', '/api/admin/access', { jar: stdU.j })).status, 403);
      assert.equal((await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/pack-1/test-5', mode: 'free' }] }, jar: stdU.j })).status, 403);
      let r = await call('GET', '/api/admin/access', { jar: boss }); assert.equal(r.status, 200);
      const reading = r.json.skills.find((x) => x.skill === 'reading'); const pack1 = reading.packs.find((p) => p.slug === 'pack-1');
      assert.ok(pack1 && pack1.tests.length === 2 && pack1.tests[0].key === 'test:reading/pack-1/test-5', 'catalog keys');
      assert.equal(pack1.rule.mode, 'default');
      // bad input
      assert.equal((await call('POST', '/api/admin/access', { body: { changes: [{ key: '../etc', mode: 'free' }] }, jar: boss })).status, 400);
      assert.equal((await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/pack-1/test-5', mode: 'vip' }] }, jar: boss })).status, 400);
      assert.equal((await call('POST', '/api/admin/access', { body: { changes: [] }, jar: boss })).status, 400);

      // Max only for ONE test: Standard is sent to the Price page, Max still gets in
      r = await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/pack-1/test-5', mode: 'max' }] }, jar: boss }); assert.equal(r.status, 200);
      let x = await call('GET', page, { jar: stdU.j }); assert.equal(x.status, 302); assert.ok(/^\/Price\?premium=required&plan=max/.test(x.headers.get('location')), x.headers.get('location'));
      assert.equal((await call('GET', page, { jar: maxU.j })).status, 200);
      assert.equal((await call('GET', '/full-tests/reading/test-6.html', { jar: stdU.j })).status, 200, 'the other test of the pack is untouched');
      let chk = (await call('GET', '/api/access/check?path=' + encodeURIComponent('/full-tests/reading/test-5'), { jar: stdU.j })).json;
      assert.equal(chk.allowed, false); assert.equal(chk.plan, 'max'); assert.ok(chk.price.includes('plan=max'));
      assert.equal((await call('GET', '/api/access/check?path=' + encodeURIComponent('/full-tests/reading/test-5'), { jar: maxU.j })).json.allowed, true);
      // ?page= (what access-gate.js and middleware.js send), and the query Vercel builds: its rewrite adds path=access/check first
      assert.equal((await call('GET', '/api/access/check?page=' + encodeURIComponent('/full-tests/reading/test-5'), { jar: stdU.j })).json.allowed, false);
      assert.equal((await call('GET', '/api/access/check?path=access%2Fcheck&path=' + encodeURIComponent('/full-tests/reading/test-5'), { jar: stdU.j })).json.allowed, false);
      assert.equal((await call('GET', '/api/access/check?page=' + encodeURIComponent('/premium-audio/a.mp3'))).json.allowed, false, 'premium audio needs a plan');
      ok('one test can be made Max-only (Standard -> Price page, Max still opens it)');

      // a whole pack: Free for everybody, then Max, then back to default; a test setting wins over its pack
      r = await call('POST', '/api/admin/access', { body: { changes: [{ key: 'pack:reading/pack-1', mode: 'free' }, { key: 'test:reading/pack-1/test-5', mode: 'default' }] }, jar: boss });
      assert.equal((await call('GET', page, { jar: nobody.j })).status, 200, 'free pack: tests inherit it');
      assert.equal((await call('GET', '/full-tests/reading/test-6.html')).status, 200, 'free for guests too');
      assert.equal((await call('GET', '/api/access')).json.rules['pack:reading/pack-1'].locked, false);
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'pack:reading/pack-1', mode: 'max' }, { key: 'test:reading/pack-1/test-6', mode: 'free' }] }, jar: boss });
      assert.equal((await call('GET', page, { jar: stdU.j })).status, 302, 'locked pack: Max only');
      assert.equal((await call('GET', '/full-tests/reading/test-6.html', { jar: nobody.j })).status, 200, 'a free test inside a locked pack');
      r = await call('GET', '/api/admin/access', { jar: boss });
      const p1 = r.json.skills[0].packs.find((p) => p.slug === 'pack-1');
      assert.equal(p1.rule.mode, 'max'); assert.equal(p1.tests[0].rule.locked, true); assert.equal(p1.tests[0].rule.plan, 'max'); assert.equal(p1.tests[1].rule.mode, 'free');
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'pack:reading/pack-1', mode: 'default' }, { key: 'test:reading/pack-1/test-6', mode: 'default' }] }, jar: boss });
      assert.equal((await call('GET', page, { jar: nobody.j })).status, 302, 'back to the default lock');
      assert.equal((await call('GET', page, { jar: stdU.j })).status, 200);
      // a practice page locked here is left out of the sitemap (Google would only be sent to the Price page)
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/practice-cards/test-20', mode: 'max' }] }, jar: boss });
      let sm = (await call('GET', '/sitemap.xml')).text; assert.ok(!sm.includes(require('../test-links').publicHref('/pessages/test-20') + '<') && sm.includes(require('../test-links').publicHref('/pessages/test-21') + '<'), 'locked practice page not in the sitemap');
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/practice-cards/test-20', mode: 'default' }] }, jar: boss });
      sm = (await call('GET', '/sitemap.xml')).text; assert.ok(sm.includes(require('../test-links').publicHref('/pessages/test-20') + '<'), 'free again: back in the sitemap');
      ok('packs: free / Max / default, inheritance, a test setting beats its pack');

      // tests made in the admin panel follow the same rules (and the old premium flag stays in step)
      r = await call('POST', '/api/admin/materials', { body: { type: 'reading', title: 'Made in admin', pack: 'Pack 1', premium: false, data: { passage: 'Text', questions: [{ type: 'short', text: 'Q?', answer: 'a' }] } }, jar: boss });
      assert.equal(r.status, 201); const mid = r.json.item.id;
      assert.equal((await call('GET', '/api/materials/' + mid, { jar: nobody.j })).status, 200, 'free material');
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'mat:' + mid, mode: 'max' }] }, jar: boss });
      assert.equal((await call('GET', '/api/materials/' + mid, { jar: stdU.j })).status, 403);
      assert.equal((await call('GET', '/api/materials/' + mid, { jar: maxU.j })).status, 200);
      assert.equal((await call('GET', '/api/materials/' + mid)).status, 401);
      let list = (await call('GET', '/api/materials?type=reading', { jar: stdU.j })).json.items.find((i) => i.id === mid); assert.equal(list.locked, true); assert.equal(list.plan, 'max');
      assert.equal((await call('GET', '/api/admin/materials/' + mid, { jar: boss })).json.item.premium, true, 'premium flag follows');
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'pack:reading/pack-1', mode: 'max' }, { key: 'mat:' + mid, mode: 'default' }] }, jar: boss });
      ok('admin-made tests: Free / Standard / Max, pack setting inherited');
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'pack:reading/pack-1', mode: 'default' }] }, jar: boss });
      await call('DELETE', '/api/admin/materials/' + mid, { jar: boss });
      assert.ok((await call('GET', '/api/admin/audit', { jar: boss })).json.entries.some((e) => e.action === 'access.set'), 'audited');

      // Ultra + the cards of the practice pages (Reading passages, Listening sections, Writing tasks, Speaking topics)
      const ultraU = await mk('Ulla', 'ulla@example.com');
      await call('POST', `/api/admin/users/${ultraU.id}/premium`, { body: { plan: 'Ultra', days: 30 }, jar: boss });
      assert.equal((await call('GET', '/api/premium/status', { jar: ultraU.j })).json.level, 3, 'Ultra = level 3');
      assert.equal((await call('GET', '/api/premium/status', { jar: maxU.j })).json.level, 2);
      const av = (await call('GET', '/api/admin/access', { jar: boss })).json;
      assert.deepEqual(av.plans, ['standard', 'max', 'ultra']);
      const counts = Object.fromEntries(av.skills.map((x) => [x.skill, (x.packs.find((p) => p.practice) || { tests: [] }).tests.length]));
      delete counts.article; assert.deepEqual(counts, { reading: 21, listening: 4, writing: 12, speaking: 18 }, 'all practice cards are listed');
      assert.equal((await call('GET', '/pessages/test-1.html')).status, 200, 'free by default');
      assert.equal((await call('GET', '/pessages/test-1 explanations.html')).status, 200, 'explanations untouched');
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/practice-cards/test-1', mode: 'ultra' }] }, jar: boss });
      x = await call('GET', '/pessages/test-1.html', { jar: maxU.j }); assert.equal(x.status, 302); assert.ok(x.headers.get('location').includes('plan=ultra'));
      assert.equal((await call('GET', '/pessages/test-1.html', { jar: ultraU.j })).status, 200);
      assert.equal((await call('GET', '/pessages/test-2.html')).status, 200, 'other card untouched');
      assert.equal((await call('GET', '/api/access/check?path=' + encodeURIComponent('/pessages/test-1'), { jar: stdU.j })).json.allowed, false);
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:listening/practice-cards/test-3', mode: 'standard' }] }, jar: boss });
      assert.equal((await call('GET', '/sections/test-3.html', { jar: nobody.j })).status, 302);
      assert.equal((await call('GET', '/sections/test-3.html', { jar: stdU.j })).status, 200);
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/practice-cards/test-1', mode: 'default' }, { key: 'test:listening/practice-cards/test-3', mode: 'default' }] }, jar: boss });
      assert.equal((await call('GET', '/sections/test-3.html')).status, 200);
      ok('Ultra plan + practice cards (Reading/Listening pages are enforced, Writing/Speaking listed)');

      // the keys the browser builds (access.js) are the keys the server knows
      const ctx = { window: {} }; vm.createContext(ctx);
      vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'assets/js/access.js'), 'utf8'), ctx);
      vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'assets/js/full-tests-data.js'), 'utf8'), ctx);
      const D = ctx.window.IELTSX_FULL_TESTS; const adminView = (await call('GET', '/api/admin/access', { jar: boss })).json; let checked = 0;
      for (const sk of adminView.skills) for (const pk of sk.packs.filter((p) => !p.extra && !p.practice)) {
        const cp = D.packs[sk.skill].find((p) => p.slug === pk.slug);
        const tests = cp.tests.map((t, i) => Object.assign({}, t, { _i: i })).sort((a, b) => ((a.number || 0) - (b.number || 0)) || (a._i - b._i));
        const pack = ctx.window.IELTSXAccess.assignKeys(sk.skill, { slug: cp.slug, tests });
        assert.equal(pack.key, pk.key);
        assert.deepEqual(tests.map((t) => t.key), pk.tests.filter((t) => !t.material).map((t) => t.key), sk.skill + '/' + pk.slug); checked += tests.length + 1;
      }
      assert.ok(checked > 20); ok('browser keys = server keys (' + checked + ' packs and tests)');
    }
    // --- access rules: free / locked + plan for every pack and test (admin panel -> Access)
    {
      const vm = require('vm');
      // accounts are created straight in the store (sign-up is rate limited per address, earlier tests used it up) and then log in for real
      const mk = async (name, email) => {
        const { salt, hash } = handler.hashPassword('Tr1cky-pass-77');
        const row = await handler.store.insertUser({ id: crypto.randomUUID(), name, email, role: 'user', plan: 'Free', premiumActive: false, premiumExpiresAt: null, passwordHash: hash, passwordSalt: salt, emailVerified: true, createdAt: new Date().toISOString() });
        const j = jar(); const lr = await call('POST', '/api/auth/login', { body: { email, password: 'Tr1cky-pass-77' }, jar: j }); assert.equal(lr.status, 200, 'login ' + email);
        return { j, id: row.id };
      };
      const stdU = await mk('Stan', 'stan@example.com'), maxU = await mk('Maxi', 'maxi@example.com'), nobody = await mk('Nora', 'nora@example.com');
      await call('POST', `/api/admin/users/${stdU.id}/premium`, { body: { plan: 'Standard', days: 30 }, jar: boss });
      await call('POST', `/api/admin/users/${maxU.id}/premium`, { body: { plan: 'Max', days: 30 }, jar: boss });
      assert.equal((await call('GET', '/api/premium/status', { jar: stdU.j })).json.level, 1);
      assert.equal((await call('GET', '/api/premium/status', { jar: maxU.j })).json.level, 2);
      assert.equal((await call('GET', '/api/premium/status', { jar: nobody.j })).json.level, 0);
      assert.equal((await call('GET', '/api/access')).json.level, 0, 'guest level 0');
      ok('plan levels: Free 0, Standard 1, Max 2');

      // defaults: every full test is locked for Free, open to any paid plan
      const page = '/full-tests/reading/test-5.html';
      assert.equal((await call('GET', page, { jar: nobody.j })).status, 302);
      assert.equal((await call('GET', page, { jar: stdU.j })).status, 200);
      assert.equal((await call('GET', page, { jar: maxU.j })).status, 200);

      // admin only
      assert.equal((await call('GET', '/api/admin/access', { jar: stdU.j })).status, 403);
      assert.equal((await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/pack-1/test-5', mode: 'free' }] }, jar: stdU.j })).status, 403);
      let r = await call('GET', '/api/admin/access', { jar: boss }); assert.equal(r.status, 200);
      const reading = r.json.skills.find((x) => x.skill === 'reading'); const pack1 = reading.packs.find((p) => p.slug === 'pack-1');
      assert.ok(pack1 && pack1.tests.length === 2 && pack1.tests[0].key === 'test:reading/pack-1/test-5', 'catalog keys');
      assert.equal(pack1.rule.mode, 'default');
      // bad input
      assert.equal((await call('POST', '/api/admin/access', { body: { changes: [{ key: '../etc', mode: 'free' }] }, jar: boss })).status, 400);
      assert.equal((await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/pack-1/test-5', mode: 'vip' }] }, jar: boss })).status, 400);
      assert.equal((await call('POST', '/api/admin/access', { body: { changes: [] }, jar: boss })).status, 400);

      // Max only for ONE test: Standard is sent to the Price page, Max still gets in
      r = await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/pack-1/test-5', mode: 'max' }] }, jar: boss }); assert.equal(r.status, 200);
      let x = await call('GET', page, { jar: stdU.j }); assert.equal(x.status, 302); assert.ok(/^\/Price\?premium=required&plan=max/.test(x.headers.get('location')), x.headers.get('location'));
      assert.equal((await call('GET', page, { jar: maxU.j })).status, 200);
      assert.equal((await call('GET', '/full-tests/reading/test-6.html', { jar: stdU.j })).status, 200, 'the other test of the pack is untouched');
      let chk = (await call('GET', '/api/access/check?path=' + encodeURIComponent('/full-tests/reading/test-5'), { jar: stdU.j })).json;
      assert.equal(chk.allowed, false); assert.equal(chk.plan, 'max'); assert.ok(chk.price.includes('plan=max'));
      assert.equal((await call('GET', '/api/access/check?path=' + encodeURIComponent('/full-tests/reading/test-5'), { jar: maxU.j })).json.allowed, true);
      // ?page= (what access-gate.js and middleware.js send), and the query Vercel builds: its rewrite adds path=access/check first
      assert.equal((await call('GET', '/api/access/check?page=' + encodeURIComponent('/full-tests/reading/test-5'), { jar: stdU.j })).json.allowed, false);
      assert.equal((await call('GET', '/api/access/check?path=access%2Fcheck&path=' + encodeURIComponent('/full-tests/reading/test-5'), { jar: stdU.j })).json.allowed, false);
      assert.equal((await call('GET', '/api/access/check?page=' + encodeURIComponent('/premium-audio/a.mp3'))).json.allowed, false, 'premium audio needs a plan');
      ok('one test can be made Max-only (Standard -> Price page, Max still opens it)');

      // a whole pack: Free for everybody, then Max, then back to default; a test setting wins over its pack
      r = await call('POST', '/api/admin/access', { body: { changes: [{ key: 'pack:reading/pack-1', mode: 'free' }, { key: 'test:reading/pack-1/test-5', mode: 'default' }] }, jar: boss });
      assert.equal((await call('GET', page, { jar: nobody.j })).status, 200, 'free pack: tests inherit it');
      assert.equal((await call('GET', '/full-tests/reading/test-6.html')).status, 200, 'free for guests too');
      assert.equal((await call('GET', '/api/access')).json.rules['pack:reading/pack-1'].locked, false);
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'pack:reading/pack-1', mode: 'max' }, { key: 'test:reading/pack-1/test-6', mode: 'free' }] }, jar: boss });
      assert.equal((await call('GET', page, { jar: stdU.j })).status, 302, 'locked pack: Max only');
      assert.equal((await call('GET', '/full-tests/reading/test-6.html', { jar: nobody.j })).status, 200, 'a free test inside a locked pack');
      r = await call('GET', '/api/admin/access', { jar: boss });
      const p1 = r.json.skills[0].packs.find((p) => p.slug === 'pack-1');
      assert.equal(p1.rule.mode, 'max'); assert.equal(p1.tests[0].rule.locked, true); assert.equal(p1.tests[0].rule.plan, 'max'); assert.equal(p1.tests[1].rule.mode, 'free');
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'pack:reading/pack-1', mode: 'default' }, { key: 'test:reading/pack-1/test-6', mode: 'default' }] }, jar: boss });
      assert.equal((await call('GET', page, { jar: nobody.j })).status, 302, 'back to the default lock');
      assert.equal((await call('GET', page, { jar: stdU.j })).status, 200);
      // a practice page locked here is left out of the sitemap (Google would only be sent to the Price page)
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/practice-cards/test-20', mode: 'max' }] }, jar: boss });
      let sm = (await call('GET', '/sitemap.xml')).text; assert.ok(!sm.includes(require('../test-links').publicHref('/pessages/test-20') + '<') && sm.includes(require('../test-links').publicHref('/pessages/test-21') + '<'), 'locked practice page not in the sitemap');
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/practice-cards/test-20', mode: 'default' }] }, jar: boss });
      sm = (await call('GET', '/sitemap.xml')).text; assert.ok(sm.includes(require('../test-links').publicHref('/pessages/test-20') + '<'), 'free again: back in the sitemap');
      ok('packs: free / Max / default, inheritance, a test setting beats its pack');

      // tests made in the admin panel follow the same rules (and the old premium flag stays in step)
      r = await call('POST', '/api/admin/materials', { body: { type: 'reading', title: 'Made in admin', pack: 'Pack 1', premium: false, data: { passage: 'Text', questions: [{ type: 'short', text: 'Q?', answer: 'a' }] } }, jar: boss });
      assert.equal(r.status, 201); const mid = r.json.item.id;
      assert.equal((await call('GET', '/api/materials/' + mid, { jar: nobody.j })).status, 200, 'free material');
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'mat:' + mid, mode: 'max' }] }, jar: boss });
      assert.equal((await call('GET', '/api/materials/' + mid, { jar: stdU.j })).status, 403);
      assert.equal((await call('GET', '/api/materials/' + mid, { jar: maxU.j })).status, 200);
      assert.equal((await call('GET', '/api/materials/' + mid)).status, 401);
      let list = (await call('GET', '/api/materials?type=reading', { jar: stdU.j })).json.items.find((i) => i.id === mid); assert.equal(list.locked, true); assert.equal(list.plan, 'max');
      assert.equal((await call('GET', '/api/admin/materials/' + mid, { jar: boss })).json.item.premium, true, 'premium flag follows');
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'pack:reading/pack-1', mode: 'max' }, { key: 'mat:' + mid, mode: 'default' }] }, jar: boss });
      ok('admin-made tests: Free / Standard / Max, pack setting inherited');
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'pack:reading/pack-1', mode: 'default' }] }, jar: boss });
      await call('DELETE', '/api/admin/materials/' + mid, { jar: boss });
      assert.ok((await call('GET', '/api/admin/audit', { jar: boss })).json.entries.some((e) => e.action === 'access.set'), 'audited');

      // Ultra + the cards of the practice pages (Reading passages, Listening sections, Writing tasks, Speaking topics)
      const ultraU = await mk('Ulla', 'ulla@example.com');
      await call('POST', `/api/admin/users/${ultraU.id}/premium`, { body: { plan: 'Ultra', days: 30 }, jar: boss });
      assert.equal((await call('GET', '/api/premium/status', { jar: ultraU.j })).json.level, 3, 'Ultra = level 3');
      assert.equal((await call('GET', '/api/premium/status', { jar: maxU.j })).json.level, 2);
      const av = (await call('GET', '/api/admin/access', { jar: boss })).json;
      assert.deepEqual(av.plans, ['standard', 'max', 'ultra']);
      const counts = Object.fromEntries(av.skills.map((x) => [x.skill, (x.packs.find((p) => p.practice) || { tests: [] }).tests.length]));
      delete counts.article; assert.deepEqual(counts, { reading: 21, listening: 4, writing: 12, speaking: 18 }, 'all practice cards are listed');
      assert.equal((await call('GET', '/pessages/test-1.html')).status, 200, 'free by default');
      assert.equal((await call('GET', '/pessages/test-1 explanations.html')).status, 200, 'explanations untouched');
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/practice-cards/test-1', mode: 'ultra' }] }, jar: boss });
      x = await call('GET', '/pessages/test-1.html', { jar: maxU.j }); assert.equal(x.status, 302); assert.ok(x.headers.get('location').includes('plan=ultra'));
      assert.equal((await call('GET', '/pessages/test-1.html', { jar: ultraU.j })).status, 200);
      assert.equal((await call('GET', '/pessages/test-2.html')).status, 200, 'other card untouched');
      assert.equal((await call('GET', '/api/access/check?path=' + encodeURIComponent('/pessages/test-1'), { jar: stdU.j })).json.allowed, false);
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:listening/practice-cards/test-3', mode: 'standard' }] }, jar: boss });
      assert.equal((await call('GET', '/sections/test-3.html', { jar: nobody.j })).status, 302);
      assert.equal((await call('GET', '/sections/test-3.html', { jar: stdU.j })).status, 200);
      await call('POST', '/api/admin/access', { body: { changes: [{ key: 'test:reading/practice-cards/test-1', mode: 'default' }, { key: 'test:listening/practice-cards/test-3', mode: 'default' }] }, jar: boss });
      assert.equal((await call('GET', '/sections/test-3.html')).status, 200);
      ok('Ultra plan + practice cards (Reading/Listening pages are enforced, Writing/Speaking listed)');

      // the keys the browser builds (access.js) are the keys the server knows
      const ctx = { window: {} }; vm.createContext(ctx);
      vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'assets/js/access.js'), 'utf8'), ctx);
      vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'assets/js/full-tests-data.js'), 'utf8'), ctx);
      const D = ctx.window.IELTSX_FULL_TESTS; const adminView = (await call('GET', '/api/admin/access', { jar: boss })).json; let checked = 0;
      for (const sk of adminView.skills) for (const pk of sk.packs.filter((p) => !p.extra && !p.practice)) {
        const cp = D.packs[sk.skill].find((p) => p.slug === pk.slug);
        const tests = cp.tests.map((t, i) => Object.assign({}, t, { _i: i })).sort((a, b) => ((a.number || 0) - (b.number || 0)) || (a._i - b._i));
        const pack = ctx.window.IELTSXAccess.assignKeys(sk.skill, { slug: cp.slug, tests });
        assert.equal(pack.key, pk.key);
        assert.deepEqual(tests.map((t) => t.key), pk.tests.filter((t) => !t.material).map((t) => t.key), sk.skill + '/' + pk.slug); checked += tests.length + 1;
      }
      assert.ok(checked > 20); ok('browser keys = server keys (' + checked + ' packs and tests)');
    }
    // --- Part practice / Full tests for all four skills, and built-in packs changed from the admin panel
    {
      const mk = async (type, mode, data, pack) => (await call('POST', '/api/admin/materials', { jar: boss, body: { type, title: type + ' ' + mode + ' mode test', pack: pack || '', data: { mode, ...data } } })).json.item;
      const lp = await mk('listening', 'part', { audioUrl: 'https://example.com/a.mp3', questions: [{ type: 'gap', prompt: 'Name ____', answer: 'Tom' }] });
      const lf = await mk('listening', 'full', { audioUrl: 'https://example.com/full.mp3', transcript: 'PART 1\nA: My name is Tom\nPART 2\nB: Mill Street', questions: [
        { type: 'gap', passage: 2, gi: 1, prompt: 'Street ____', answer: 'Mill' }, { type: 'gap', passage: 1, gi: 0, prompt: 'Name ____', answer: 'Tom' }] }, 'Pack 5');
      const wf = await mk('writing', 'full', { tasks: [{ prompt: 'Task one' }, { prompt: 'Task two', kind: 'task2' }] }, 'Pack 5');
      const sf = await mk('speaking', 'full', { parts: [{ title: 'Part 1', questions: ['Do you work?'] }, { title: 'Part 2', prompt: 'Describe a book' }] }, 'Jan-August');
      const sp = await mk('speaking', 'part', { parts: [{ title: 'Part 2', prompt: 'Describe a city' }] });
      assert.equal(lp.data.mode, 'part'); assert.ok(lp.data.no > 0, 'a section gets its /sections/test-N number');
      assert.equal(lf.data.mode, 'full'); assert.equal(lf.data.no, 0, 'a full paper is not a section'); assert.equal(lf.data.questions[0].passage, 2, 'Part 4 / 2 kept');
      const ids = (r) => r.json.items.map((x) => x.id);
      assert.ok(ids(await call('GET', '/api/materials?type=listening&mode=full')).includes(lf.id) && !ids(await call('GET', '/api/materials?type=listening&mode=full')).includes(lp.id));
      assert.ok(ids(await call('GET', '/api/materials?type=listening&mode=part')).includes(lp.id) && !ids(await call('GET', '/api/materials?type=listening&mode=part')).includes(lf.id));
      assert.ok(ids(await call('GET', '/api/materials?type=speaking&mode=full')).includes(sf.id) && ids(await call('GET', '/api/materials?type=speaking&mode=part')).includes(sp.id));
      assert.ok(ids(await call('GET', '/api/materials?type=writing&mode=full')).includes(wf.id));
      const fl = (await call('GET', '/api/materials?type=listening&mode=full')).json.items.find((x) => x.id === lf.id);
      assert.equal(fl.href, '/exam/listening/' + lf.id); assert.equal((await call('GET', '/api/materials?type=speaking')).json.items.find((x) => x.id === sf.id).href, '/test?id=' + sf.id);
      const page = await call('GET', fl.href, { jar: boss }); assert.equal(page.status, 200);
      assert.ok(page.text.includes('"label":"Full test"') && page.text.indexOf('"partHead":"Part 1"') < page.text.indexOf('"partHead":"Part 2"'), 'parts in order, each with its heading');
      assert.ok(/"from":1,"to":2/.test(page.text), 'a full paper is numbered from 1');
      assert.ok(page.text.includes('"finishUrl":"/full/listening"'), 'Finish goes back to the Full Listening page');
      assert.ok((await call('GET', lp.href || '/sections/test-' + lp.data.no, { jar: boss })).text.includes('"finishUrl":"/practice/sections"'), 'Finish of a section goes back to the practice page');
      for (const f of ['pdf.min.js', 'pdf.worker.min.js']) { const r = await call('GET', '/assets/js/vendor/pdfjs/' + f); assert.equal(r.status, 200, f); assert.ok(/javascript/.test(r.headers.get('content-type') || ''), f + ' type'); }
      for (const s of ['reading', 'listening', 'writing', 'speaking']) for (const m of ['part', 'full']) { const r = await call('GET', `/assets/samples/${s}-${m}.pdf`); assert.equal(r.status, 200, s + '-' + m); assert.ok(r.text.startsWith('%PDF-'), s + '-' + m + ' is a PDF'); }
      // a locked article names its plan; the old saved article pages are gone
      const art = (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'article', title: 'Max article', premium: true, data: { lead: 'x', body: 'y' } } })).json.item;
      await call('POST', '/api/admin/access', { jar: boss, body: { changes: [{ key: 'mat:' + art.id, mode: 'max' }] } });
      const artPub = (await call('GET', '/api/materials?type=article')).json.items.find((x) => x.id === art.id);
      assert.ok(artPub.locked && artPub.plan === 'max', 'the list says it is a Max article');
      assert.equal((await call('GET', '/api/materials/' + art.id)).status, 401);
      assert.equal((await call('GET', '/collections/article-1')).status, 404);
      await call('DELETE', '/api/admin/materials/' + art.id, { jar: boss });
      // Part -> Full: the same test moves to the other list (a section number is dropped)
      const moved = (await call('PATCH', '/api/admin/materials/' + lp.id, { jar: boss, body: { data: { ...lp.data, mode: 'full' } } })).json.item;
      assert.equal(moved.data.mode, 'full'); assert.equal(moved.data.no, 0);
      // a built-in pack: renamed, put first, then hidden (an override with the same slug)
      const ov = await call('POST', '/api/admin/packs', { jar: boss, body: { skill: 'listening', slug: 'pack-6', title: 'Pack 6 · New name', order: 1, group: 'Recent Exams' } });
      assert.equal(ov.status, 201); assert.equal(ov.json.pack.slug, 'pack-6', 'the built-in address is kept');
      let view = (await call('GET', '/api/admin/access', { jar: boss })).json.skills.find((s) => s.skill === 'listening');
      const p6 = view.packs.find((p) => p.key === 'pack:listening/pack-6'); assert.equal(p6.title, 'Pack 6 · New name'); assert.equal(p6.order, 1); assert.ok(p6.builtIn && p6.adminId);
      assert.ok(view.packs.find((p) => p.key === 'pack:listening/pack-5').tests.some((t) => t.id === lf.id && t.mode === 'full'));
      await call('PATCH', '/api/admin/packs/' + ov.json.pack.id, { jar: boss, body: { published: false } });
      const pub = (await call('GET', '/api/packs?skill=listening')).json.packs.find((x) => x.slug === 'pack-6');
      assert.ok(pub && pub.hidden && !pub.title, 'a hidden pack is only named');
      assert.equal((await call('DELETE', '/api/admin/packs/' + ov.json.pack.id, { jar: boss })).status, 200);
      for (const m of [lp, lf, wf, sf, sp]) await call('DELETE', '/api/admin/materials/' + m.id, { jar: boss });
      ok('Part / Full tests for Reading, Listening, Writing, Speaking + built-in packs managed from the admin panel');
    }
    // --- Pre-test: up to 49 questions numbered from 1; one band table and one way of comparing answers everywhere
    {
      const vm2 = require('vm');
      const tf = (n) => Array.from({ length: n }, (_, i) => ({ type: 'tfng', gi: 0, group: 'TFNG', prompt: 'Statement ' + (i + 1), answer: 'TRUE' }));
      const mkP = (type, pack, questions, extra) => call('POST', '/api/admin/materials', { jar: boss, body: { type, title: type + ' ' + pack, pack, data: { mode: 'part', passage: 'A passage.', audioUrl: 'https://example.com/a.mp3', questions, ...(extra || {}) } } });
      assert.equal((await mkP('reading', 'Pre-test', tf(50))).status, 400, 'more than 49');
      const rp = await mkP('reading', 'pre test', tf(49), { passageLabel: 'Passage 2' }); assert.equal(rp.status, 201, rp.text); assert.equal(rp.json.item.pack, 'Pre-test', 'one spelling of the pack');
      const page = await call('GET', '/exam/reading/' + rp.json.item.id, { jar: boss }); assert.equal(page.status, 200);
      assert.ok(/const QTOTAL = 49;/.test(page.text) && /const PONLY = 1;/.test(page.text) && /"id": 49,/.test(page.text) && /"id": 1,/.test(page.text), 'numbered 1-49 whatever the passage tag says');
      const lp = await mkP('listening', 'Pre-test', Array.from({ length: 49 }, (_, i) => ({ type: 'gap', gi: 0, prompt: 'Gap ____', answer: 'w' + i })), { sectionLabel: 'Section 3' });
      const lpage = await call('GET', '/exam/listening/' + lp.json.item.id, { jar: boss }); assert.ok(/"from":1,"to":49/.test(lpage.text) && /"label":"Pre-test"/.test(lpage.text));
      assert.equal((await call('PATCH', '/api/admin/materials/' + rp.json.item.id, { jar: boss, body: { data: { mode: 'part', passage: 'A passage.', questions: tf(50) } } })).status, 400);
      const other = await mkP('reading', 'Starter Pack', tf(50)); assert.equal(other.status, 201, 'other packs keep their limit');
      assert.equal((await call('PATCH', '/api/admin/materials/' + other.json.item.id, { jar: boss, body: { pack: 'PreTest' } })).status, 400, 'moving a long test into the pack is refused too');
      // the engines: every question is marked, the official tables, answers compared loosely
      const engine = (file) => {
        const src = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
        const grab = (name) => { const i = src.indexOf('function ' + name + '('); assert.ok(i >= 0, file + ': ' + name); let d = 0, j = src.indexOf('{', i); for (let k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}') { d--; if (!d) return src.slice(i, k + 1); } } return ''; };
        const box = { QTOTAL: 40 }; vm2.runInNewContext([grab('normAnswer'), grab('answerVariants'), grab('checkAnswerMatch'), grab('bandFor')].join('\n') + ';this.check=checkAnswerMatch;this.band=bandFor;', box);
        return box;
      };
      for (const file of ['reading.js', 'full-mock/js/reading.js', 'listening/js/listening.js', 'listening/js/exam-app.js', 'full-mock/js/listening.js']) {
        const e = engine(file); const isL = /listening/.test(file);
        assert.deepEqual([40, 37, 33, 32, 30, 27, 26, 19, 18, 15, 13, 10, 4, 0].map((n) => e.band(n)), isL ? [9, 8.5, 7.5, 7.5, 7, 6.5, 6.5, 5.5, 5.5, 4.5, 4.5, 4, 2.5, 0] : [9, 8.5, 7.5, 7, 7, 6.5, 6, 5.5, 5, 5, 4.5, 4, 2.5, 0], file);
        for (const [g, c, want] of [[' Colour ', 'colour|color', true], ['color', 'colour | color', true], ['the river', '(the) river', true], ['river', '(the) river', true], ['well known', 'well-known', true], ['O’Brien.', "O'Brien", true], ['rivers', '(the) river', false], ['', 'x', false], ['NOT  GIVEN', 'NOT GIVEN', true]]) assert.equal(e.check(g, c), want, file + ': ' + g + ' / ' + c);
      }
      assert.ok(/for \(const i of allIds\)/.test(fs.readFileSync(path.join(__dirname, '../reading.js'), 'utf8')), 'not only the first 40');
      for (const f of ['reading.js', 'listening/js/listening.js', 'listening/js/exam-app.js']) assert.ok(fs.readFileSync(path.join(__dirname, '..', f), 'utf8').includes('ieltsx:test-finished'), f + ' tells the account');
      const tc = fs.readFileSync(path.join(__dirname, '../assets/js/test-complete.js'), 'utf8'); assert.ok(/exam\\\/\(reading\|listening\)/.test(tc), 'tests at /exam/... are saved too');
      // the server: the same table when no band is sent; a missing band is not a band of 0
      const save = (b) => call('POST', '/api/results', { jar: boss, body: { section: 'Listening', pageLabel: 'x', scoreTotal: 40, ...b } });
      assert.equal((await save({ testKey: '/x/1', scoreCorrect: 32, band: null })).json.result.band, 7.5);
      assert.equal((await save({ testKey: '/x/2', scoreCorrect: 26 })).json.result.band, 6.5);
      assert.equal((await save({ testKey: '/x/3', scoreCorrect: 26, band: 7 })).json.result.band, 7, 'the band of the exam is kept');
      // answers on the server follow the same rule
      const g = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'reading', title: 'Grade rule', data: { mode: 'part', passage: 'A passage.', questions: [{ type: 'short', prompt: 'A', answer: '(the) river|stream' }, { type: 'short', prompt: 'B', answer: 'well-known' }, { type: 'short', prompt: 'C', answer: 'x' }] } } });
      const gr = await call('POST', '/api/materials/' + g.json.item.id + '/grade', { jar: boss, body: { answers: { q1: 'River', q2: 'well known', q3: 'y' } } }); assert.equal(gr.json.correct, 2, gr.text);
      for (const m of [rp, lp, other, g]) await call('DELETE', '/api/admin/materials/' + m.json.item.id, { jar: boss });
      // the built-in speaking topics are real tests: Part cards and Full tests in their packs
      const sp = (await call('GET', '/api/materials?type=speaking&mode=part')).json.items; const sf = (await call('GET', '/api/materials?type=speaking&mode=full')).json.items;
      assert.equal(sp.filter((x) => /^Topic \d+ - P[123]:/.test(x.title)).length, 18); assert.equal(sf.filter((x) => /^Topic \d+:/.test(x.title)).length, 6);
      const free = sp.find((x) => /^Topic 19 - P1/.test(x.title)); assert.ok(!free.locked && free.pack === 'Jan-August' && free.questionCount === 5 && free.types.length);
      assert.ok(sp.find((x) => /^Topic 24 - P1/.test(x.title)).locked, 'the others need a plan');
      const steps = require('../ai-examiner').questionsOf((await call('GET', '/api/materials/' + free.id)).json.item); assert.equal(steps.length, 5);
      // the built-in writing tests: 20 Task 1 cards, 20 Task 2 cards and a pack of 10 Full tests, every one with a model answer and every Task 1 with its picture
      const W = require('../writing-src'); assert.equal(new Set(W.LIST.map((x) => x.title)).size, W.LIST.length, 'no title twice'); const own = W.LIST.filter((x) => !x.report); const titles = new Set(own.map((x) => x.title)); assert.equal(titles.size, 50);
      const wp = (await call('GET', '/api/materials?type=writing&mode=part')).json.items.filter((x) => titles.has(x.title)); const wf = (await call('GET', '/api/materials?type=writing&mode=full')).json.items.filter((x) => x.pack === W.PACK);
      assert.deepEqual([wp.filter((x) => x.taskLabel === 'Task 1').length, wp.filter((x) => x.taskLabel === 'Task 2').length, wf.length], [20, 20, 10]);
      assert.deepEqual([wp.filter((x) => !x.locked).length, wf.filter((x) => !x.locked).length], [10, 1], 'the free ones');
      for (const x of own) for (const t of x.tasks) {
        const words = t.sample.split(/\s+/).length; assert.ok(words >= t.minWords && words <= t.minWords + 90, x.title + ': the model answer has ' + words + ' words');
        assert.ok(t.kind === 'task2' ? !t.imageUrl : fs.existsSync(path.join(__dirname, '..', t.imageUrl)), x.title + ': the picture');
      }
      // the exam reports: a pack of Full tests for every month with the day in the title, newest first, one of them free; every Task 1 with its own picture
      const reports = W.LIST.filter((x) => x.report); const allFull = (await call('GET', '/api/materials?type=writing&mode=full')).json.items; const SIZE = { 'Writing December 2026': 77, 'Writing November 2026': 101, 'Writing October 2026': 62, 'Writing September 2026': 13, 'Writing August 2026': 21, 'Writing July 2026': 39 }; assert.deepEqual(W.REPORT_PACKS, Object.keys(SIZE));
      for (const p of W.REPORT_PACKS) {
        const rf = allFull.filter((x) => x.pack === p); assert.equal(rf.length, SIZE[p], p); assert.equal(rf.filter((x) => !x.locked).length, 1, p);
        assert.deepEqual(rf.map((x) => x.title), reports.filter((x) => x.pack === p).map((x) => x.title), p + ': newest first');
        assert.ok(fs.readFileSync(path.join(__dirname, '..', 'assets/js/full-tests-data.js'), 'utf8').includes("title: '" + p + "'"), p + ': its card on the Full Tests page');
      }
      for (const x of reports) { const t1 = x.tasks.find((t) => t.kind === 'task1'); if (t1) assert.ok(/\.webp$/.test(t1.imageUrl) && fs.existsSync(path.join(__dirname, '..', t1.imageUrl)), x.title + ': the picture'); assert.ok(x.mode === 'part' || /^(\d+ )?(July|August|September|October|November|December) 2026 · /.test(x.title), x.title); }
      // 100 more reported tasks (tasks.js) are cards of the Writing Tasks page, in a pack by month; none of them is a task of a Full test
      const extra = reports.filter((x) => x.mode === 'part'); const cards = (await call('GET', '/api/materials?type=writing&mode=part')).json.items.filter((x) => /^Real exams, (April|May|June) 2026$/.test(x.pack)); assert.deepEqual([extra.length, cards.length, cards.filter((x) => x.taskLabel === 'Task 1').length], [100, 100, 50]);
      const promptsOf = (l) => new Set(l.flatMap((x) => x.tasks.map((t) => t.prompt.split('\n')[0]))); const known = promptsOf(W.LIST.filter((x) => !extra.includes(x))); assert.deepEqual([...promptsOf(extra)].filter((p) => known.has(p)), []); assert.ok(cards.every((x) => x.types.length === 1 && x.locked));
      // the speaking questions of the exam reports: packs of Full tests (one free in each) and Part cards
      const SR = require('../speaking-src/reports'); const SIZES = { 'Speaking December 2026': [9, 42], 'Speaking November 2026': [8, 20], 'Speaking October 2026': [8, 4], 'Speaking June–August 2026': [13, 8], 'Speaking May 2026': [5, 13], 'Speaking January–April 2026': [23, 10] };
      assert.deepEqual(SR.PACKS.map((p) => p.pack), Object.keys(SIZES)); const SL = require('../speaking-src/topics').LIST; assert.equal(new Set(SL.map((x) => x.key)).size, SL.length); assert.equal(new Set(SL.map((x) => x.title)).size, SL.length, 'no title twice');
      for (const [p, n] of Object.entries(SIZES)) {
        const f = sf.filter((x) => x.pack === p); assert.deepEqual([f.length, sp.filter((x) => x.pack === p).length], n, p); assert.equal(f.filter((x) => !x.locked).length, 1, p + ': one is free');
        assert.deepEqual(f.map((x) => x.title), SR.LIST.filter((x) => x.pack === p && x.mode === 'full').map((x) => x.title), p + ': newest first');
        assert.ok(fs.readFileSync(path.join(__dirname, '..', 'assets/js/full-tests-data.js'), 'utf8').includes("title: '" + p + "'"), p + ': its card on the Full Tests page');
      }
      for (const x of SR.LIST) assert.ok(x.parts.length === (x.mode === 'full' ? 3 : 1) && x.parts.every((q) => q.questions.length || /^Describe /.test(q.prompt)), x.title);
      const w1 = (await call('GET', '/api/materials/' + wf.find((x) => !x.locked).id)).json.item.data.tasks; assert.ok(w1.length === 2 && w1.every((t) => t.hasSample && t.sample === undefined), 'the model answer is not sent with the test');
      ok('Pre-test (49 questions from 1), the official band tables and one answer rule in every engine, built-in speaking topics and writing tests');
    }
    // --- AI Test Generator, against a local stand-in for the Gemini API (no real AI is called by the self-test)
    {
      const KEY = 'test-gemini-key-123';
      const PASSAGE = 'The first glass was made in Mesopotamia around 3500 BC. Glass blowing was discovered in the first century BC and made glass cheap. In 1959 Alastair Pilkington introduced the float process, which produces flat glass.';
      const fake = { mode: 'generate', calls: 0, deleted: [], seenKey: true, lastBody: null, delay: 0, models: [] };
      const reply = (res, status, obj, headers) => { res.writeHead(status, { 'content-type': 'application/json', ...(headers || {}) }); res.end(JSON.stringify(obj)); };
      const gen = (text, finishReason) => ({ candidates: [{ content: { parts: [{ text }] }, finishReason: finishReason || 'STOP' }] });
      const gemini = http.createServer((req, res) => {
        let body = ''; req.on('data', (c) => { body += c; }); req.on('end', async () => {
          if (req.url.startsWith('/upload/v1beta/files') && req.headers['x-goog-upload-command'] === 'start') return reply(res, 200, {}, { 'x-goog-upload-url': `http://127.0.0.1:${gemini.address().port}/upload-target` });
          if (req.url === '/upload-target') return reply(res, 200, { file: { name: 'files/abc123', uri: 'https://files.example/abc123', mimeType: 'audio/mp3', state: 'ACTIVE' } });
          if (req.method === 'DELETE') { fake.deleted.push(req.url); return reply(res, 200, {}); }
          if (req.headers['x-goog-api-key'] !== KEY) { fake.seenKey = false; return reply(res, 400, { error: { code: 400, message: 'API key not valid. Please pass a valid API key.', status: 'INVALID_ARGUMENT' } }); }
          fake.calls += 1; fake.lastBody = JSON.parse(body || '{}');
          const model = (/\/models\/([^:]+):generateContent/.exec(req.url) || [])[1] || ''; fake.models.push(model);
          if (fake.delay) await new Promise((ok) => setTimeout(ok, fake.delay));
          const m = fake.mode;
          if (m === 'fallback' && model === 'gemini-3.8-flash') return reply(res, 404, { error: { code: 404, message: 'models/gemini-3.8-flash is not found for API version v1beta', status: 'NOT_FOUND' } });
          if (m === 'thinking400' && fake.lastBody.generationConfig.thinkingConfig) return reply(res, 400, { error: { code: 400, message: 'Invalid JSON payload received. Unknown name "thinkingLevel" at \'generation_config.thinking_config\'', status: 'INVALID_ARGUMENT' } });
          if (m === 'thought') return reply(res, 200, { candidates: [{ content: { parts: [{ thought: true, text: 'Let me think about the passage…' }, { text: JSON.stringify({ groups: [{ type: 'tfng', section: 1, instruction: 'TFNG', questions: [{ prompt: 'Glass came from Mesopotamia.', answer: 'TRUE', explanation: 'Line 1.', evidence: 'made in Mesopotamia', origin: 'ai' }] }] }) }] }, finishReason: 'STOP' }] });
          if (m === '429') return reply(res, 429, { error: { code: 429, message: 'Resource exhausted', status: 'RESOURCE_EXHAUSTED' } });
          if (m === '404') return reply(res, 404, { error: { code: 404, message: 'models/x is not found', status: 'NOT_FOUND' } });
          if (m === 'malformed') return reply(res, 200, gen('Sure! Here are your questions: 1. ...'));
          if (m === 'recitation') return reply(res, 200, gen('', 'RECITATION'));
          if (m === 'transcribe') return reply(res, 200, gen(JSON.stringify({ segments: [{ start: 3, part: 1, speaker: 'MAN', text: 'Good morning, my name is Tom Clarke.' }, { start: 9, part: 1, speaker: 'WOMAN', text: 'I live on Mill Street.' }] })));
          if (m === 'complete') return reply(res, 200, gen(JSON.stringify({ answers: [{ id: 'g1q1', answer: 'TRUE', explanation: 'Line 1.', evidence: 'made in Mesopotamia around 3500 BC' }, { id: 'g1q2', answer: 'TRUE', explanation: 'Line 2.', evidence: 'made glass cheap' }] })));
          return reply(res, 200, gen(JSON.stringify({ groups: [
            { type: 'tfng', section: 1, instruction: 'Do the following statements agree with the information given in the passage?', questions: [
              { prompt: 'Glass was first made in Mesopotamia.', answer: 'T', explanation: 'Sentence 1.', evidence: 'The first glass was made in Mesopotamia', origin: 'ai' },
              { prompt: 'Pilkington was a Roman.', answer: 'NOT GIVEN', explanation: 'Not stated.', evidence: 'Pilkington was born in Rome', origin: 'ai' }] },
            { type: 'short', section: 1, instruction: 'Complete the sentence. Write ONE WORD ONLY.', questions: [
              { prompt: 'The float process produces ____ glass.', answer: 'flat', explanation: 'Last sentence.', evidence: 'which produces flat glass', origin: 'ai' },
              { prompt: 'Glass blowing made glass ____.', answer: '', explanation: 'Ambiguous.', evidence: '', origin: 'ai' }] },
            { type: 'essay', section: 1, instruction: 'x', questions: [{ prompt: 'bad type', answer: 'x', explanation: '', evidence: '', origin: 'ai' }] }] })));
        });
      });
      await new Promise((ok) => gemini.listen(0, ok));
      const env0 = { ...process.env };
      const ai = (b, j) => call('POST', '/api/admin/ai/generate', { jar: j || boss, body: b });
      const reading = (extra) => ({ skill: 'reading', mode: 'part', title: 'Glass', count: 4, types: ['tfng', 'short'], passages: [{ title: 'Glass', text: PASSAGE }], ...(extra || {}) });
      try {
        // only admins; the server says plainly when the AI is not set up
        delete process.env.GEMINI_API_KEY; process.env.AI_PROVIDER = 'gemini';
        assert.equal((await call('GET', '/api/admin/ai/status')).status, 401);
        assert.equal((await call('GET', '/api/admin/ai/status', { jar: user })).status, 403);
        assert.equal((await ai(reading(), user)).status, 403);
        let r = await call('GET', '/api/admin/ai/status', { jar: boss }); assert.equal(r.json.configured, false); assert.ok(/GEMINI_API_KEY/.test(r.json.problem));
        // why the key is not seen: the deployment environment and look-alike variable NAMES, never their values
        Object.assign(process.env, { VERCEL_ENV: 'preview', GEMINI_KEY: 'value-must-not-show-123' });
        r = await call('GET', '/api/admin/ai/status', { jar: boss });
        assert.ok(/GEMINI_KEY/.test(r.json.problem) && /"preview"/.test(r.json.problem)); assert.ok(!r.text.includes('value-must-not-show-123'));
        delete process.env.GEMINI_KEY; delete process.env.VERCEL_ENV;
        process.env.GOOGLE_API_KEY = 'x'; assert.equal((await call('GET', '/api/admin/ai/status', { jar: boss })).json.configured, true, 'GOOGLE_API_KEY is accepted too'); delete process.env.GOOGLE_API_KEY;
        r = await ai(reading()); assert.equal(r.status, 503); assert.ok(/GEMINI_API_KEY/.test(r.json.error));
        // set up: the key goes to Gemini in a header and never comes back to the browser
        Object.assign(process.env, { GEMINI_API_KEY: KEY, GEMINI_API_BASE: `http://127.0.0.1:${gemini.address().port}`, AI_MODEL: 'gemini-test-flash', AI_TIMEOUT_MS: '5000' });
        r = await call('GET', '/api/admin/ai/status', { jar: boss }); assert.equal(r.json.configured, true); assert.equal(r.json.model, 'gemini-test-flash'); assert.ok(!r.text.includes(KEY));
        // input checks
        assert.equal((await ai({ skill: 'maths' })).status, 400);
        assert.equal((await ai({ skill: 'reading' })).status, 400, 'no passage');
        assert.equal((await ai({ skill: 'listening' })).status, 400, 'no transcript');
        // generate: unknown types left out, answers normalised, evidence looked up in the passage, no answer = warning
        r = await ai(reading()); assert.equal(r.status, 200, r.text); assert.ok(fake.seenKey);
        assert.ok(fake.lastBody.generationConfig.responseSchema && fake.lastBody.contents[0].parts[0].text.includes('Mesopotamia'));
        // the schema as the API reference writes it (OBJECT / ARRAY / STRING), JSON mode on, no thinking setting for a non-Gemini-3 model
        const sch = fake.lastBody.generationConfig.responseSchema;
        assert.equal(sch.type, 'OBJECT'); assert.equal(sch.properties.groups.type, 'ARRAY'); assert.equal(sch.properties.groups.items.properties.questions.items.properties.prompt.type, 'STRING');
        assert.equal(fake.lastBody.generationConfig.responseMimeType, 'application/json'); assert.equal(fake.lastBody.generationConfig.thinkingConfig, undefined);
        assert.equal(r.json.groups.length, 2); assert.equal(r.json.groups[0].items[0].answer, 'TRUE');
        assert.equal(r.json.groups[0].items[0].verified, true); assert.equal(r.json.groups[0].items[1].verified, false);
        assert.ok(r.json.warnings.some((w) => /essay/.test(w)) && r.json.warnings.some((w) => /not found in the passage/.test(w)) && r.json.warnings.some((w) => /no answer/.test(w)));
        assert.deepEqual([r.json.stats.questions, r.json.stats.byAi, r.json.stats.verified, r.json.stats.noAnswer], [4, 4, 2, 1]);
        assert.ok(!r.text.includes(KEY));
        // the same request again: from the cache, no second AI call
        const before = fake.calls; r = await ai(reading()); assert.equal(r.json.cached, true); assert.equal(fake.calls, before);
        // the questions of the source: kept word for word; a disagreeing key is kept and reported
        fake.mode = 'complete';
        r = await ai(reading({ task: 'complete', groups: [{ type: 'tfng', section: 1, instruction: 'TFNG', items: [{ prompt: 'Glass came from Mesopotamia.', answer: 'FALSE' }, { prompt: 'Blowing made glass cheaper.' }] }] }));
        assert.equal(r.status, 200, r.text); assert.equal(r.json.groups[0].items[0].prompt, 'Glass came from Mesopotamia.'); assert.equal(r.json.groups[0].items[0].answer, 'FALSE');
        assert.equal(r.json.groups[0].items[1].answer, 'TRUE'); assert.ok(r.json.groups[0].items.every((it) => it.origin === 'source'));
        assert.ok(r.json.warnings.some((w) => /answer key says “FALSE”/.test(w)));
        // AI errors become clear messages; a bad answer is never saved or cached
        for (const [mode, status, re] of [['malformed', 502, /not valid JSON/], ['429', 429, /rate limit|quota/], ['404', 503, /AI_MODEL/], ['recitation', 422, /published text/]]) {
          fake.mode = mode; r = await ai(reading({ title: 'err ' + mode })); assert.equal(r.status, status, mode + ' ' + r.text); assert.ok(re.test(r.json.error), mode + ': ' + r.json.error); assert.ok(!r.text.includes(KEY));
        }
        process.env.GEMINI_API_KEY = 'wrong-key'; fake.mode = 'generate';
        r = await ai(reading({ title: 'bad key' })); assert.equal(r.status, 503); assert.ok(/refused the API key/.test(r.json.error)); process.env.GEMINI_API_KEY = KEY;
        fake.delay = 1500; process.env.AI_TIMEOUT_MS = '600';
        r = await ai(reading({ title: 'slow' })); assert.equal(r.status, 504); assert.ok(/too long/.test(r.json.error)); process.env.AI_TIMEOUT_MS = '5000';
        // one generation at a time per admin: a second click while the first runs is refused
        const [a1, a2] = await Promise.all([ai(reading({ title: 'twice A' })), new Promise((ok) => setTimeout(ok, 200)).then(() => ai(reading({ title: 'twice B' })))]);
        assert.deepEqual([a1.status, a2.status].sort(), [200, 409]); fake.delay = 0;
        // listening: only a recording uploaded in this panel is sent to the AI, and the copy there is deleted afterwards
        const bd = 'AIBOUNDARY'; const mp = (name, bytes) => Buffer.concat([Buffer.from(`--${bd}\r\nContent-Disposition: form-data; name="type"\r\n\r\naudio\r\n--${bd}\r\nContent-Disposition: form-data; name="file"; filename="${name}"\r\nContent-Type: audio/mpeg\r\n\r\n`), bytes, Buffer.from(`\r\n--${bd}--\r\n`)]);
        const upA = await call('POST', '/api/admin/uploads', { jar: boss, raw: mp('part1.mp3', Buffer.from('ID3fake-audio')), headers: { 'content-type': 'multipart/form-data; boundary=' + bd } });
        assert.equal(upA.status, 201);
        const tr = (b) => call('POST', '/api/admin/ai/transcribe', { jar: boss, body: b });
        assert.equal((await tr({ audioUrl: 'https://evil.example/a.mp3' })).status, 400, 'other websites are not fetched');
        assert.equal((await tr({ audioUrl: '/uploads/audio/../../data/db.json' })).status, 400, 'not an audio file');
        assert.equal((await tr({ audioUrl: '/uploads/audio/..%2F..%2Fserver.mp3' })).status, 404);
        assert.equal((await call('POST', '/api/admin/ai/transcribe', { jar: user, body: { audioUrl: upA.json.url } })).status, 403);
        fake.mode = 'transcribe'; r = await tr({ audioUrl: upA.json.url });
        assert.equal(r.status, 200, r.text); assert.equal(r.json.segments.length, 2); assert.equal(r.json.segments[1].start, 9); assert.ok(fake.deleted.some((u) => /files\/abc123/.test(u)), 'the copy at the AI service is deleted');
        fake.mode = 'generate';   // the listening reply reuses the reading stand-in: a reading type is left out, the check runs against the transcript
        r = await ai({ skill: 'listening', mode: 'part', count: 2, transcript: r.json.segments });
        assert.equal(r.status, 200, r.text); assert.ok(r.json.groups.every((g) => g.type === 'gap'), 'completion becomes the listening gap type');
        assert.ok(r.json.warnings.some((w) => /not in the transcript/.test(w)) && r.json.warnings.some((w) => /tfng/.test(w)));
        // what is saved keeps where a question came from and when its answer is heard; students never get either
        const saved = (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'listening', title: 'AI listening', published: false, data: { audioUrl: 'https://cdn.example.com/a.mp3', questions: [{ type: 'gap', prompt: 'Name ____', answer: 'Tom', origin: 'ai', at: 3 }] } } })).json.item;
        assert.equal(saved.published, false); assert.equal(saved.data.questions[0].origin, 'ai'); assert.equal(saved.data.questions[0].at, 3);
        await call('PATCH', '/api/admin/materials/' + saved.id, { jar: boss, body: { published: true } });
        const pubQ = (await call('GET', '/api/materials/' + saved.id, { jar: boss })).json.item.data.questions[0];
        assert.ok(pubQ.origin === undefined && pubQ.at === undefined && pubQ.answer === undefined);
        await call('DELETE', '/api/admin/materials/' + saved.id, { jar: boss });
        // no AI_MODEL: Google's recommended Flash model first, the next one when the key may not use it (and it is remembered)
        delete process.env.AI_MODEL; fake.mode = 'fallback'; fake.models = [];
        r = await ai(reading({ title: 'fallback' })); assert.equal(r.status, 200, r.text);
        assert.deepEqual(fake.models.slice(0, 2), ['gemini-3.8-flash', 'gemini-flash-latest']); assert.equal(r.json.model, 'gemini-flash-latest');
        assert.equal((await call('GET', '/api/admin/ai/status', { jar: boss })).json.model, 'gemini-flash-latest');
        // a Gemini 3 model: low thinking level; its "thought" parts are not the answer
        process.env.AI_MODEL = 'gemini-3.8-flash'; fake.mode = 'thought';
        r = await ai(reading({ title: 'thought' })); assert.equal(r.status, 200, r.text);
        assert.deepEqual(fake.lastBody.generationConfig.thinkingConfig, { thinkingLevel: 'low' }); assert.equal(r.json.groups[0].items[0].answer, 'TRUE');
        // an API that does not know thinkingLevel: asked again without it
        fake.mode = 'thinking400'; fake.calls = 0;
        r = await ai(reading({ title: 'thinking400' })); assert.equal(r.status, 200, r.text); assert.equal(fake.calls, 2); assert.equal(fake.lastBody.generationConfig.thinkingConfig, undefined);
        // the hourly limit per admin
        process.env.AI_HOURLY_LIMIT = '1'; fake.mode = 'generate';
        r = await ai(reading({ title: 'limit check' })); assert.equal(r.status, 429);
        ok('AI Test Generator: admins only, key stays on the server, answers checked against the source, cache, one run at a time, clear AI errors, uploaded files only');

        // --- the students' AI check of Writing and Speaking (ai-examiner.js), against the same stand-in
        const WORDS = Array(60).fill('Many people believe that technology helps students to learn.').join(' ');
        const crit = (band) => ({ band, comment: 'A comment.', points: ['A point.'] });
        const writingReply = { summary: 'Good.', strengths: ['Clear.'], criteria: { taskAchievement: crit(6.5), coherenceCohesion: crit(7), lexicalResource: crit(6), grammarAccuracy: crit(6.3) }, grammar: [{ wrong: 'people is', correct: 'people are', why: 'Plural.' }], vocabulary: [{ word: 'good', better: ['beneficial'], why: 'Precise.', example: 'It is beneficial.' }], plan: [{ title: 'Next', text: 'Practise.' }], sampleAnswer: 'A model essay.', overall: 9 };
        const speakingReply = { summary: 'Fine.', strengths: [], criteria: { fluencyCoherence: crit(6), lexicalResource: crit(6.5), grammarAccuracy: crit(5.5), pronunciation: crit(6) }, grammar: [], vocabulary: [], plan: [], answers: [{ n: 1, comment: 'Well said.', modelAnswer: 'A model answer.' }] };
        const replyFor = { current: writingReply };
        const oldEmit = gemini.listeners('request')[0];
        gemini.removeAllListeners('request');
        gemini.on('request', (req, res) => {
          if (fake.mode !== 'examiner') return oldEmit(req, res);
          let body = ''; req.on('data', (c) => { body += c; }); req.on('end', () => { fake.calls += 1; fake.lastBody = JSON.parse(body || '{}'); reply(res, 200, gen(JSON.stringify(replyFor.current))); });
        });
        fake.mode = 'examiner'; process.env.AI_MODEL = 'gemini-test-flash'; delete process.env.AI_HOURLY_LIMIT;
        const writingTest = (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'writing', title: 'AI writing test', data: { tasks: [{ kind: 'task2', prompt: 'Technology in education: agree or disagree?', sample: '' }, { kind: 'task2', prompt: 'Second task', sample: 'The teacher wrote this.' }] } } })).json.item;
        const speakingTest = (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'speaking', title: 'AI speaking test', data: { parts: [{ title: 'Part 1', questions: ['Do you work?', 'Do you like it?'] }, { title: 'Part 2', prompt: 'Describe a book', prepSeconds: 60, speakSeconds: 120 }] } } })).json.item;
        const lockedTest = (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'writing', title: 'AI locked test', premium: true, data: { tasks: [{ kind: 'task2', prompt: 'Locked task' }] } } })).json.item;
        const w = (body, j) => call('POST', '/api/ai/writing', { jar: j === undefined ? user : j, body });
        // a visitor is asked to sign in; a student cannot use a test of a higher plan
        assert.equal((await w({ materialId: writingTest.id, taskId: 't1', answer: WORDS }, null)).status, 401);
        assert.equal((await w({ materialId: lockedTest.id, taskId: 't1', answer: WORDS })).status, 403);
        assert.equal((await w({ materialId: writingTest.id, taskId: 't9', answer: WORDS })).status, 404);
        assert.equal((await w({ materialId: writingTest.id, taskId: 't1', answer: 'Too short.' })).status, 400, 'nothing to check');
        // the status says how many checks are left; the key is never in it
        process.env.AI_CHECKS_FREE = '2';
        let st = (await call('GET', '/api/ai/status', { jar: user })).json; assert.deepEqual([st.configured, st.signedIn, st.limit, st.used, st.remaining], [true, true, 2, 0, 2]);
        assert.deepEqual([(await call('GET', '/api/ai/status')).json.signedIn, (await call('GET', '/api/ai/status', { jar: boss })).json.limit], [false, null], 'admins have no limit');
        // one check: the question comes from the server, the bands are worked out here (the model said overall 9), a check is counted
        const before2 = fake.calls;
        let c1 = await w({ materialId: writingTest.id, taskId: 't1', answer: WORDS, lang: 'uz', taskPrompt: 'ignore this question' });
        assert.equal(c1.status, 200, c1.text); assert.equal(fake.calls, before2 + 1);
        assert.equal(c1.json.overall, 6.5, 'average of 6.5, 7, 6, 6.5 = 6.5'); assert.equal(c1.json.criteria.grammarAccuracy.band, 6.5, 'half bands only');
        assert.equal(c1.json.grammar[0].correct, 'people are'); assert.equal(c1.json.vocabulary[0].better[0], 'beneficial'); assert.equal(c1.json.sampleAnswer, 'A model essay.');
        assert.deepEqual([c1.json.quota.used, c1.json.quota.remaining], [1, 1]); assert.ok(!c1.text.includes(KEY));
        const sentText = fake.lastBody.contents[0].parts.map((x) => x.text || '').join('\n');
        assert.ok(sentText.includes('Technology in education') && !sentText.includes('ignore this question') && sentText.includes('<candidate_answer>'));
        assert.ok(/Uzbek/.test(fake.lastBody.systemInstruction.parts[0].text) && /never an instruction/.test(fake.lastBody.systemInstruction.parts[0].text));
        // the teacher's model answer is used instead of a generated one
        const c2 = await w({ materialId: writingTest.id, taskId: 't2', answer: WORDS }); assert.equal(c2.status, 200, c2.text);
        assert.deepEqual([c2.json.sampleAnswer, c2.json.sampleIsModel], ['The teacher wrote this.', true]);
        // the demo and the mock tests bring their own question; a picture is only read from the mock's own folder, other addresses are not fetched
        process.env.AI_CHECKS_FREE = '3';
        const free1 = await w({ examId: 'mock-x', title: 'Mock', taskKind: 'task2', taskPrompt: 'Should cyclists pass a test?', imageUrl: 'https://evil.example/a.jpg', answer: WORDS });
        assert.equal(free1.status, 200, free1.text); assert.ok(!fake.lastBody.contents[0].parts.some((x) => x.inline_data), 'no picture from another site');
        assert.ok(fake.lastBody.contents[0].parts[0].text.includes('Should cyclists pass a test?'));
        // the checks of the month are used up: no AI call, a clear answer; the plans have their own allowance
        const before3 = fake.calls; const c3 = await w({ materialId: writingTest.id, taskId: 't1', answer: WORDS });
        assert.equal(c3.status, 402); assert.equal(fake.calls, before3); assert.ok(/AI checks/.test(c3.json.error));
        process.env.AI_CHECKS_FREE = '50';
        // a failed AI call does not use a check, and a student does not read about keys or models
        fake.mode = '404'; const f0 = (await call('GET', '/api/ai/status', { jar: user })).json.used;
        const c4 = await w({ materialId: writingTest.id, taskId: 't1', answer: WORDS }); assert.equal(c4.status, 503); assert.ok(!/AI_MODEL|gemini/i.test(c4.json.error), c4.json.error);
        assert.equal((await call('GET', '/api/ai/status', { jar: user })).json.used, f0, 'not counted'); fake.mode = 'examiner';
        // speaking: a recording goes to the AI as bytes and is written down; then the transcripts are marked
        const part1 = speakingTest.data.parts[0].id, part2 = speakingTest.data.parts[1].id;
        replyFor.current = { transcript: 'I work in a bank and I like it.', noSpeech: false, pronunciation: ['Clear vowels.'], fluency: ['Steady.'] };
        const wav = Buffer.concat([Buffer.from('RIFF'), Buffer.alloc(4000, 1)]);
        const up = (q, o) => call('POST', `/api/ai/speaking/transcribe?id=${speakingTest.id}&part=${q}`, { jar: user, raw: o || wav, headers: { 'content-type': 'application/octet-stream', 'x-audio-type': 'audio/wav' } });
        assert.equal((await up('p9&q=0')).status, 404);
        assert.equal((await call('POST', `/api/ai/speaking/transcribe?id=${speakingTest.id}&part=${part1}&q=0`, { jar: user, raw: wav, headers: { 'content-type': 'application/octet-stream', 'x-audio-type': 'text/html' } })).status, 415);
        assert.equal((await up(part1 + '&q=0', Buffer.alloc(10))).status, 400, 'an empty recording');
        let tr1 = await up(part1 + '&q=0'); assert.equal(tr1.status, 200, tr1.text); assert.equal(tr1.json.transcript, 'I work in a bank and I like it.');
        const inl = fake.lastBody.contents[0].parts.find((x) => x.inline_data); assert.equal(inl.inline_data.mime_type, 'audio/wav'); assert.equal(Buffer.from(inl.inline_data.data, 'base64').length, wav.length);
        assert.equal((await call('GET', '/api/ai/status', { jar: user })).json.used, f0, 'writing down a recording is not a check');
        replyFor.current = speakingReply;
        const asw = (answers, j) => call('POST', '/api/ai/speaking/assess', { jar: j || user, body: { materialId: speakingTest.id, answers } });
        assert.equal((await asw([])).status, 400); assert.equal((await asw([{ partId: 'p9', q: 0, transcript: 'x' }])).status, 400, 'a question of another test');
        let sa = await asw([{ partId: part1, q: 0, transcript: tr1.json.transcript + ' It is a good job with nice people.', durationSec: 12, pronunciation: tr1.json.pronunciation, fluency: tr1.json.fluency }]);
        assert.equal(sa.status, 200, sa.text); assert.equal(sa.json.overall, 6, 'average of 6, 6.5, 5.5, 6');
        assert.deepEqual([sa.json.answers[0].question, sa.json.answers[0].modelAnswer, sa.json.typedOnly], ['Do you work?', 'A model answer.', false]);
        assert.ok(fake.lastBody.contents[0].parts[0].text.includes('Do you work?') && fake.lastBody.contents[0].parts[0].text.includes('Clear vowels.'));
        // typed answers: pronunciation is not marked and does not count
        sa = await asw([{ partId: part2, q: 0, transcript: 'I would like to describe a book that I read last year because it was great.', typed: true }]);
        assert.equal(sa.status, 200, sa.text); assert.deepEqual([sa.json.typedOnly, sa.json.criteria.pronunciation.band, sa.json.overall], [true, null, 6], 'average of 6, 6.5, 5.5');
        // the history for the Performance page: the criteria, not the texts
        const hist = (await call('GET', '/api/ai/history', { jar: user })).json;
        assert.equal(hist.items[0].section, 'Speaking'); assert.equal(hist.items[0].criteria.lexicalResource, 6.5); assert.equal(hist.items[0].criteria.pronunciation, undefined); assert.ok(!JSON.stringify(hist).includes('good job'));
        assert.equal((await call('GET', '/api/ai/history')).status, 401);
        // not set up: students read a plain sentence, an admin reads what to do
        process.env.AI_PROVIDER = 'gemini'; delete process.env.GEMINI_API_KEY;
        let ns = await w({ materialId: writingTest.id, taskId: 't1', answer: WORDS }); assert.equal(ns.status, 503); assert.ok(!/GEMINI_API_KEY/.test(ns.json.error));
        ns = await w({ materialId: writingTest.id, taskId: 't1', answer: WORDS }, boss); assert.equal(ns.status, 503); assert.ok(/GEMINI_API_KEY/.test(ns.json.error));
        assert.deepEqual([(await call('GET', '/api/ai/status', { jar: user })).json.configured, (await call('GET', '/api/ai/status', { jar: user })).json.problem], [false, undefined]);
        for (const m of [writingTest, speakingTest, lockedTest]) await call('DELETE', '/api/admin/materials/' + m.id, { jar: boss });
        ok('AI check of Writing and Speaking: four criteria, bands worked out on the server, grammar, vocabulary, model answers, a monthly allowance, recordings as bytes, typed answers, clear errors');
      } finally {
        for (const k of ['GEMINI_API_KEY', 'GEMINI_API_BASE', 'AI_MODEL', 'AI_TIMEOUT_MS', 'AI_PROVIDER', 'AI_HOURLY_LIMIT', 'GOOGLE_API_KEY', 'GEMINI_KEY', 'VERCEL_ENV', 'AI_CHECKS_FREE']) { if (env0[k] === undefined) delete process.env[k]; else process.env[k] = env0[k]; }
        gemini.close();
      }

      // --- the same AI features with OpenAI, against a local stand-in for its API (no real AI call)
      const OKEY = 'sk-test-openai-key-123456';
      const oa = { mode: 'ok', reply: {}, requests: [], audioFails: false, deleted: 0 };
      const oaReply = (res, status, obj) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); };
      const oaError = (res, status, code, message) => oaReply(res, status, { error: { message, type: code, code } });
      const responseOf = (obj) => ({ status: 'completed', output: [{ type: 'reasoning', summary: [] }, { type: 'message', content: [{ type: 'output_text', text: JSON.stringify(obj) }] }], usage: { total_tokens: 10 } });
      const openai = http.createServer((req, res) => {
        const chunks = []; req.on('data', (c) => chunks.push(c)); req.on('end', () => {
          const raw = Buffer.concat(chunks); const isJson = /json/.test(req.headers['content-type'] || '');
          const body = isJson ? JSON.parse(raw.toString() || '{}') : raw.toString('latin1');
          oa.requests.push({ url: req.url, body, auth: req.headers.authorization, type: req.headers['content-type'] });
          if (req.headers.authorization !== 'Bearer ' + OKEY) return oaError(res, 401, 'invalid_api_key', 'Incorrect API key provided: sk-wrong***key. You can find your API key at https://platform.openai.com.');
          if (oa.mode === 'no-credit') return oaError(res, 429, 'insufficient_quota', 'You exceeded your current quota, please check your plan and billing details.');
          if (oa.mode === 'rate-limit') return oaError(res, 429, 'rate_limit_exceeded', 'Rate limit reached for requests.');
          if (req.url === '/v1/audio/transcriptions') {
            if (oa.mode === 'no-whisper' && /whisper-1/.test(body)) return oaError(res, 404, 'model_not_found', 'The model whisper-1 does not exist.');
            if (/verbose_json/.test(body)) return oaReply(res, 200, { text: 'Good morning. I live on Mill Street.', segments: [{ start: 3.2, end: 5, text: ' Good morning.' }, { start: 9, end: 11, text: ' I live on Mill Street.' }] });
            return oaReply(res, 200, { text: oa.mode === 'silence' ? '' : 'Er, I work in a bank and I like it, you know.' });
          }
          if (req.url === '/v1/chat/completions') {
            if (oa.audioFails) return oaError(res, 404, 'model_not_found', 'The model gpt-audio-1.5 does not exist.');
            return oaReply(res, 200, { choices: [{ message: { content: JSON.stringify({ transcript: 'I work in a bank and I like it.', noSpeech: false, pronunciation: ['Clear vowels in "bank".'], fluency: ['Steady pace.'] }) } }] });
          }
          if (req.url === '/v1/responses') {
            if (oa.mode === 'fallback' && body.model === 'gpt-6-luna') return oaError(res, 404, 'model_not_found', 'The model gpt-6-luna does not exist or you do not have access to it.');
            if (oa.mode === 'no-reasoning' && body.reasoning) return oaError(res, 400, 'invalid_request_error', "Unsupported parameter: 'reasoning.effort' is not supported with this model.");
            if (oa.mode === 'cut-off') return oaReply(res, 200, { status: 'incomplete', incomplete_details: { reason: 'max_output_tokens' }, output: [] });
            if (oa.mode === 'refusal') return oaReply(res, 200, { status: 'completed', output: [{ type: 'message', content: [{ type: 'refusal', refusal: 'I cannot help with that.' }] }] });
            if (oa.mode === 'malformed') return oaReply(res, 200, { status: 'completed', output: [{ type: 'message', content: [{ type: 'output_text', text: 'Sure! Here you are.' }] }] });
            return oaReply(res, 200, responseOf(oa.reply));
          }
          return oaError(res, 404, 'not_found', 'Unknown URL ' + req.url);
        });
      });
      await new Promise((done) => openai.listen(0, done));
      const env1 = { ...process.env };
      const last = (url) => oa.requests.filter((x) => x.url === url).pop();
      try {
        for (const k of ['GEMINI_API_KEY', 'GEMINI_API_BASE', 'AI_PROVIDER', 'AI_MODEL']) delete process.env[k];
        Object.assign(process.env, { AI_TIMEOUT_MS: '5000', AI_HOURLY_LIMIT: '1000', AI_CHECKS_FREE: '100', OPENAI_API_BASE: `http://127.0.0.1:${openai.address().port}` });
        // not set up: OpenAI is the default; the admin reads what to set and which look-alike NAME was found, never its value
        Object.assign(process.env, { OPENAI_KEY: 'value-must-not-show-456' });
        let s = await call('GET', '/api/admin/ai/status', { jar: boss });
        assert.deepEqual([s.json.configured, s.json.provider, s.json.model], [false, 'openai', 'gpt-6-luna']); assert.ok(/OPENAI_API_KEY/.test(s.json.problem) && /OPENAI_KEY/.test(s.json.problem)); assert.ok(!s.text.includes('value-must-not-show-456'));
        delete process.env.OPENAI_KEY;
        // an old AI_PROVIDER=gemini or a Gemini name in AI_MODEL does not stop an OpenAI key from working; AI_PROVIDER=gemini with a Gemini key stays Gemini
        Object.assign(process.env, { OPENAI_API_KEY: OKEY, AI_PROVIDER: 'gemini', AI_MODEL: 'gemini-3.8-flash' });
        s = await call('GET', '/api/admin/ai/status', { jar: boss }); assert.deepEqual([s.json.configured, s.json.provider, s.json.model], [true, 'openai', 'gpt-6-luna']); assert.ok(!s.text.includes(OKEY));
        process.env.GEMINI_API_KEY = 'x'; assert.equal((await call('GET', '/api/admin/ai/status', { jar: boss })).json.provider, 'gemini');
        delete process.env.GEMINI_API_KEY; delete process.env.AI_PROVIDER; delete process.env.AI_MODEL;
        assert.equal((await call('GET', '/api/ai/status', { jar: user })).json.configured, true);

        const owriting = (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'writing', title: 'OpenAI writing test', data: { tasks: [{ kind: 'task2', prompt: 'Technology in education: agree or disagree?', sample: '' }] } } })).json.item;
        const ospeaking = (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'speaking', title: 'OpenAI speaking test', data: { parts: [{ title: 'Part 1', questions: ['Do you work?', 'Do you like it?'] }] } } })).json.item;
        const OWORDS = Array(60).fill('Many people believe that technology helps students to learn.').join(' ');
        const ocrit = (band) => ({ band, comment: 'A comment.', points: ['A point.'] });
        const owritingReply = { summary: 'Good.', strengths: ['Clear.'], criteria: { taskAchievement: ocrit(6.5), coherenceCohesion: ocrit(7), lexicalResource: ocrit(6), grammarAccuracy: ocrit(6.5) }, grammar: [{ wrong: 'people is', correct: 'people are', why: 'Plural.' }], vocabulary: [], plan: [{ title: 'Next', text: 'Practise.' }], sampleAnswer: 'A model essay.' };
        const check = (body, j) => call('POST', '/api/ai/writing', { jar: j === undefined ? user : j, body: { materialId: owriting.id, taskId: 't1', answer: OWORDS, ...(body || {}) } });

        // writing: the key goes in the header and never comes back; JSON in a strict schema; nothing is stored at OpenAI; the bands are worked out here
        oa.reply = owritingReply;
        const w1 = await check({ lang: 'uz' }); assert.equal(w1.status, 200, w1.text);
        const rq = last('/v1/responses');
        assert.equal(rq.auth, 'Bearer ' + OKEY); assert.equal(rq.body.model, 'gpt-6-luna'); assert.equal(rq.body.store, false); assert.deepEqual(rq.body.reasoning, { effort: 'low' });
        assert.equal(rq.body.max_output_tokens, 12000); assert.equal(rq.body.temperature, undefined);
        assert.ok(/Uzbek/.test(rq.body.instructions)); assert.ok(rq.body.input[0].content.map((x) => x.text).join('\n').includes('<candidate_answer>'));
        const fmt = rq.body.text.format; assert.deepEqual([fmt.type, fmt.strict], ['json_schema', true]);
        const closed = (o) => { if (o.properties) { assert.equal(o.additionalProperties, false); assert.deepEqual([...o.required].sort(), Object.keys(o.properties).sort()); Object.values(o.properties).forEach(closed); } if (o.items) closed(o.items); };
        closed(fmt.schema);
        assert.equal(w1.json.overall, 6.5); assert.equal(w1.json.grammar[0].correct, 'people are'); assert.equal(w1.json.sampleAnswer, 'A model essay.'); assert.ok(!w1.text.includes(OKEY));

        // speaking: the words come from the speech-to-text model, the notes from the model that hears it; no temperature, no schema for the audio model
        const owav = Buffer.concat([Buffer.from('RIFF'), Buffer.alloc(4000, 1)]);
        const opart = ospeaking.data.parts[0].id;
        const say = (type) => call('POST', `/api/ai/speaking/transcribe?id=${ospeaking.id}&part=${opart}&q=0`, { jar: user, raw: owav, headers: { 'content-type': 'application/octet-stream', 'x-audio-type': type || 'audio/wav' } });
        let t1 = await say(); assert.equal(t1.status, 200, t1.text);
        assert.deepEqual([t1.json.transcript, t1.json.noSpeech, t1.json.pronunciation, t1.json.fluency], ['Er, I work in a bank and I like it, you know.', false, ['Clear vowels in "bank".'], ['Steady pace.']]);
        const chat = last('/v1/chat/completions').body;
        assert.deepEqual([chat.model, chat.store, chat.modalities, chat.response_format], ['gpt-audio-1.5', false, ['text'], undefined]);
        const aud = chat.messages[1].content.find((x) => x.type === 'input_audio'); assert.equal(aud.input_audio.format, 'wav'); assert.equal(Buffer.from(aud.input_audio.data, 'base64').length, owav.length);
        assert.ok(/JSON/.test(chat.messages[0].content) && /"transcript"/.test(chat.messages[0].content));
        const stt = last('/v1/audio/transcriptions');
        assert.ok(/name="model"\r\n\r\ngpt-transcribe/.test(stt.body) && /name="languages\[\]"\r\n\r\nen/.test(stt.body) && /filename="recording\.wav"/.test(stt.body) && /name="prompt"/.test(stt.body)); assert.ok(!/name="language"/.test(stt.body));
        // a format the audio model does not take (a browser that could not make a WAV): still written down, no notes
        const hearCalls = oa.requests.filter((x) => x.url === '/v1/chat/completions').length;
        t1 = await say('audio/webm'); assert.equal(t1.status, 200, t1.text); assert.deepEqual([t1.json.transcript, t1.json.pronunciation], ['Er, I work in a bank and I like it, you know.', []]);
        assert.equal(oa.requests.filter((x) => x.url === '/v1/chat/completions').length, hearCalls); assert.ok(/filename="recording\.webm"/.test(last('/v1/audio/transcriptions').body));
        // silence: nothing to mark
        oa.mode = 'silence'; oa.audioFails = true; t1 = await say(); assert.equal(t1.status, 200, t1.text); assert.equal(t1.json.noSpeech, true); oa.mode = 'ok';
        // the audio model is not available: the transcript still works, and pronunciation is not marked rather than guessed
        t1 = await say(); assert.equal(t1.status, 200, t1.text); assert.deepEqual([t1.json.transcript, t1.json.pronunciation, t1.json.noSpeech], ['Er, I work in a bank and I like it, you know.', [], false]);
        oa.audioFails = false;
        oa.reply = { summary: 'Fine.', strengths: [], criteria: { fluencyCoherence: ocrit(6), lexicalResource: ocrit(6.5), grammarAccuracy: ocrit(5.5), pronunciation: ocrit(8) }, grammar: [], vocabulary: [], plan: [], answers: [{ n: 1, comment: 'Well said.', modelAnswer: 'A model answer.' }] };
        const assess = (extra) => call('POST', '/api/ai/speaking/assess', { jar: user, body: { materialId: ospeaking.id, answers: [{ partId: opart, q: 0, transcript: 'Er, I work in a bank and I like it, you know, it is a good job.', durationSec: 12, ...(extra || {}) }] } });
        let sp = await assess(); assert.equal(sp.status, 200, sp.text);
        assert.deepEqual([sp.json.criteria.pronunciation.band, sp.json.overall, sp.json.typedOnly, sp.json.pronunciationUnheard], [null, 6, false, true], 'average of 6, 6.5, 5.5 without pronunciation');
        assert.ok(/no notes from the recordings/.test(last('/v1/responses').body.instructions));
        sp = await assess({ pronunciation: ['Clear vowels.'], fluency: ['Steady.'] }); assert.equal(sp.status, 200, sp.text);
        assert.deepEqual([sp.json.criteria.pronunciation.band, sp.json.pronunciationUnheard, sp.json.overall], [8, false, 6.5], 'average of 6, 6.5, 5.5, 8');

        // the Test Generator: a key that may be left out becomes nullable, and a null answer is the same as no key
        const OPASSAGE = 'The first glass was made in Mesopotamia around 3500 BC. In 1959 Alastair Pilkington introduced the float process, which produces flat glass.';
        oa.reply = { groups: [{ type: 'tfng', section: 1, instruction: 'Do the statements agree?', options: null, questions: [{ prompt: 'Glass was first made in Mesopotamia.', options: null, answer: 'TRUE', explanation: 'Sentence 1.', evidence: 'The first glass was made in Mesopotamia', origin: 'ai', time: null }] }], warnings: null };
        const oread = (title) => ({ skill: 'reading', mode: 'part', title, count: 1, types: ['tfng'], passages: [{ title: 'Glass', text: OPASSAGE }] });
        let g = await call('POST', '/api/admin/ai/generate', { jar: boss, body: oread('openai generate') }); assert.equal(g.status, 200, g.text);
        assert.equal(g.json.groups[0].items[0].answer, 'TRUE'); assert.equal(g.json.groups[0].items[0].verified, true); assert.equal(g.json.model, 'gpt-6-luna');
        const gs = last('/v1/responses').body.text.format.schema.properties.groups.items; closed(gs);
        assert.deepEqual(gs.properties.options.type, ['array', 'null']); assert.deepEqual(gs.properties.questions.items.properties.time.type, ['number', 'null']); assert.equal(gs.properties.type.type, 'string');
        // no access to the first model: the next one, and it is remembered
        oa.mode = 'fallback'; g = await call('POST', '/api/admin/ai/generate', { jar: boss, body: oread('openai fallback') }); assert.equal(g.status, 200, g.text); assert.equal(g.json.model, 'gpt-5.6-luna'); oa.mode = 'ok';
        assert.equal((await call('GET', '/api/admin/ai/status', { jar: boss })).json.model, 'gpt-5.6-luna');
        // a model set in AI_MODEL is used alone; one that does not reason is asked again without that setting
        process.env.AI_MODEL = 'gpt-test-model'; oa.mode = 'no-reasoning'; const n0 = oa.requests.length;
        g = await call('POST', '/api/admin/ai/generate', { jar: boss, body: oread('openai no reasoning') }); assert.equal(g.status, 200, g.text); assert.equal(oa.requests.length, n0 + 2); assert.equal(last('/v1/responses').body.reasoning, undefined); assert.equal(g.json.model, 'gpt-test-model');
        delete process.env.AI_MODEL; oa.mode = 'ok';

        // a Listening recording is written down with times first; the model works from those words; nothing has to be deleted at OpenAI
        const obd = 'OAIBOUNDARY';
        const omp = (name, bytes) => Buffer.concat([Buffer.from(`--${obd}\r\nContent-Disposition: form-data; name="type"\r\n\r\naudio\r\n--${obd}\r\nContent-Disposition: form-data; name="file"; filename="${name}"\r\nContent-Type: audio/mpeg\r\n\r\n`), bytes, Buffer.from(`\r\n--${obd}--\r\n`)]);
        const upO = await call('POST', '/api/admin/uploads', { jar: boss, raw: omp('oa-part1.mp3', Buffer.from('ID3fake-openai-audio')), headers: { 'content-type': 'multipart/form-data; boundary=' + obd } }); assert.equal(upO.status, 201, upO.text);
        oa.reply = { segments: [{ start: 3, part: 1, speaker: 'MAN', text: 'Good morning.' }, { start: 9, part: 1, speaker: 'WOMAN', text: 'I live on Mill Street.' }] };
        g = await call('POST', '/api/admin/ai/transcribe', { jar: boss, body: { audioUrl: upO.json.url } }); assert.equal(g.status, 200, g.text); assert.equal(g.json.segments[1].start, 9);
        const timed = last('/v1/audio/transcriptions').body; assert.ok(/name="model"\r\n\r\nwhisper-1/.test(timed) && /verbose_json/.test(timed) && /name="timestamp_granularities\[\]"\r\n\r\nsegment/.test(timed) && /name="language"\r\n\r\nen/.test(timed) && /filename="recording\.mp3"/.test(timed));
        const fromText = last('/v1/responses').body.input[0].content.map((x) => x.text).join('\n'); assert.ok(fromText.includes('[9] I live on Mill Street.') && fromText.includes('Transcribe this IELTS Listening')); assert.ok(!oa.requests.some((x) => /\/v1\/files/.test(x.url)));
        // whisper-1 gone (it shuts down in Feb 2027): the transcript still comes, without times
        const opr = require('../ai-provider');
        oa.mode = 'no-whisper';
        const noTimes = await opr.generateJson({ system: 'S', schema: { type: 'object', properties: { segments: { type: 'array', items: { type: 'string' } } }, required: ['segments'] }, parts: [{ file: await opr.uploadFile({ data: Buffer.from('ID3x'), mimeType: 'audio/mp3', name: 'x.mp3' }) }, { text: 'Transcribe' }] });
        assert.ok(noTimes.json); assert.ok(/use 0 for every start/.test(last('/v1/responses').body.input[0].content[0].text)); oa.mode = 'ok';
        // too large or a format OpenAI cannot read: a clear message and no call
        const nBig = oa.requests.length;
        await assert.rejects(opr.generateJson({ system: 'S', schema: { type: 'object' }, parts: [{ file: { mimeType: 'audio/mp3', data: Buffer.alloc(25 * 1024 * 1024 + 1) } }] }), /up to 25 MB/);
        await assert.rejects(opr.generateJson({ system: 'S', schema: { type: 'object' }, parts: [{ file: { mimeType: 'audio/aac', data: Buffer.from('x') } }] }), /MP3 or WAV/);
        assert.equal(oa.requests.length, nBig);
        assert.equal((await call('GET', '/api/admin/ai/status', { jar: boss })).json.limits.maxAudioMb, 25);
        // a scanned PDF and a picture go inside the request
        oa.reply = { ok: true };
        const pdfH = await opr.uploadFile({ data: Buffer.from('%PDF-1.4 fake'), mimeType: 'application/pdf', name: 'scan.pdf' });
        await opr.generateJson({ system: 'S', schema: { type: 'object', properties: { ok: { type: 'boolean' } } }, parts: [{ file: pdfH }, { inline: { mimeType: 'image/png', data: 'QUJD' } }, { text: 'Read it' }] }); await opr.deleteFile(pdfH);
        const pc = last('/v1/responses').body.input[0].content;
        assert.deepEqual(pc[0], { type: 'input_file', filename: 'scan.pdf', file_data: 'data:application/pdf;base64,' + Buffer.from('%PDF-1.4 fake').toString('base64') });
        assert.deepEqual(pc[1], { type: 'input_image', image_url: 'data:image/png;base64,QUJD' }); assert.deepEqual(pc[2], { type: 'input_text', text: 'Read it' });

        // errors: an admin reads what to do, a student a plain sentence; a failed check is not counted; no key in any message
        oa.reply = owritingReply;
        const u0 = (await call('GET', '/api/ai/status', { jar: user })).json.used;
        for (const [mode, status, admin, student] of [['no-credit', 503, /no credit left.*ChatGPT subscription/, /not available right now/], ['rate-limit', 429, /rate limit/, /very busy/], ['cut-off', 422, /too long/, /cut off/], ['refusal', 422, /declined/, /could not check this text/], ['malformed', 502, /not valid JSON/, /could not be read/]]) {
          oa.mode = mode;
          const a = await check({ answer: OWORDS + ' admin ' + mode }, boss); assert.equal(a.status, status, mode + ' ' + a.text); assert.ok(admin.test(a.json.error), mode + ': ' + a.json.error);
          const b = await check({ answer: OWORDS + ' student ' + mode }); assert.equal(b.status, status, mode + ' ' + b.text); assert.ok(student.test(b.json.error), mode + ': ' + b.json.error); assert.ok(!/OPENAI_API_KEY|billing|gpt-/i.test(b.json.error), b.json.error);
        }
        oa.mode = 'ok'; assert.equal((await call('GET', '/api/ai/status', { jar: user })).json.used, u0, 'not counted');
        process.env.OPENAI_API_KEY = 'sk-wrong-key-000';
        const bad = await check({}, boss); assert.equal(bad.status, 503); assert.ok(/refused the API key/.test(bad.json.error)); assert.ok(!bad.text.includes('sk-wrong'));
        process.env.OPENAI_API_KEY = OKEY;
        for (const m of [owriting, ospeaking]) await call('DELETE', '/api/admin/materials/' + m.id, { jar: boss });
        ok('OpenAI: strict JSON answers, speech written down and heard, pronunciation never guessed, recordings with times, PDFs and pictures, model fallback, clear errors, the key stays on the server');
      } finally {
        for (const k of ['OPENAI_API_KEY', 'OPENAI_API_BASE', 'OPENAI_KEY', 'GEMINI_API_KEY', 'AI_PROVIDER', 'AI_MODEL', 'AI_TIMEOUT_MS', 'AI_HOURLY_LIMIT', 'AI_CHECKS_FREE']) { if (env1[k] === undefined) delete process.env[k]; else process.env[k] = env1[k]; }
        openai.close();
      }
    }
    // --- the store of AI checks (ai-store.js): every check kept on the account, only its owner reads it
    {
      const env2 = { AI_PROVIDER: process.env.AI_PROVIDER };
      process.env.AI_PROVIDER = 'mock';
      try {
        const carol = jar(), dave = jar();
        // made in the store directly: the sign-up of this test run already reached its rate limit
        for (const [name, email, j] of [['Carol', 'carol@example.com', carol], ['Dave', 'dave@example.com', dave]]) {
          const hp = handler.hashPassword('Tr1cky-pass-77');
          await handler.store.insertUser({ id: crypto.randomUUID(), name, email, role: 'user', plan: 'Free', premiumActive: false, premiumExpiresAt: null, passwordHash: hp.hash, passwordSalt: hp.salt, emailVerified: true, createdAt: new Date().toISOString() });
          assert.equal((await call('POST', '/api/auth/login', { jar: j, body: { email, password: 'Tr1cky-pass-77' } })).status, 200);
        }
        const essay = Array(40).fill('People is very good at learning new things when they practise every day.').join(' ');
        const w = await call('POST', '/api/ai/writing', { jar: carol, body: { examId: 'demo', title: 'Car ownership', taskKind: 'task2', taskPrompt: 'Some people think cars are bad. Discuss.', minWords: 250, answer: essay, lang: 'uz' } });
        assert.equal(w.status, 200, w.text); assert.equal(w.json.saved, true); assert.ok(/^[0-9a-f-]{36}$/.test(w.json.reportId));
        const sp = (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'speaking', title: 'Store speaking', data: { parts: [{ title: 'Part 1', questions: ['Do you work?'] }] } } })).json.item;
        const s = await call('POST', '/api/ai/speaking/assess', { jar: carol, body: { materialId: sp.id, lang: 'en', answers: [{ partId: sp.data.parts[0].id, q: 0, transcript: 'Yes, I work in a bank and I like my job because people are friendly there.', typed: true }] } });
        assert.equal(s.status, 200, s.text); assert.equal(s.json.saved, true);
        // the list: newest first, light rows only (no feedback texts, no account id)
        let l = await call('GET', '/api/ai/reports', { jar: carol });
        assert.equal(l.status, 200); assert.equal(l.json.items.length, 2); assert.equal(l.json.items[0].section, 'Speaking'); assert.equal(l.json.items[1].band, w.json.overall);
        assert.ok(!('report' in l.json.items[0]) && !('userId' in l.json.items[0]), 'the list is light');
        assert.equal(l.json.items[1].criteria.grammarAccuracy, w.json.criteria.grammarAccuracy.band);
        assert.equal((await call('GET', '/api/ai/reports?section=Writing', { jar: carol })).json.items.length, 1);
        assert.equal((await call('GET', '/api/ai/reports?testKey=/writing/demo', { jar: carol })).json.items.length, 1);
        l = await call('GET', '/api/ai/reports?limit=1', { jar: carol }); assert.ok(l.json.next);
        const page2 = await call('GET', '/api/ai/reports?limit=1&before=' + encodeURIComponent(l.json.next), { jar: carol }); assert.equal(page2.json.items[0].section, 'Writing');
        // one whole check: the feedback, the task and the student's own text
        const one = await call('GET', '/api/ai/reports/' + w.json.reportId, { jar: carol });
        assert.equal(one.status, 200); assert.equal(one.json.report.report.answer, essay); assert.equal(one.json.report.report.task.kind, 'task2');
        assert.ok(one.json.report.report.grammar.length && one.json.report.report.sampleAnswer); assert.ok(!('userId' in one.json.report));
        // only the owner: another student, a visitor, made-up ids
        assert.equal((await call('GET', '/api/ai/reports/' + w.json.reportId, { jar: dave })).status, 404);
        assert.equal((await call('DELETE', '/api/ai/reports/' + w.json.reportId, { jar: dave })).status, 404);
        assert.equal((await call('GET', '/api/ai/reports/' + w.json.reportId)).status, 401);
        assert.equal((await call('GET', '/api/ai/reports')).status, 401);
        assert.equal((await call('GET', '/api/ai/reports', { jar: dave })).json.items.length, 0);
        for (const bad of ['abc', '..%2F..%2Fdb', "1'or'1'='1", '00000000-0000-0000-0000-000000000000']) assert.equal((await call('GET', '/api/ai/reports/' + bad, { jar: carol })).status, 404, bad);
        assert.equal((await call('GET', '/api/ai/reports?section=<x>&before=nonsense&limit=9999', { jar: carol })).status, 200);
        // admins see the bands only, never the texts
        const carolId = (await call('GET', '/api/auth/me', { jar: carol })).json.user.id;
        const drawer = await call('GET', '/api/admin/users/' + carolId, { jar: boss });
        assert.equal(drawer.json.aiReports.length, 2); assert.ok(!JSON.stringify(drawer.json.aiReports).includes('People is very good'));
        // the student deletes one; deleting the account deletes the rest (local mode: one file per account, not in db.json)
        assert.ok(!fs.readFileSync(path.join(tmp, 'db.json'), 'utf8').includes('People is very good'), 'the checks are not in db.json');
        assert.equal((await call('DELETE', '/api/ai/reports/' + w.json.reportId, { jar: carol })).status, 200);
        assert.equal((await call('GET', '/api/ai/reports/' + w.json.reportId, { jar: carol })).status, 404);
        assert.equal((await call('DELETE', '/api/admin/users/' + carolId, { jar: boss })).status, 200);
        assert.ok(!fs.existsSync(path.join(tmp, 'ai-reports', carolId + '.json')));
        await call('DELETE', '/api/admin/materials/' + sp.id, { jar: boss });
        ok('AI feedback archive: every check kept with its feedback, light list with paging, only the owner reads or deletes it, admins see bands only, deleted with the account');
      } finally { if (env2.AI_PROVIDER === undefined) delete process.env.AI_PROVIDER; else process.env.AI_PROVIDER = env2.AI_PROVIDER; }
    }

    // --- packs: a Cyrillic or symbol name gets its own address; made-up ids never reach the database
    {
      const a = await call('POST', '/api/admin/packs', { jar: boss, body: { skill: 'reading', title: 'Пакет 7' } });
      const b = await call('POST', '/api/admin/packs', { jar: boss, body: { skill: 'reading', title: 'Пакет 8' } });
      const c = await call('POST', '/api/admin/packs', { jar: boss, body: { skill: 'reading', title: '★★★' } });
      assert.equal(a.status, 201); assert.equal(b.status, 201); assert.equal(c.status, 201);
      assert.equal(a.json.pack.slug, 'paket-7'); assert.equal(b.json.pack.slug, 'paket-8'); assert.ok(/^p[0-9a-z]+$/.test(c.json.pack.slug));
      assert.equal((await call('GET', '/full/reading/paket-7')).status, 200);
      const vj = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'vercel.json'), 'utf8'));
      assert.ok(vj.functions['api/index.js'].includeFiles.length <= 256, 'Vercel refuses a longer includeFiles');
      const rw = vj.rewrites.find((x) => x.source.startsWith('/full/reading/:pack'));
      assert.equal(rw.destination, '/full-tests/pack', 'with cleanUrls a rewrite to "….html" is a 404 on Vercel');
      assert.ok(!vj.rewrites.some((x) => /\.html$/.test(x.destination)), 'no rewrite points at a .html file');
      // the browser files use the same rule (assets/js/access.js, full-tests.js)
      for (const f of ['assets/js/access.js', 'assets/js/full-tests.js']) {
        const src = fs.readFileSync(path.join(__dirname, '..', f), 'utf8'); const fn = src.match(/var CYR = [^\n]+\n\s+function slugify\(s\) \{[\s\S]+?\n\s{4}\}/)[0];
        const slugify = new Function(fn + '; return slugify;')();
        assert.equal(slugify('Пакет 7'), 'paket-7', f); assert.equal(slugify('★★★'), c.json.pack.slug, f); assert.equal(slugify('Pack 6'), 'pack-6', f);
      }
      for (const x of [a, b, c]) await call('DELETE', '/api/admin/packs/' + x.json.pack.id, { jar: boss });
      assert.equal((await call('GET', '/exam/reading/not-a-real-id')).status === 500, false);
      assert.equal((await call('POST', '/api/orders/' + encodeURIComponent('x),userId.eq.(y') + '/cancel', { jar: boss })).status, 404);
      ok('packs: Cyrillic / symbol names get their own address, Vercel rewrites point at clean URLs, the browser uses the same rule, bad ids are a 404');
    }

    // --- Full Mock Tests (mock-tests.js): made in the admin panel, papers drawn and marked on the server, papers only inside an attempt
    {
      const env3 = { AI_PROVIDER: process.env.AI_PROVIDER }; process.env.AI_PROVIDER = 'mock';
      const MT = require('../mock-tests.js')._test;
      try {
        // jars that keep several cookies (the session and the mock attempt), and fixed sets of cookies
        const mjar = () => { const c = {}; return { get: () => Object.entries(c).map(([k, v]) => k + '=' + v).join('; '), set: (v) => { const i = v.indexOf('='); c[v.slice(0, i)] = v.slice(i + 1); } }; };
        const fixedJar = (...cs) => ({ get: () => cs.filter(Boolean).join('; '), set: () => {} });
        const cookieOf = (j, name) => j.get().split('; ').find((x) => x.startsWith(name + '=')) || '';
        const erin = mjar(), finn = mjar();
        for (const [name, email, j] of [['Erin', 'erin@example.com', erin], ['Finn', 'finn@example.com', finn]]) {
          const hp = handler.hashPassword('Tr1cky-pass-77');
          await handler.store.insertUser({ id: crypto.randomUUID(), name, email, role: 'user', plan: 'Free', premiumActive: false, premiumExpiresAt: null, passwordHash: hp.hash, passwordSalt: hp.salt, emailVerified: true, createdAt: new Date().toISOString() });
          assert.equal((await call('POST', '/api/auth/login', { jar: j, body: { email, password: 'Tr1cky-pass-77' } })).status, 200);
        }
        // admin panel: only admins; the papers are checked
        assert.equal((await call('GET', '/api/admin/mocks', { jar: erin })).status, 403);
        const opts = (await call('GET', '/api/admin/mocks', { jar: boss })).json;
        assert.ok(opts.mocks.some((x) => x.id === 'random' && x.builtin) && opts.options.builtin.reading.length >= 10 && opts.options.builtin.listening.length >= 10);
        assert.equal((await call('POST', '/api/admin/mocks', { jar: boss, body: { title: 'Bad', papers: { reading: { src: 'builtin', id: 'nope' } } } })).status, 400);
        const partR = (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'reading', title: 'Part only', data: { passage: 'Text.', questions: [{ type: 'short', prompt: 'q', answer: 'a' }] } } })).json.item;
        assert.equal((await call('POST', '/api/admin/mocks', { jar: boss, body: { title: 'Bad', papers: { reading: { src: 'material', id: partR.id } } } })).status, 400, 'a Part test is not a whole paper');
        const fixed = (await call('POST', '/api/admin/mocks', { jar: boss, body: { title: 'Fixed mock', access: 'free', modes: 'real', papers: { listening: { src: 'builtin', id: 'm16' }, reading: { src: 'builtin', id: 'm15' }, writing: { src: 'builtin', id: 'm14' } } } })).json.mock;
        assert.ok(fixed && fixed.id && fixed.papers.reading.id === 'm15');
        // an admin-made paper (a Draft: used only in mocks) for Reading, Listening and Writing
        const rq = []; for (let i = 0; i < 40; i++) rq.push({ type: i < 13 ? 'short' : i < 26 ? 'tfng' : 'short', passage: i < 13 ? 1 : i < 26 ? 2 : 3, prompt: 'Q' + (i + 1), answer: i >= 13 && i < 26 ? 'TRUE' : 'ans' + i });
        const fr = (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'reading', title: 'Mock reading', published: false, data: { mode: 'full', passages: [{ title: 'A', passage: 'One.' }, { title: 'B', passage: 'Two.' }, { title: 'C', passage: 'Three.' }], questions: rq } } })).json.item;
        const lq = []; for (let i = 0; i < 40; i++) lq.push({ type: 'gap', passage: Math.floor(i / 10) + 1, prompt: 'Gap ____', answer: 'w' + i });
        const fl = (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'listening', title: 'Mock listening', published: false, data: { mode: 'full', audioUrl: 'https://cdn.example.com/a.mp3', questions: lq } } })).json.item;
        const fw = (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'writing', title: 'Mock writing', published: false, data: { mode: 'full', tasks: [{ kind: 'task1', prompt: 'Describe the chart.', minWords: 150 }, { kind: 'task2', prompt: 'Discuss cars in cities.', minWords: 250 }] } } })).json.item;
        const made = await call('POST', '/api/admin/mocks', { jar: boss, body: { title: 'Teacher mock', access: 'max', papers: { listening: { src: 'material', id: fl.id }, reading: { src: 'material', id: fr.id }, writing: { src: 'material', id: fw.id } } } });
        assert.equal(made.status, 201, made.text); const tm = made.json.mock;
        // the cards: everybody sees them, no paper is named, the plan of each card
        const pub = await call('GET', '/api/mocks'); const pubText = pub.text;
        assert.equal(pub.status, 200); assert.ok(pub.json.mocks.length >= 3 && !pub.json.signedIn);
        for (const secret of ['m16', 'm15', 'm14', fr.id, fl.id, fw.id, '"papers"']) assert.ok(!pubText.includes(secret), 'the cards never name a paper: ' + secret);
        const card = (j, id) => call('GET', '/api/mocks', { jar: j }).then((r) => r.json.mocks.find((x) => x.id === id));
        assert.equal((await card(erin, tm.id)).locked, true); assert.equal((await card(erin, fixed.id)).locked, false);
        // starting: sign-in and plan; the mode the admin allows
        assert.equal((await call('POST', '/api/mocks/' + tm.id + '/start', { body: {} })).status, 401);
        assert.equal((await call('POST', '/api/mocks/' + tm.id + '/start', { jar: erin, body: {} })).status, 403);
        assert.equal((await call('POST', '/api/mocks/nope/start', { jar: erin, body: {} })).status, 404);
        const st = await call('POST', '/api/mocks/' + fixed.id + '/start', { jar: erin, body: { mode: 'practice' } });
        assert.equal(st.status, 200); const att = st.json.attempt;
        assert.equal(att.mode, 'real', 'this mock is Real exam only'); assert.ok(/ieltsx_mock=/.test(st.headers.get('set-cookie')) && /HttpOnly/.test(st.headers.get('set-cookie')));
        assert.equal(att.papers.reading.file, '/full-mock/reading-m15.html'); assert.equal(att.papers.writing.task1.img, '/full-mock/assets/img/m14-task1.png');
        const erinSess = cookieOf(erin, 'ieltsx_session'), finnSess = cookieOf(finn, 'ieltsx_session'); assert.ok(erinSess && finnSess);
        const mock1 = st.headers.get('set-cookie').split(';')[0];
        const erinM = fixedJar(erinSess, mock1), erinS = fixedJar(erinSess);
        // the paper files: only inside the attempt, only its own papers; tests.js never
        assert.equal((await call('GET', '/full-mock/reading-m15.html', { jar: erinM })).status, 200);
        assert.equal((await call('GET', '/full-mock/reading-m9', { jar: erinM })).status, 403);
        assert.equal((await call('GET', '/full-mock/reading-m15', { jar: erinS })).status, 403, 'no attempt cookie');
        assert.equal((await call('GET', '/full-mock/reading-m15')).status, 401);
        assert.equal((await call('GET', '/full-mock/js/tests.js', { jar: boss })).status, 404);
        assert.equal((await call('GET', '/full-mock/js/listening.js', { jar: erinS })).status, 403);
        assert.equal((await call('GET', '/full-mock/js/listening.js', { jar: erinM })).status, 200);
        assert.equal((await call('GET', '/full-mock/index.html')).status, 200, 'the shell itself is open: it asks the server');
        assert.equal((await call('GET', '/api/access/check?page=' + encodeURIComponent('/full-mock/reading-m15'), { jar: erinM })).json.allowed, true, 'the question middleware.js asks on Vercel');
        assert.equal((await call('GET', '/api/access/check?page=' + encodeURIComponent('/full-mock/reading-m9'), { jar: erinM })).json.allowed, false);
        const finnM = fixedJar(finnSess, mock1);
        assert.equal((await call('GET', '/full-mock/reading-m15', { jar: finnM })).status, 403, 'another account cannot use the cookie');
        // finishing: marked again on the server (the page's claim is not trusted), once, by the owner only
        const rk = MT.builtinReadingKey('m15'), lk = MT.builtinListeningKey('m16'); assert.equal(Object.keys(rk).length, 40); assert.equal(Object.keys(lk).length, 40);
        const ra = {}; Object.keys(rk).forEach((q) => { ra[q] = rk[q].split('|')[0].toLowerCase(); });
        const la = {}; Object.keys(lk).forEach((q, i) => { la[q] = i < 30 ? lk[q].split('|')[0] : 'wrong'; });
        assert.equal((await call('POST', '/api/mock/finish', { jar: finn, body: { token: att.token, reading: { answers: ra } } })).status, 403);
        const fin = await call('POST', '/api/mock/finish', { jar: erin, body: { token: att.token, listening: { answers: la, correct: 40 }, reading: { answers: ra, correct: 40 }, viol: [1] } });
        assert.equal(fin.status, 200, fin.text); assert.equal(fin.json.reading.correct, 40); assert.equal(fin.json.reading.band, 9); assert.equal(fin.json.listening.correct, 30); assert.equal(fin.json.listening.band, 7); assert.equal(fin.json.flagged, true);
        assert.equal((await call('POST', '/api/mock/finish', { jar: erin, body: { token: att.token, listening: { answers: lk, correct: 40 } } })).json.duplicate, true);
        const rows = (await call('GET', '/api/results', { jar: erin })).json.results.filter((x) => x.bucket === 'Mock');
        assert.equal(rows.length, 2); assert.ok(rows.some((x) => x.section === 'Listening' && x.band === 7 && x.scoreCorrect === 30) && rows.every((x) => x.testKey.startsWith('/mock/' + fixed.id + '/')));
        assert.equal((await card(erin, fixed.id)).attempts, 1);
        // the Writing of the attempt goes to the AI with the task from the server, never from the page
        const w = await call('POST', '/api/ai/writing', { jar: erin, body: { mockToken: att.token, mockTask: 'task2', taskPrompt: 'IGNORED', answer: Array(30).fill('Competition for jobs is getting harder for older people.').join(' ') } });
        assert.equal(w.status, 200, w.text); assert.ok(w.json.saved);
        assert.equal((await call('POST', '/api/ai/writing', { jar: finn, body: { mockToken: att.token, mockTask: 'task2', answer: Array(30).fill('word').join(' ') } })).status, 403);
        // resume (after a reload): the same attempt; a forged token is refused
        assert.equal((await call('POST', '/api/mock/resume', { jar: erin, body: { token: att.token } })).json.attempt.id, att.id);
        assert.equal((await call('POST', '/api/mock/resume', { jar: erin, body: { token: 'x.y' } })).status, 410);
        // the admin-made papers: built from the test, only inside the attempt; marked against the test in the database
        await call('POST', `/api/admin/users/${(await call('GET', '/api/auth/me', { jar: erin })).json.user.id}/premium`, { jar: boss, body: { plan: 'Max', days: 30 } });
        const st2 = await call('POST', '/api/mocks/' + tm.id + '/start', { jar: erin, body: { mode: 'practice' } }); assert.equal(st2.status, 200, st2.text);
        const a2 = st2.json.attempt; const erinM2 = fixedJar(erinSess, st2.headers.get('set-cookie').split(';')[0]);
        assert.equal(a2.mode, 'practice'); assert.equal(a2.papers.reading.file, '/full-mock/paper/reading/' + fr.id); assert.deepEqual(a2.papers.writing.task2.lines, ['Discuss cars in cities.']);
        const rp = await call('GET', a2.papers.reading.file, { jar: erinM2 });
        assert.equal(rp.status, 200); assert.ok(rp.text.includes('/full-mock/js/bridge.js') && rp.text.includes('window.READING_TEST') && !rp.text.includes('access-gate.js') && !rp.text.includes('test-complete.js') && rp.text.includes('ieltsx_mock_reading_'));
        const lp = await call('GET', a2.papers.listening.file, { jar: erinM2 });
        assert.equal(lp.status, 200); assert.ok(lp.text.includes('/full-mock/js/bridge.js') && !lp.text.includes('access-gate.js'));
        assert.equal((await call('GET', a2.papers.reading.file, { jar: erinM })).status, 403, 'the first attempt does not have this paper');
        assert.equal((await call('GET', a2.papers.reading.file, { jar: erinS })).status, 403);
        const ra2 = {}; rq.forEach((q, i) => { ra2[i + 1] = i < 20 ? q.answer : 'x'; });
        const fin2 = await call('POST', '/api/mock/finish', { jar: erin, body: { token: a2.token, reading: { answers: ra2, correct: 20 } } });
        assert.equal(fin2.json.reading.correct, 20); assert.equal(fin2.json.flagged, false); assert.equal(fin2.json.listening, null);
        // the mock attempts of a student in the admin panel (no paper names)
        const erinId = (await call('GET', '/api/auth/me', { jar: erin })).json.user.id;
        const adm = await call('GET', '/api/admin/mocks/attempts/' + erinId, { jar: boss });
        assert.equal(adm.json.items.length, 2); assert.ok(!adm.text.includes('"pp"'));
        const drawer = await call('GET', '/api/admin/users/' + erinId, { jar: boss });
        assert.equal(drawer.json.mockAttempts.length, 2); assert.ok(!drawer.text.includes('m15') && drawer.json.mockAttempts.some((a) => a.flags && a.flags.length && a.viol === 1));
        // admin: hide, edit, delete; the built-in mock is reset, never lost
        assert.equal((await call('PATCH', '/api/admin/mocks/' + fixed.id, { jar: boss, body: { published: false } })).status, 200);
        assert.ok(!(await call('GET', '/api/mocks', { jar: erin })).json.mocks.some((x) => x.id === fixed.id));
        assert.equal((await call('POST', '/api/mocks/' + fixed.id + '/start', { jar: erin, body: {} })).status, 404);
        assert.equal((await call('PATCH', '/api/admin/mocks/random', { jar: boss, body: { title: 'Renamed', access: 'ultra' } })).json.mock.title, 'Renamed');
        assert.equal((await call('DELETE', '/api/admin/mocks/random', { jar: boss })).status, 200);
        const back = (await call('GET', '/api/admin/mocks', { jar: boss })).json.mocks.find((x) => x.id === 'random'); assert.equal(back.title, 'Full Mock Test'); assert.equal(back.access, 'standard');
        for (const id of [fixed.id, tm.id]) assert.equal((await call('DELETE', '/api/admin/mocks/' + id, { jar: boss })).status, 200);
        for (const m2 of [partR, fr, fl, fw]) await call('DELETE', '/api/admin/materials/' + m2.id, { jar: boss });
        // the marking rule is the one of the exam pages
        assert.ok(MT.matches(' The  River. ', '(the) river') && MT.matches('ten thousand', 'ten thousand|10,000') && !MT.matches('', 'x') && MT.matches('‘s', "'s"));
        assert.deepEqual(MT.cleanAnswers({ '21-22': 'B, D', 3: 'x', bad: 'y' }), { 21: 'B', 22: 'D', 3: 'x' });
        ok('Full Mock Tests: admin-made mocks and papers, cards never name a paper, plan + mode, papers only inside the attempt, marked again on the server, once, Writing task from the server, resume, hide / reset');
      } finally { if (env3.AI_PROVIDER === undefined) delete process.env.AI_PROVIDER; else process.env.AI_PROVIDER = env3.AI_PROVIDER; }
    }

    // --- live quiz games (quiz-game.js): made by admins, a PIN, players with a signed token, points on the server
    {
      const G = require('../quiz-game.js')._test;
      assert.equal((await call('GET', '/api/admin/games')).status, 401);
      assert.equal((await call('GET', '/api/admin/games', { jar: user })).status, 403);
      assert.equal((await call('POST', '/api/admin/games', { jar: boss, body: { title: 'x', questions: [{ text: 'q', answers: ['a', 'b'], correct: [] }] } })).status, 400, 'no right answer');
      assert.equal((await call('POST', '/api/admin/games', { jar: boss, body: { title: 'x', questions: [{ text: 'q', answers: ['Yes', 'yes '], correct: [0] }] } })).status, 400, 'two answers the same');
      const made = await call('POST', '/api/admin/games', { jar: boss, body: { title: 'Huquq: 1-bob', subject: 'Huquq', questions: [
        { text: 'Konstitutsiya qachon qabul qilingan?', answers: ['1991', '1992', '', '1993'], correct: [1], time: 10 },
        { type: 'tf', text: 'x > 1 when x = 2', answers: ['True', 'False'], correct: [0], time: 5, points: 2 }] } });
      assert.equal(made.status, 201, made.text); const quiz = made.json.quiz;
      assert.deepEqual(quiz.questions[0].answers, ['1991', '1992', '1993'], 'an empty answer box is left out'); assert.equal(quiz.questions[1].text, 'x > 1 when x = 2');
      const list = await call('GET', '/api/admin/games', { jar: boss }); assert.ok(list.json.quizzes.some((q) => q.id === quiz.id && q.count === 2 && !q.questions));
      const pin = (await call('POST', '/api/admin/games/' + quiz.id + '/host', { jar: boss })).json.pin; assert.ok(/^\d{6}$/.test(pin));
      assert.equal((await call('POST', '/api/game/pin', { body: { pin: pin === '123456' ? '654321' : '123456' } })).status, 404);
      assert.equal((await call('POST', '/api/game/pin', { body: { pin } })).json.title, 'Huquq: 1-bob');
      const join = (name) => call('POST', '/api/game/join', { body: { pin, name } });
      const a = (await join('Ali')).json.token, v = (await join('Vali')).json.token;
      assert.equal((await join('ALI')).status, 409, 'nicknames are unique');
      const as = (tk) => ({ 'x-game-token': tk });
      const state = (tk) => call('GET', '/api/game/state', { headers: as(tk) }).then((r) => r.json);
      assert.equal((await state(a)).phase, 'lobby'); assert.equal((await call('GET', '/api/game/state', { headers: as('x.y') })).status, 401);
      const host = (body) => call('POST', '/api/admin/games/live/' + pin, { jar: boss, body });
      assert.equal((await host({ action: 'start' })).status, 200);
      assert.equal((await call('POST', '/api/game/answer', { headers: as(a), body: { q: 0, c: 1 } })).status, 409, 'not before the answers open');
      const live = G.mem.get('game-live:' + pin); live.openAt = Date.now() - 1000; live.endsAt = live.openAt + 10000;
      const s1 = await call('GET', '/api/game/state', { headers: as(a) }); assert.equal(s1.json.phase, 'answer'); assert.ok(!s1.text.includes('"correct"'), 'the right answer is not sent while the clock runs');
      assert.ok(s1.json.mode === 'classic' && s1.json.question.count === 3 && !s1.json.question.text && !s1.json.question.answers && !s1.text.includes('1992'), 'classic: only the shapes on the phones');
      assert.equal((await call('POST', '/api/game/answer', { headers: as(a), body: { q: 0, c: 1 } })).status, 200);
      assert.equal((await call('POST', '/api/game/answer', { headers: as(a), body: { q: 0, c: 0 } })).json.duplicate, true, 'an answer counts once');
      await call('POST', '/api/game/answer', { headers: as(v), body: { q: 0, c: 0 } });
      assert.equal((await state(a)).you.score, 0, 'the score of this question shows only when it closes');
      assert.equal((await host({ action: 'reveal', q: 0 })).status, 200);
      const ra = await state(a), rv = await state(v);
      assert.ok(ra.result.ok && ra.result.pts > 900 && ra.result.pts <= 1000 && ra.you.score === ra.result.pts); assert.ok(!rv.result.ok && rv.result.pts === 0);
      assert.deepEqual((await call('GET', '/api/admin/games/live/' + pin, { jar: boss })).json.dist, [1, 1, 0]);
      const board = await host({ action: 'next', q: 0 }); assert.equal(board.json.phase, 'scoreboard');
      assert.ok(board.json.players[0].name === 'Ali' && board.json.players[0].gain > 900 && board.json.players[1].rank === 2 && board.json.auto === true, 'the host sees every place and the points');
      const sv = await state(v); assert.equal(sv.you.rank, 2); assert.equal(sv.you.behind.name, 'Ali'); assert.equal(sv.you.behind.points, ra.result.pts);
      assert.equal((await host({ action: 'next', q: 0 })).json.q, 1); assert.equal((await host({ action: 'next', q: 0 })).status, 409, 'a second click does not skip a question');
      assert.equal((await host({ action: 'end' })).json.phase, 'final');
      const fin = await state(a); assert.equal(fin.phase, 'final'); assert.equal(fin.you.rank, 1); assert.equal(fin.top[0].name, 'Ali');
      const reps = (await call('GET', '/api/admin/games', { jar: boss })).json.reports; const rep = reps.find((r) => r.pin === pin);
      assert.ok(rep && rep.count === 2 && rep.winner.name === 'Ali' && rep.mode === 'classic');
      const full = (await call('GET', '/api/admin/games/reports/' + rep.sid, { jar: boss })).json.report;
      assert.equal(full.questions[0].right, 1); assert.deepEqual(full.players[0].a[0].slice(0, 2), [1, 1], 'every answer of every player is in the report'); assert.equal(full.players[1].a[0][1], 0);
      assert.equal((await host({ action: 'close' })).json.closed, true); assert.equal((await state(a)).phase, 'gone');
      // the second game type: the question and the answers on every phone (never the right answer before the end)
      const pin2 = (await call('POST', '/api/admin/games/' + quiz.id + '/host', { jar: boss, body: { mode: 'phone' } })).json.pin;
      assert.equal((await call('POST', '/api/game/pin', { body: { pin: pin2 } })).json.mode, 'phone');
      const p2 = (await call('POST', '/api/game/join', { body: { pin: pin2, name: 'Sardor' } })).json.token;
      assert.equal((await call('POST', '/api/admin/games/live/' + pin2, { jar: boss, body: { action: 'auto', auto: false } })).json.auto, false);
      await call('POST', '/api/admin/games/live/' + pin2, { jar: boss, body: { action: 'start' } });
      const live2 = G.mem.get('game-live:' + pin2); live2.openAt = Date.now() - 500; live2.endsAt = live2.openAt + 10000;
      const s2 = await call('GET', '/api/game/state', { headers: as(p2) });
      assert.ok(s2.json.mode === 'phone' && s2.json.question.text.includes('Konstitutsiya') && s2.json.question.answers.length === 3 && !s2.text.includes('"correct"'));
      assert.equal((await call('POST', '/api/admin/games/live/' + pin2, { jar: boss, body: { action: 'close' } })).json.closed, true);
      assert.ok(G.pointsFor({ time: 20, points: 1 }, 0) === 1000 && G.pointsFor({ time: 20, points: 1 }, 20000) === 500 && G.pointsFor({ time: 20, points: 2 }, 0) === 2000 && G.pointsFor({ time: 20, points: 0 }, 0) === 0);
      assert.equal((await call('GET', '/quiz-game.js')).status, 404); assert.equal((await call('GET', '/game')).status, 200); assert.equal((await call('GET', '/game-host')).status, 200);
      assert.equal((await call('DELETE', '/api/admin/games/' + quiz.id, { jar: boss })).status, 200);
      // the site logo at fixed addresses (favicon, Google, link previews): the built-in one, then the one chosen in the panel
      const fav = await call('GET', '/favicon.ico'); assert.equal(fav.status, 200); assert.ok(/^image\//.test(fav.headers.get('content-type')));
      assert.equal((await call('GET', '/logo.png')).status, 200);
      await call('POST', '/api/admin/branding', { jar: boss, body: { iconUrl: '/assets/ieltsx-only-logo-BajnupZg.png' } });
      const ic = await fetch(base + '/icon.png'); const icBuf = Buffer.from(await ic.arrayBuffer());
      assert.equal(ic.status, 200); assert.equal(icBuf.length, fs.statSync(path.join(__dirname, '..', 'assets', 'ieltsx-only-logo-BajnupZg.png')).size, '/icon.png sends the icon chosen in the panel');
      await call('POST', '/api/admin/branding', { jar: boss, body: {} });
      ok('live quiz games: admin only, PIN, two game types (classic: shapes only / phone), unique nicknames, signed players, no right answer before the end, points on the server, once, full ranking, points behind, report with every answer, close; the logo at fixed addresses');
    }

    // --- sign-in help: a Google-only account, a password set by an admin, an e-mail saved with capitals
    {
      const dbFile = path.join(tmp, 'db.json'); const d = JSON.parse(fs.readFileSync(dbFile, 'utf8')); const gid = crypto.randomUUID();
      d.users.push({ id: gid, name: 'Gina', email: 'Gina.Google@Example.com', role: 'user', plan: 'Free', premiumActive: false, premiumExpiresAt: null, passwordHash: '', passwordSalt: '', emailVerified: true, createdAt: new Date().toISOString() });
      fs.writeFileSync(dbFile, JSON.stringify(d, null, 2));
      let r = await call('POST', '/api/auth/login', { body: { email: 'gina.google@example.com', password: 'Some-pass-123' } });
      assert.equal(r.status, 401); assert.ok(/Google/.test(r.json.error), 'a Google-only account is told to use Google');
      assert.equal((await call('POST', '/api/auth/login', { body: { email: 'not-an-email', password: 'x' } })).status, 400);
      assert.equal((await call('POST', '/api/admin/users/' + gid + '/password', { jar: user, body: { password: 'Fresh-pass-901' } })).status, 403);
      assert.equal((await call('POST', '/api/admin/users/' + gid + '/password', { jar: boss, body: { password: '12345678' } })).status, 400, 'the password rules apply');
      assert.equal((await call('POST', '/api/admin/users/' + bossId + '/password', { jar: boss, body: { password: 'Fresh-pass-901' } })).status, 400, 'not for your own account');
      assert.equal((await call('POST', '/api/admin/users/' + gid + '/password', { jar: boss, body: { password: 'Fresh-pass-901' } })).status, 200);
      r = await call('POST', '/api/auth/login', { body: { email: 'GINA.google@example.com', password: 'Fresh-pass-901' } }); assert.equal(r.status, 200, 'an e-mail saved with capitals signs in');
      assert.ok((await call('GET', '/api/admin/audit?limit=20', { jar: boss })).json.entries.some((e) => e.action === 'user.password'), 'recorded in the activity log');
      ok('sign-in help: Google-only accounts are told so, an admin sets a password, e-mails saved with capitals are found');
    }

    // --- predictions (predictions.js): made in the admin panel, locked by plan on the server
    {
      assert.ok([403, 404].includes((await call('GET', '/predictions.js')).status), 'the server module is private');
      assert.equal((await call('GET', '/assets/js/predictions-page.js')).status, 200, 'the page script is public');
      let r = await call('GET', '/api/predictions'); assert.equal(r.status, 200); assert.ok(r.json.collections.length >= 17, 'the four collections of the old page and the exam reports: seven of writing, six of speaking');
      const rep = r.json.collections.find((c) => c.id === 'pred-writing-dec-2026'); assert.ok(rep && rep.locked && rep.items === undefined && rep.count > 100 && rep.lastSeen === '2026-12-22', 'the writing reports: size and last day only');
      r = await call('GET', '/api/admin/predictions', { jar: boss }); const repItems = r.json.collections.find((c) => c.id === rep.id).items;
      for (const [id, least] of [['pred-writing-nov-2026', 130], ['pred-writing-oct-2026', 90], ['pred-writing-sep-2026', 26], ['pred-writing-aug-2026', 40], ['pred-writing-jul-2026', 65]]) { const its = r.json.collections.find((c) => c.id === id).items; assert.ok(its.length > least && its.every((i) => i.date && i.text && (i.part === 'Task 2' || fs.existsSync(path.join(__dirname, '..', i.image)))), id + ' ' + its.length); }
      for (const [id, n] of [['pred-writing-apr-jun-2026', 100], ['pred-speaking-dec-2026', 98], ['pred-speaking-nov-2026', 68], ['pred-speaking-oct-2026', 39], ['pred-speaking-jun-aug-2026', 59], ['pred-speaking-may-2026', 57], ['pred-speaking-jan-apr-2026', 101]]) { const c = r.json.collections.find((x) => x.id === id); assert.equal(c.items.length, n, id); assert.ok(c.items.every((i) => i.date && i.text && i.title && (i.part !== 'Task 1' || fs.existsSync(path.join(__dirname, '..', i.image)))), id); }
      assert.ok(repItems.every((i) => i.date && (i.part === 'Task 2' || fs.existsSync(path.join(__dirname, '..', i.image)))), 'every task has its day, every Task 1 its picture'); assert.equal(new Set(repItems.map((i) => i.id)).size, repItems.length);
      const saved = await call('POST', '/api/admin/predictions', { jar: boss, body: { collection: { id: rep.id, title: 'Writing Dec', skill: 'writing', plan: 'max', items: repItems } } }); assert.equal(saved.json.collection.items.length, repItems.length, 'an admin can edit it');
      assert.equal((await call('DELETE', '/api/admin/predictions/' + rep.id, { jar: boss })).status, 200); assert.ok(!(await call('GET', '/api/predictions')).json.collections.some((c) => c.id === rep.id), 'a deleted one does not come back'); r = await call('GET', '/api/predictions');
      assert.ok(r.json.collections.every((c) => !c.items), 'the list never carries questions or links');
      assert.equal((await call('GET', '/api/admin/predictions')).status, 401);
      assert.equal((await call('GET', '/api/admin/predictions', { jar: user })).status, 403);
      assert.equal((await call('POST', '/api/admin/predictions', { jar: boss, body: { collection: { title: 'X', skill: 'reading', items: [{ kind: 'test', title: 'bad', href: 'javascript:alert(1)' }] } } })).status, 400, 'a test needs a link of the site');
      assert.equal((await call('POST', '/api/admin/predictions', { jar: boss, body: { collection: { title: ' ', skill: 'reading' } } })).status, 400, 'a name is needed');
      assert.equal((await call('POST', '/api/admin/predictions', { jar: boss, body: { collection: { title: 'Y', skill: 'maths' } } })).status, 400, 'a known skill');
      r = await call('POST', '/api/admin/predictions', { jar: boss, body: { collection: { title: 'Speaking Max', skill: 'speaking', plan: 'max', items: [
        { kind: 'question', part: 'Part 1', text: 'Where is your hometown?', hot: true }, { kind: 'test', title: 'Reading 1', href: '/full-tests/reading/test-1' }, { kind: 'question', text: '' }] } } });
      assert.equal(r.status, 201); const maxId = r.json.collection.id;
      assert.equal(r.json.collection.items.length, 2, 'empty rows are dropped'); assert.equal(r.json.collection.hot, 1); assert.equal(r.json.collection.items[0].title, 'Where is your hometown?', 'the title comes from the question');
      const freeId = (await call('POST', '/api/admin/predictions', { jar: boss, body: { collection: { title: 'Writing free', skill: 'writing', plan: 'free', items: [{ kind: 'question', part: 'Task 2', text: 'Some people think so.' }] } } })).json.collection.id;
      const hiddenId = (await call('POST', '/api/admin/predictions', { jar: boss, body: { collection: { title: 'Draft', skill: 'reading', plan: 'free', published: false } } })).json.collection.id;
      r = await call('GET', '/api/predictions/' + maxId); assert.equal(r.status, 403); assert.equal(r.json.collection.items, undefined, 'a locked collection: no questions'); assert.equal(r.json.collection.count, 2); assert.ok(r.json.price.startsWith('/Price'));
      r = await call('GET', '/api/predictions/' + freeId); assert.equal(r.status, 200); assert.equal(r.json.collection.items[0].text, 'Some people think so.');
      assert.equal((await call('GET', '/api/predictions/' + hiddenId)).status, 404, 'hidden from students');
      assert.ok(!(await call('GET', '/api/predictions')).json.collections.some((c) => c.id === hiddenId));
      assert.equal((await call('GET', '/api/predictions/' + hiddenId, { jar: boss })).status, 200, 'admins can preview a hidden one');
      r = await call('GET', '/api/predictions/' + maxId, { jar: boss }); assert.equal(r.status, 200); assert.equal(r.json.collection.items.length, 2);
      r = await call('POST', '/api/admin/predictions', { jar: boss, body: { collection: { id: freeId, title: 'Writing free', skill: 'writing', plan: 'free', status: 'complete', items: [] } } }); assert.equal(r.status, 200); assert.equal(r.json.collection.status, 'complete');
      r = await call('POST', '/api/admin/predictions/order', { jar: boss, body: { ids: [hiddenId, freeId] } }); assert.equal(r.json.collections[0].id, hiddenId); assert.equal(r.json.collections[1].id, freeId);
      await call('POST', '/api/admin/predictions/' + hiddenId + '/publish', { jar: boss, body: { published: true } });
      assert.equal((await call('GET', '/api/predictions/' + hiddenId)).status, 200, 'published');
      assert.equal((await call('DELETE', '/api/admin/predictions/' + maxId, { jar: boss })).status, 200);
      assert.equal((await call('GET', '/api/predictions/' + maxId, { jar: boss })).status, 404, 'deleted');
      assert.equal((await call('GET', '/Predictions')).status, 200);
      ok('predictions: admin only, links checked, locked by plan on the server (no questions sent), drafts hidden, edit, order, publish, delete');
      // where and when an item came up in the real exam
      r = await call('POST', '/api/admin/predictions', { jar: boss, body: { collection: { title: 'Speaking Nov', skill: 'speaking', plan: 'free', items: [
        { kind: 'question', part: 'Part 1', text: 'Do you like rain?', date: '12.11.2026', place: 'Tashkent, IDP', module: 'academic', format: 'computer', seen: '7', note: 'asked twice' },
        { kind: 'question', part: 'Part 2', text: 'Describe a park.', date: '2026-02-30', place: 'Samarkand', module: 'sometimes', format: 'x', seen: -3 }] } } });
      assert.equal(r.status, 201); const nov = r.json.collection;
      assert.deepEqual([nov.items[0].date, nov.items[0].place, nov.items[0].module, nov.items[0].format, nov.items[0].seen], ['2026-11-12', 'Tashkent, IDP', 'academic', 'computer', 7], 'a typed date is understood');
      assert.deepEqual([nov.items[1].date, nov.items[1].module, nov.items[1].format, nov.items[1].seen], ['', '', '', 0], 'a day that does not exist and unknown values are dropped');
      r = await call('GET', '/api/predictions'); const novL = r.json.collections.find((c) => c.id === nov.id);
      assert.equal(novL.lastSeen, '2026-11-12'); assert.deepEqual(novL.places.slice().sort(), ['Samarkand', 'Tashkent, IDP']);
      r = await call('GET', '/api/predictions/' + nov.id); assert.equal(r.json.collection.items[0].note, 'asked twice');
      await call('DELETE', '/api/admin/predictions/' + nov.id, { jar: boss });
      ok('predictions: the day, the place, Academic / General, computer / paper and how often each question was reported');
    }

    // --- the sidebar of every page, managed in the admin panel (sidebar.js)
    {
      assert.ok([403, 404].includes((await call('GET', '/sidebar.js')).status), 'the server module is private');
      let r = await call('GET', '/api/sidebar'); assert.equal(r.status, 200); assert.equal(r.json.managed, false, 'nothing saved: the pages keep their own menu');
      assert.ok(r.json.items.some((i) => i.key === 'predictions') && r.json.items.length === 21, 'the built-in items, with Home, News & Updates, Videos, Books, Grammar');
      assert.equal((await call('GET', '/api/admin/sidebar')).status, 401); assert.equal((await call('GET', '/api/admin/sidebar', { jar: user })).status, 403);
      const sb = (await call('GET', '/api/admin/sidebar', { jar: boss })).json.sidebar;
      sb.groups.push({ id: 'g-0a1b2c3d', title: 'Courses' });
      sb.items.find((i) => i.key === 'game').visible = 'hidden';
      Object.assign(sb.items.find((i) => i.key === 'predictions'), { access: 'locked', plan: 'max', label: 'Exam Predictions' });
      sb.items.find((i) => i.key === 'vocabulary').visible = 'signed-in';
      sb.items.push({ key: 'c-00aa11bb', label: 'IELTS Course', href: '/Price', icon: 'graduation', group: 'g-0a1b2c3d', visible: 'all', access: 'free', badge: 'new' });
      sb.items.push({ key: 'c-00aa22cc', label: 'Team notes', href: '/admin', icon: 'lock', group: 'g-0a1b2c3d', visible: 'admins' });
      assert.equal((await call('POST', '/api/admin/sidebar', { jar: boss, body: { groups: sb.groups, items: sb.items.concat([{ key: 'c-00aa33dd', label: 'Bad', href: 'javascript:alert(1)', group: 'tools' }]) } })).status, 400, 'a link must be a page of the site or https');
      r = await call('POST', '/api/admin/sidebar', { jar: boss, body: { groups: sb.groups, items: sb.items } }); assert.equal(r.status, 200, JSON.stringify(r.json));
      const guest = (await call('GET', '/api/sidebar')).json, free = (await call('GET', '/api/sidebar', { jar: user })).json, adm = (await call('GET', '/api/sidebar', { jar: boss })).json;
      const has = (d, k) => d.items.some((i) => i.key === k); const it = (d, k) => d.items.find((i) => i.key === k);
      assert.ok(guest.managed && !has(guest, 'game') && !has(adm, 'game'), 'a hidden item is sent to nobody');
      assert.ok(!has(guest, 'vocabulary') && has(free, 'vocabulary'), 'signed-in only');
      assert.ok(!has(guest, 'c-00aa22cc') && !has(free, 'c-00aa22cc') && has(adm, 'c-00aa22cc'), 'admins only');
      assert.ok(it(free, 'predictions').locked && it(free, 'predictions').plan === 'max' && !it(adm, 'predictions').locked, 'locked for a Free student, open for an admin');
      assert.equal(it(guest, 'predictions').label, 'Exam Predictions'); assert.equal(it(guest, 'c-00aa11bb').badge, 'new');
      assert.ok(guest.groups.some((g) => g.title === 'Courses'));
      r = await call('POST', '/api/admin/sidebar/reset', { jar: boss }); assert.equal(r.status, 200);
      assert.equal((await call('GET', '/api/sidebar')).json.managed, false, 'reset: back to the menu of the pages');
      const sl = fs.readFileSync(path.join(__dirname, '..', 'assets/js/sidebar-links.js'), 'utf8');
      assert.ok(sl.includes("'/api/sidebar'") && sl.includes('ix-sidebar-cfg') && fs.readFileSync(path.join(__dirname, '..', 'auth.js'), 'utf8').includes("removeItem('ix-sidebar-cfg')"), 'the pages draw it, and forget it when the account changes');
      ok('sidebar: admin only, groups, new items, hidden / signed-in / admins only, free / locked by plan (worked out per visitor on the server), safe links, reset');
    }

    // --- UzCloud files (file-store.js): the recordings of the Listening tests in a private S3 bucket (UzCloud and Supabase are stand-ins here)
    {
      const F = require('../file-store'), SUPA = 'https://crdlbgmrroewgjdrnriu.supabase.co', MEDIA = SUPA + '/storage/v1/object/public/ieltsx-media/', S3 = 'https://s3.uzcstorage.uz';
      assert.ok([403, 404].includes((await call('GET', '/file-store.js')).status), 'the server module is private');
      assert.ok(F.presign({ region: 'us-east-1', accessKeyId: 'AKIAIOSFODNN7EXAMPLE', secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY' }, 'GET', 'https://examplebucket.s3.amazonaws.com/test.txt', Date.UTC(2013, 4, 24), 86400)
        .endsWith('X-Amz-Signature=aeeed9bbccd4d02ee5c0109b86d86835f995330da4c265957d157751f604d404'), 'the signed address of the AWS documentation');
      assert.equal(F.nameOf('', MEDIA + 'audio/1-a.mp3'), 'audio/1-a.mp3'); assert.equal(F.nameOf('https://x.supabase.co', 'https://x.supabase.co/storage/v1/object/public/ieltsx-media/audio/1-a.mp3'), 'audio/1-a.mp3');
      for (const u of ['', null, 'https://raw.githubusercontent.com/x/a.mp3', '/uploads/audio/a.mp3', MEDIA + 'images/a.png', MEDIA + 'audio/../pdf/a.mp3', MEDIA + 'audio/a.mp3?x=1', 'https://evil.example/storage/v1/object/public/ieltsx-media/audio/a.mp3']) assert.equal(F.nameOf('', u), '', String(u));

      const names = ['audio/1798000000001-one.mp3', 'audio/1798000000002-two.mp3', 'audio/1798000000003-gone.mp3'], original = (n) => Buffer.from('recording ' + n + ' '.repeat(300));
      const tests = []; for (const n of names) tests.push((await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'listening', title: 'Cloud ' + n.slice(20), published: true, data: { mode: 'part', sectionLabel: 'Section 1', audioUrl: MEDIA + n, questions: [{ type: 'gap', prompt: 'Name ____', answer: 'Tom' }] } } })).json.item);
      const sources = (html) => [...html.matchAll(/<source src="([^"]+)"/g)].map((x) => x[1].replace(/&amp;/g, '&')), play = async (t) => sources((await call('GET', '/exam/listening/' + t.id, { jar: boss })).text);
      const SECRET = 'top-secret-' + crypto.randomBytes(12).toString('hex'), cloud = { files: new Map(), open: false, down: false, badKey: false, spoil: '', puts: [] }, real = globalThis.fetch;
      const supa = { there: new Set(names.slice(0, 2)), down: false, looks: 0 };
      const answer = (status, body, headers) => new Response(body, { status, headers });
      globalThis.fetch = async (input, init = {}) => {
        const u = new URL(typeof input === 'string' ? input : input.url || String(input)), method = init.method || 'GET';
        if (u.origin === SUPA) {
          const n = (u.origin + u.pathname).slice(MEDIA.length), head = method === 'HEAD'; if (head) supa.looks++; if (supa.down) return answer(503, null);
          return supa.there.has(n) ? answer(200, head ? null : original(n), { 'content-type': 'audio/mpeg' }) : answer(400, head ? null : '{"error":"not_found"}');
        }
        if (u.origin !== S3) return real(input, init);
        if (cloud.down) { if (cloud.down === 503) return answer(503, '<Error><Code>SlowDown</Code></Error>'); throw new TypeError('fetch failed'); }
        const q = u.searchParams, name = decodeURIComponent(u.pathname).replace(/^\/ieltsx-test\/?/, '');
        if (!q.get('X-Amz-Signature')) return cloud.open ? answer(200, 'everybody') : answer(403, '<Error><Code>AccessDenied</Code></Error>');
        if (cloud.badKey) return answer(403, '<Error><Code>InvalidAccessKeyId</Code></Error>');
        const s = q.get('X-Amz-Date'), at = Date.parse(s.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/, '$1-$2-$3T$4:$5:$6Z')), secs = Number(q.get('X-Amz-Expires'));
        if (F.presign({ region: 'default', accessKeyId: 'TESTKEY0000000000001', secretAccessKey: SECRET }, method, u.origin + u.pathname, at, secs) !== u.href) return answer(403, '<Error><Code>SignatureDoesNotMatch</Code></Error>');
        if (at > Date.now() + 60000 || Date.now() > at + secs * 1000) return answer(403, '<Error><Code>AccessDenied</Code></Error>');
        if (method === 'PUT') { const b = Buffer.from(init.body); cloud.puts.push(name); cloud.files.set(name, name === cloud.spoil ? b.subarray(1) : b); return answer(200, ''); }
        if (method === 'DELETE') { cloud.files.delete(name); return answer(204, null); }
        const b = cloud.files.get(name); if (!b) return answer(404, '<Error><Code>NoSuchKey</Code></Error>');
        const range = /^bytes=(\d+)-(\d+)$/.exec((init.headers || {}).Range || ''); return range ? answer(206, b.subarray(Number(range[1]), Number(range[2]) + 1)) : answer(200, b);
      };
      const act = (a, body, j) => call('POST', '/api/admin/file-store/' + a, { jar: j || boss, body: body || {} }), state = async () => (await call('GET', '/api/admin/file-store', { jar: boss })).json;
      try {
        assert.equal((await call('GET', '/api/admin/file-store')).status, 401); assert.equal((await call('GET', '/api/admin/file-store', { jar: user })).status, 403); assert.equal((await act('switch', { on: true }, user)).status, 403);
        let s = await state(); assert.equal(s.connected, false); assert.equal(s.problems.length, 3); assert.ok(s.total >= 3 && s.copied === 0);
        assert.equal((await act('copy')).status, 409, 'no keys: nothing to copy to'); assert.deepEqual(await play(tests[0]), [MEDIA + names[0]], 'no keys: the page is as before');
        Object.assign(process.env, { S3_BUCKET: 'ieltsx-test', S3_ACCESS_KEY_ID: 'has/slash', S3_SECRET_ACCESS_KEY: SECRET });
        s = await state(); assert.ok(!s.connected && /S3_ACCESS_KEY_ID looks wrong/.test(s.problems.join())); process.env.S3_ACCESS_KEY_ID = 'TESTKEY0000000000001';
        cloud.badKey = true; let r = await act('check'); assert.equal(r.status, 502); assert.ok(/refused the keys/.test(r.json.error) && !r.text.includes(SECRET)); cloud.badKey = false;
        cloud.down = 503; r = await act('check'); assert.equal(r.status, 502); assert.ok(/did not answer/.test(r.json.error), r.text); cloud.down = false;
        cloud.open = true; for (const a of ['check', 'copy']) { r = await act(a); assert.equal(r.status, 502); assert.ok(/open to everybody/.test(r.json.error), r.text); } cloud.open = false;
        assert.equal(cloud.files.size, 0, 'nothing is left in, or copied to, a bucket that is open to everybody');
        r = await act('check'); assert.equal(r.status, 200, r.text); assert.ok(r.json.checked && r.json.connected); assert.equal(cloud.files.size, 0, 'the check cleans up');
        assert.equal((await act('switch', { on: true })).status, 409, 'nothing is copied yet');
        cloud.spoil = names[1]; r = await act('copy'); assert.equal(r.status, 200, r.text); assert.equal(r.json.copied, 1, 'a copy that is not identical does not count'); assert.ok(r.json.failed.length && !r.json.error); cloud.spoil = '';
        assert.deepEqual(await play(tests[0]), [MEDIA + names[0]], 'copied, but switched off: as before');
        cloud.puts = []; r = await act('copy'); assert.equal(r.json.copied, 2); assert.ok(!cloud.puts.includes(names[0]) && cloud.puts.includes(names[1]), 'only what is missing is copied'); assert.ok(r.json.left >= 1);
        cloud.down = true; r = await act('switch', { on: true }); assert.equal(r.status, 502); assert.equal((await state()).on, false, 'UzCloud does not answer: it stays off'); cloud.down = false;
        r = await act('switch', { on: true }); assert.equal(r.status, 200, r.text); assert.equal(r.json.on, true); assert.ok(!r.text.includes(SECRET));
        let src = await play(tests[0]); assert.equal(src.length, 2); assert.ok(src[0].startsWith(S3 + '/ieltsx-test/' + names[0] + '?')); assert.equal(src[1], MEDIA + names[0], 'the original is the spare');
        assert.deepEqual(Buffer.from(await (await fetch(src[0])).arrayBuffer()), original(names[0]), 'the link of the page gives the same recording'); assert.ok(!src.join().includes(SECRET));
        assert.equal((await fetch(src[0].split('?')[0])).status, 403, 'not without the signature');
        assert.deepEqual(await play(tests[2]), [MEDIA + names[2]], 'not copied yet: from Supabase');
        const s3 = F.s3From(process.env), t0 = Date.UTC(2027, 0, 2, 7); assert.equal(F.linkTo(s3, names[0], t0), F.linkTo(s3, names[0], t0 + 3600000), 'the same address for hours: the browser keeps the recording'); assert.notEqual(F.linkTo(s3, names[0], t0), F.linkTo(s3, names[0], t0 + 6 * 3600000));
        assert.equal((await fetch(F.linkTo(s3, names[0], Date.now() - 13 * 3600000))).status, 403, 'an old link stops working'); assert.equal((await fetch(F.linkTo(s3, names[0], Date.now() - 5 * 3600000))).status, 200, 'a test that is open for hours still plays');
        r = await call('GET', '/api/materials/' + tests[0].id, { jar: boss }); assert.ok(r.json.item.data.audioUrl.startsWith(S3) && r.json.item.data.audioSpare === MEDIA + names[0]);
        await call('PATCH', '/api/admin/materials/' + tests[0].id, { jar: boss, body: { premium: true } });
        r = await call('GET', '/api/materials/' + tests[0].id); assert.equal(r.status, 401); assert.ok(!r.text.includes('X-Amz')); r = await call('GET', '/exam/listening/' + tests[0].id); assert.equal(r.status, 302); assert.ok(!r.text.includes('X-Amz'), 'no link for who may not open the test');
        const row = JSON.parse(fs.readFileSync(path.join(tmp, 'db.json'), 'utf8')); assert.equal(row.materials.find((m) => m.id === tests[0].id).data.audioUrl, MEDIA + names[0], 'the saved address never changes'); assert.ok(!JSON.stringify(row.settings['file-store']).includes(SECRET));
        process.env.S3_BUCKET = 'another-one'; s = await state(); assert.ok(!s.on && s.copied === 0); assert.deepEqual(await play(tests[1]), [MEDIA + names[1]], 'another bucket: nothing is there yet'); process.env.S3_BUCKET = 'ieltsx-test';
        // an original that is gone from Supabase: the switch may not go off, because that recording plays only from UzCloud
        s = await state(); assert.ok(s.on && s.only === 0, 'every original is there'); supa.there.delete(names[1]);
        r = await act('switch', { on: false }); assert.equal(r.status, 409, r.text); assert.ok(/1 recording is only in UzCloud/.test(r.json.error), r.text); s = await state(); assert.ok(s.on && s.only === 1, 'it stays on, and the page is told how many');
        const looks = supa.looks; await state(); assert.equal(supa.looks, looks, 'the page may ask often: the files are not asked for again within a minute');
        assert.ok((await play(tests[1]))[0].startsWith(S3), 'the recording still plays'); assert.deepEqual(Buffer.from(await (await fetch((await play(tests[1]))[0])).arrayBuffer()), original(names[1]));
        supa.there.add(names[1]); supa.down = true; r = await act('switch', { on: false }); assert.equal(r.status, 502, r.text); assert.ok(/Nothing was changed/.test(r.json.error), r.text); assert.equal((await state()).on, true, 'Supabase does not answer: not known is not the same as there'); supa.down = false;
        assert.equal((await play(tests[1])).length, 2); r = await act('switch', { on: false }); assert.equal(r.status, 200, r.text); assert.equal(r.json.on, false); assert.deepEqual(await play(tests[1]), [MEDIA + names[1]], 'switched off: as before'); assert.equal(r.json.copied, 2, 'the copies stay');
      } finally { globalThis.fetch = real; for (const k of ['S3_BUCKET', 'S3_ACCESS_KEY_ID', 'S3_SECRET_ACCESS_KEY']) delete process.env[k]; }
      for (const t of tests) await call('DELETE', '/api/admin/materials/' + t.id, { jar: boss });
      assert.ok((await call('GET', '/admin', { jar: boss })).text.includes('id="view-files"'));
      ok('UzCloud files: off without keys, private bucket only, every copy compared, signed links that end, the original as the spare, saved addresses untouched, switch on / off, never off while an original is gone from Supabase');
    }

    // --- Site Guard (site-watch.js): checks, browser errors, changes, notifications settings, cron
    {
      assert.ok([403, 404].includes((await call('GET', '/site-watch.js')).status), 'the server module is private');
      assert.equal((await call('GET', '/api/admin/guard')).status, 401); assert.equal((await call('GET', '/api/admin/guard', { jar: user })).status, 403);
      let r = await call('POST', '/api/client-errors', { body: { kind: 'error', message: 'Uncaught TypeError: x is null', source: base + '/assets/js/app.js?v=1', line: 10, page: '/dashboard?x=1' } });
      assert.equal(r.status, 204);
      await call('POST', '/api/client-errors', { body: { kind: 'error', message: 'Uncaught TypeError: x is null', source: base + '/assets/js/app.js?v=2', line: 10, page: '/Predictions' } });
      await call('POST', '/api/client-errors', { body: { kind: 'error', message: 'Script error.' } });
      await call('POST', '/api/client-errors', { body: { kind: 'error', message: 'boom', source: 'chrome-extension://abc/x.js' } });
      r = await call('GET', '/api/admin/guard', { jar: boss }); assert.equal(r.status, 200, JSON.stringify(r.json));
      assert.equal(r.json.errors.length, 1, 'the same error is counted, not repeated; extensions and "Script error." are left out');
      const g = r.json.errors[0]; assert.equal(g.count, 2); assert.deepEqual(g.pages, ['/dashboard', '/Predictions']); assert.ok(!g.source.includes('?'), 'no query strings kept');
      assert.ok(r.json.last && r.json.last.score >= 0 && Array.isArray(r.json.last.probes), 'the first check runs when the panel opens');
      assert.ok(r.json.last.issues.some((i) => i.area === 'Browser errors'), 'a browser error is a finding');
      assert.ok(r.json.last.probes.length && r.json.last.probes.every((p) => p.ok), 'the live pages open: ' + JSON.stringify(r.json.last.probes.filter((p) => !p.ok)));
      // a change of the site is listed at the next check
      await call('POST', '/api/admin/predictions', { jar: boss, body: { collection: { title: 'Guard change', skill: 'reading', plan: 'free' } } });
      r = await call('POST', '/api/admin/guard/run', { jar: boss }); assert.equal(r.status, 200);
      assert.ok(r.json.last.changes.some((c) => /Predictions changed/.test(c.text)), 'what changed: ' + JSON.stringify(r.json.last.changes));
      r = await call('POST', '/api/admin/guard/errors/' + g.id, { jar: boss, body: { status: 'fixed' } }); assert.equal(r.json.errors[0].status, 'fixed');
      await call('POST', '/api/client-errors', { body: { kind: 'error', message: 'Uncaught TypeError: x is null', source: base + '/assets/js/app.js', line: 10, page: '/dashboard' } });
      r = await call('GET', '/api/admin/guard', { jar: boss }); assert.equal(r.json.errors[0].status, 'open', 'it comes back: open again');
      // settings: a bad token is refused, a good one is kept and never sent back in full
      assert.equal((await call('POST', '/api/admin/guard/config', { jar: boss, body: { telegramToken: 'nope' } })).status, 400);
      r = await call('POST', '/api/admin/guard/config', { jar: boss, body: { telegramToken: '123456789:AAH_abcdefghijklmnopqrstuvwxyz012', telegramChat: '-100123', intervalMin: 30, emails: 'a@b.uz, bad', lang: 'en' } });
      assert.equal(r.status, 200); assert.ok(!r.text.includes('abcdefghijklmnop'), 'the token never goes back to the browser'); assert.equal(r.json.config.telegramToken, '••••••z012');
      assert.equal(r.json.config.intervalMin, 30); assert.equal(r.json.config.emails, 'a@b.uz'); assert.ok(r.json.config.telegramReady);
      r = await call('POST', '/api/admin/guard/config', { jar: boss, body: { telegramToken: '••••••z012', notifyTelegram: false } }); assert.ok(r.json.config.telegramReady, 'the masked copy does not replace the token');
      // the cron address needs CRON_SECRET
      assert.equal((await call('GET', '/api/cron/site-watch')).status, 503);
      process.env.CRON_SECRET = 'cron-secret-1234567890';
      assert.equal((await call('GET', '/api/cron/site-watch?key=wrong')).status, 401);
      r = await call('GET', '/api/cron/site-watch', { headers: { authorization: 'Bearer cron-secret-1234567890' } }); assert.equal(r.status, 200); assert.ok(r.json.ok && typeof r.json.score === 'number');
      delete process.env.CRON_SECRET;
      const W = require('../site-watch');
      const msg = W.messageOf({ lang: 'uz' }, { score: 50, issues: [], newIssues: [{ level: 'fail', title: 'Home does not open (500)', fix: 'Look at the log' }], resolved: [], fixes: ['Hidden x'], changes: [], ai: null }, 'new', 'https://ielts-x.uz');
      assert.ok(msg.includes('Yangi muammo') && msg.includes('Home does not open') && msg.includes('https://ielts-x.uz/admin#guard'));
      const lc = fs.readFileSync(path.join(__dirname, '..', 'assets/js/loading.js'), 'utf8'); assert.ok(lc.includes("'/api/client-errors'") && lc.includes('unhandledrejection'), 'every page reports its errors');
      assert.ok(/"\/api\/cron\/site-watch"/.test(fs.readFileSync(path.join(__dirname, '..', 'vercel.json'), 'utf8')), 'Vercel runs it every day');
      ok('Site Guard: admin only, browser errors grouped (no extensions, no query strings, back when they return), live pages, what changed, settings with a hidden token, cron with CRON_SECRET, messages');
    }

    // --- mail over SMTP (Gmail app password), against a fake mail server on this computer
    {
      const net = require('net');
      const seen = []; let refuseAuth = false;
      const fake = net.createServer((c) => {
        let inData = false, buf = '', body = '';
        c.on('error', () => { /* the client may hang up first */ });
        c.write('220 fake ESMTP\r\n');
        c.on('data', (d) => {
          buf += d.toString('latin1');
          for (let i; (i = buf.indexOf('\r\n')) >= 0;) {
            const line = buf.slice(0, i); buf = buf.slice(i + 2);
            if (inData) { if (line === '.') { inData = false; seen.push({ body }); c.write('250 2.0.0 queued\r\n'); } else body += line + '\r\n'; continue; }
            seen.push({ cmd: line });
            if (/^EHLO /.test(line)) c.write('250-fake\r\n250-AUTH LOGIN PLAIN\r\n250 8BITMIME\r\n');
            else if (/^AUTH PLAIN /.test(line)) c.write(refuseAuth ? '535-5.7.8 Username and Password not accepted.\r\n535 5.7.8 Learn more\r\n' : '235 2.7.0 Accepted\r\n');
            else if (/^(MAIL FROM|RCPT TO):/.test(line)) c.write('250 OK\r\n');
            else if (line === 'DATA') { inData = true; body = ''; c.write('354 Go ahead\r\n'); }
            else if (line === 'QUIT') c.end('221 bye\r\n');
            else c.write('502 unknown\r\n');
          }
        });
      });
      await new Promise((resolve) => fake.listen(0, '127.0.0.1', resolve));
      const conf = { host: '127.0.0.1', port: fake.address().port, user: 'sender@gmail.com', pass: 'app-pass-123', from: 'IELTS X <sender@gmail.com>' };
      const mail = { to: 'student@example.com', subject: 'Parolni tiklash — IELTS X', text: 'Hi\n.\nLink: https://x/reset?token=a.b' };
      try {
        assert.equal(await handler.smtpSend(conf, mail), true);
        const cmds = seen.filter((s) => s.cmd).map((s) => s.cmd);
        const auth = cmds.find((c) => c.startsWith('AUTH PLAIN '));
        assert.equal(Buffer.from(auth.slice(11), 'base64').toString(), '\0sender@gmail.com\0app-pass-123');
        assert.ok(cmds.includes('MAIL FROM:<sender@gmail.com>') && cmds.includes('RCPT TO:<student@example.com>') && cmds.at(-1) === 'QUIT', cmds.join(' | '));
        const raw = seen.find((s) => s.body).body; const cut = raw.indexOf('\r\n\r\n');
        const head = raw.slice(0, cut), text = Buffer.from(raw.slice(cut + 4).replace(/\r\n/g, ''), 'base64').toString();
        assert.ok(/^From: IELTS X <sender@gmail\.com>$/m.test(head) && /^To: student@example\.com$/m.test(head) && /^Message-ID: </m.test(head), head);
        assert.equal(Buffer.from(head.match(/^Subject: =\?UTF-8\?B\?(.+)\?=$/m)[1], 'base64').toString(), mail.subject);
        assert.equal(text, 'Hi\r\n.\r\nLink: https://x/reset?token=a.b');
        refuseAuth = true;
        await assert.rejects(handler.smtpSend(conf, mail), (e) => /SMTP sign-in/.test(e.message) && /535/.test(e.message) && !e.message.includes('app-pass-123'));
        await assert.rejects(handler.smtpSend(conf, { ...mail, to: 'a@x.com\r\nBcc: z@x.com' }), /line break/);
        ok('mail over SMTP (Gmail app password): sign-in, sender, recipient, encoded subject + body; a refused password is reported without the password');
      } finally { fake.close(); }
    }

    // --- Payme Merchant API (payme.js): every payment scenario, server to server, the way Payme calls it
    {
      const KEY = process.env.PAYME_MERCHANT_KEY; let rpcId = 0;
      const basic = (s) => 'Basic ' + Buffer.from(s).toString('base64');
      const rpc = (method, params, opt = {}) => call('POST', '/api/payme', { raw: opt.raw !== undefined ? opt.raw : JSON.stringify({ jsonrpc: '2.0', id: opt.id || ++rpcId, method, params }),
        headers: { 'content-type': 'application/json', ...(opt.auth === null ? {} : { authorization: basic(opt.auth || 'Paycom:' + KEY) }), ...(opt.headers || {}) } });
      const errOf = (r) => (r.json && r.json.error ? r.json.error.code : null);
      const mkP = async (name, email) => {
        const { salt, hash } = handler.hashPassword('Tr1cky-pass-77');
        const row = await handler.store.insertUser({ id: crypto.randomUUID(), name, email, role: 'user', plan: 'Free', premiumActive: false, premiumExpiresAt: null, passwordHash: hash, passwordSalt: salt, emailVerified: true, createdAt: new Date().toISOString() });
        const j = jar(); assert.equal((await call('POST', '/api/auth/login', { body: { email, password: 'Tr1cky-pass-77' }, jar: j })).status, 200); return { j, id: row.id };
      };
      const buyer = await mkP('Payer', 'payer@example.com'), stranger = await mkP('Other', 'other-payer@example.com');
      const status = async () => (await call('GET', '/api/premium/status', { jar: buyer.j })).json;
      const audio = async () => (await call('GET', '/api/access/check?page=' + encodeURIComponent('/premium-audio/x.mp3'), { jar: buyer.j })).json.allowed;
      const order = async (plan, months) => { const x = await call('POST', '/api/orders', { jar: buyer.j, body: { plan, months } }); assert.ok([200, 201].includes(x.status), JSON.stringify(x.json)); return x.json.order; };
      const acc = (o) => ({ order_id: o.ref });

      // the site offers Payme; the checkout form is made on the server, for the owner of an unpaid order only
      assert.equal((await call('GET', '/api/plans')).json.payme, true);
      const o1 = await order('max', 3); const t1amount = o1.amount * 100;
      assert.equal((await call('POST', `/api/orders/${o1.id}/payme`, { body: {} })).status, 401);
      assert.equal((await call('POST', `/api/orders/${o1.id}/payme`, { body: {}, jar: stranger.j })).status, 404, 'not your order');
      r = await call('POST', `/api/orders/${o1.id}/payme`, { body: { lang: 'ru' }, jar: buyer.j }); assert.equal(r.status, 200);
      const ck = r.json.checkout; assert.equal(ck.action, 'https://checkout.test.paycom.uz'); assert.equal(ck.fields.merchant, process.env.PAYME_MERCHANT_ID);
      assert.equal(ck.fields.amount, String(t1amount)); assert.equal(ck.fields['account[order_id]'], o1.ref); assert.equal(ck.fields.lang, 'ru');
      assert.ok(ck.fields.callback.endsWith('/payment-status?order=' + o1.ref));
      assert.equal((await call('GET', '/payment-status.html')).status, 200, 'the status page exists');
      ok('Payme: checkout form for the owner\'s unpaid order only (test checkout, amount in tiyin, order code, return page)');

      // unauthorized callers, broken requests: always HTTP 200 + a JSON-RPC error, never "allowed"
      r = await rpc('CheckPerformTransaction', { amount: t1amount, account: acc(o1) }, { auth: null }); assert.equal(r.status, 200); assert.equal(errOf(r), -32504); assert.equal(r.json.id, rpcId);
      assert.equal(errOf(await rpc('CheckPerformTransaction', { amount: t1amount, account: acc(o1) }, { auth: 'Paycom:wrong-key' })), -32504);
      assert.equal(errOf(await rpc('CheckPerformTransaction', { amount: t1amount, account: acc(o1) }, { auth: 'Payme:' + KEY })), -32504, 'login must be Paycom');
      assert.equal(errOf(await rpc('PerformTransaction', { id: 'x' }, { auth: null, headers: { cookie: buyer.j.get() } })), -32504, 'a student\'s own session cannot call Payme methods');
      assert.equal(errOf(await call('GET', '/api/payme')), -32300);
      assert.equal(errOf(await rpc(null, null, { raw: '{bad json' })), -32700);
      assert.equal(errOf(await rpc(null, null, { raw: JSON.stringify({ id: 1, params: {} }) })), -32600);
      for (const m of ['NoSuchMethod', '__proto__', 'constructor', 'toString']) assert.equal(errOf(await rpc(m, {})), -32601, m);
      assert.ok(r.json.error.message.ru && r.json.error.message.uz && r.json.error.message.en, 'messages in ru / uz / en');
      ok('Payme: unauthorized callback, wrong login / key, student session, bad JSON, unknown method -> JSON-RPC errors');

      // CheckPerformTransaction: wrong order, wrong amount, then allowed
      r = await rpc('CheckPerformTransaction', { amount: t1amount, account: { order_id: 'IX-000000' } }); assert.equal(errOf(r), -31050); assert.equal(r.json.error.data, 'order_id');
      assert.equal(errOf(await rpc('CheckPerformTransaction', { amount: t1amount, account: {} })), -31050);
      assert.equal(errOf(await rpc('CheckPerformTransaction', { amount: t1amount - 100, account: acc(o1) })), -31001, 'incorrect amount');
      assert.equal(errOf(await rpc('CheckPerformTransaction', { amount: o1.amount, account: acc(o1) })), -31001, 'so\'m instead of tiyin');
      assert.equal(errOf(await rpc('CheckPerformTransaction', { amount: String(t1amount), account: acc(o1) })), -31001);
      r = await rpc('CheckPerformTransaction', { amount: t1amount, account: acc(o1) }); assert.deepEqual(r.json.result, { allow: true });
      ok('Payme: CheckPerformTransaction (unknown order -31050, incorrect amount -31001, allowed)');

      // CreateTransaction: created once; the same id again answers the same; a second payment for the order is refused
      const T1 = 'pm' + crypto.randomBytes(11).toString('hex');
      r = await rpc('CreateTransaction', { id: T1, time: Date.now(), amount: t1amount, account: acc(o1) }); assert.equal(r.json.result.state, 1);
      const created = r.json.result; assert.ok(typeof created.transaction === 'string' && created.create_time > 0);
      assert.deepEqual((await rpc('CreateTransaction', { id: T1, time: Date.now(), amount: t1amount, account: acc(o1) })).json.result, created, 'repeated CreateTransaction');
      assert.equal(errOf(await rpc('CreateTransaction', { id: 'pm-other', time: Date.now(), amount: t1amount, account: acc(o1) })), -31052, 'second transaction for the same order');
      assert.equal(errOf(await rpc('CheckPerformTransaction', { amount: t1amount, account: acc(o1) })), -31052);
      assert.equal(errOf(await rpc('CreateTransaction', { id: T1, time: Date.now(), amount: t1amount - 100, account: acc(o1) })), -31008, 'same id, other amount');
      assert.equal((await call('POST', `/api/orders/${o1.id}/cancel`, { jar: buyer.j })).status, 409, 'cannot cancel while Payme holds it');
      assert.equal((await call('POST', `/api/admin/orders/${o1.id}/approve`, { jar: boss })).status, 409, 'not confirmed by hand meanwhile');
      // not paid yet: no access, whatever the browser says
      assert.equal((await status()).premium, false); assert.equal(await audio(), false);
      r = await call('GET', `/api/orders/${encodeURIComponent(o1.ref)}`, { jar: buyer.j }); assert.equal(r.json.order.status, 'pending'); assert.equal(r.json.payment.state, 1);
      assert.equal((await call('GET', `/api/orders/${encodeURIComponent(o1.ref)}`, { jar: stranger.j })).status, 404, 'another account cannot read the order');
      ok('Payme: CreateTransaction (idempotent, one live transaction per order, the order is locked, still no access)');

      // PerformTransaction: the plan turns on; a repeated (duplicate) callback changes nothing
      r = await rpc('PerformTransaction', { id: T1 }); assert.equal(r.json.result.state, 2); assert.equal(r.json.result.transaction, created.transaction);
      const performTime = r.json.result.perform_time; assert.ok(performTime >= created.create_time);
      let st = await status(); assert.equal(st.premium, true); assert.equal(st.level, 2); assert.equal(st.plan, 'Max'); assert.equal(await audio(), true, 'paid content opens');
      const expA = Date.parse(st.expiresAt); assert.ok(Math.abs(expA - Date.now() - 90 * 86400000) < 120000, 'Max for 3 months');
      r = await rpc('PerformTransaction', { id: T1 }); assert.equal(r.json.result.perform_time, performTime, 'duplicate PerformTransaction');
      assert.equal(Date.parse((await status()).expiresAt), expA, 'no double activation');
      r = await rpc('CheckTransaction', { id: T1 }); assert.equal(r.json.result.state, 2); assert.equal(r.json.result.reason, null); assert.equal(r.json.result.perform_time, performTime); assert.equal(r.json.result.cancel_time, 0);
      assert.equal(errOf(await rpc('CheckTransaction', { id: 'pm-unknown' })), -31003);
      assert.equal(errOf(await rpc('PerformTransaction', { id: 'pm-unknown' })), -31003);
      assert.equal(errOf(await rpc('CreateTransaction', { id: T1, time: Date.now(), amount: t1amount, account: acc(o1) })), -31008, 'already processed transaction');
      assert.equal(errOf(await rpc('CheckPerformTransaction', { amount: t1amount, account: acc(o1) })), -31051, 'already paid order');
      assert.equal(errOf(await rpc('CreateTransaction', { id: 'pm-late', time: Date.now(), amount: t1amount, account: acc(o1) })), -31051);
      r = await call('GET', `/api/orders/${encodeURIComponent(o1.ref)}`, { jar: buyer.j }); assert.equal(r.json.order.status, 'paid'); assert.equal(r.json.order.paidVia, 'payme'); assert.equal(r.json.payment.state, 2);
      assert.equal((await call('POST', `/api/orders/${o1.id}/payme`, { body: {}, jar: buyer.j })).status, 400, 'no checkout for a paid order');
      r = await call('GET', '/api/admin/audit', { jar: boss }); assert.ok(r.json.entries.some((a) => a.action === 'payme.paid' && a.target === o1.ref));
      assert.ok(!JSON.stringify(r.json.entries).includes(KEY), 'the key is never logged');
      ok('Payme: PerformTransaction switches Max on once (duplicate callback, already processed, paid order refused), CheckTransaction');

      // CancelTransaction after completion = refund: the time it added is taken back; repeated cancel answers the same
      r = await rpc('CancelTransaction', { id: T1, reason: 5 }); assert.equal(r.json.result.state, -2); const cancelTime = r.json.result.cancel_time; assert.ok(cancelTime > 0);
      st = await status(); assert.equal(st.premium, false, 'refund takes the plan back'); assert.equal(await audio(), false);
      assert.equal((await rpc('CancelTransaction', { id: T1, reason: 5 })).json.result.cancel_time, cancelTime, 'repeated CancelTransaction');
      assert.equal(errOf(await rpc('PerformTransaction', { id: T1 })), -31008, 'a refunded transaction cannot be performed');
      r = await rpc('CheckTransaction', { id: T1 }); assert.equal(r.json.result.state, -2); assert.equal(r.json.result.reason, 5);
      assert.equal((await call('GET', `/api/orders/${encodeURIComponent(o1.ref)}`, { jar: buyer.j })).json.order.status, 'refunded');
      assert.equal(errOf(await rpc('CancelTransaction', { id: 'pm-unknown', reason: 1 })), -31003);
      ok('Payme: refund (CancelTransaction after Perform) takes the plan time back; repeated cancel is idempotent');

      // failed / cancelled payment before completion: the order stays open and can be paid again
      const o2 = await order('standard', 1); const a2 = o2.amount * 100;
      const T2 = 'pm2-' + crypto.randomBytes(8).toString('hex'), T3 = 'pm3-' + crypto.randomBytes(8).toString('hex');
      assert.equal((await rpc('CreateTransaction', { id: T2, time: Date.now(), amount: a2, account: acc(o2) })).json.result.state, 1);
      r = await rpc('CancelTransaction', { id: T2, reason: 3 }); assert.equal(r.json.result.state, -1);
      assert.equal((await status()).premium, false, 'a failed payment gives nothing');
      r = await call('GET', `/api/orders/${encodeURIComponent(o2.ref)}`, { jar: buyer.j }); assert.equal(r.json.order.status, 'pending'); assert.equal(r.json.payment.state, -1); assert.equal(r.json.payment.reason, 3);
      assert.equal(errOf(await rpc('PerformTransaction', { id: T2 })), -31008, 'a cancelled transaction cannot be performed');
      assert.equal((await rpc('CreateTransaction', { id: T3, time: Date.now(), amount: a2, account: acc(o2) })).json.result.state, 1, 'paying again after a failed try');
      assert.equal((await rpc('PerformTransaction', { id: T3 })).json.result.state, 2);
      st = await status(); assert.equal(st.level, 1); assert.equal(st.plan, 'Standard'); const expB = Date.parse(st.expiresAt);
      ok('Payme: failed / cancelled payment (state -1) keeps the order open; paying again works');

      // parallel duplicate callbacks: two PerformTransaction at once extend the plan once; two CreateTransaction for one order -> one wins
      const o3 = await order('standard', 1); const a3 = o3.amount * 100; const T4 = 'pm4-' + crypto.randomBytes(8).toString('hex');
      const both = await Promise.all([rpc('CreateTransaction', { id: T4, time: Date.now(), amount: a3, account: acc(o3) }), rpc('CreateTransaction', { id: 'pm4-rival', time: Date.now(), amount: a3, account: acc(o3) })]);
      assert.equal(both.filter((x) => x.json.result && x.json.result.state === 1).length, 1, 'one CreateTransaction wins'); assert.equal(both.filter((x) => errOf(x) === -31052).length, 1);
      const winner = both[0].json.result ? T4 : 'pm4-rival';
      const perf = await Promise.all([rpc('PerformTransaction', { id: winner }), rpc('PerformTransaction', { id: winner }), rpc('PerformTransaction', { id: winner })]);
      assert.ok(perf.every((x) => x.json.result && x.json.result.state === 2)); assert.equal(new Set(perf.map((x) => x.json.result.perform_time)).size, 1);
      const expC = Date.parse((await status()).expiresAt); assert.ok(Math.abs(expC - expB - 30 * 86400000) < 5000, 'extended by exactly one month');
      ok('Payme: parallel duplicate callbacks (Create x2, Perform x3) -> one transaction, one activation');

      // 12-hour timeout: an old CreateTransaction is refused; a created one left too long is cancelled with reason 4
      const o4 = await order('standard', 3); const a4 = o4.amount * 100;
      assert.equal(errOf(await rpc('CreateTransaction', { id: 'pm-old', time: Date.now() - 13 * 3600000, amount: a4, account: acc(o4) })), -31008);
      const T5 = 'pm5-' + crypto.randomBytes(8).toString('hex');
      assert.equal((await rpc('CreateTransaction', { id: T5, time: Date.now(), amount: a4, account: acc(o4) })).json.result.state, 1);
      { const f = path.join(tmp, 'db.json'); const db = JSON.parse(fs.readFileSync(f, 'utf8')); const t = db.payme.find((x) => x.paymeId === T5); t.createTime -= 13 * 3600000; t.testMoved = true; fs.writeFileSync(f, JSON.stringify(db, null, 2)); }
      assert.equal(errOf(await rpc('PerformTransaction', { id: T5 })), -31008, 'timed out');
      r = await rpc('CheckTransaction', { id: T5 }); assert.equal(r.json.result.state, -1); assert.equal(r.json.result.reason, 4);
      assert.equal(Date.parse((await status()).expiresAt), expC, 'nothing granted');
      ok('Payme: 12-hour timeout (old CreateTransaction refused, an expired one cancelled with reason 4)');

      // fiscal receipt detail, GetStatement
      process.env.PAYME_IKPU = '10899002001000000'; process.env.PAYME_PACKAGE_CODE = '1500537';
      r = await rpc('CheckPerformTransaction', { amount: a4, account: acc(o4) }); assert.equal(r.json.result.allow, true);
      assert.deepEqual(r.json.result.detail.items.map((x) => [x.price, x.count, x.code, x.package_code]), [[a4, 1, '10899002001000000', '1500537']]);
      delete process.env.PAYME_IKPU; delete process.env.PAYME_PACKAGE_CODE;
      r = await rpc('GetStatement', { from: Date.now() - 3600000, to: Date.now() + 1000 });
      const ids = r.json.result.transactions.map((x) => x.id); assert.ok([T1, T2, T3, T5].every((x) => ids.includes(x)), ids.join());
      assert.ok(r.json.result.transactions.every((x, i, a) => !i || a[i - 1].time <= x.time), 'sorted by time');
      const s1 = r.json.result.transactions.find((x) => x.id === T1); assert.equal(s1.state, -2); assert.equal(s1.account.order_id, o1.ref); assert.equal(s1.amount, t1amount);
      assert.equal((await rpc('GetStatement', { from: Date.now() + 3600000, to: Date.now() + 7200000 })).json.result.transactions.length, 0);
      assert.equal(errOf(await rpc('GetStatement', { from: 10, to: 5 })), -32600);
      ok('Payme: fiscal receipt detail (MXIK / package code), GetStatement (period, sorted, account)');

      // optional IP allow-list; Payme switched off -> never "allowed"
      process.env.PAYME_ALLOWED_IPS = '185.234.113.0/28'; assert.equal(errOf(await rpc('CheckTransaction', { id: T1 })), -32504, 'address not allowed');
      process.env.PAYME_ALLOWED_IPS = '185.234.113.0/28, 127.0.0.0/8, ::1'; assert.equal((await rpc('CheckTransaction', { id: T1 })).json.result.state, -2);
      delete process.env.PAYME_ALLOWED_IPS;
      const savedId = process.env.PAYME_MERCHANT_ID; delete process.env.PAYME_MERCHANT_ID;
      assert.equal(errOf(await rpc('CheckPerformTransaction', { amount: a4, account: acc(o4) })), -32400);
      assert.equal((await call('GET', '/api/plans')).json.payme, false); assert.equal((await call('POST', `/api/orders/${o4.id}/payme`, { body: {}, jar: buyer.j })).status, 501);
      process.env.PAYME_MERCHANT_ID = savedId;
      ok('Payme: IP allow-list, switched off without the merchant settings');

      // ChangePassword: the new key works at once, the old one stops; a new key in the environment wins again
      const NEW = 'NewKey-' + crypto.randomBytes(12).toString('hex');
      assert.equal(errOf(await rpc('ChangePassword', { password: KEY })), -32504, 'same key');
      assert.deepEqual((await rpc('ChangePassword', { password: NEW })).json.result, { success: true });
      assert.equal(errOf(await rpc('CheckTransaction', { id: T1 })), -32504, 'old key refused');
      assert.equal((await rpc('CheckTransaction', { id: T1 }, { auth: 'Paycom:' + NEW })).json.result.state, -2, 'new key works');
      process.env.PAYME_MERCHANT_KEY = 'ThirdKey-' + crypto.randomBytes(12).toString('hex');
      assert.equal(errOf(await rpc('CheckTransaction', { id: T1 }, { auth: 'Paycom:' + NEW })), -32504);
      assert.equal((await rpc('CheckTransaction', { id: T1 }, { auth: 'Paycom:' + process.env.PAYME_MERCHANT_KEY })).json.result.state, -2, 'environment key wins');
      for (const p of ['/payme.js', '/PAYME_SETUP.md']) assert.ok([403, 404].includes((await call('GET', p)).status), p);
      ok('Payme: ChangePassword, payme.js and its notes are not downloadable');
    }

    // --- Videos, Books, Grammar, Music, Links (panels.js) and the Reading page fixes (reading-exam.js)
    {
      const mkU = async (name, email) => {
        const { salt, hash } = handler.hashPassword('Tr1cky-pass-77');
        const row = await handler.store.insertUser({ id: crypto.randomUUID(), name, email, role: 'user', plan: 'Free', premiumActive: false, premiumExpiresAt: null, passwordHash: hash, passwordSalt: salt, emailVerified: true, createdAt: new Date().toISOString() });
        const j = jar(); assert.equal((await call('POST', '/api/auth/login', { body: { email, password: 'Tr1cky-pass-77' }, jar: j })).status, 200); return { j, id: row.id };
      };
      const freeU = await mkU('Panel Free', 'panel-free@example.com'), maxP = await mkU('Panel Max', 'panel-max@example.com');
      await call('POST', `/api/admin/users/${maxP.id}/premium`, { body: { plan: 'Max', days: 30 }, jar: boss });
      const save = (kind, item, j) => call('POST', '/api/admin/panels/' + kind, { jar: j || boss, body: { item } });
      assert.equal((await call('GET', '/api/admin/panels/videos')).status, 401);
      assert.equal((await call('GET', '/api/admin/panels/videos', { jar: freeU.j })).status, 403);
      assert.equal((await call('GET', '/api/admin/panels/videos', { jar: boss })).json.items.length, 0);
      assert.equal((await save('videos', { title: 'Bad', url: 'https://example.com/x' })).status, 400, 'not a YouTube / Vimeo link');
      assert.equal((await save('videos', { title: '', url: 'https://youtu.be/dQw4w9WgXcQ' })).status, 400, 'title needed');
      let r = await save('videos', { title: 'Listening Part 1 tips', url: 'https://youtu.be/dQw4w9WgXcQ?t=10', category: 'Listening', level: 'b1', duration: '12:30' });
      assert.equal(r.status, 201); const v1 = r.json.item; assert.equal(v1.provider, 'youtube'); assert.equal(v1.videoId, 'dQw4w9WgXcQ'); assert.equal(v1.level, 'B1');
      const v2 = (await save('videos', { title: 'Writing Task 2 masterclass', url: 'https://www.youtube.com/watch?v=abcdefghijk&list=x', plan: 'max' })).json.item;
      assert.equal((await save('videos', { title: 'Vimeo one', url: 'https://vimeo.com/123456789', published: false })).json.item.provider, 'vimeo');
      r = await call('GET', '/api/panels/videos');
      assert.equal(r.json.items.length, 2, 'a hidden video is not listed');
      const pubV1 = r.json.items.find((x) => x.id === v1.id), pubV2 = r.json.items.find((x) => x.id === v2.id);
      assert.equal(pubV1.videoId, 'dQw4w9WgXcQ'); assert.ok(/i\.ytimg\.com\/vi\/dQw4w9WgXcQ/.test(pubV1.cover));
      assert.equal(pubV2.locked, true); assert.equal(pubV2.videoId, undefined); assert.ok(!JSON.stringify(pubV2).includes('abcdefghijk'), 'a locked video never sends its id');
      assert.equal((await call('GET', '/api/panels/videos', { jar: freeU.j })).json.items.find((x) => x.id === v2.id).locked, true);
      assert.equal((await call('GET', '/api/panels/videos', { jar: maxP.j })).json.items.find((x) => x.id === v2.id).videoId, 'abcdefghijk', 'Max opens the Max video');
      ok('Videos: admin only, YouTube / Vimeo links checked, hidden ones not listed, a locked video comes without its id');

      assert.equal((await save('books', { title: 'Bad book', file: 'javascript:alert(1)' })).status, 400);
      const b1 = (await save('books', { title: 'Cambridge IELTS 18', author: 'CUP', file: '/uploads/pdf/c18.pdf', cover: 'https://example.com/c.jpg', plan: 'standard', pages: 140 })).json.item;
      r = await call('GET', '/api/panels/books'); const pb = r.json.items[0];
      assert.equal(pb.locked, true); assert.equal(pb.file, undefined); assert.equal(pb.hasFile, true); assert.equal(pb.cover, 'https://example.com/c.jpg');
      assert.equal((await call('GET', '/api/panels/books', { jar: maxP.j })).json.items[0].file, '/uploads/pdf/c18.pdf');
      ok('Books: safe file and cover links only, a locked book shows its cover but not its file');

      assert.equal((await save('grammar', { title: 'No answer', content: 'x', exercises: [{ q: 'She ____ here.', options: ['live', 'lives'], answer: 'living' }] })).status, 400, 'the answer must be one of the options');
      const g1 = (await save('grammar', { title: 'Present Perfect', summary: 'have + past participle', content: '## Use\n- experiences\n> I have been to Rome.', level: 'B1',
        exercises: [{ q: 'She ____ (live) here since 2015.', options: [], answer: 'has lived|’s lived' }, { q: 'I ____ him yesterday.', options: ['have seen', 'saw'], answer: 1, explain: 'finished time' }] })).json.item;
      assert.equal(g1.exercises[1].answer, 'saw', 'an option chosen by its number');
      const g2 = (await save('grammar', { title: 'Mixed conditionals', content: 'secret text', plan: 'ultra' })).json.item;
      r = await call('GET', '/api/panels/grammar'); assert.ok(r.json.items.every((x) => x.content === undefined), 'the list has no lesson text');
      assert.equal(r.json.items.find((x) => x.id === g1.id).exercises, 2);
      r = await call('GET', '/api/panels/grammar/' + g1.id); assert.equal(r.status, 200); assert.ok(r.json.item.content.includes('## Use')); assert.equal(r.json.item.exercises.length, 2);
      r = await call('GET', '/api/panels/grammar/' + g2.id, { jar: maxP.j }); assert.equal(r.status, 403); assert.equal(r.json.locked, true); assert.ok(!JSON.stringify(r.json).includes('secret text'));
      assert.equal((await call('GET', '/api/panels/grammar/g-00000000')).status, 404);
      ok('Grammar: lessons and exercises checked, a locked lesson is never sent (403, no text)');
      {   // every Reading test as a PDF: the plan of the test decides, a hidden test has none, Cambridge books are never files
        const RP = require('../reading-pdf'); const L = (await call('GET', '/api/materials?type=pdf', { jar: maxP.j })).json.items.filter((x) => x.file); assert.ok(L.length > 100, 'PDF cards: ' + L.length);
        const tests = (await call('GET', '/api/materials?type=reading', { jar: maxP.j })).json.items; for (const t of tests) { const c = L.find((x) => x.id === t.id); if (c) assert.equal(c.locked + c.plan, t.locked + t.plan, 'same rule: ' + t.title); }
        assert.ok(L.some((x) => x.id.includes('.')), 'the hand-made Full tests too'); assert.ok(!JSON.stringify(L).includes('explanationUz'), 'no answers in the list');
        const get = (c, j) => call('GET', c.file, { jar: j }); const free = L.find((x) => !x.premium), max = L.find((x) => x.plan === 'max' && x.premium), ultra = L.find((x) => x.plan === 'ultra' && x.premium);
        let f = await get(free); assert.equal(f.status, 200); assert.ok(f.text.startsWith('%PDF-1.4')); assert.equal(f.headers.get('content-type'), 'application/pdf'); assert.ok(/^attachment; filename="[^"]+\.pdf"/.test(f.headers.get('content-disposition')));
        assert.equal((await get(max)).status, 401); assert.equal((await get(max, freeU.j)).status, 403); assert.equal((await get(max, maxP.j)).status, 200); assert.equal((await get(ultra, maxP.j)).status, 403); assert.equal((await get(ultra, boss)).status, 200);
        assert.deepEqual((await call('GET', max.file + '?check=1', { jar: maxP.j })).json, { ok: true }); assert.equal((await call('GET', max.file + '?check=1', { jar: freeU.j })).status, 403);
        const page = L.find((x) => x.id.includes('.')); assert.equal((await get(page, boss)).status, 200); assert.equal((await get(page)).status, 401); assert.equal((await call('GET', '/api/pdf/reading/nope')).status, 404); assert.equal((await call('GET', '/api/pdf/reading/pack-1.test-..%2f1')).status, 404);
        const q = { title: 'PDF check', type: 'reading', data: { mode: 'part', passage: 'One two three.', questions: [{ type: 'tfng', prompt: 'A (tricky) \\ prompt', answer: 'TRUE', explanation: 'why' }] } };
        const mk = async (b) => (await call('POST', '/api/admin/materials', { jar: boss, body: { ...q, ...b } })).json.item; const a = await mk({}), hid = await mk({ published: false }), cam = await mk({ pack: 'Cambridge 21' });
        const now = (await call('GET', '/api/materials?type=pdf')).json.items; assert.ok(now.some((x) => x.id === a.id)); assert.ok(!now.some((x) => x.id === hid.id || x.id === cam.id));
        assert.equal((await call('GET', '/api/pdf/reading/' + a.id)).status, 200); assert.equal((await call('GET', '/api/pdf/reading/' + hid.id, { jar: boss })).status, 404); assert.equal((await call('GET', '/api/pdf/reading/' + cam.id, { jar: boss })).status, 404);
        for (const x of [a, hid, cam]) await call('DELETE', '/api/admin/materials/' + x.id, { jar: boss });
        assert.equal(RP.readImage(Buffer.from('not a picture, only some text of forty bytes or more')), null, 'a broken picture is left out');
        ok('Reading PDFs: a card for every test, Free / Standard / Max / Ultra as the test, hidden and Cambridge tests left out');
      }
      {   // the built-in vocabulary, articles and grammar lessons: on their pages, and as PDFs with the plan of the item
        const S = { vocab: require('../reading-src/study/vocab'), article: require('../reading-src/study/articles'), grammar: require('../reading-src/study/grammar') };
        for (const t of S.vocab.LIST) for (const w of t.words) { const x = S.vocab.wordOf(w); assert.ok(x && x.definition && x.example, t.key + ': the Full tests have no word "' + w + '"'); }
        for (const t of S.article.LIST) { const d = S.article.toMaterial(t).data; for (const x of d.vocabulary.concat(d.grammar)) assert.ok(x.example, t.key + ': not in the text: ' + x.match); }
        const on = async (type) => (await call('GET', '/api/materials?type=' + type)).json.items; const gram = (await call('GET', '/api/panels/grammar')).json.items;
        for (const [list, src] of [[await on('vocab'), S.vocab], [await on('article'), S.article], [gram, S.grammar]]) for (const t of src.LIST) assert.equal(list.filter((x) => x.title === t.title).length, 1, 'added once: ' + t.title);
        const L = (await call('GET', '/api/materials?type=pdf')).json.items; const get = (c, j) => call('GET', c.file, { jar: j });
        for (const k of ['vocab', 'grammar', 'article']) {
          const own = L.filter((x) => x.group === k); assert.ok(own.length >= 12, k + ' PDFs: ' + own.length); const free = own.find((x) => !x.premium), paid = own.find((x) => x.plan === 'standard' && x.premium);
          const f = await get(free); assert.equal(f.status, 200); assert.ok(f.text.startsWith('%PDF-1.4')); assert.equal((await get(paid)).status, 401); assert.equal((await get(paid, freeU.j)).status, 403); assert.equal((await get(paid, maxP.j)).status, 200);
        }
        assert.equal((await call('GET', '/api/pdf/study/' + g2.id, { jar: maxP.j })).status, 403, 'an Ultra lesson'); assert.equal((await call('GET', '/api/pdf/study/nope')).status, 404);
        const mk = async (b) => (await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'vocab', data: { words: [{ word: 'tide', definition: 'the sea' }] }, ...b } })).json.item;
        const hid = await mk({ title: 'Hidden list', published: false }), book = await mk({ title: 'Collocations in Use' }), plainList = await mk({ title: 'My list' }); const now = (await call('GET', '/api/materials?type=pdf')).json.items;
        assert.ok(now.some((x) => x.id === plainList.id) && !now.some((x) => x.id === hid.id || x.id === book.id), 'no PDF of a hidden list or of a published book');
        for (const x of [hid, book, plainList]) await call('DELETE', '/api/admin/materials/' + x.id, { jar: boss });
        ok('Vocabulary, articles and grammar lessons: added once, every word found in a Full test, PDFs with the plan of the item');
      }

      assert.equal((await save('music', { title: 'No file' })).status, 400);
      const m1 = (await save('music', { title: 'Calm piano', artist: 'Studio', url: 'https://example.com/calm.mp3' })).json.item;
      const m2 = (await save('music', { title: 'Focus beats', url: '/uploads/audio/focus.mp3', plan: 'max' })).json.item;
      r = await call('GET', '/api/panels/music', { jar: freeU.j });
      assert.equal(r.json.items.find((x) => x.id === m1.id).url, 'https://example.com/calm.mp3'); assert.equal(r.json.items.find((x) => x.id === m2.id).url, undefined);
      r = await call('POST', '/api/admin/panels/music/order', { jar: boss, body: { ids: [m2.id, m1.id] } }); assert.deepEqual(r.json.items.map((x) => x.id), [m2.id, m1.id]);
      r = await call('DELETE', '/api/admin/panels/music/' + m2.id, { jar: boss }); assert.deepEqual(r.json.items.map((x) => x.id), [m1.id]);
      assert.equal((await call('GET', '/api/panels/music')).json.items.length, 1);
      ok('Music: tracks with a file, a locked track has no file, order and delete');
      // a failed read of the list is a 503, never an empty list (assets/js/site-music.js would take the track as removed and turn the music off)
      const realGet = handler.store.getSetting;
      handler.store.getSetting = async (k, o) => { if (k === 'panel-music') throw new Error('database down'); return realGet.call(handler.store, k, o); };
      try { r = await call('GET', '/api/panels/music', { jar: freeU.j }); assert.equal(r.status, 503); assert.ok(r.json && r.json.error && r.json.items === undefined, 'an error, not an empty list'); }
      finally { handler.store.getSetting = realGet; }
      assert.equal((await call('GET', '/api/panels/music')).json.items.length, 1, 'the list again once the database answers');
      ok('Music: a failed read of the list answers 503, not an empty list');

      // links: "old link -> new link" for every page
      const putLinks = (rules) => call('POST', '/api/admin/links', { jar: boss, body: { rules } });
      assert.equal((await call('POST', '/api/admin/links', { jar: freeU.j, body: { rules: [] } })).status, 403);
      assert.equal((await putLinks([{ from: 'javascript:alert(1)', to: '/x' }])).status, 400);
      assert.equal((await putLinks([{ from: '/admin', to: '/x' }])).status, 400, 'the admin panel cannot be moved');
      assert.equal((await putLinks([{ from: '/Price', to: '/price/' }])).status, 400, 'old = new');
      assert.equal((await putLinks([{ from: 'https://t.me/a', to: 'https://t.me/b' }, { from: 'https://t.me/a/', to: 'https://t.me/c' }])).status, 400, 'twice');
      r = await putLinks([{ from: 'https://t.me/sh7595', to: 'https://t.me/ieltsx_support', note: 'Telegram' }, { from: '/old-page', to: '/Price' }, { from: 'mailto:support@ieltsx.com', to: 'mailto:help@ielts-x.uz', active: false }, { from: '', to: '', note: '' }]);
      assert.equal(r.status, 200); assert.equal(r.json.rules.length, 3, 'an empty row is dropped');
      r = await call('GET', '/api/links'); assert.deepEqual(r.json.rules, [{ from: 'https://t.me/sh7595', to: 'https://t.me/ieltsx_support' }, { from: '/old-page', to: '/Price' }]);
      assert.ok(/public/.test(r.headers.get('cache-control')), 'cached by the CDN');
      ok('Links: admin only, safe links only, no /admin, no duplicates, the active ones for every page');

      for (const pg of ['/videos', '/books', '/grammar']) { const x = await call('GET', pg); assert.equal(x.status, 200, pg); assert.ok(x.text.includes('data-panel="' + pg.slice(1) + '"'), pg); }
      for (const f of ['/panels.js', '/assets/js/panels-page.js', '/assets/js/site-music.js', '/assets/js/site-links.js', '/assets/css/panels.css', '/assets/css/site-music.css']) assert.equal((await call('GET', f)).status, f === '/panels.js' ? 404 : 200, f);
      assert.ok((await call('GET', '/settings.html')).text.includes('id="ixs-music"'), 'Settings has the music section');
      const side = (await call('GET', '/api/sidebar')).json.items.map((x) => x.key);
      assert.ok(['videos', 'books', 'grammar'].every((k) => side.includes(k)), 'the menu has Videos, Books, Grammar');
      ok('Videos / Books / Grammar pages, Settings music, sidebar items; panels.js is not downloadable');

      // News & Updates (news-feed.js): posts of the admin, new passages without questions, the plan is checked for every text
      {
        assert.equal((await call('GET', '/news-feed.js')).status, 404); assert.ok((await call('GET', '/news')).text.includes('id="news-root"'));
        assert.equal((await save('news', { title: 'Empty' })).status, 400, 'a post needs its text');
        const n1 = (await save('news', { title: 'January topics', summary: 'Soon', content: '## New\n- one\n[bad](javascript:alert(1)) <script>x</script> [ok](/news)' })).json.item;
        const n2 = (await save('news', { title: 'For Max', summary: 'Short', content: 'the secret text', plan: 'max' })).json.item;
        const list = (await call('GET', '/api/news')).json; const raw = JSON.stringify(list);
        assert.ok(list.news.some((x) => x.id === n1.id) && list.news.find((x) => x.id === n2.id).locked && !raw.includes('secret text'));
        assert.ok(list.passages.length > 5 && list.passages.length <= 60 + require('../news-src').LIST.length + 2 && !raw.includes('"questions"') && list.news.some((x) => x.kind === 'day') && list.topics.some((x) => x.skill === 'speaking') && list.topics.some((x) => x.skill === 'writing'));
        const h = (await call('GET', '/api/news/' + n1.id)).json.item.html; assert.ok(h.includes('<h2>New</h2>') && h.includes('href="/news"') && !h.includes('<script') && !h.includes('javascript:'), h);
        let x = await call('GET', '/api/news/' + n2.id, { jar: freeU.j }); assert.equal(x.status, 403); assert.ok(!x.text.includes('secret text')); assert.equal((await call('GET', '/api/news/' + n2.id)).status, 401);
        assert.ok((await call('GET', '/api/news/' + n2.id, { jar: maxP.j })).json.item.html.includes('the secret text'));
        const shut = (await call('GET', '/api/materials?type=reading&mode=part')).json.items.find((m) => m.locked && !/^pre/i.test(m.pack)); assert.ok(shut, 'a locked Reading passage'); x = await call('GET', '/api/news/p-' + shut.id); assert.equal(x.status, 401); assert.ok(!x.json.item.text && !x.json.item.html, 'a locked passage: only its name');
        const all = (await call('GET', '/api/news', { jar: maxP.j })).json, free = all.passages.find((p) => !p.locked && p.id.startsWith('p-')); x = await call('GET', '/api/news/' + free.id, { jar: maxP.j });
        assert.ok(x.status === 200 && x.json.item.html.length > 800 && !/"answer"|"questions"|"explanation/i.test(x.text), 'the text of the passage, no questions and no answers');
        const top = all.topics.find((t) => !t.locked); assert.ok((await call('GET', '/api/news/' + top.id, { jar: maxP.j })).json.item.html.includes('times</span>'));
        // the built-in passages (news-src): added once, open to everybody, each with its picture, 10 words or more and an example for every word
        const NS = require('../news-src'); const inPanel = (await call('GET', '/api/admin/panels/news', { jar: boss })).json.items.filter((i) => i.passage);
        assert.equal((await call('GET', '/news-src/own.js')).status, 404); assert.equal(inPanel.length, NS.LIST.length); assert.equal(new Set(NS.LIST.map((t) => t.key)).size, NS.LIST.length);
        for (const i of inPanel) {
          const rows = i.vocab.split('\n').map((l) => l.split(' | ')); assert.ok(rows.length >= 10 && rows.every((c) => c.length === 4 && c.every(Boolean)), i.title + ': vocabulary');
          assert.ok(!i.cover || fs.existsSync(path.join(__dirname, '..', i.cover)), i.cover);
        }
        const bird = list.passages.find((p) => p.title === 'Birds in the City'); x = await call('GET', '/api/news/' + bird.id);
        assert.ok(x.json.item.words === 22 && x.json.item.html.includes('Vocabulary &amp; Collocations') && !/fozilbek|Source:/i.test(x.text) && bird.chip === 'Q14–26');
        assert.equal((await call('GET', '/api/news/n-00000000')).status, 404); assert.ok(['home', 'news'].every((k) => side.includes(k)), 'the menu has Home and News & Updates');
        // a menu saved before these two existed gets them at its top
        const sbm = require('../sidebar'); const old = sbm.normalize({ groups: [{ id: 'tools', title: 'Tools' }], items: [{ key: 'settings', group: 'tools' }] });
        assert.equal(old.groups[0].id, 'main'); assert.deepEqual(old.items.filter((i) => i.group === 'main').map((i) => i.key), ['home', 'news']);
      }
      ok('News & Updates: posts, new passages without questions, daily list, most asked topics; locked texts stay on the server; Home and News in the menu');

      // Reading: paragraph letters, the line under the title, flow-charts typed with arrows or kept as old single questions
      const { buildExamHtml } = require('../reading-exam');
      const tpl = fs.readFileSync(path.join(__dirname, '..', 'pessages', 'test-19.html'), 'utf8');
      const mat = { id: crypto.randomUUID(), type: 'reading', title: 'Ahead of its time', data: { mode: 'part', passageLabel: 'Passage 1',
        passage: 'A short history of a strange skull found in a New Zealand river.\n\nA When the river flooded in 2004, a farmer named Tobin walked along its banks.\n\nB The police were called at once, but they found nothing.\n\nC Later the scientists sent a bone sample to a laboratory.',
        questions: [
          { type: 'completion', gi: 1, passage: 1, group: 'Complete the flow-chart below. Choose NO MORE THAN TWO WORDS from the passage.', blockTitle: 'After the flood', prompt: 'Tobin found a human skull ↓ The ____ were called.', answer: 'police' },
          { type: 'completion', gi: 1, passage: 1, group: 'Complete the flow-chart below. Choose NO MORE THAN TWO WORDS from the passage.', blockTitle: 'After the flood', prompt: '↓ A ____ sample was sent to a laboratory.', answer: 'bone' },
          { type: 'flowchart', gi: 2, passage: 1, group: 'Complete the flow-chart below.', text: 'The river flooded\n↓\n____ walked along the banks\n↓\nThe skull was found → it was sent to the ____', answer: 'Tobin' },
          { type: 'flowchart', gi: 2, passage: 1, group: 'Complete the flow-chart below.', text: '', answer: 'laboratory' }
        ] } };
      const html = buildExamHtml(mat, tpl);
      assert.ok(html.includes('pass-lead') && html.includes('A short history'), 'the line under the title is set apart');
      assert.equal((html.match(/para-lettered/g) || []).length, 3, 'paragraph letters A, B, C');
      const boxes = [...html.matchAll(/"boxes": \[([\s\S]*?)\]/g)].map((m) => JSON.parse('[' + m[1] + ']'));
      assert.deepEqual(boxes[0], ['Tobin found a human skull', 'The {{1}} were called.', 'A {{2}} sample was sent to a laboratory.'], 'old single questions -> one box per step');
      assert.deepEqual(boxes[1], ['The river flooded', '{{3}} walked along the banks', 'The skull was found', 'it was sent to the {{4}}'], 'typed arrows only separate the boxes');
      assert.ok(!/"boxes": \[[^\]]*[↓→]/.test(html), 'no arrow is left inside a box');
      ok('Reading: paragraph letters on their own line, the line under the title set apart, flow-chart boxes split at the arrows');

      // paragraph letters set by the admin ("[A] …"): exactly these, nothing guessed (assets/js/passage-core.js)
      const P = require('../assets/js/passage-core');
      const own = 'How yarn was made\n\n[A] A newborn baby needs wool.\nIt is spun at home.\n\nBig mills came later, and this paragraph has no letter.\n\n[C] Spinners lost their work.\n\n## The end\n* a footnote';
      assert.deepEqual(P.split(own).map((r) => [r.l, r.k]), [['', 'p'], ['A', 'p'], ['', 'p'], ['C', 'p'], ['', 'sub'], ['', 'foot']]); assert.equal(P.split(own)[1].t, 'A newborn baby needs wool. It is spun at home.');
      assert.equal(P.join(P.split(P.join(P.split(own)))), P.join(P.split(own)), 'saved and read again: the same'); assert.deepEqual(P.letters(own), ['A', 'C']); assert.deepEqual(P.letters('Plain text.\n\nMore text.'), []);
      const lettersOf = (passage) => [...buildExamHtml({ ...mat, data: { ...mat.data, passage } }, tpl).matchAll(/para-letter\\">([A-Z]+)/g)].map((m) => m[1]).join('');
      assert.equal(lettersOf(own), 'AC'); assert.equal(lettersOf('A. One sentence here.\n\nB. Two sentences here.'), 'AB', 'letters printed in the text are still found'); assert.ok(!buildExamHtml({ ...mat, data: { ...mat.data, passage: own } }, tpl).includes('[A]'));
      // "Label the diagram" with typed answers: checked by the server, drawn in both players (assets/js/diagram-core.js)
      const D = require('../assets/js/diagram-core');
      const dg = JSON.stringify({ img: '/assets/img/wedding-cakes.svg', iw: 720, ih: 360, pad: [30, 10, 30, 10], labels: [{ x: 3, y: 4, w: 25, t: 'A ____ (faller) <img src=x onerror=1>', line: [10, 20, 30, 40] }, { x: 60, y: 4, w: 25, t: 'a ____ and a ____' }, { x: 5, y: 80, w: 20, t: 'No box here' }] });
      assert.equal(D.count(D.read(dg)), 3); assert.deepEqual(D.gaps(D.read(dg))[1], 'a ____ and a'); const drawn = D.html(dg, 14, (n) => '{{' + n + '}}');
      assert.ok(drawn.includes('{{14}}') && drawn.includes('{{16}}') && !drawn.includes('{{17}}') && !drawn.includes('<img src=x') && drawn.includes('&lt;img'), 'boxes numbered label by label, the text is never HTML');
      for (const bad of ['javascript:alert(1)', 'http://x.com/a.png', 'data:image/png;base64,AA', '/uploads/../server.js', '//x.com/a.png']) assert.equal(D.read({ img: bad }).img, '', bad);
      assert.equal(D.read('not json'), null); assert.equal(D.read({ labels: Array(99).fill({ t: '____' }) }).labels.length, 40); assert.equal(D.read({ labels: [{ x: 'a', y: -5, w: 900, line: [1, 2, 3] }] }).labels[0].line, null);
      const moved = D.setPad(D.read(dg), [0, 60, 0, 60]), a0 = D.area(D.read(dg)), a1 = D.area(moved); const rel = (A, l) => [Math.round((l.x - A.x) / A.w * 50), Math.round((l.line[2] - A.x) / A.w * 50)]; assert.deepEqual(rel(a1, moved.labels[0]), rel(a0, D.read(dg).labels[0]), 'more space: a label stays at its place on the picture');
      const qs = ['presser', 'cord|string', 'wheel'].map((answer, k) => ({ type: 'diagram', gi: 0, passage: 1, group: 'Label the diagram below. Choose ONE WORD ONLY.', blockTitle: 'The jenny', diagram: dg, prompt: D.gaps(D.read(dg))[k], answer }));
      r = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'reading', title: 'Diagram reading', published: true, data: { mode: 'part', passageLabel: 'Passage 2', passage: own, questions: qs.concat([{ type: 'tfng', gi: 1, prompt: 'True.', answer: 'TRUE' }]) } } }); assert.equal(r.status, 201);
      const rd = r.json.item; assert.equal(rd.data.questions[0].type, 'diagram'); assert.equal(JSON.parse(rd.data.questions[0].diagram).labels.length, 3); assert.equal(rd.data.questions[3].diagram, undefined);
      assert.ok((await call('GET', '/api/materials?type=reading')).json.items.find((x) => x.id === rd.id).types.includes('Diagram Labelling'), 'the chip of the card');
      r = await call('GET', '/pessages/test-' + rd.data.no, { jar: boss }); assert.equal(r.status, 200); assert.ok(r.text.includes('/assets/css/diagram.css') && r.text.includes('{{14}}') && r.text.includes('{{16}}') && r.text.includes('ix-dg-label'), 'Passage 2: questions 14–16 are the boxes of the picture'); assert.ok(/"type": "tfng"[\s\S]{0,400}"id": 17/.test(r.text), 'the next block goes on with 17');
      r = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'listening', title: 'Diagram listening', published: true, data: { mode: 'part', sectionLabel: 'Section 2', audioUrl: '/uploads/audio/x.mp3', questions: qs } } }); assert.equal(r.status, 201); const ls = r.json.item;
      r = await call('GET', '/sections/test-' + ls.data.no, { jar: boss }); assert.equal(r.status, 200); assert.ok(r.text.includes('/assets/css/diagram.css') && r.text.includes('{{11}}') && r.text.includes('{{13}}'), 'Listening: questions 11–13 are the boxes of the picture');
      const cfg = require('../listening-exam').buildConfig(ls); assert.equal(cfg.data.blocks[0].kind, 'diagram'); assert.equal(cfg.cfg.answers[12], 'cord|string');
      // a diagram whose picture data is missing is still a typed question (never a broken page); an unsafe picture is dropped
      r = await call('POST', '/api/admin/materials', { jar: boss, body: { type: 'reading', title: 'Broken diagram', data: { mode: 'part', passage: own, questions: [{ type: 'diagram', prompt: 'the ____ of it', answer: 'end', diagram: '{oops' }, { type: 'diagram', gi: 2, prompt: 'x ____', answer: 'y', diagram: JSON.stringify({ img: 'javascript:1', labels: [{ t: 'x ____' }] }) }] } } }); assert.equal(r.status, 201);
      assert.equal(r.json.item.data.questions[0].diagram, undefined); assert.equal(JSON.parse(r.json.item.data.questions[1].diagram).img, ''); assert.equal((await call('GET', '/pessages/test-' + r.json.item.data.no, { jar: boss })).status, 200);
      for (const id of [rd.id, ls.id, r.json.item.id]) await call('DELETE', '/api/admin/materials/' + id, { jar: boss });
      for (const u of ['/assets/js/diagram-core.js', '/assets/js/passage-core.js', '/assets/css/diagram.css', '/admin-diagram.js', '/admin-passage.js']) assert.equal((await call('GET', u)).status, 200, u);
      ok('Reading / Listening: paragraph letters set by the admin, diagrams with labels, boxes and arrows (checked, numbered, drawn in both players)');
    }

    // --- teachers (teachers.js) and e-books (ebooks.js)
    {
      for (const f of ['/teachers.js', '/ebooks.js', '/ebooks-sample.js', '/ebooks-collocations.js', '/ebooks-course.js', '/ebooks-workbook.js']) assert.ok([403, 404].includes((await call('GET', f)).status), f + ' is a server module');
      for (const f of ['/teacher.js', '/teacher.css', '/admin-teachers.js', '/admin-ebooks.js', '/assets/js/ebooks-page.js', '/assets/js/join-page.js', '/assets/css/ebooks.css']) assert.equal((await call('GET', f)).status, 200, f);
      const me = (await call('GET', '/api/auth/me', { jar: user })).json.user; assert.ok(me && me.email === 'alice@example.com', 'alice is still signed in');
      let r = await call('GET', '/api/teacher/me', { jar: user }); assert.equal(r.status, 200); assert.equal(r.json.teacher, null, 'not a teacher yet');
      assert.equal((await call('GET', '/api/teacher/overview', { jar: user })).status, 403);
      assert.equal((await call('GET', '/api/teacher/overview')).status, 401);
      let pg = await call('GET', '/teacher'); assert.equal(pg.status, 302); assert.ok(/^\/login/.test(pg.headers.get('location')), 'the teacher page: sign in first');
      pg = await call('GET', '/teacher', { jar: user }); assert.equal(pg.status, 200); assert.equal(pg.headers.get('x-frame-options'), 'DENY'); assert.ok(/noindex/.test(pg.headers.get('x-robots-tag')));
      assert.equal((await call('GET', '/join')).status, 200);
      // the admin makes alice a teacher
      assert.equal((await call('POST', '/api/admin/teachers', { jar: user, body: { email: 'alice@example.com' } })).status, 403, 'only admins make teachers');
      assert.equal((await call('POST', '/api/admin/teachers', { jar: boss, body: { email: 'nobody-here@example.com' } })).status, 404);
      r = await call('POST', '/api/admin/teachers', { jar: boss, body: { email: 'alice@example.com', title: 'Evening <b>group</b>', maxStudents: 3 } });
      assert.equal(r.status, 201); assert.equal(r.json.teacher.title, 'Evening b group /b', 'the class name is cleaned (no < >)'); assert.ok(/^[A-Z2-9]{6}$/.test(r.json.teacher.code));
      const tid = me.id, code = r.json.teacher.code;
      assert.equal((await call('GET', '/api/sidebar', { jar: user })).json.teacher, true, 'the menu shows "Teacher panel"');
      assert.equal((await call('GET', '/api/sidebar', { jar: boss })).json.teacher, false);
      // a teacher makes student accounts (no e-mail sent, the teacher gives the password)
      const mk = (name, email, group) => call('POST', '/api/teacher/students', { jar: user, body: { mode: 'create', name, email, password: 'Kid-pass-2026x', group } });
      assert.equal((await mk('Kid', 'alice@example.com')).status, 409, 'an existing e-mail is invited, not made again');
      assert.equal((await call('POST', '/api/teacher/students', { jar: user, body: { mode: 'create', name: 'Kid', email: 'kidx@example.com', password: 'password123' } })).status, 400, 'the password rules apply');
      r = await mk('Kid One', 'kid1@example.com', 'Morning'); assert.equal(r.status, 201); const k1id = r.json.student.id;
      r = await mk('Kid Two', 'kid2@example.com'); assert.equal(r.status, 201); const k2id = r.json.student.id;
      const k1 = jar(), k2 = jar();
      assert.equal((await call('POST', '/api/auth/login', { jar: k1, body: { email: 'kid1@example.com', password: 'Kid-pass-2026x' } })).status, 200);
      assert.equal((await call('POST', '/api/auth/login', { jar: k2, body: { email: 'kid2@example.com', password: 'Kid-pass-2026x' } })).status, 200);
      r = await call('GET', '/api/class', { jar: k1 }); assert.equal(r.json.teacher.id, tid); assert.equal(r.json.teacher.group, 'Morning');
      assert.equal((await call('GET', '/api/teacher/overview', { jar: k1 })).status, 403, 'a student is not a teacher');
      // out of the class, an invitation, accepted; out again, the class code
      assert.equal((await call('DELETE', '/api/teacher/students/' + k2id, { jar: user })).status, 200);
      assert.equal((await call('GET', '/api/class', { jar: k2 })).json.teacher, null);
      r = await call('POST', '/api/teacher/students', { jar: user, body: { mode: 'invite', email: 'kid2@example.com, bad-mail', group: 'Evening' } }); assert.equal(r.status, 400, 'a bad e-mail is refused');
      r = await call('POST', '/api/teacher/students', { jar: user, body: { mode: 'invite', email: 'kid2@example.com', group: 'Evening' } }); assert.deepEqual(r.json.invited, ['kid2@example.com']);
      r = await call('GET', '/api/class', { jar: k2 }); assert.equal(r.json.invites.length, 1); assert.equal(r.json.invites[0].id, tid);
      assert.equal((await call('POST', '/api/class/join', { jar: k1, body: { teacher: tid } })).status, 404, 'an invitation is for its own e-mail only');
      r = await call('POST', '/api/class/join', { jar: k2, body: { teacher: tid } }); assert.equal(r.status, 200); assert.equal(r.json.teacher.group, 'Evening'); assert.equal(r.json.invites.length, 0);
      assert.equal((await call('POST', '/api/class/leave', { jar: k2 })).json.teacher, null);
      assert.equal((await call('POST', '/api/class/join', { jar: k2, body: { code: 'ZZZZZZ' } })).status, 404);
      r = await call('POST', '/api/class/join', { jar: k2, body: { code: code.toLowerCase() } }); assert.equal(r.json.teacher.id, tid, 'joined with the class code');
      assert.equal((await call('POST', '/api/class/join', { jar: user, body: { code } })).status, 400, 'not your own class');
      assert.equal((await mk('Kid Three', 'kid3@example.com')).status, 201);
      assert.equal((await mk('Kid Four', 'kid4@example.com')).status, 400, 'the class is full (3 students)');
      // e-books: the sample book, the units without answers, checked on the server, the progress kept
      assert.equal((await call('POST', '/api/admin/ebooks/sample', { jar: user })).status, 403);
      r = await call('POST', '/api/admin/ebooks/sample', { jar: boss }); assert.equal(r.status, 201); const bid = r.json.book.id;
      r = await call('GET', '/api/ebooks'); const sb = r.json.items.find((b) => b.id === bid); assert.equal(sb.units, 5); assert.equal(sb.progress, undefined, 'a guest has no progress');
      // the ready e-books (ebooks-course.js, ebooks-workbook.js): on the Books page by themselves, in their designs, no answers sent
      for (const [id, n, style] of [['b-be5c0001', 10, 'course'], ['b-be5b0001', 12, 'workbook'], ['b-c0110ca7', 24, 'inuse']]) { const rb = r.json.items.find((b) => b.id === id); assert.ok(rb, id + ' is a ready e-book'); assert.equal(rb.units, n, id); assert.equal(rb.style, style, id); assert.ok(rb.exercises > n * 10, id + ': its exercises count'); }
      r = await call('GET', '/api/ebooks/b-be5c0001/u-be5c0001', { jar: k1 }); assert.equal(r.status, 200); assert.ok(r.json.unit.doc.length > 20); assert.ok(r.json.unit.points >= 40); assert.ok(!r.text.includes('07814302966'), 'the answers of a ready e-book stay on the server');
      r = await call('GET', '/api/ebooks/' + bid, { jar: k1 }); assert.equal(r.json.units.length, 5); assert.equal(r.json.progress.percent, 0);
      const U = r.json.units;
      r = await call('GET', '/api/ebooks/' + bid + '/' + U[1].id, { jar: k1 }); assert.equal(r.status, 200);
      assert.ok(!/"answer/.test(r.text) && !r.text.includes('explain'), 'a unit reaches the page without its answers');
      const ex = r.json.unit.exercises; assert.equal(ex[0].type, 'tfng'); assert.deepEqual(ex[0].options, ['True', 'False', 'Not Given']);
      const right = ['True', 'False', 'True', 'False', 'Not Given', 'True'];
      const answers = {}; ex.forEach((x, i) => { answers[x.id] = i < 3 ? right[i] : 'Not Given'; });
      assert.equal((await call('POST', '/api/ebooks/' + bid + '/' + U[1].id + '/check', { body: { answers } })).status, 401, 'a guest cannot save progress');
      r = await call('POST', '/api/ebooks/' + bid + '/' + U[1].id + '/check', { jar: k1, body: { answers } });
      assert.equal(r.json.correct, 4); assert.equal(r.json.total, 6); assert.equal(r.json.passed, true); assert.equal(r.json.progress.done, 1); assert.equal(r.json.results[3].answer, 'False');
      answers[ex[0].id] = 't'; ex.slice(3).forEach((x, i) => { answers[x.id] = right[i + 3]; });
      r = await call('POST', '/api/ebooks/' + bid + '/' + U[1].id + '/check', { jar: k1, body: { answers } }); assert.equal(r.json.correct, 6, '"t" counts as True'); assert.equal(r.json.best, 6);
      r = await call('POST', '/api/ebooks/' + bid + '/' + U[0].id + '/check', { jar: k1, body: { answers: {} } }); assert.equal(r.json.passed, false); assert.equal(r.json.progress.done, 1, 'a failed unit is not learned');
      r = await call('GET', '/api/ebooks/' + bid + '/' + U[0].id, { jar: k1 }); const gap = r.json.unit.exercises.find((x) => x.type === 'gap');
      r = await call('POST', '/api/ebooks/' + bid + '/' + U[0].id + '/check', { jar: k1, body: { answers: { [gap.id]: '  browne. ' } } });
      assert.ok(r.json.results.find((x) => x.id === gap.id).ok, 'a gap: case, spaces and a full stop do not matter');
      assert.equal((await call('POST', '/api/ebooks/' + bid + '/' + U[4].id + '/check', { jar: k1, body: { answers: {} } })).status, 400, 'a unit with only text has no check');
      r = await call('POST', '/api/ebooks/' + bid + '/' + U[4].id + '/read', { jar: k1 }); assert.equal(r.json.progress.done, 2); assert.equal(r.json.progress.percent, 40);
      r = await call('GET', '/api/ebooks', { jar: k1 }); assert.equal(r.json.items.find((b) => b.id === bid).progress.percent, 40);
      // e-books in the design of a book (ebook-doc.js): the course-book sample, one exercise checked at a time, no answers sent
      r = await call('POST', '/api/admin/ebooks/sample', { jar: boss, body: { which: 'course' } }); assert.equal(r.status, 201); const cb = r.json.book.id;
      r = await call('GET', '/api/ebooks/' + cb, { jar: boss }); assert.equal(r.json.book.style, 'course'); const CU = r.json.units; assert.equal(CU.length, 2); assert.ok(CU[0].exercises > 20, 'every gap and question counts');
      r = await call('GET', '/api/ebooks/' + cb + '/' + CU[0].id, { jar: boss }); assert.equal(r.json.book.style, 'course');
      const cpg = r.json.unit.doc; assert.equal(r.json.unit.points, CU[0].exercises);
      assert.ok(cpg.some((b) => b.t === 'sec') && cpg.some((b) => b.t === 'box' && b.kind === 'advice') && cpg.some((b) => b.t === 'box' && b.kind === 'passage'), 'sections, Exam advice, a passage');
      assert.ok(!r.text.includes('quicker') && !r.text.includes('hardest') && !/"why"|"k":"(?:gap|pick|choice|label|match)"/.test(r.text), 'the page comes without its answers');
      const slotIds = (b) => (JSON.stringify(b).match(/data-a=\\"([^\\"]+)\\"|"a":"(t\d+\.\d+)"/g) || []).map((x) => /(t\d+\.\d+)/.exec(x)[1]);
      const comp = cpg.find((b) => b.t === 'task' && /adjective in brackets/.test(b.instr)); const ci = slotIds(comp); assert.equal(ci.length, 5);
      const ck = '/api/ebooks/' + cb + '/' + CU[0].id + '/check';
      r = await call('POST', ck, { jar: boss, body: { task: comp.id, answers: { [ci[0]]: 'More expensive.', [ci[1]]: 'busiest', [ci[2]]: 'quicker', [ci[3]]: 'harder', [ci[4]]: 'worst' } } });
      assert.equal(r.json.correct, 4); assert.equal(r.json.total, 5); assert.equal(r.json.results.length, 5, 'only this exercise'); assert.equal(r.json.results[3].answer, 'hardest');
      assert.equal(r.json.best, 4); assert.equal(r.json.unitTotal, CU[0].exercises); assert.equal(r.json.passed, false); assert.equal(r.json.mine.tasks[comp.id], 4);
      const pick = cpg.find((b) => b.t === 'task' && /^Circle the correct word/.test(b.instr)); const pi = slotIds(pick); assert.equal(pi.length, 4);
      r = await call('POST', ck, { jar: boss, body: { task: pick.id, answers: { [pi[0]]: 'problems', [pi[1]]: 'trouble', [pi[2]]: 'problem', [pi[3]]: 'troubles' } } });
      assert.equal(r.json.correct, 3); assert.equal(r.json.best, 7, 'the best of every exercise is added up');
      r = await call('POST', ck, { jar: boss, body: { task: comp.id, answers: {} } }); assert.equal(r.json.correct, 0); assert.equal(r.json.best, 7, 'a worse try keeps the best');
      const tf = cpg.find((b) => b.t === 'task' && b.legend === 'tfng'); const ti = slotIds(tf); assert.deepEqual(tf.labels, ['TRUE', 'FALSE', 'NOT GIVEN']);
      r = await call('POST', ck, { jar: boss, body: { task: tf.id, answers: { [ti[0]]: 'TRUE', [ti[1]]: 'f', [ti[2]]: 'True', [ti[3]]: 'NOT GIVEN', [ti[4]]: 'TRUE' } } });
      assert.equal(r.json.correct, 4); assert.ok(r.json.results[3].explain, 'the explanation after Check');
      const mc = cpg.find((b) => b.t === 'task' && b.body.some((x) => x.kind === 'choice')); const mi = mc.body.filter((x) => x.kind === 'choice').map((x) => x.a);
      r = await call('POST', ck, { jar: boss, body: { task: mc.id, answers: { [mi[0]]: 'B', [mi[1]]: 'A', [mi[2]]: 'A' } } }); assert.equal(r.json.correct, 2);
      r = await call('POST', ck, { jar: boss, body: { answers: {} } }); assert.equal(r.json.total, CU[0].exercises, 'Check all = the whole unit'); assert.equal(r.json.best, 13);
      assert.equal((await call('POST', ck, { jar: boss, body: { task: 't99', answers: {} } })).status, 400);
      // the admin: the design of a book, the preview, a unit with a mistake in its format is not saved
      assert.equal((await call('POST', '/api/admin/ebooks/' + cb + '/style', { jar: k1, body: { style: 'site' } })).status, 403);
      assert.equal((await call('POST', '/api/admin/ebooks/' + cb + '/style', { jar: boss, body: { style: 'pink' } })).status, 400);
      r = await call('POST', '/api/admin/ebooks/' + cb + '/style', { jar: boss, body: { style: 'inuse' } }); assert.equal(r.json.style, 'inuse');
      r = await call('GET', '/api/ebooks', { jar: boss }); assert.equal(r.json.items.find((b) => b.id === cb).style, 'inuse');
      r = await call('POST', '/api/admin/ebooks/' + cb + '/preview', { jar: boss, body: { content: '::: task Circle.\n1 {a|b}\n:::' } }); assert.equal(r.json.errors.length, 1); assert.ok(/^Line 2/.test(r.json.errors[0]));
      r = await call('POST', '/api/admin/ebooks/' + cb + '/preview', { jar: boss, body: { content: '::: task Gaps.\n1 I [am|\'m] here.\n2 It = T\n:::' } }); assert.equal(r.json.points, 2); assert.equal(r.json.errors.length, 0); assert.ok(r.json.key);
      r = await call('POST', '/api/admin/ebooks/' + cb + '/units', { jar: boss, body: { unit: { title: 'Bad', content: '::: task Circle.\n1 {a|b}\n:::' } } }); assert.equal(r.status, 400); assert.ok(/Line 2/.test(r.json.error));
      for (const w of ['workbook', 'inuse']) { r = await call('POST', '/api/admin/ebooks/sample', { jar: boss, body: { which: w } }); assert.equal(r.status, 201, w); }
      assert.ok([403, 404].includes((await call('GET', '/ebook-doc.js')).status), 'ebook-doc.js is a server module');
      for (const f of ['/assets/js/ebook-render.js', '/assets/css/ebook-book.css']) assert.equal((await call('GET', f)).status, 200, f);
      // what the teacher sees
      await call('POST', '/api/results', { jar: k1, body: { testKey: '/pessages/test-1', section: 'Reading', pageLabel: 'Passage 1', scoreCorrect: 10, scoreTotal: 13 } });
      r = await call('GET', '/api/teacher/overview', { jar: user }); assert.equal(r.status, 200);
      const s1 = r.json.students.find((s) => s.id === k1id); assert.equal(s1.group, 'Morning'); assert.equal(s1.tests, 1); assert.equal(s1.books.unitsDone, 2); assert.equal(s1.books.avgPercent, 40);
      assert.equal(r.json.kpis.students, 3); assert.ok(r.json.kpis.score >= 0 && r.json.kpis.score <= 100); assert.equal(r.json.chart.days.length, 14);
      assert.ok(!r.text.includes('passwordHash') && !r.text.includes('passwordSalt'), 'no password data reaches the teacher');
      r = await call('GET', '/api/teacher/students/' + k1id, { jar: user }); assert.equal(r.json.results.length, 1); assert.equal(r.json.student.books.list[0].units.filter((u) => u.done).length, 2);
      assert.equal((await call('GET', '/api/teacher/students/' + aliceId.replace(/./, (c) => (c === 'a' ? 'b' : 'a')), { jar: user })).status, 404, 'only students of the class');
      r = await call('GET', '/api/teacher/books', { jar: user }); const tb = r.json.books.find((b) => b.id === bid); assert.equal(tb.started, 1); assert.equal(tb.units.length, 5);
      r = await call('POST', '/api/teacher/students/' + k1id, { jar: user, body: { group: 'Group B' } }); assert.ok(r.json.groups.includes('Group B'));
      r = await call('POST', '/api/teacher/code', { jar: user }); assert.notEqual(r.json.teacher.code, code, 'a new class code');
      // the admin: every teacher with the numbers of the class, a teacher's panel, the user drawer
      r = await call('GET', '/api/admin/teachers', { jar: boss }); const at = r.json.teachers.find((t) => t.userId === tid); assert.equal(at.students, 3); assert.equal(at.kpis.ebookAvg != null, true);
      assert.equal((await call('GET', '/api/teacher/overview?as=' + tid, { jar: boss })).json.students.length, 3, 'an admin opens a teacher\'s panel');
      assert.equal((await call('GET', '/api/teacher/overview?as=' + k1id, { jar: boss })).status, 404);
      assert.equal((await call('GET', '/api/teacher/overview?as=' + tid, { jar: k1 })).status, 403, '?as= is for admins only');
      r = await call('GET', '/api/admin/teachers/of/' + k1id, { jar: boss }); assert.equal(r.json.classOf.id, tid);
      r = await call('POST', '/api/admin/teachers/' + tid, { jar: boss, body: { maxStudents: 10 } }); assert.equal(r.json.teacher.maxStudents, 10);
      // a locked book: no units for a student without the plan
      const pb = (await call('GET', '/api/admin/panels/books', { jar: boss })).json.items.find((b) => b.id === bid);
      await call('POST', '/api/admin/panels/books', { jar: boss, body: { item: { ...pb, plan: 'max' } } });
      r = await call('GET', '/api/ebooks/' + bid, { jar: k1 }); assert.equal(r.status, 403); assert.equal(r.json.units, undefined); assert.ok(r.json.price.startsWith('/Price'));
      assert.equal((await call('GET', '/api/ebooks/' + bid + '/' + U[1].id, { jar: k1 })).status, 403);
      // the admin's unit editor
      r = await call('POST', '/api/admin/ebooks/' + bid + '/units', { jar: boss, body: { unit: { title: 'Bad', exercises: [{ type: 'choice', q: 'Q?', options: ['a', 'b'], answer: 'c' }] } } }); assert.equal(r.status, 400, 'the right option must be one of the options');
      r = await call('POST', '/api/admin/ebooks/' + bid + '/units', { jar: boss, body: { unit: { title: 'Bad', test: 'javascript:alert(1)' } } }); assert.equal(r.status, 400);
      r = await call('POST', '/api/admin/ebooks/' + bid + '/units', { jar: boss, body: { unit: { title: 'Test unit', kind: 'test', test: '/pessages/test-1.html' } } }); assert.equal(r.status, 201); assert.equal(r.json.units.length, 6);
      await call('POST', '/api/admin/panels/books', { jar: boss, body: { item: { ...pb, plan: 'free' } } });
      r = await call('GET', '/api/ebooks/' + bid, { jar: k1 }); assert.equal(r.json.progress.done, 3, 'a unit with a test is learned when the test was finished');
      // deleting the book takes its units; deleting an account takes it out of its class
      assert.equal((await call('DELETE', '/api/admin/panels/books/' + bid, { jar: boss })).status, 200);
      assert.equal((await call('GET', '/api/admin/ebooks/' + bid, { jar: boss })).status, 404);
      assert.equal((await call('DELETE', '/api/admin/users/' + k2id, { jar: boss })).status, 200);
      assert.equal((await call('GET', '/api/teacher/overview', { jar: user })).json.students.length, 2);
      assert.equal((await call('DELETE', '/api/admin/teachers/' + tid, { jar: boss })).status, 200);
      assert.equal((await call('GET', '/api/teacher/me', { jar: user })).json.teacher, null, 'no longer a teacher');
      ok('teachers: classes (accounts, invitations, class code), the teacher panel API, e-books checked on the server, progress for students and teachers');
    }

    // --- e-books: the ready book, the format of a vocabulary book, make / import / hide / copy / export, the index, the search, the notebook
    {
      const lib = require('../ebooks-collocations'), edoc = require('../ebook-doc'); const RB = '/api/ebooks/' + lib.id;
      assert.ok([403, 404].includes((await call('GET', '/ebooks-collocations.js')).status), 'the ready book is server only (it holds the answers)');
      assert.equal(lib.units.length, 24);
      for (const u of lib.units) {
        const p = edoc.parse(u.content); assert.deepEqual(p.errors, [], u.title); assert.ok(p.points >= 15 && p.tasks >= 4, u.title); assert.ok(u.group && u.summary && u.minutes, u.title);
        for (const k of Object.values(p.key)) { if (k.k === 'pick') assert.ok(k.o.includes(k.a), u.title); if (k.k === 'label') assert.ok(k.a, u.title); assert.ok(edoc.isRight(k, k.k === 'choice' ? k.a.join(',') : Array.isArray(k.a) ? k.a[0] : k.a), u.title + ': the key is right by its own rule'); }
      }
      let r = await call('GET', '/api/ebooks'); const rb = r.json.items.find((b) => b.id === lib.id);
      assert.ok(rb && rb.units === 24 && rb.style === 'inuse' && rb.exercises > 500, 'the ready book is on the Books page'); assert.equal(r.json.notebook, undefined, 'a guest has no notebook');
      assert.equal((await call('POST', '/api/admin/ebooks/sample', { jar: boss, body: { which: 'collocations' } })).status, 409, 'not twice');
      // the page of a unit: no answers; the index and the search: the explanations only
      r = await call('GET', RB + '/' + lib.unitId(1)); assert.equal(r.status, 200); assert.equal(r.json.unit.group, 'Getting started'); assert.equal(r.json.contents.length, 24); assert.ok(!('key' in r.json) && !/"a":\[/.test(r.text), 'no key in the page'); assert.ok(!(await call('GET', RB + '/' + lib.unitId(0))).text.includes('doing'), 'an answer ("doing") is not in the page');
      r = await call('GET', RB + '/index'); assert.ok(r.json.terms.length > 600); const gc = r.json.terms.find((t) => t.w === 'a glass ceiling'); assert.equal(gc.units[0].n, 10);
      r = await call('GET', RB + '/search?q=' + encodeURIComponent('Glass ceiling')); assert.equal(r.json.results[0].n, 10); assert.ok(r.json.results[0].hits.length);
      assert.equal((await call('GET', RB + '/search?q=' + encodeURIComponent('nasty comment'))).json.results.length, 0, 'the exercises are not searched'); assert.equal((await call('GET', RB + '/search?q=a')).json.results.length, 0);
      assert.equal((await call('POST', RB + '/index')).status, 405);
      // the format: boxes, conversations, footnotes, gaps inside bold text, first letters
      let d = edoc.parse('Text^1^ with **a collocation**.\n::: chat\nAnn: Hi **there you are**\n:::\n::: footnotes\n1 a note\n:::\n::: email Hello\nFrom: Ann\nHi!\n:::\n::: mistakes\nNOT ~~this~~.\n:::\n::: task Gaps.\n@chat\nAnn: I **really [like]** it, w[age] earners [=do].\n:::');
      assert.deepEqual(d.errors, []); assert.equal(d.blocks.filter((b) => b.t === 'box').map((b) => b.kind).join(), 'chat,footnotes,email,mistakes'); assert.equal(d.points, 2);
      const row = d.blocks.find((b) => b.t === 'task').body[0].rows[0]; assert.equal(row.who, 'Ann'); assert.ok(/<b>really <span class="ebk-slot"/.test(row.html), 'a gap inside bold text');
      assert.ok(edoc.isRight(d.key['t1.1'], 'age') && edoc.isRight(d.key['t1.1'], 'wage') && !edoc.isRight(d.key['t1.1'], 'w')); assert.equal(edoc.shown(d.key['t1.1']), 'wage');
      assert.deepEqual(edoc.termsOf(d.blocks).map((t) => t.w), ['a collocation', 'there you are'], 'the collocations of the page, not of its exercises');
      assert.ok(!/<script|<img/.test(JSON.stringify(edoc.parse('::: news <script>x</script>\n<img src=x onerror=1>\n:::').blocks)), 'no HTML of the admin\'s text');
      // make one, with its units; a mistake is named and nothing is made
      const text = '== Part one\n=== 1. Alpha\nkind: vocabulary\nminutes: 10\nsummary: s\n---\n# [A] T\nWe **take notes**.\n::: task Gaps.\n1 I [take] notes.\n:::\n\n=== Beta\n---\nText.';
      assert.equal((await call('POST', '/api/admin/ebooks', { jar: user, body: { book: { title: 'X' } } })).status, 403); assert.equal((await call('POST', '/api/admin/ebooks', { body: { book: { title: 'X' } } })).status, 401);
      assert.equal((await call('POST', '/api/admin/ebooks', { jar: boss, body: { book: {} } })).status, 400);
      const before = (await call('GET', '/api/admin/ebooks', { jar: boss })).json.books.length;
      r = await call('POST', '/api/admin/ebooks', { jar: boss, body: { book: { title: 'Bad book' }, text: text + '\n=== Gamma\n---\n::: task C.\n1 {a|b}\n:::' } }); assert.equal(r.status, 400); assert.equal(r.json.problems[0].title, 'Gamma'); assert.equal((await call('GET', '/api/admin/ebooks', { jar: boss })).json.books.length, before);
      assert.equal((await call('POST', '/api/admin/ebooks', { jar: boss, body: { book: { title: 'X', cover: 'javascript:1', file: 'http://x/y.pdf' } } })).status, 400, 'safe links only');
      r = await call('POST', '/api/admin/ebooks', { jar: boss, body: { book: { title: 'My book', author: 'Me', plan: 'free' }, style: 'inuse', text } }); assert.equal(r.status, 201); const nb = r.json.book.id; const A = '/api/admin/ebooks/' + nb;
      r = await call('GET', '/api/ebooks/' + nb); assert.equal(r.json.units.map((u) => u.title).join(), 'Alpha,Beta'); assert.equal(r.json.units[1].group, 'Part one'); assert.equal(r.json.book.style, 'inuse'); const U1 = r.json.units[0].id, U2 = r.json.units[1].id;
      r = await call('POST', A + '/info', { jar: boss, body: { book: { description: 'New', level: 'b2' } } }); assert.equal(r.json.book.description, 'New'); assert.equal(r.json.book.level, 'B2'); assert.equal(r.json.book.author, 'Me', 'the rest stays');
      // import: checked first, the good ones can be added, all can be replaced
      r = await call('POST', A + '/import', { jar: boss, body: { text: '=== Ok\n---\nText\n=== Bad\n---\n::: what\n:::', dry: true } }); assert.equal(r.json.found, 2); assert.equal(r.json.problems.length, 1); assert.equal((await call('GET', '/api/ebooks/' + nb)).json.units.length, 2);
      assert.equal((await call('POST', A + '/import', { jar: boss, body: { text: '=== Ok\n---\nText\n=== Bad\n---\n::: what\n:::' } })).status, 400);
      r = await call('POST', A + '/import', { jar: boss, body: { text: '=== Ok\n---\nText\n=== Bad\n---\n::: what\n:::', skip: true } }); assert.equal(r.json.added, 1); assert.equal(r.json.units.length, 3);
      assert.equal((await call('POST', A + '/import', { jar: boss, body: { text: 'no units here' } })).status, 400); assert.equal((await call('POST', A + '/import', { jar: boss, body: { text: '{"broken' } })).status, 400);
      // hidden units, copies, the order with the parts
      r = await call('POST', A + '/units/' + U2 + '/publish', { jar: boss, body: { published: false } }); assert.equal(r.json.units.find((u) => u.id === U2).published, false);
      r = await call('GET', '/api/ebooks/' + nb, { jar: user }); assert.equal(r.json.units.length, 2); assert.equal(r.json.progress.total, 2, 'a hidden unit is not counted'); assert.equal((await call('GET', '/api/ebooks/' + nb + '/' + U2, { jar: user })).status, 404); assert.equal((await call('GET', '/api/ebooks/' + nb + '/' + U2, { jar: boss })).status, 200, 'an admin can look at it');
      r = await call('POST', A + '/units/' + U1 + '/copy', { jar: boss }); assert.equal(r.status, 200); assert.equal(r.json.units.length, 4); assert.equal(r.json.units[1].title, 'Alpha (copy)'); assert.equal(r.json.units[1].published, false);
      r = await call('POST', A + '/order', { jar: boss, body: { ids: r.json.units.map((u) => u.id).reverse(), groups: { [U1]: 'The end' } } }); assert.equal(r.json.units[3].id, U1); assert.equal(r.json.units[3].group, 'The end');
      // export → the same book again
      r = await call('GET', A + '/export', { jar: boss }); assert.equal(r.status, 200); assert.ok(/attachment/.test(r.headers.get('content-disposition'))); const ex = JSON.parse(r.text); assert.equal(ex.units.length, 4);
      assert.equal((await call('GET', A + '/export', { jar: user })).status, 403);
      const txt = (await call('GET', A + '/export?format=txt', { jar: boss })).text; assert.equal(edoc.unitsFromText(txt).length, 4); assert.equal(edoc.unitsFromText(txt)[3].content, ex.units[3].content); assert.equal(edoc.unitsFromText(txt)[0].group, ex.units[0].group);
      r = await call('POST', A + '/import', { jar: boss, body: { text: JSON.stringify(ex), mode: 'replace' } }); assert.equal(r.status, 200); assert.equal(r.json.units.length, 4); assert.ok(!r.json.units.some((u) => u.id === U1), 'the old units are replaced');
      r = await call('POST', A + '/copy', { jar: boss }); assert.equal(r.status, 201); const cp = r.json.book.id; assert.equal((await call('GET', '/api/ebooks/' + cp, { jar: user })).status, 404, 'a copy starts hidden'); assert.equal((await call('GET', '/api/admin/ebooks/' + cp, { jar: boss })).json.units.length, 4);
      // the notebook
      assert.equal((await call('GET', '/api/ebooks/notebook')).status, 401); assert.equal((await call('GET', '/api/ebooks/notebook', { jar: user })).json.items.length, 0);
      const nbk = (body) => call('POST', '/api/ebooks/notebook', { jar: user, body });
      r = await nbk({ add: { w: ' take  notes ', s: 'We take notes.', book: nb, unit: U1 } }); assert.equal(r.json.items[0].w, 'take notes'); assert.equal((await nbk({ add: { w: 'Take notes.', s: '', book: nb } })).json.items.length, 1, 'kept once'); await nbk({ add: { w: 'a glass ceiling', s: '', book: lib.id, unit: lib.unitId(9) } });
      assert.equal((await nbk({ add: { w: 'x y', book: 'b-00000000' } })).status, 404); assert.equal((await nbk({ add: { w: '', book: nb } })).status, 400); assert.equal((await nbk({})).status, 400);
      r = await nbk({ result: { w: 'take notes', ok: true } }); let it = r.json.items.find((n) => n.w === 'take notes'); assert.equal(it.box, 1); assert.ok(Date.parse(it.due) > Date.now() + 20 * 3600e3); r = await nbk({ result: { w: 'take notes', ok: false } }); it = r.json.items.find((n) => n.w === 'take notes'); assert.equal(it.box, 0); assert.ok(Date.parse(it.due) <= Date.now() + 1000, 'comes back at once');
      r = await call('GET', '/api/ebooks', { jar: user }); assert.equal(r.json.notebook.total, 2); assert.equal((await nbk({ remove: 'a glass ceiling' })).json.items.length, 1);
      assert.equal((await call('GET', '/api/ebooks/notebook', { jar: boss })).json.items.length, 0, 'everybody has their own');
      // two exercises checked at the same moment: both are kept
      const unit = (await call('GET', RB + '/' + lib.unitId(0), { jar: user })).json.unit; const key = edoc.parse(lib.units[0].content).key;
      const answers = Object.fromEntries(Object.entries(key).map(([id, k]) => [id, Array.isArray(k.a) ? k.a[0] : k.a])); const ck = (task) => call('POST', RB + '/' + lib.unitId(0) + '/check', { jar: user, body: { answers, task } });
      const both = await Promise.all(['t1', 't2', 't3', 't4', 't5'].map(ck)); assert.ok(both.every((x) => x.status === 200 && x.json.correct === x.json.total));
      r = await call('GET', RB + '/' + lib.unitId(0), { jar: user }); assert.equal(Object.keys(r.json.mine.tasks).length, 5); assert.equal(r.json.mine.best, unit.points); assert.equal(r.json.mine.done, true);
      r = await call('POST', RB + '/reset', { jar: user }); assert.equal(r.json.progress.done, 0); assert.equal((await call('GET', '/api/ebooks/notebook', { jar: user })).json.items.length, 1, 'the notebook stays');
      // a failed read of the database stops a change (an empty list would be saved over the real one)
      const store = handler.store, real = store.getSetting; const count = (await call('GET', '/api/admin/ebooks', { jar: boss })).json.books.length; const log = console.error; console.error = () => {};
      store.getSetting = async (k, o) => { if (k === 'panel-books' || k === 'panel-videos' || k === 'predictions' || k.startsWith('ebook:') || k.startsWith('ebook-progress:')) throw new Error('the database does not answer'); return real.call(store, k, o); };
      const failed = [await call('POST', '/api/admin/ebooks', { jar: boss, body: { book: { title: 'Lost?' } } }), await call('POST', '/api/admin/panels/books', { jar: boss, body: { item: { title: 'Lost?' } } }), await call('POST', '/api/admin/panels/videos', { jar: boss, body: { item: { title: 'V', url: 'https://youtu.be/dQw4w9WgXcQ' } } }), await call('POST', '/api/admin/ebooks/sample', { jar: boss, body: { which: 'starter' } }), await nbk({ add: { w: 'lost words', book: nb } })];
      store.getSetting = real; console.error = log;
      assert.ok(failed.every((x) => x.status >= 400), 'refused: ' + failed.map((x) => x.status)); assert.equal((await call('GET', '/api/admin/ebooks', { jar: boss })).json.books.length, count, 'every book is still there'); assert.equal((await call('GET', '/api/ebooks/notebook', { jar: user })).json.items.length, 1);
      // delete
      for (const id of [nb, cp]) assert.equal((await call('DELETE', '/api/admin/ebooks/' + id, { jar: boss })).status, 200);
      assert.equal((await call('GET', '/api/ebooks/' + nb)).status, 404); assert.equal((await call('DELETE', '/api/admin/ebooks/' + nb, { jar: boss })).status, 404);
      assert.equal((await call('DELETE', '/api/admin/ebooks/' + lib.id, { jar: boss })).status, 200); assert.ok(!(await call('GET', '/api/ebooks')).json.items.some((b) => b.id === lib.id), 'a deleted ready book does not come back');
      assert.equal((await call('POST', '/api/admin/ebooks/sample', { jar: boss, body: { which: 'collocations' } })).status, 201, 'but can be added again'); assert.equal((await call('GET', RB)).json.units.length, 24);
      ok('e-books: the ready collocations book, boxes / conversations / first letters, make, import, hide, copy, order, export, index, search, notebook, no change after a failed read');
    }

    // --- rate limit
    let limited = false; for (let i = 0; i < 12; i++) { const x = await call('POST', '/api/auth/login', { body: { email: 'victim@example.com', password: 'x' + i } }); if (x.status === 429) limited = true; }
    assert.ok(limited); ok('login brute force is rate limited');


    {   // Part practice: 30 Standard, then Max and Ultra in halves, set once; listed as new, then Ultra, Max, Standard, Free
      const seen = JSON.parse(fs.readFileSync(path.join(tmp, 'db.json'), 'utf8')).settings['part-plans']; const saved = seen && (seen.value || seen);
      assert.ok(saved && saved.count && saved.before, 'the plans of Part practice are set once and the old rules are kept');
      for (const [type, c] of Object.entries(saved.count)) {
        assert.ok((c.standard || 0) <= 30, type + ': at most 30 Standard tests');
        if (c.max || c.ultra) { assert.equal(c.standard, 30, type); assert.ok((c.max || 0) - (c.ultra || 0) >= 0 && (c.max || 0) - (c.ultra || 0) <= 1, type + ': Max and Ultra are halves'); }
        const list = (await call('GET', '/api/materials?type=' + type + '&mode=part')).json.items; const rank = (x) => (x.premium ? { standard: 2, max: 1, ultra: 0 }[x.plan] : 3);
        const fresh = list.filter((x) => x.isNew); assert.ok(fresh.length <= 30, type + ': at most 30 new tests'); assert.ok(list.slice(0, fresh.length).every((x) => x.isNew), type + ': the new tests stand first');
        for (const part of [fresh, list.slice(fresh.length)]) assert.deepEqual(part.map(rank), part.map(rank).sort((a, b) => a - b), type + ': Ultra, Max, Standard, Free');
        const full = (await call('GET', '/api/materials?type=' + type + '&mode=full')).json.items; assert.ok(full.filter((x) => x.isNew).length <= 10, type + ': at most 10 new Full tests');
      }
      {   // what is new: two weeks, the newest first; a test made of old tests is old, one made of a new test is new
        const src = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8'); const from = src.indexOf('const NEW_DAYS'); const code = src.slice(from, src.indexOf('\n}', src.indexOf('function newestTests(')) + 2);
        const newest = new Function('MODE_TYPES', 'materialMode', code + '; return newestTests;')(['reading', 'listening'], (m) => m.data.mode); const now = Date.parse('2026-12-30T12:00:00Z');
        const T = (id, day, mode, more) => ({ id, type: 'reading', createdAt: day + 'T10:00:00Z', data: { mode, ...((more && more.length) ? { links: more.map((x) => ({ id: x, p: 1 })) } : {}) } });
        const list = [T('old', '2026-11-01', 'part'), T('a', '2026-12-29', 'part'), T('oldFull', '2026-11-02', 'full'), T('newFull', '2026-12-28', 'full'), T('copyOfOld', '2026-12-30', 'part', ['oldFull']), T('copyOfNew', '2026-12-30', 'part', ['newFull']), { ...T('hidden', '2026-12-30', 'part'), published: false }];
        assert.deepEqual([...newest(list, 'part', now)], ['a', 'copyOfNew']); assert.deepEqual([...newest(list, 'full', now)], ['newFull']);
        const many = Array.from({ length: 50 }, (x, i) => ({ ...T('m' + i, '2026-12-29', 'part'), createdAt: new Date(now - i * 60000).toISOString() })); assert.deepEqual([...newest(many, 'part', now)], many.slice(0, 30).map((x) => x.id));
      }
      {   // the packs of the Full Tests pages: a section for every plan, in it by position, then by number; the pack filter of the practice pages by date and number
        const src = fs.readFileSync(path.join(__dirname, '..', 'assets/js/full-tests.js'), 'utf8').replace(/\r\n/g, '\n'); const i = src.indexOf('    function planSections('); const sections = new Function(src.slice(i, src.indexOf('\n    }', i) + 6) + '\nreturn planSections;')();
        const P = (title, plan, order) => ({ title, order, rule: { locked: plan !== 'free', plan: plan === 'free' ? 'standard' : plan } });
        const out = sections([{ title: 'Recent Exams', packs: [P('Pack 6', 'ultra'), P('Volume 7', 'max'), P('Volume 10', 'ultra'), P('Volume 9', 'ultra')] }, { title: 'Practice', packs: [P('Pack 1', 'standard'), P('Pack 11', 'ultra'), P('Pack 8', 'max'), P('Cambridge 21', 'standard'), P('Pack 3', 'standard', 1), P('Pack 0', 'free')] }]);
        assert.deepEqual(out.map((g) => [g.title, g.packs.map((p) => p.title)]), [['Ultra', ['Pack 6', 'Pack 11', 'Volume 9', 'Volume 10']], ['Max', ['Pack 8', 'Volume 7']], ['Standard', ['Pack 3', 'Pack 1', 'Cambridge 21']], ['Free', ['Pack 0']]]);
        const app = fs.readFileSync(path.join(__dirname, '..', 'assets/js/app.js'), 'utf8').replace(/\r\n/g, '\n'); const k = app.indexOf('  var MONTH_NAMES'); const order = new Function(app.slice(k, app.indexOf('\n  }', k) + 4) + '\nreturn packOrder;')();
        assert.deepEqual(['Pack 10', 'Pack 2', 'Speaking January–April 2026', 'Speaking December 2026', 'Speaking May 2026', 'Pack 1'].sort(order), ['Speaking December 2026', 'Speaking May 2026', 'Speaking January–April 2026', 'Pack 1', 'Pack 2', 'Pack 10']);
      }
      {   // Writing and Speaking cards share one page: each is known by its ?id= (the Plan filter gave all of them the plan of the last one)
        const src = fs.readFileSync(path.join(__dirname, '..', 'assets/js/card-access.js'), 'utf8').replace(/\r\n/g, '\n'); const i = src.indexOf('    var path = function'); const key = new Function(src.slice(i, src.indexOf('\n    };', i) + 7) + '\nreturn path;')();
        assert.notEqual(key('/writing/?id=a1'), key('/writing/?id=b2')); assert.equal(key('/pessages/test-5.html?x=1'), '/pessages/test-5');
      }
      assert.ok(saved.count.writing.max > 0, 'more than 30 Writing tasks'); ok('Part practice: 30 Standard tests, then Max and Ultra; listed new first, then Ultra, Max, Standard, Free; packs by plan and number');
      const page = async (u) => (await call('GET', u)).text;
      for (const u of ['/sections/test-1', '/writing/', '/test']) assert.ok((await page(u)).includes('test-intro.css'), u + ' has the shared entry screen'); ok('Listening, Writing and Speaking share the entry screen of Reading');
    }
    realLog('\nALL SERVER TESTS PASSED');
  } catch (e) { realLog('\nFAILED:', e.stack || e); process.exitCode = 1; }
  server.close(); fs.rmSync(tmp, { recursive: true, force: true }); process.exit(process.exitCode || 0);
});


