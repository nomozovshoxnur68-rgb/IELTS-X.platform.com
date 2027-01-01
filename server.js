'use strict';
/*
 * IELTSX server — static site + JSON API (no npm dependencies, Node 18+).
 *
 *   npm start                      run locally on http://localhost:3000
 *   node scripts/make-admin.js you@mail.com     make an existing account an admin
 *
 * Accounts: everybody signs in with their OWN account (email + password, or Google).
 * Admin is a role, not a special login: set ADMIN_EMAILS (comma separated) and those
 * accounts become admins automatically, or promote a user with scripts/make-admin.js
 * (or from the Admin panel by another admin).
 *
 * Also exported as a request handler for Vercel (api/[...route].js).
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const net = require('net');
const tls = require('tls');
const { URL } = require('url');

/* ───────────────────────── configuration ───────────────────────── */
const ROOT = __dirname;

// Load .env (KEY=value per line) without any package; real environment variables win.
try {
  fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/).forEach((line) => {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m || line.trim().startsWith('#')) return;
    const v = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) process.env[m[1]] = v;
  });
} catch (e) { /* no .env file: fine */ }
const IS_VERCEL = !!process.env.VERCEL;
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(ROOT, 'uploads');
const PORT = Number(process.env.PORT || 3000);
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;
const SUPABASE_URL = String(process.env.SUPABASE_URL || '').replace(/\/$/, '');
const SUPABASE_KEY = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '');
const USE_SUPABASE = !!(SUPABASE_URL && SUPABASE_KEY);
const GOOGLE_CLIENT_ID = String(process.env.GOOGLE_CLIENT_ID || '765308680607-798gsgusqetuaa543vgjkcc63qg8a03t.apps.googleusercontent.com').trim();
const TRUST_PROXY = IS_VERCEL || process.env.TRUST_PROXY === '1';
const MAX_UPLOAD_BYTES = 50 * 1024 * 1024;
const RESEND_API_KEY = String(process.env.RESEND_API_KEY || '').trim();
// SMTP (no own domain needed): a Gmail address + its "app password" is enough, see .env.example
const SMTP_USER = String(process.env.SMTP_USER || '').trim();
const SMTP_HOST = String(process.env.SMTP_HOST || 'smtp.gmail.com').trim();
const SMTP_PORT = Number(process.env.SMTP_PORT || 465);
// Google shows an app password as "abcd efgh ijkl mnop": the spaces are not part of it
const SMTP_PASS = /(^|\.)gmail\.com$/i.test(SMTP_HOST) ? String(process.env.SMTP_PASS || '').replace(/\s+/g, '') : String(process.env.SMTP_PASS || '');
const MAIL_FROM = String(process.env.MAIL_FROM || (SMTP_USER.includes('@') ? `IELTS X <${SMTP_USER}>` : '')).trim();
const PUBLIC_URL = String(process.env.PUBLIC_URL || '').replace(/\/$/, '');
const PAYMENT_WEBHOOK_SECRET = String(process.env.PAYMENT_WEBHOOK_SECRET || '');
const PAYMENT_CONTACT = String(process.env.PAYMENT_CONTACT || 'https://t.me/sh7595');
const PAYMENT_INSTRUCTIONS = String(process.env.PAYMENT_INSTRUCTIONS || 'Pay with Uzcard / Humo, then send the receipt and your order code to our Telegram. Your plan is activated as soon as we confirm the payment.');
let PLANS = { currency: 'UZS', months: [1, 3, 6], plans: [] };
try { PLANS = JSON.parse(process.env.PLANS_JSON || fs.readFileSync(path.join(ROOT, 'plans.json'), 'utf8')); } catch (e) { console.warn('plans.json could not be read:', e.message); }

const normEmail = (v) => String(v || '').trim().toLowerCase();
const ADMIN_EMAILS = new Set(
  String(process.env.ADMIN_EMAILS || process.env.ADMIN_OWNER_EMAIL || '')
    .split(/[,;\s]+/).map(normEmail).filter((e) => e.includes('@'))
);
// pages that need an active Premium plan (lower-case paths); extend with PREMIUM_PATHS=/a.html,/b.html
// (a * matches anything; put premium-only audio / files under /premium-audio/ to protect them too)
// (the full test pages /full-tests/<skill>/test-N.html are decided by the Access rules below: admin panel -> Access)
// (the Mock Tests page lists every mock with its own plan; the mocks and their papers are guarded in mock-tests.js)
const PREMIUM_PATHS = ['/premium-tests.html', '/premium-audio/*']
  .concat(String(process.env.PREMIUM_PATHS || '').split(',').map((p) => p.trim().toLowerCase()).filter(Boolean))
  .map((p) => new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$'));
const isPremiumPath = (p) => PREMIUM_PATHS.some((re) => re.test(p));

/* The session secret must be private. Locally one is generated once and kept in data/. */
let SESSION_SECRET = String(process.env.SESSION_SECRET || '');
// On Vercel the disk is read-only, so SESSION_SECRET must be set there. If it was forgotten, derive a stable private
// secret from the Supabase service key instead of making every login fail with "Server is missing SESSION_SECRET".
if (!SESSION_SECRET && IS_VERCEL && USE_SUPABASE) {
  SESSION_SECRET = crypto.createHmac('sha256', 'ieltsx-session-secret-v1').update(SUPABASE_KEY).digest('hex');
}
if (!SESSION_SECRET && !IS_VERCEL) {
  try {
    const f = path.join(DATA_DIR, '.session-secret');
    fs.mkdirSync(DATA_DIR, { recursive: true });
    if (fs.existsSync(f)) SESSION_SECRET = fs.readFileSync(f, 'utf8').trim();
    if (!SESSION_SECRET) { SESSION_SECRET = crypto.randomBytes(48).toString('hex'); fs.writeFileSync(f, SESSION_SECRET, { mode: 0o600 }); }
  } catch (e) { SESSION_SECRET = crypto.randomBytes(48).toString('hex'); }
}

/* ───────────────────────── storage (local JSON or Supabase) ───────────────────────── */
function newId() { return crypto.randomUUID(); }

/* The data file is read once and kept in memory; it is read again only when the file changed on disk (size or time),
   e.g. after `npm run make-admin`. Reading and parsing the whole file on every call made every request slow
   (several reads per page, each one 5-20 ms as the file grows). */
let dbCache = null; let dbStamp = '';
const dbFileStamp = () => { try { const st = fs.statSync(DB_FILE); return st.size + ':' + st.mtimeMs; } catch (e) { return 'none'; } };
function loadDb() {
  const stamp = dbFileStamp();
  if (dbCache && stamp === dbStamp) return dbCache;
  let db;
  try {
    db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    db.users = Array.isArray(db.users) ? db.users : [];
    for (const k of ['materials', 'results', 'orders', 'audit']) db[k] = Array.isArray(db[k]) ? db[k] : [];
    db.settings = db.settings && typeof db.settings === 'object' && !Array.isArray(db.settings) ? db.settings : {};
  } catch (e) { db = { users: [], materials: [], results: [], orders: [], audit: [], settings: {} }; }
  dbCache = db; dbStamp = stamp;
  return db;
}
function saveDb(db) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = DB_FILE + '.' + process.pid + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
    fs.renameSync(tmp, DB_FILE);
    dbCache = db; dbStamp = dbFileStamp();
  } catch (e) { dbCache = null; dbStamp = ''; throw e; }   // read the file again next time
}

async function sb(pathname, options = {}) {
  let r;
  try {
    r = await fetch(`${SUPABASE_URL}/rest/v1/${pathname}`, {
      ...options,
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, Prefer: 'return=representation', ...(options.headers || {}) }
    });
  } catch (e) {
    console.error('Supabase unreachable:', e.message);
    throw new HttpError(503, 'Cannot reach the database. Check SUPABASE_URL in the Vercel environment variables (it must look like https://xxxx.supabase.co).');
  }
  const text = await r.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { /* not json */ }
  if (!r.ok) {
    const msg = (data && (data.message || data.hint || data.error_description)) || `Supabase error ${r.status}`;
    console.error('Supabase error:', r.status, msg);
    if (r.status === 401 || r.status === 403 || /invalid api key|jwt/i.test(msg)) throw new HttpError(503, 'The database refused the key. Use the service_role key (not the anon key) as SUPABASE_SERVICE_ROLE_KEY.');
    if (/column .* does not exist|could not find the .* column/i.test(msg)) throw new HttpError(503, 'The database is out of date (a column is missing). Run the whole supabase-schema.sql again in the Supabase SQL editor.');
    if (/relation .* does not exist|could not find the table|schema cache/i.test(msg)) throw new HttpError(503, 'The database tables are missing. Run supabase-schema.sql once in the Supabase SQL editor.');
    if (/violates check constraint/i.test(msg)) throw new HttpError(503, 'The database does not accept this kind of content yet. Run supabase-schema.sql again in the Supabase SQL editor (its last part allows Writing, Speaking, Articles and PDF).');
    if (/invalid input syntax for type uuid/i.test(msg)) throw new HttpError(404, 'Not found.');   // a made-up id in an address
    // the database's own words stay in the server log: they name tables, columns and values, which a visitor must not see
    throw new HttpError(500, 'Database error' + (data && /^[A-Z0-9]{5}$/.test(String(data.code || '')) ? ' (' + data.code + ')' : '') + '. Please try again.');
  }
  return data;
}
const eq = (v) => encodeURIComponent(String(v));
/* every id of the database is a UUID: anything else is refused before it reaches Supabase (no query, no database error) */
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isUuid = (v) => UUID_RE.test(String(v || ''));
const ORDER_REF_RE = /^IX-[A-F0-9]{4,12}$/i;
/* the keys of the settings the server makes itself (store.getSettings / listSettings / deleteSettings): no LIKE wildcard (% _) */
const SETTING_KEY_RE = /^[a-z][a-z0-9:-]{2,120}$/i;
const jsonHeaders = { 'Content-Type': 'application/json' };
/* Supabase: the reads every page makes (logo, prices, packs, the lists of tests) are kept for a few seconds, so one page
   does not wait for the database again and again. A change made on this server clears them at once; another server
   (several workers, Vercel) sees it within MEMO_MS. */
const memo = new Map(); const MEMO_MS = 5000;
function memoGet(key, load, ms) {
  const hit = memo.get(key);
  if (hit && Date.now() - hit.t < (ms || MEMO_MS)) return hit.p;
  const p = Promise.resolve().then(load); memo.set(key, { t: Date.now(), p });
  p.catch(() => { if (memo.get(key) && memo.get(key).p === p) memo.delete(key); });
  return p;
}
const memoClear = (prefix) => { for (const k of [...memo.keys()]) if (k.startsWith(prefix)) memo.delete(k); };
const MEMO_SETTINGS = new Set(['branding', 'design', 'pricing-config', 'admin-packs', 'builtin-tests', 'access-rules', 'mock-tests', 'predictions', 'sidebar', 'site-watch-config', 'panel-videos', 'panel-books', 'panel-grammar', 'panel-music', 'panel-news', 'link-rules', 'file-store']);

/* The tests with all their questions are ~8 MB, and every list of cards used to download the whole table again. Now a list
   first asks only for the short columns (id, title, updatedAt …), and only the tests that are new or were changed since are
   read in full; the rest stay in this server's memory. Supabase gives at most 1000 rows at once, so both reads go in pages. */
const MAT_SHORT = 'id,type,title,pack,description,premium,published,createdAt,updatedAt';
const matRows = new Map(); const MAT_PAGE = 1000, MAT_FULL_PAGE = 150;
async function supabaseMaterials(type) {
  const where = type ? `&type=eq.${eq(type)}` : ''; const order = '&order=createdAt.desc,id.asc';
  const heads = [];
  for (let off = 0; ; off += MAT_PAGE) {
    const rows = (await sb(`ieltsx_materials?select=${MAT_SHORT}${where}${order}&limit=${MAT_PAGE}&offset=${off}`)) || [];
    heads.push(...rows); if (rows.length < MAT_PAGE) break;
  }
  const full = new Map(); const need = [];
  for (const h of heads) { const r = matRows.get(h.id); if (r && h.updatedAt && r.updatedAt === h.updatedAt) full.set(h.id, r); else need.push(h.id); }
  const keep = (rows) => (rows || []).forEach((r) => { matRows.set(r.id, r); full.set(r.id, r); });
  if (need.length > 60) {   // a server that has just started: the whole list, a few pages at a time
    const offs = []; for (let off = 0; off < heads.length; off += MAT_FULL_PAGE) offs.push(off);
    for (let i = 0; i < offs.length; i += 4) (await Promise.all(offs.slice(i, i + 4).map((off) => sb(`ieltsx_materials?select=*${where}${order}&limit=${MAT_FULL_PAGE}&offset=${off}`)))).forEach(keep);
  }
  const rest = need.filter((id) => !full.has(id));   // changed ones, or rows that moved to another page while it was read
  for (let i = 0; i < rest.length; i += 60) keep(await sb(`ieltsx_materials?select=*&id=in.(${rest.slice(i, i + 60).map(eq).join(',')})`));
  if (!type) { const ids = new Set(heads.map((h) => h.id)); for (const id of [...matRows.keys()]) if (!ids.has(id)) matRows.delete(id); }
  return heads.filter((h) => full.has(h.id)).map((h) => ({ ...full.get(h.id), ...h }));
}

/* tests made of the parts of other tests (data.links): Reading passages and Listening parts, each with its own way to put them together */
const linkedSet = (type) => (type === 'reading' ? require('./reading-src/linked') : type === 'listening' ? require('./listening-src/linked') : null);
const isLinked = (m) => { const K = m && linkedSet(m.type); return !!K && K.isLinked(m); };
const resolveLinks = (m, byId) => linkedSet(m.type).resolve(m, byId);
const lightTest = (m) => (isLinked(m) ? linkedSet(m.type).light(m) : m);
const store = {
  async listUsers() { return USE_SUPABASE ? ((await sb('ieltsx_users?select=*&order=createdAt.desc')) || []) : loadDb().users; },
  async findUserByEmail(email) {
    email = normEmail(email);
    if (!email) return null;
    if (USE_SUPABASE) {
      const exact = ((await sb(`ieltsx_users?email=eq.${eq(email)}&limit=1`)) || [])[0];
      if (exact) return exact;
      // an account saved with capital letters (typed by hand in Supabase, or by an older version) could never sign in:
      // look it up without case too. "_" and "*" are wildcards in ilike, so the rows are compared again here.
      const rows = (await sb(`ieltsx_users?email=ilike.${eq(email)}&limit=20`)) || [];
      return rows.find((u) => normEmail(u.email) === email) || null;
    }
    return loadDb().users.find((u) => normEmail(u.email) === email) || null;
  },
  async findUserById(id) {
    if (!id) return null;
    // Speed: one page asks the server 5-7 things at once (who is signed in, access, progress …): the account is read from
    // Supabase once and kept for 3 s on this server (every change of the account through the store clears it at once)
    if (USE_SUPABASE) { if (!isUuid(id)) return null; const u = await memoGet('user:' + id, async () => ((await sb(`ieltsx_users?id=eq.${eq(id)}&limit=1`)) || [])[0] || null, 3000); return u ? { ...u } : null; }
    return loadDb().users.find((u) => u.id === id) || null;
  },
  async insertUser(u) {
    if (USE_SUPABASE) return ((await sb('ieltsx_users', { method: 'POST', headers: jsonHeaders, body: JSON.stringify(u) })) || [])[0] || u;
    const db = loadDb(); db.users.push(u); saveDb(db); return u;
  },
  async updateUser(id, patch) {
    if (USE_SUPABASE && !isUuid(id)) return null;
    memoClear('user:' + id);
    if (USE_SUPABASE) {
      const row = ((await sb(`ieltsx_users?id=eq.${eq(id)}`, { method: 'PATCH', headers: jsonHeaders, body: JSON.stringify(patch) })) || [])[0];
      memoClear('user:' + id);   // a read made while it was being saved kept the old account
      return row || store.findUserById(id);
    }
    const db = loadDb(); const u = db.users.find((x) => x.id === id);
    if (!u) return null; Object.assign(u, patch); saveDb(db); return u;
  },
  /* several accounts at once (a teacher's class, teachers.js); ids that are not UUIDs never reach the database */
  async findUsersByIds(ids) {
    ids = [...new Set((ids || []).map(String))];
    if (!ids.length) return [];
    if (USE_SUPABASE) {
      const ok = ids.filter(isUuid); const out = [];
      for (let i = 0; i < ok.length; i += 80) out.push(...((await sb(`ieltsx_users?id=in.(${ok.slice(i, i + 80).map(eq).join(',')})&limit=80`)) || []));
      return out;
    }
    const set = new Set(ids); return loadDb().users.filter((u) => set.has(u.id));
  },
  async deleteUser(id) {
    memoClear('user:' + id);
    if (USE_SUPABASE) { if (!isUuid(id)) return false; await sb(`ieltsx_users?id=eq.${eq(id)}`, { method: 'DELETE' }); return true; }
    const db = loadDb(); const n = db.users.length; db.users = db.users.filter((u) => u.id !== id); saveDb(db); return db.users.length < n;
  },
  async listMaterials(type) {
    await seedBuiltinTests();   // the built-in Reading Part tests are added once, before the first list
    const list = await store.listMaterialsRaw(type); if (!list.some(isLinked)) return list;
    const byId = new Map(list.map((m) => [m.id, m])); return list.map((m) => (isLinked(m) ? resolveLinks(m, byId) : m));
  },
  /* the rows as they are kept: a linked test without its passages / questions */
  async listMaterialsRaw(type) {
    if (USE_SUPABASE) return memoGet('mat:' + (type || ''), () => supabaseMaterials(type));
    return loadDb().materials.filter((m) => !type || m.type === type);
  },
  async getMaterial(id) {
    await seedBuiltinTests();
    const m = (await store.materialsByIds([id]))[0] || null;
    return isLinked(m) ? resolveLinks(m, new Map((await store.materialsByIds(m.data.links.map((l) => l.id))).map((x) => [x.id, x]))) : m;
  },
  async materialsByIds(ids) {
    if (USE_SUPABASE) { const ok = [...new Set(ids)].filter(isUuid); return ok.length ? (await sb(`ieltsx_materials?select=*&id=in.(${ok.map(eq).join(',')})&limit=${ok.length}`)) || [] : []; }
    return loadDb().materials.filter((m) => ids.includes(m.id));
  },
  async insertMaterial(m) {
    memoClear('mat:');
    if (USE_SUPABASE) { const row = ((await sb('ieltsx_materials', { method: 'POST', headers: jsonHeaders, body: JSON.stringify(m) })) || [])[0] || m; memoClear('mat:'); return row; }
    const db = loadDb(); db.materials.unshift(m); saveDb(db); return m;
  },
  async updateMaterial(id, patch) {
    memoClear('mat:'); matRows.delete(id);
    if (USE_SUPABASE && !isUuid(id)) return null;
    if (USE_SUPABASE) { const row = ((await sb(`ieltsx_materials?id=eq.${eq(id)}`, { method: 'PATCH', headers: jsonHeaders, body: JSON.stringify(patch) })) || [])[0] || null; memoClear('mat:'); matRows.delete(id); return row; }
    const db = loadDb(); const m = db.materials.find((x) => x.id === id); if (!m) return null; Object.assign(m, patch); saveDb(db); return m;
  },
  async deleteMaterial(id) {
    memoClear('mat:'); matRows.delete(id);
    if (USE_SUPABASE) { if (!isUuid(id)) return false; await sb(`ieltsx_materials?id=eq.${eq(id)}`, { method: 'DELETE' }); memoClear('mat:'); return true; }
    const db = loadDb(); const n = db.materials.length; db.materials = db.materials.filter((m) => m.id !== id); saveDb(db); return db.materials.length < n;
  },
  /* test results (one row per finished test) */
  async insertResult(r) {
    if (USE_SUPABASE) return ((await sb('ieltsx_results', { method: 'POST', headers: jsonHeaders, body: JSON.stringify(r) })) || [])[0] || r;
    const db = loadDb(); db.results.unshift(r); db.results = db.results.slice(0, 20000); saveDb(db); return r;
  },
  async listAllResults(limit = 20000) {
    if (USE_SUPABASE) return (await sb(`ieltsx_results?select=*&order=createdAt.desc&limit=${limit}`)) || [];
    return loadDb().results.slice(0, limit);
  },
  async deleteResultsByUser(userId) {
    if (USE_SUPABASE) { if (isUuid(userId)) await sb(`ieltsx_results?userId=eq.${eq(userId)}`, { method: 'DELETE' }); return true; }
    const db = loadDb(); db.results = db.results.filter((r) => r.userId !== userId); saveDb(db); return true;
  },
  /* the results of several students (a teacher's class), newest first */
  async listResultsFor(userIds, limit = 5000) {
    const ids = [...new Set((userIds || []).map(String))];
    if (!ids.length) return [];
    if (USE_SUPABASE) {
      const ok = ids.filter(isUuid); const out = [];
      for (let i = 0; i < ok.length; i += 80) out.push(...((await sb(`ieltsx_results?userId=in.(${ok.slice(i, i + 80).map(eq).join(',')})&order=createdAt.desc&limit=${limit}`)) || []));
      return out.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))).slice(0, limit);
    }
    const set = new Set(ids); return loadDb().results.filter((r) => set.has(r.userId)).slice(0, limit);
  },
  async listResults(userId, limit = 500) {
    if (USE_SUPABASE) return isUuid(userId) ? (await sb(`ieltsx_results?userId=eq.${eq(userId)}&order=createdAt.desc&limit=${limit}`)) || [] : [];
    return loadDb().results.filter((r) => r.userId === userId).slice(0, limit);
  },
  /* orders */
  async insertOrder(o) {
    if (USE_SUPABASE) return ((await sb('ieltsx_orders', { method: 'POST', headers: jsonHeaders, body: JSON.stringify(o) })) || [])[0] || o;
    const db = loadDb(); db.orders.unshift(o); saveDb(db); return o;
  },
  async listOrders({ userId, status, limit = 200 } = {}) {
    if (USE_SUPABASE) return (await sb(`ieltsx_orders?select=*${userId ? `&userId=eq.${eq(userId)}` : ''}${status ? `&status=eq.${eq(status)}` : ''}&order=createdAt.desc&limit=${limit}`)) || [];
    return loadDb().orders.filter((o) => (!userId || o.userId === userId) && (!status || o.status === status)).slice(0, limit);
  },
  async findOrder(key) {
    // an order is found by its id (UUID) or its code (IX-4F2A91); anything else never reaches the database. Before, both
    // were put in one or=(…) filter: a code made Postgres compare it with the UUID column and fail, and the value went
    // inside the filter's own syntax.
    key = String(key || '').trim();
    if (USE_SUPABASE) {
      if (isUuid(key)) return ((await sb(`ieltsx_orders?id=eq.${eq(key)}&limit=1`)) || [])[0] || null;
      if (ORDER_REF_RE.test(key)) return ((await sb(`ieltsx_orders?ref=eq.${eq(key.toUpperCase())}&limit=1`)) || [])[0] || null;
      return null;
    }
    return loadDb().orders.find((o) => o.id === key || o.ref === key) || null;
  },
  async updateOrder(id, patch) {
    if (USE_SUPABASE && !isUuid(id)) return null;
    if (USE_SUPABASE) return ((await sb(`ieltsx_orders?id=eq.${eq(id)}`, { method: 'PATCH', headers: jsonHeaders, body: JSON.stringify(patch) })) || [])[0] || null;
    const db = loadDb(); const o = db.orders.find((x) => x.id === id); if (!o) return null; Object.assign(o, patch); saveDb(db); return o;
  },
  /* admin audit log */
  async insertAudit(a) {
    if (USE_SUPABASE) { await sb('ieltsx_audit', { method: 'POST', headers: jsonHeaders, body: JSON.stringify(a) }); return a; }
    const db = loadDb(); db.audit.unshift(a); db.audit = db.audit.slice(0, 5000); saveDb(db); return a;
  },
  async listAudit(limit = 200) {
    if (USE_SUPABASE) return (await sb(`ieltsx_audit?order=createdAt.desc&limit=${limit}`)) || [];
    return loadDb().audit.slice(0, limit);
  },
  /* small key/value settings (the lock / plan rules of the packs and tests) */
  /* fresh = read the database itself, not the copy kept for a few seconds: every admin change reads, changes and saves the
     whole value, so it must start from what is really stored (on Vercel another instance may have just changed it) */
  async getSetting(key, opts) {
    if (USE_SUPABASE) {
      const read = async () => { const row = ((await sb(`ieltsx_settings?select=value&key=eq.${eq(key)}&limit=1`)) || [])[0]; return row ? row.value : null; };
      if (!MEMO_SETTINGS.has(key)) return read();
      if (opts && opts.fresh) { memoClear('set:' + key); return memoGet('set:' + key, read); }
      return memoGet('set:' + key, read);
    }
    const v = loadDb().settings[key]; return v === undefined ? null : v;
  },
  async setSetting(key, value, opts) {   // opts.minimal: the database does not send the row back (the live game rows, written often)
    memoClear('set:' + key);
    if (USE_SUPABASE) {
      await sb('ieltsx_settings?on_conflict=key', { method: 'POST', headers: { ...jsonHeaders, Prefer: 'resolution=merge-duplicates,return=' + (opts && opts.minimal ? 'minimal' : 'representation') }, body: JSON.stringify({ key, value, updatedAt: new Date().toISOString() }) });
      memoClear('set:' + key);   // a read made while it was being saved kept the old value
      return value;
    }
    const db = loadDb(); db.settings[key] = value; saveDb(db); return value;
  },
  /* several settings in one read, every setting whose key starts with a prefix, and removing them (the quiz games,
     quiz-game.js). The keys and prefixes are made by the server only ([a-z0-9:-]); "fields" reads only those parts of
     each value (a list of games without all their questions). */
  async getSettings(keys) {
    keys = [...new Set((keys || []).filter((k) => SETTING_KEY_RE.test(k)))];
    if (!keys.length) return new Map();
    if (USE_SUPABASE) {
      const rows = (await sb(`ieltsx_settings?select=key,value&key=in.(${keys.map((k) => eq('"' + k + '"')).join(',')})`)) || [];
      return new Map(rows.map((r) => [r.key, r.value]));
    }
    const s = loadDb().settings; return new Map(keys.filter((k) => s[k] !== undefined).map((k) => [k, s[k]]));
  },
  async listSettings(prefix, { fields, limit = 1000 } = {}) {
    if (!SETTING_KEY_RE.test(prefix)) return [];
    const f = Array.isArray(fields) ? fields.filter((x) => /^[a-zA-Z]{1,30}$/.test(x)) : null;
    if (USE_SUPABASE) {
      const sel = f ? 'key,' + f.map((x) => `v_${x}:value->${x}`).join(',') : 'key,value';   // v_ in front: a field called "count" is never read as the count() function
      const rows = (await sb(`ieltsx_settings?select=${sel}&key=like.${eq(prefix)}*&order=updatedAt.desc&limit=${Math.min(5000, limit)}`)) || [];
      return f ? rows.map((r) => { const v = {}; f.forEach((x) => { v[x] = r['v_' + x] === undefined ? null : r['v_' + x]; }); return { key: r.key, value: v }; }) : rows;
    }
    const s = loadDb().settings;
    return Object.keys(s).filter((k) => k.startsWith(prefix)).slice(0, limit).map((k) => {
      if (!f) return { key: k, value: s[k] };
      const v = {}; f.forEach((x) => { v[x] = s[k] && s[k][x] !== undefined ? s[k][x] : null; }); return { key: k, value: v };
    });
  },
  async deleteSetting(key) {
    if (!SETTING_KEY_RE.test(key)) return false;
    memoClear('set:' + key);
    if (USE_SUPABASE) { await sb(`ieltsx_settings?key=eq.${eq(key)}`, { method: 'DELETE', headers: { Prefer: 'return=minimal' } }); return true; }
    const db = loadDb(); if (db.settings[key] === undefined) return false; delete db.settings[key]; saveDb(db); return true;
  },
  async deleteSettings(prefix) {
    if (!SETTING_KEY_RE.test(prefix) || prefix.length < 6) return false;   // never a short prefix that could match other settings
    if (USE_SUPABASE) { await sb(`ieltsx_settings?key=like.${eq(prefix)}*`, { method: 'DELETE', headers: { Prefer: 'return=minimal' } }); return true; }
    const db = loadDb(); const keys = Object.keys(db.settings).filter((k) => k.startsWith(prefix));
    if (!keys.length) return false; keys.forEach((k) => { delete db.settings[k]; }); saveDb(db); return true;
  }
};

/* ───────────────────────── passwords, sessions ───────────────────────── */
function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  return { salt, hash: crypto.scryptSync(String(password), salt, 64).toString('hex') };
}
function verifyPassword(password, salt, hash) {
  if (!salt || !hash) return false;
  try {
    const a = crypto.scryptSync(String(password), salt, 64);
    const b = Buffer.from(hash, 'hex');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch (e) { return false; }
}
const DUMMY = hashPassword('dummy-password-for-timing');

const sessionVersion = (u) => crypto.createHash('sha256').update(String(u.passwordHash || '') + String(u.id) + ':' + String(u.sessionEpoch || 0)).digest('hex').slice(0, 10);
function signToken(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest('base64url');
  return body + '.' + sig;
}
function readToken(token) {
  if (!token || !SESSION_SECRET) return null;
  const [body, sig] = String(token).split('.');
  if (!body || !sig) return null;
  const good = crypto.createHmac('sha256', SESSION_SECRET).update(body).digest();
  let given; try { given = Buffer.from(sig, 'base64url'); } catch (e) { return null; }
  if (given.length !== good.length || !crypto.timingSafeEqual(given, good)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString());
    return p && p.exp > Date.now() ? p : null;
  } catch (e) { return null; }
}
function purposeToken(purpose, payload, ttlMs) { return signToken({ ...payload, p: purpose, exp: Date.now() + ttlMs }); }
function readPurposeToken(token, purpose) { const t = readToken(token); return t && t.p === purpose ? t : null; }
function cookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i < 0) continue;
    try { out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim()); } catch (e) { /* bad cookie */ }
  }
  return out;
}
function isHttps(req) {
  return !!(req.socket && req.socket.encrypted) || (TRUST_PROXY && String(req.headers['x-forwarded-proto'] || '').split(',')[0] === 'https');
}
function sessionCookie(req, user) {
  const token = signToken({ sub: user.id, sv: sessionVersion(user), iat: Date.now(), exp: Date.now() + SESSION_TTL_MS });
  return `ieltsx_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_TTL_MS / 1000}${isHttps(req) ? '; Secure' : ''}`;
}
const clearCookie = (req) => `ieltsx_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${isHttps(req) ? '; Secure' : ''}`;

async function currentUser(req) {
  const t = readToken(cookies(req).ieltsx_session);
  if (!t || t.p) return null;
  const u = await store.findUserById(t.sub);
  if (!u || t.sv !== sessionVersion(u)) return null;
  if (u.blocked && !isAdmin(u)) return null; // suspended accounts cannot use any session
  return syncAdminRole(u);
}

/* ───────────────────────── users, roles, premium ───────────────────────── */
function isAdmin(u) { return !!u && (u.role === 'admin' || ADMIN_EMAILS.has(normEmail(u.email))); }
function isPremium(u) {
  if (!u) return false;
  if (isAdmin(u)) return true;
  return !!u.premiumActive && (!u.premiumExpiresAt || new Date(u.premiumExpiresAt) > new Date());
}
async function syncAdminRole(u) {
  if (ADMIN_EMAILS.has(normEmail(u.email)) && u.role !== 'admin') {
    return (await store.updateUser(u.id, { role: 'admin', plan: 'Admin', premiumActive: true, premiumExpiresAt: null })) || u;
  }
  return u;
}
function publicUser(u) {
  return {
    id: u.id, name: u.name, email: u.email, emailVerified: !!u.emailVerified,
    role: isAdmin(u) ? 'admin' : 'user', isAdmin: isAdmin(u),
    plan: isAdmin(u) ? 'Admin' : (isPremium(u) ? (u.plan || 'Premium') : 'Free'),
    premiumActive: isPremium(u), premiumExpiresAt: u.premiumExpiresAt || null, createdAt: u.createdAt
  };
}
function adminUser(u, stats) {
  const s = stats || {};
  return {
    ...publicUser(u), lastLoginAt: u.lastLoginAt || null, loginCount: u.loginCount || 0,
    blocked: !!u.blocked, blockedReason: u.blockedReason || '', note: u.note || '',
    hasPassword: !!u.passwordHash, testsCount: s.count || 0, avgBand: s.count ? Math.round((s.bandSum / s.count) * 10) / 10 : null, lastTestAt: s.last || null
  };
}
function resultStats(results) {
  const by = new Map();
  for (const r of results) {
    const s = by.get(r.userId) || { count: 0, bandSum: 0, last: null };
    s.count += 1; s.bandSum += Number(r.band) || 0; if (!s.last || r.createdAt > s.last) s.last = r.createdAt;
    by.set(r.userId, s);
  }
  return by;
}
const dayKey = (v) => new Date(v).toISOString().slice(0, 10);
function lastDays(n) { const out = []; for (let i = n - 1; i >= 0; i--) out.push(new Date(Date.now() - i * 86400000).toISOString().slice(0, 10)); return out; }
const csvCell = (v) => { let t = String(v ?? ''); if (/^[=+\-@\t\r]/.test(t)) t = "'" + t; return /[",\n\r]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; }; // leading = + - @ neutralised (CSV injection)
const COMMON_PASSWORDS = new Set(['12345678', '123456789', '1234567890', '11111111', '00000000', 'password', 'password1', 'password12', 'password123', 'passw0rd', 'qwertyui', 'qwerty123', 'qwertyuiop', 'abc12345', 'iloveyou', 'admin123', 'letmein1', 'welcome1', '987654321', 'uzbekistan', 'ielts1234', 'ieltsx123']);
function checkPassword(password, email, name) {
  if (password.length < 8 || password.length > 200) throw new HttpError(400, 'Password must be 8-200 characters.');
  const low = password.toLowerCase();
  if (COMMON_PASSWORDS.has(low) || /^(.)\1+$/.test(password)) throw new HttpError(400, 'This password is too common. Choose a less predictable one.');
  const local = String(email || '').split('@')[0].toLowerCase();
  if ((local.length >= 4 && low.includes(local)) || low === String(email || '').toLowerCase()) throw new HttpError(400, 'Your password must not contain your e-mail address.');
  if (!/[a-zA-Z]/.test(password) || !/[0-9\W_]/.test(password)) throw new HttpError(400, 'Use letters and at least one number or symbol.');
}
const cleanName = (v) => String(v || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
const validEmail = (e) => e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

// remembers when somebody last signed in (never blocks a login if the column does not exist yet)
async function touchLogin(u) {
  try { return (await store.updateUser(u.id, { lastLoginAt: new Date().toISOString(), loginCount: (Number(u.loginCount) || 0) + 1 })) || u; }
  catch (e) { return u; }
}
async function createUser({ name, email, passwordHash = '', passwordSalt = '', emailVerified = false }) {
  const u = {
    emailVerified,
    id: newId(), name, email, role: ADMIN_EMAILS.has(email) ? 'admin' : 'user',
    plan: ADMIN_EMAILS.has(email) ? 'Admin' : 'Free', premiumActive: ADMIN_EMAILS.has(email),
    premiumExpiresAt: null, passwordHash, passwordSalt, createdAt: new Date().toISOString()
  };
  return store.insertUser(u);
}

/* ───────────────────────── mail, audit, premium grants ───────────────────────── */
function siteUrl(req) {
  if (PUBLIC_URL) return PUBLIC_URL;
  return `${isHttps(req) ? 'https' : 'http'}://${req.headers.host || 'localhost:' + PORT}`;
}
// Sends through Resend (https://resend.com) when RESEND_API_KEY + MAIL_FROM are set (needs your own domain), else
// through SMTP when SMTP_USER + SMTP_PASS are set (e.g. Gmail); otherwise prints the mail to the server console so
// the links can still be used while developing.
const MAIL_PROVIDER = RESEND_API_KEY && MAIL_FROM ? 'resend' : (SMTP_USER && SMTP_PASS ? 'smtp' : '');
const MAIL_READY = !!MAIL_PROVIDER;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/* On Vercel the function may be frozen as soon as the answer is sent, so a mail is awaited (for at most `ms`) before answering */
const mailWithin = (work, ms = 8000) => Promise.race([work.catch((e) => { console.error('mail failed:', e.message); return false; }), sleep(ms).then(() => false)]);
async function sendMail({ to, subject, text }) {
  if (MAIL_PROVIDER === 'resend') {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: MAIL_FROM, to: [to], subject, text })
    });
    // Resend says why (e.g. "verify a domain": without one it only sends to your own address), keep that in the log
    if (!r.ok) throw new Error(`Resend refused the mail (${r.status}): ${(await r.text().catch(() => '')).slice(0, 300)}`);
    return true;
  }
  if (MAIL_PROVIDER === 'smtp') return smtpSend({ host: SMTP_HOST, port: SMTP_PORT, user: SMTP_USER, pass: SMTP_PASS, from: MAIL_FROM }, { to, subject, text });
  console.log(`\n[mail not configured] To: ${to}\nSubject: ${subject}\n${text}\n`);
  return false;
}
/* A small SMTP client (no packages). Port 465: TLS from the start; other ports: STARTTLS, required except on this
   computer (a local mail catcher such as Mailpit on 127.0.0.1:1025). The password never goes out unencrypted. */
async function smtpSend({ host, port, user, pass, from, secure = port === 465, tlsOptions = {}, timeoutMs = 15000 }, { to, subject, text }) {
  if (/[\r\n]/.test(String(to) + subject + from)) throw new Error('A mail header contains a line break.');
  const b64 = (s) => Buffer.from(String(s), 'utf8').toString('base64');
  const word = (s) => (/^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${b64(s)}?=`);   // non-ASCII header text (RFC 2047)
  const fm = String(from).match(/^\s*"?([^"<]*?)"?\s*<([^<>\s]+@[^<>\s]+)>\s*$/);
  const fromAddr = fm ? fm[2] : String(from).trim();
  const fromHeader = fm && fm[1] ? `${word(fm[1])} <${fromAddr}>` : fromAddr;
  const sender = user.includes('@') ? user : fromAddr;   // the envelope sender is the signed-in account
  const local = host === 'localhost' || host === '127.0.0.1' || host === '::1';
  let ehloName = 'localhost'; try { if (PUBLIC_URL) ehloName = new URL(PUBLIC_URL).hostname; } catch (e) { /* keep localhost */ }
  // the body is base64: no line is too long and no line starts with "." (which SMTP would read as the end)
  const message = [
    `From: ${fromHeader}`, `To: ${to}`, `Subject: ${word(subject)}`, `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@${sender.split('@')[1] || ehloName}>`, 'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '',
    b64(String(text).replace(/\r?\n/g, '\r\n')).replace(/.{1,76}/g, '$&\r\n') + '.'
  ].join('\r\n');

  const replies = []; let waiter = null, failure = null, buf = '', part = [], sock = null;
  const onData = (d) => {
    buf += d.toString('latin1');
    for (let i; (i = buf.indexOf('\n')) >= 0;) {
      const line = buf.slice(0, i).replace(/\r$/, ''); buf = buf.slice(i + 1); part.push(line);
      if (/^\d{3}-/.test(line)) continue;   // "250-..." : more lines of the same reply follow
      const reply = { code: parseInt(line, 10) || 0, text: part.join(' / ') }; part = [];
      if (waiter) { const w = waiter; waiter = null; w.resolve(reply); } else replies.push(reply);
    }
  };
  const onFail = (e) => { failure = failure || e; if (waiter) { const w = waiter; waiter = null; w.reject(failure); } };
  const watch = (s) => { sock = s; s.on('data', onData); s.on('error', onFail); s.on('close', () => onFail(new Error('SMTP server closed the connection.'))); };
  const next = () => (replies.length ? Promise.resolve(replies.shift()) : failure ? Promise.reject(failure) : new Promise((resolve, reject) => { waiter = { resolve, reject }; }));
  const step = async (line, want, label) => {
    if (line !== null) sock.write(line + '\r\n');
    const r = await next();
    if (Math.floor(r.code / 100) !== want) throw new Error(`SMTP ${label} failed: ${r.text.slice(0, 300)}`);
    return r;
  };
  const timer = setTimeout(() => { onFail(new Error(`SMTP server ${host}:${port} did not answer in time.`)); if (sock) sock.destroy(); }, timeoutMs);
  try {
    watch(secure ? tls.connect({ host, port, servername: host, ...tlsOptions }) : net.connect({ host, port }));
    await step(null, 2, 'greeting');
    let ehlo = await step('EHLO ' + ehloName, 2, 'EHLO');
    if (!secure) {
      if (/\bSTARTTLS\b/i.test(ehlo.text)) {
        await step('STARTTLS', 2, 'STARTTLS');
        const plain = sock; plain.removeAllListeners(); plain.on('error', () => { /* reported by the TLS socket */ });
        watch(tls.connect({ socket: plain, servername: host, ...tlsOptions }));
        ehlo = await step('EHLO ' + ehloName, 2, 'EHLO');
      } else if (!local) throw new Error(`SMTP server ${host}:${port} offers no encryption (STARTTLS): use port 465.`);
    }
    const authHint = 'sign-in (check SMTP_USER / SMTP_PASS; Gmail needs an app password, not the normal one)';
    if (local && !/\bAUTH\b/i.test(ehlo.text)) { /* a local mail catcher without sign-in */ }
    else if (/\bAUTH\b[^/]*\bPLAIN\b/i.test(ehlo.text)) await step('AUTH PLAIN ' + b64(`\0${user}\0${pass}`), 2, authHint);
    else { await step('AUTH LOGIN', 3, authHint); await step(b64(user), 3, authHint); await step(b64(pass), 2, authHint); }
    await step(`MAIL FROM:<${sender}>`, 2, 'MAIL FROM');
    await step(`RCPT TO:<${to}>`, 2, 'RCPT TO');
    await step('DATA', 3, 'DATA');
    await step(message, 2, 'message');
    await step('QUIT', 2, 'QUIT').catch(() => { /* the mail is already accepted */ });
    return true;
  } finally { clearTimeout(timer); if (sock) sock.destroy(); }
}
async function audit(actor, action, target, meta) {
  try { await store.insertAudit({ id: newId(), actorId: actor && actor.id, actorEmail: actor && actor.email, action, target: String(target || ''), meta: meta || {}, createdAt: new Date().toISOString() }); }
  catch (e) { console.error('audit failed:', e.message); }
}
async function grantPremium(user, planName, days) {
  await grantQuota(user, planName);
  const now = Date.now();
  const base = isPremium(user) && user.premiumExpiresAt && !isAdmin(user) ? Math.max(now, new Date(user.premiumExpiresAt).getTime()) : now;
  return store.updateUser(user.id, { premiumActive: true, plan: planName, premiumExpiresAt: days > 0 ? new Date(base + days * 86400000).toISOString() : null });
}
async function sendVerification(req, user) {
  const token = purposeToken('verify', { sub: user.id, em: user.email }, 7 * 86400000);
  return sendMail({ to: user.email, subject: 'Verify your IELTS X email', text: `Hi ${user.name},\n\nConfirm your email address:\n${siteUrl(req)}/verify.html?token=${encodeURIComponent(token)}\n\nThe link works for 7 days. If you did not create an account, ignore this message.` });
}
const planById = (id) => (PLANS.plans || []).find((x) => x.id === id);

/* ---- price control: plans.json holds the defaults, the admin panel (Price control) saves its own copy in settings ---- */
const DEFAULT_FEATURES = {
  standard: ['60+ Full Listening, Reading Tests', '60+ Full Writing, Speaking Tests', '6+ Full Mock Tests', '30+ AI essay check & feedback', 'Answer Explanations, Transcripts, Vocabularies', 'Performance Dashboard', 'Weakness Analysis', 'Weekly Articles List'],
  max: ['60+ Full Listening, Reading Tests', '60+ Full Writing, Speaking Tests', '9+ Mock Tests', 'Exclusive practice materials', '60+ AI essay evaluation & feedback', '100+ Reading Predictions', '30+ Listening Predictions', '100+ Writing Predictions', '30+ Speaking Predictions'],
  ultra: ['Everything in Max', 'Priority support']
};
const DEFAULT_OLD = { standard: { 1: 66000, 3: 198000, 6: 396000 }, max: { 1: 110000, 3: 330000, 6: 660000 }, ultra: {} };
const PLAN_NAMES = { standard: 'Standard', max: 'Max', ultra: 'Ultra' };
function defaultPricing() {
  const months = (PLANS.months && PLANS.months.length ? PLANS.months : [1, 3, 6]).map(Number);
  return {
    currency: 'UZS', usdRate: 0, months,
    contact: 'https://t.me/sh7595', instructions: PAYMENT_INSTRUCTIONS,
    plans: ['standard', 'max', 'ultra'].map((id) => {
      const src = planById(id) || { prices: {} };
      return { id, name: PLAN_NAMES[id], active: id !== 'ultra', recommended: id === 'max', tag: id === 'ultra' ? 'Tier 4 Access' : 'Tier 3 Access',
        prices: { ...(src.prices || {}) }, oldPrices: { ...(DEFAULT_OLD[id] || {}) }, testsLimit: 0, features: DEFAULT_FEATURES[id].slice() };
    }),
    // the code the promo strip of the site has always shown; Price control can change, stop or remove it
    promos: [{ code: 'MAY10', percent: 10, active: true, banner: true, endsAt: '', plans: [] }]
  };
}
/* ---- promo codes (Price control): a code takes percent off the price of an order; banner = shown in the promo strip ---- */
const PROMO_RE = /^[A-Z0-9][A-Z0-9_-]{2,23}$/;
function cleanPromo(p) {
  if (!p || typeof p !== 'object') return null;
  const code = String(p.code || '').trim().toUpperCase().replace(/\s+/g, '');
  const percent = Math.floor(Number(p.percent));
  if (!PROMO_RE.test(code) || !(percent >= 1 && percent <= 90)) return null;
  const end = p.endsAt ? Date.parse(p.endsAt) : NaN;
  return { code, percent, active: p.active !== false, banner: !!p.banner, endsAt: Number.isFinite(end) ? new Date(end).toISOString() : '',
    plans: [...new Set((Array.isArray(p.plans) ? p.plans : []).filter((x) => ['standard', 'max', 'ultra'].includes(x)))] };
}
const promoLive = (p) => !!p && p.active && (!p.endsAt || Date.parse(p.endsAt) > Date.now());
const promoFits = (p, planId) => !p.plans.length || p.plans.includes(planId);
function findPromo(cfg, code) {
  const want = String(code || '').trim().toUpperCase().replace(/\s+/g, '');
  return want ? (cfg.promos || []).find((p) => p.code === want && promoLive(p)) || null : null;
}
const bannerPromo = (cfg) => (cfg.promos || []).find((p) => p.banner && promoLive(p)) || null;
const promoPublic = (p) => (p ? { code: p.code, percent: p.percent, endsAt: p.endsAt, plans: p.plans } : null);
const promoPrice = (amount, percent) => Math.max(0, Math.round(amount * (100 - percent) / 100 / 100) * 100);   // to the nearest 100 so'm
const cleanTelegram = (v, fallback) => { const m = String(v || '').trim().match(/^(?:https?:\/\/)?(?:t\.me\/|telegram\.me\/)?@?([A-Za-z0-9_]{4,32})\/?$/); return m ? 'https://t.me/' + m[1] : fallback; };
function normalizePricing(raw) {
  const def = defaultPricing(); const r = raw && typeof raw === 'object' ? raw : {};
  let months = Array.isArray(r.months) ? r.months.map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= 36) : def.months;
  months = [...new Set(months)].sort((a, b) => a - b).slice(0, 6); if (!months.length) months = def.months;
  const money = (v) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n > 0 && n < 1e10 ? n : 0; };
  const plans = def.plans.map((d) => {
    const p = (Array.isArray(r.plans) ? r.plans : []).find((x) => x && x.id === d.id);
    if (!p) { const o = { ...d, prices: {}, oldPrices: {} }; months.forEach((m) => { if (d.prices[m]) o.prices[m] = d.prices[m]; if (d.oldPrices[m]) o.oldPrices[m] = d.oldPrices[m]; }); return o; }
    const prices = {}, oldPrices = {};
    months.forEach((m) => { const a = money(p.prices && p.prices[m]); if (a) prices[m] = a; const b = money(p.oldPrices && p.oldPrices[m]); if (b && a && b > a) oldPrices[m] = b; });
    const features = (Array.isArray(p.features) ? p.features : d.features).map((f) => String(f || '').replace(/\s+/g, ' ').trim().slice(0, 120)).filter(Boolean).slice(0, 20);
    const lim = Math.floor(Number(p.testsLimit)); 
    return { id: d.id, name: d.name, active: p.active !== false && Object.keys(prices).length > 0 ? !!p.active : false, recommended: !!p.recommended,
      tag: String(p.tag === undefined ? d.tag : p.tag).trim().slice(0, 40), prices, oldPrices, testsLimit: Number.isFinite(lim) && lim > 0 ? Math.min(lim, 100000) : 0, features };
  });
  const usd = Number(r.usdRate);
  const promos = (Array.isArray(r.promos) ? r.promos : def.promos).map(cleanPromo).filter(Boolean)
    .filter((p, i, all) => all.findIndex((x) => x.code === p.code) === i).slice(0, 30);
  let shown = false; promos.forEach((p) => { if (p.banner && !shown) shown = true; else p.banner = false; });   // one code in the strip
  return { currency: 'UZS', usdRate: Number.isFinite(usd) && usd > 0 ? Math.min(Math.round(usd), 1e6) : 0, months, plans,
    contact: cleanTelegram(r.contact, def.contact), instructions: String(r.instructions === undefined ? def.instructions : r.instructions).trim().slice(0, 500), promos };
}
/* ---- site logo (admin panel -> Logo): kept in settings, every page swaps its built-in logo for it (assets/js/branding.js) ---- */
const cleanBranding = (b) => ({ logoUrl: cleanUrl(b && b.logoUrl), iconUrl: cleanUrl(b && b.iconUrl) });
async function getBranding() {
  let s = null; try { s = await store.getSetting('branding'); } catch (e) { /* no logo set */ }
  return { ...cleanBranding(s), updatedAt: (s && s.updatedAt) || '' };
}
/* ---- site design (admin panel -> Design, the Settings page): kept in settings like the logo; assets/js/site-design.js
   draws it on the ordinary pages only (never on a test or exam page). Built-in designs: "classic" (the site as it was)
   and "cosmic" (the animated space background). The admin adds designs (a background picture or colour for light and
   dark, an accent colour), the accent colours offered in Settings, and the colours of the classic site.
   Animations (over any design): "snow" (Snowfall) and "garland" (New Year lights).
   Who may use each one is set in the admin panel, like the tests: free, locked (a plan: standard / max / ultra) or hidden.
   The server keeps to it: /api/design lists for each visitor only what they may see (a locked design without its
   pictures, a hidden one not at all), the drawing code of Cosmic and of the animations (design-src/, never a static
   file) is sent by /api/design/fx/<id> only to a visitor who may use it, and a visitor's choice is refused when it
   is locked or hidden for them. ---- */
const DESIGN_IDS = /^(classic|cosmic|t-[a-z0-9]{4,16})$/;
const DESIGN_FX = ['snow', 'garland'];
const DESIGN_BUILTINS = { cosmic: 'Cosmic', snow: 'Snowfall', garland: 'New Year lights' };   // the ones with code in design-src/
const DESIGN_ACCESS = ['free', 'locked', 'hidden'];
const cleanDesignAccess = (r, fallback) => {
  r = r && typeof r === 'object' ? r : {};
  return { access: DESIGN_ACCESS.includes(r.access) ? r.access : fallback, plan: PLAN_ORDER[r.plan] ? r.plan : 'standard' };
};
const cleanHex = (v) => { const s = String(v || '').trim().toLowerCase(); return /^#[0-9a-f]{6}$/.test(s) ? s : /^#[0-9a-f]{3}$/.test(s) ? '#' + s.slice(1).split('').map((c) => c + c).join('') : ''; };
const DESIGN_COLOR_KEYS = ['accent', 'sidebarLight', 'sidebarDark', 'cardLight', 'cardDark', 'bgLight', 'bgDark'];
const DEFAULT_ACCENTS = [{ name: 'Blue', color: '#2563eb' }, { name: 'Violet', color: '#7c3aed' }, { name: 'Emerald', color: '#059669' }, { name: 'Rose', color: '#e11d48' }, { name: 'Amber', color: '#d97706' }, { name: 'Teal', color: '#0d9488' }];
/* the holiday look (assets/css/holiday.css), for everybody: on until an admin turns it off, or until the last day set there (Tashkent time) */
function cleanHoliday(h) {
  h = h && typeof h === 'object' ? h : {};
  const until = /^\d{4}-\d{2}-\d{2}$/.test(String(h.until || '')) && !isNaN(Date.parse(h.until)) ? String(h.until) : '';
  return { on: h.on !== false, until };
}
const holidayOn = (h) => h.on && (!h.until || new Date(Date.now() + 5 * 3600000).toISOString().slice(0, 10) <= h.until);
function cleanDesign(d) {
  d = d && typeof d === 'object' ? d : {};
  const colors = {}; const c = d.colors && typeof d.colors === 'object' ? d.colors : {};
  DESIGN_COLOR_KEYS.forEach((k) => { colors[k] = cleanHex(c[k]); });
  const seen = new Set();
  const themes = (Array.isArray(d.themes) ? d.themes : []).slice(0, 20).map((t) => {
    t = t && typeof t === 'object' ? t : {};
    let id = String(t.id || '').toLowerCase();
    if (!/^t-[a-z0-9]{4,16}$/.test(id) || seen.has(id)) id = 't-' + crypto.randomBytes(5).toString('hex');
    seen.add(id);
    const veil = Math.round(Number(t.veil));
    return { id, name: cut(String(t.name || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim(), 40) || 'Custom design',
      bgLight: cleanUrl(t.bgLight), bgDark: cleanUrl(t.bgDark), colorLight: cleanHex(t.colorLight), colorDark: cleanHex(t.colorDark),
      accent: cleanHex(t.accent), stars: !!t.stars, veil: Number.isFinite(veil) ? Math.max(0, Math.min(80, veil)) : 0,
      ...cleanDesignAccess(t, t.visible === false ? 'hidden' : 'free') };   // "visible: false" of the first version = hidden
  });
  const b = d.builtins && typeof d.builtins === 'object' ? d.builtins : {};
  const builtins = {};
  Object.keys(DESIGN_BUILTINS).forEach((id) => { builtins[id] = cleanDesignAccess(b[id], id === 'cosmic' && d.cosmicVisible === false ? 'hidden' : 'free'); });
  const accents = (Array.isArray(d.accents) ? d.accents : DEFAULT_ACCENTS).slice(0, 24)
    .map((a) => ({ name: cut(String((a && a.name) || '').replace(/[<>]/g, '').trim(), 24), color: cleanHex(a && a.color) }))
    .filter((a, i, all) => a.color && all.findIndex((x) => x.color === a.color) === i).map((a) => ({ ...a, name: a.name || a.color }));
  let def = String(d.default || 'classic').toLowerCase();
  const defItem = def === 'cosmic' ? builtins.cosmic : themes.find((t) => t.id === def);
  if (!DESIGN_IDS.test(def) || (def !== 'classic' && (!defItem || defItem.access === 'hidden'))) def = 'classic';
  let fx = String(d.defaultEffect || '').toLowerCase();
  if (!DESIGN_FX.includes(fx) || builtins[fx].access === 'hidden') fx = '';
  return { default: def, defaultEffect: fx, builtins, colors, themes, accents, holiday: cleanHoliday(d.holiday) };
}
async function getDesign() {
  let s = null; try { s = await store.getSetting('design'); } catch (e) { /* the built-in designs */ }
  return { ...cleanDesign(s), updatedAt: (s && s.updatedAt) || '' };
}
/* what one visitor may see and use. Hidden: only admins (to try it before it goes out). Locked: the plan or higher.
   A locked design the visitor may not use is listed (so Settings can show it with a lock) without its pictures. */
function designFor(d, u) {
  const level = userLevel(u), admin = isAdmin(u);
  const seen = (r) => r.access !== 'hidden' || admin;
  const may = (r) => admin || r.access === 'free' || (r.access === 'locked' && level >= (PLAN_ORDER[r.plan] || 1));
  const builtins = {};
  Object.keys(DESIGN_BUILTINS).forEach((id) => { const r = d.builtins[id]; if (seen(r)) builtins[id] = { name: DESIGN_BUILTINS[id], access: r.access, plan: r.plan, allowed: may(r) }; });
  const themes = d.themes.filter(seen).map((t) => (may(t) ? { ...t, allowed: true }
    : { id: t.id, name: t.name, access: t.access, plan: t.plan, allowed: false, bgLight: '', bgDark: '', colorLight: t.colorLight, colorDark: t.colorDark, accent: t.accent, stars: false, veil: t.veil }));
  const view = { builtins, themes };
  return { default: designUsable(view, 'design', d.default) ? d.default : 'classic', defaultEffect: designUsable(view, 'effect', d.defaultEffect) ? d.defaultEffect : '',
    builtins, themes, colors: d.colors, accents: d.accents, holiday: holidayOn(d.holiday), level: levelName(level), uid: u ? u.id : '', fxVersion: designFxVersion(), updatedAt: d.updatedAt };
}
/* the item behind a design or animation id in a visitor's view (null: there is none for them) */
function designItem(view, kind, id) {
  if (kind === 'effect') return DESIGN_FX.includes(id) ? view.builtins[id] || null : null;
  if (id === 'classic') return { access: 'free', allowed: true };
  return id === 'cosmic' ? view.builtins.cosmic || null : view.themes.find((t) => t.id === id) || null;
}
const designUsable = (view, kind, id) => { const it = id ? designItem(view, kind, id) : null; return !!(it && it.allowed); };
/* the drawing code of Cosmic and the animations, kept out of the public files (design-src/ is never sent as it is) */
const DESIGN_FX_CODE = new Map(); let DESIGN_FX_VER = '';
function designFxCode(id) {
  if (!DESIGN_FX_CODE.has(id)) DESIGN_FX_CODE.set(id, fs.readFileSync(path.join(ROOT, 'design-src', id + '.js'), 'utf8'));
  return DESIGN_FX_CODE.get(id);
}
function designFxVersion() {
  if (!DESIGN_FX_VER) {
    const h = crypto.createHash('sha1');
    Object.keys(DESIGN_BUILTINS).forEach((id) => { try { h.update(designFxCode(id)); } catch (e) { /* missing: reported when it is asked for */ } });
    DESIGN_FX_VER = h.digest('hex').slice(0, 10);
  }
  return DESIGN_FX_VER;
}
/* one visitor's own choice (Settings page), kept with the account so it follows them to another browser.
   effect: "" = the default animation of the site, "none" = no animation, or one of DESIGN_FX */
function cleanDesignPref(b) {
  b = b && typeof b === 'object' ? b : {};
  const id = String(b.design || '').toLowerCase(), fx = String(b.effect || '').toLowerCase();
  return { design: DESIGN_IDS.test(id) ? id : '', effect: fx === 'none' || DESIGN_FX.includes(fx) ? fx : '', accent: cleanHex(b.accent), motion: b.motion !== false,
    at: Math.max(0, Math.min(Date.now() + 60000, Math.floor(Number(b.at) || Date.now()))) };
}
/* ---- the two looks of a Reading and of a Listening test, "classic" and "modern" ----
   Reading: assets/js/reading-ui.js + assets/css/reading-modern.css. Listening: assets/js/listening-ui.js + listening-modern.css.
   The setting "reading-ui" / "listening-ui" keeps the default of the website, whether a student may choose (Account -> Interface)
   and the look of the built-in test pages by address. A test made in the admin panel carries its own look (data.ui). What a
   student chose is the setting "reading-ui:<user id>" / "listening-ui:<user id>". The student's choice comes first, then the
   test, then the default. */
const TEST_UIS = ['classic', 'modern'];
const cleanTestUi = (v) => (TEST_UIS.includes(v) ? v : '');
const UI_PAGES = {
  reading: /^\/(?:full-tests\/reading\/test-[a-z0-9-]{1,30}|pessages\/test-\d{1,4})$/,
  listening: /^\/(?:full-tests\/listening\/test-[a-z0-9-]{1,30}|sections\/test-\d{1,4})$/
};
const uiKind = (p, re) => { const m = re.exec(p); return m ? m[1] : ''; };   // "/api/listening-ui" -> "listening"
function cleanTestUiConfig(kind, b) {
  b = b && typeof b === 'object' ? b : {};
  const pages = {};
  Object.entries(b.pages && typeof b.pages === 'object' ? b.pages : {}).slice(0, 400).forEach(([k, v]) => { const key = hrefPath(k); if (UI_PAGES[kind].test(key) && cleanTestUi(v)) pages[key] = v; });
  return { default: cleanTestUi(b.default) || 'classic', choice: b.choice !== false, pages };
}
async function getTestUi(kind, fresh) {
  let s = null; try { s = await store.getSetting(kind + '-ui', { fresh: !!fresh }); } catch (e) { if (fresh) throw e; /* the classic look */ }
  return { ...cleanTestUiConfig(kind, s), updatedAt: (s && s.updatedAt) || '' };
}
async function getPricing() {
  let s = null; try { s = await store.getSetting('pricing-config'); } catch (e) { /* defaults */ }
  return normalizePricing(s && typeof s === 'object' ? s : null);
}
/* test allowance: a plan can include a limited number of premium tests (0 = no limit). The opened tests are remembered per user. */
async function grantQuota(user, planName) {
  try {
    const cfg = await getPricing(); const plan = cfg.plans.find((p) => p.name.toLowerCase() === String(planName || '').toLowerCase());
    const key = 'quota:' + user.id; const old = await store.getSetting(key).catch(() => null);
    if (!plan || !plan.testsLimit) { if (old && old.limit) await store.setSetting(key, { limit: 0, plan: String(planName || ''), keys: [], updatedAt: new Date().toISOString() }); return; }
    const keep = isPremium(user) && old && old.limit > 0 && old.plan === plan.name;
    await store.setSetting(key, { limit: (keep ? old.limit : 0) + plan.testsLimit, plan: plan.name, keys: keep && Array.isArray(old.keys) ? old.keys : [], updatedAt: new Date().toISOString() });
  } catch (e) { console.error('quota failed:', e.message); }
}
async function quotaBlocks(u, gate, tl) {      // true when this member already used up the tests of the plan
  if (!u || isAdmin(u) || !gate || !gate.locked) return false;
  let rec = null; try { rec = await store.getSetting('quota:' + u.id); } catch (e) { return false; }
  if (!rec || !(rec.limit > 0)) return false;
  const key = hrefPath(tl); const keys = Array.isArray(rec.keys) ? rec.keys : [];
  if (keys.includes(key)) return false;
  if (keys.length >= rec.limit) return true;
  rec.keys = keys.concat(key); rec.updatedAt = new Date().toISOString();
  try { await store.setSetting('quota:' + u.id, rec); } catch (e) { /* keep going */ }
  return false;
}

/* ───────────────────────── helpers: http ───────────────────────── */
const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  // the microphone only for this site's own pages (Speaking); no camera, location, payment, USB, sensors or ad topics
  'Permissions-Policy': 'camera=(), geolocation=(), payment=(), usb=(), microphone=(self), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=()',
  'X-Permitted-Cross-Domain-Policies': 'none',
  // a page opened from another site cannot reach this window (Google sign-in still works: it is a popup this page opens)
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
  // form-action: forms post to this site only, and the "Pay with Payme" form to the Payme checkout (payme.js)
  'Content-Security-Policy': "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self' https://*.paycom.uz https://*.payme.uz"
};
// admin pages may only load their own scripts/styles and talk to this server
let SUPA_ORIGIN = ''; try { SUPA_ORIGIN = SUPABASE_URL ? new URL(SUPABASE_URL).origin : ''; } catch (e) { /* bad URL is reported by /api/health */ }
const ADMIN_CSP = `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; media-src 'self' https:; font-src 'self' data:; connect-src 'self' ${SUPA_ORIGIN}; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'`;
function send(res, status, data, headers = {}) {
  const isText = typeof data === 'string';
  let body = isText ? data : JSON.stringify(data);
  // a very long list (all Reading tests in the admin panel) goes out compressed: Vercel sends at most 4.5 MB from a function
  if (!isText && body.length > 512 * 1024 && /\bgzip\b/.test(String(((res.req && res.req.headers) || {})['accept-encoding'] || ''))) {
    body = require('zlib').gzipSync(body, { level: 5 }); headers = { ...headers, 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' };
  }
  res.writeHead(status, {
    'Content-Type': isText ? 'text/plain; charset=utf-8' : 'application/json; charset=utf-8',
    'Cache-Control': 'no-store', ...SECURITY_HEADERS, ...headers
  });
  res.end(body);
}
function redirect(res, location) { res.writeHead(302, { Location: location, 'Cache-Control': 'no-store', ...SECURITY_HEADERS }); res.end(); }
class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }
/* the store of AI checks (ai-store.js): every Writing / Speaking check with its feedback, per account */
let aiStoreInst = null;
/* Full Mock Tests (mock-tests.js): the catalog, attempts drawn and marked on the server, guarded paper files */
let mockCtxInst = null;
const mockCtx = (extra) => Object.assign(mockCtxInst || (mockCtxInst = { store, currentUser, isAdmin, userLevel, allowsLevel, levelName, send, readJson, rateLimit, HttpError, purposeToken, readPurposeToken,
  sign: (body) => crypto.createHmac('sha256', SESSION_SECRET).update(body).digest(), cookies, isHttps, bandFor, newId, audit, cleanUrl, audioFrom, SECURITY_HEADERS }), extra || {});
/* live quiz games (quiz-game.js): the quizzes of the admin panel, the host screen, the players */
let gameCtxInst = null;
const gameCtx = (extra) => ({ ...(gameCtxInst || (gameCtxInst = { store, currentUser, isAdmin, send, readJson, rateLimit, HttpError, purposeToken, readPurposeToken, audit, cleanUrl, clientIp, USE_SUPABASE })), ...(extra || {}) });
/* the recordings of the Listening tests in UzCloud S3 (file-store.js): the admin page, and where a page plays a recording from */
const fileCtx = (extra) => ({ store, send, readJson, rateLimit, HttpError, audit, origin: SUPA_ORIGIN, ...(extra || {}) });
const audioFrom = (url) => require('./file-store').audio(fileCtx(), url);
/* Predictions (predictions.js): the collections of the Predictions page and of the admin panel */
const predCtx = (extra) => ({ store, currentUser, isAdmin, isTeacher: isTeacherUser, userLevel, send, readJson, rateLimit, HttpError, audit, clientIp, ...(extra || {}) });
/* teachers and their classes (teachers.js), e-books (ebooks.js). "Is this account a teacher?" is kept a few seconds per
   account (the sidebar asks it on every page); a change in teachers.js clears it at once on this server */
const teachers = () => require('./teachers');
const ebooks = () => require('./ebooks');
const isTeacherUser = (u) => (u ? memoGet('tch:' + u.id, () => teachers().isTeacher(teachCtx(), u).catch(() => false), 10000) : Promise.resolve(false));
const planLabel = (u) => publicUser(u).plan;
const teachCtx = (extra) => ({ store, currentUser, isAdmin, isPremium, planOf: planLabel, userLevel, send, readJson, rateLimit, HttpError, audit, clientIp,
  normEmail, validEmail, cleanName, checkPassword, hashPassword, createUser, ebooks: ebooks(), teacherChanged: (id) => memoClear('tch:' + id), ...(extra || {}) });
/* the Website check (site-check.js): used by Admin -> Website check and by Site Guard (site-watch.js) */
async function runSiteCheck(fresh) {
  let dbSize = 0; if (!USE_SUPABASE) { try { dbSize = fs.statSync(DB_FILE).size; } catch (e) { /* no file yet */ } }
  const want = String(process.env.WEB_CONCURRENCY || process.env.WORKERS || '').trim().toLowerCase();
  let ai = false; try { ai = !!require('./ai-provider').configured().ok; } catch (e) { ai = false; }
  let promoColumns = true; if (USE_SUPABASE) { try { await sb('ieltsx_orders?select=promoCode,discount,fullAmount&limit=1'); } catch (e) { promoColumns = false; } }
  const aiReports = await aiStore().ready();
  return require('./site-check').run({
    root: ROOT, uploadDir: UPLOAD_DIR, aliasMap, store, isPremium, isAdmin, publicPages: publicUrls(),
    config: { storage: USE_SUPABASE ? 'supabase' : 'file', vercel: IS_VERCEL, dbSize, sessionSecretFromEnv: !!process.env.SESSION_SECRET,
      production: IS_VERCEL || process.env.NODE_ENV === 'production' || /^https:\/\//.test(PUBLIC_URL), adminEmails: ADMIN_EMAILS.size, mail: MAIL_READY,
      publicUrl: PUBLIC_URL, google: !!GOOGLE_CLIENT_ID, ai, paymentWebhook: !!PAYMENT_WEBHOOK_SECRET, promoColumns, aiReports, pricing: await getPricing(),
      payme: await payme().status(paymeCtx()).catch(() => null),
      cronSecret: !!process.env.CRON_SECRET,
      workers: USE_SUPABASE ? (want === 'auto' ? require('os').cpus().length : Math.max(1, parseInt(want, 10) || 1)) : 1 }
  }, { fresh: !!fresh });
}
/* Site Guard (site-watch.js): the address the live pages are opened at — PUBLIC_URL, else this request's own site, else this server */
function guardOrigin(req) {
  if (PUBLIC_URL) return PUBLIC_URL;
  if (req && req.headers && req.headers.host) return siteUrl(req);
  return IS_VERCEL ? '' : `http://127.0.0.1:${PORT}`;
}
const guardCtx = (req, extra) => ({ store, send, readJson, rateLimit, clientIp, HttpError, audit, sendMail, mailReady: MAIL_READY, adminEmails: ADMIN_EMAILS,
  isVercel: IS_VERCEL, root: ROOT, origin: guardOrigin(req), siteCheck: () => runSiteCheck(true), ...(extra || {}) });
const aiStore = () => aiStoreInst || (aiStoreInst = require('./ai-store').createAiStore({ USE_SUPABASE, sb, eq, DATA_DIR, HttpError }));
/* Payme (payme.js): the Merchant API Payme calls at /api/payme, the checkout form, the payment of an order */
const payme = () => require('./payme');
const paymeCtx = () => ({ store, sb, eq, jsonHeaders, isUuid, USE_SUPABASE, loadDb, saveDb, memoClear, audit, readBody, clientIp, isAdmin, grantQuota, newId, SECURITY_HEADERS });

function readBody(req, limit = 100 * 1024) {
  // Vercel's Node runtime reads JSON bodies before the handler runs (req.body); the stream is then already finished.
  if (req.body !== undefined && req.body !== null) {
    if (Buffer.isBuffer(req.body)) return Promise.resolve(req.body);
    if (typeof req.body === 'string') return Promise.resolve(Buffer.from(req.body));
    try { return Promise.resolve(Buffer.from(JSON.stringify(req.body))); } catch (e) { return Promise.reject(new HttpError(400, 'Invalid JSON.')); }
  }
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on('data', (c) => { size += c.length; if (size > limit) { reject(new HttpError(413, 'Request is too large.')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
async function readJson(req, limit) {
  const buf = await readBody(req, limit);
  if (!buf.length) return {};
  try { return JSON.parse(buf.toString('utf8')); } catch (e) { throw new HttpError(400, 'Invalid JSON.'); }
}
function clientIp(req) {
  if (TRUST_PROXY) { const f = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim(); if (f) return f; }
  return (req.socket && req.socket.remoteAddress) || 'unknown';
}

const attempts = new Map();
function rateLimit(key, max, windowMs) {
  const now = Date.now(); let a = attempts.get(key);
  if (!a || a.reset < now) a = { count: 0, reset: now + windowMs };
  a.count += 1; attempts.set(key, a);
  if (a.count > max) throw new HttpError(429, 'Too many attempts. Please wait a few minutes and try again.');
}
function rateBlocked(key, max) { const a = attempts.get(key); return !!a && a.reset > Date.now() && a.count >= max; }
function rateHit(key, windowMs) { const now = Date.now(); let a = attempts.get(key); if (!a || a.reset < now) a = { count: 0, reset: now + windowMs }; a.count += 1; attempts.set(key, a); }
setInterval(() => { const n = Date.now(); for (const [k, v] of attempts) if (v.reset < n) attempts.delete(k); }, 60000).unref();

/* ───────────────────────── multipart upload (admin) ───────────────────────── */
const AUDIO_EXT = ['.mp3', '.wav', '.m4a', '.ogg', '.aac'];
const IMAGE_EXT = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif'];
const PDF_EXT = ['.pdf'];
const UPLOAD_TYPES = {
  reading: ['.html', '.htm', '.txt', '.pdf', ...IMAGE_EXT],
  listening: [...AUDIO_EXT, ...IMAGE_EXT],
  writing: [...IMAGE_EXT],
  audio: AUDIO_EXT,
  image: IMAGE_EXT,
  pdf: PDF_EXT
};
const MEDIA_BUCKET = 'ieltsx-media';
let bucketReady = false;
async function ensureBucket() {
  if (bucketReady) return;
  const H = { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json' };
  /* No file_size_limit: asking for more than the project's global limit (50 MB on the free plan) makes Supabase refuse the bucket. */
  const r = await fetch(`${SUPABASE_URL}/storage/v1/bucket`, { method: 'POST', headers: H, body: JSON.stringify({ id: MEDIA_BUCKET, name: MEDIA_BUCKET, public: true }) }).catch(() => null);
  if (!r) throw new HttpError(503, 'Cannot reach Supabase Storage. Check SUPABASE_URL.');
  if (r.ok || r.status === 409 || r.status === 400) { bucketReady = true; return; }   // 400/409 = already exists
  if (r.status === 401 || r.status === 403) throw new HttpError(503, 'Supabase Storage rejected the key. Use the service_role key in SUPABASE_SERVICE_ROLE_KEY (not the anon key).');
  const j = await r.json().catch(() => ({}));
  console.error('ensureBucket:', r.status, JSON.stringify(j).slice(0, 200));
  /* the bucket may exist already (made by hand in the dashboard): carry on, the signed-upload call below says if it really is missing */
}

/* ───────────────────────── tests created in the admin panel ───────────────────────── */
const MATERIAL_TYPES = ['reading', 'listening', 'writing', 'speaking', 'article', 'vocab', 'pdf'];
/* Every skill comes in two formats: "part" = one passage / section / task / part, a card on the practice page,
   "full" = a whole paper, listed on the Full Tests page inside its pack. Tests saved before this existed are "part". */
const MODE_TYPES = ['reading', 'listening', 'writing', 'speaking'];
const materialMode = (m) => (m && m.data && m.data.mode === 'full' ? 'full' : 'part');
const Q_TYPES =['short', 'completion', 'table', 'tfng', 'ynng', 'mcq', 'mcq-multi', 'matching', 'map', 'gap', 'box',
  'notes', 'summary', 'summary-words', 'sentence', 'flowchart', 'diagram', 'matching-headings', 'matching-info', 'matching-features', 'matching-endings'];
const OPTION_TYPES = ['mcq', 'mcq-multi', 'matching', 'map', 'box', 'matching-headings', 'matching-info', 'matching-features', 'matching-endings', 'summary-words'];
const TEXT_Q_TYPES = ['notes', 'summary', 'summary-words', 'sentence', 'flowchart', 'box'];   // the block's text (with its gaps) is typed once
const cut = (v, n) => String(v == null ? '' : v).slice(0, n);
/* the picture with its labels and arrows of a "Label the diagram" block (assets/js/diagram-core.js), checked: safe picture, numbers, texts */
const cleanDiagram = (v) => { const D = require('./assets/js/diagram-core'); if (String(v || '').length > 40000) return undefined; const d = D.read(v); return d && (d.img || d.labels.length) ? D.write({ ...d, img: cleanUrl(d.img) }) : undefined; };
const cleanTitle = (v) => String(v || '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 200);
const cleanList = (v, max, len) => (Array.isArray(v) ? v : String(v || '').split(',')).map((x) => cleanName(x).slice(0, len)).filter(Boolean).slice(0, max);
// a line graph drawn by the writing exam page (years along the bottom, one line per series)
function cleanChart(c) {
  if (!c || typeof c !== 'object') return null;
  const years = (Array.isArray(c.years) ? c.years : []).slice(0, 12).map((y) => cleanName(y).slice(0, 16)).filter(Boolean);
  const series = (Array.isArray(c.series) ? c.series : []).slice(0, 6).map((s) => ({
    name: cleanName(s && s.name).slice(0, 40),
    values: (Array.isArray(s && s.values) ? s.values : []).slice(0, years.length).map((x) => (Number.isFinite(Number(x)) ? Number(x) : 0))
  })).filter((s) => s.name && s.values.length === years.length);
  if (years.length < 2 || !series.length) return null;
  return { type: 'line', unit: cleanName(c.unit).slice(0, 40), years, series };
}
function cleanArticleData(d) {
  const day = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(String(v || '')) ? String(v) : '');
  // older admin articles kept the cover in coverUrl and the level in passageLabel
  const level = d.level || d.passageLabel;
  return {
    topic: cleanName(d.topic).slice(0, 40), level: ['Passage 1', 'Passage 2', 'Passage 3'].includes(level) ? level : 'Passage 1',
    category: cleanName(d.category).slice(0, 60) || 'Academic Reading', lead: cut(d.lead, 600), author: cleanName(d.author), date: day(d.date), testDate: day(d.testDate),
    imageUrl: cleanUrl(d.imageUrl || d.coverUrl), imageAlt: cleanName(d.imageAlt), body: cut(d.body, 80000), source: cut(d.source, 600),
    vocabulary: (Array.isArray(d.vocabulary) ? d.vocabulary : []).slice(0, 80).map((v) => { v = v || {};
      return { word: cleanName(v.word), match: cut(v.match, 140), definition: cut(v.definition, 600), definition_uz: cut(v.definition_uz, 600), definition_ru: cut(v.definition_ru, 600),
        synonyms: cleanList(v.synonyms, 8, 60), example: cut(v.example, 600), sourceContext: cut(v.sourceContext, 800) };
    }).filter((v) => v.word),
    grammar: (Array.isArray(d.grammar) ? d.grammar : []).slice(0, 40).map((g) => { g = g || {};
      return { title: cut(g.title, 160).trim(), match: cut(g.match, 200), pattern: cut(g.pattern, 200), explanation: cut(g.explanation, 1200), explanation_uz: cut(g.explanation_uz, 1200),
        explanation_ru: cut(g.explanation_ru, 1200), example: cut(g.example, 600), sourceContext: cut(g.sourceContext, 800) };
    }).filter((g) => g.title)
  };
}
function cleanUrl(v) {
  const u = String(v || '').trim().slice(0, 1000);
  if (!u) return '';
  if (/^\/api\/media\/[A-Za-z0-9_-]{8,40}$/.test(u)) return u;   // a picture kept in the database (Vercel without Storage)
  if (/^\/(uploads|assets)\//.test(u) && !u.includes('..')) return u;
  if (/^https:\/\/[^\s"'<>]+$/i.test(u)) return u;
  return '';
}
/* Reading tests get a stable number (test-22, test-23 ... for Part; test-7, test-8 ... for Full) that continues the hand-made pages. */
async function keepReadingNo(type, data, cur) {
  if (type === 'listening') {   // Listening tests get test-5, test-6 ... after the four hand-made /sections/test-N pages
    if (data.mode === 'full') { data.no = 0; return data; }   // a full paper (4 parts) opens at /exam/listening/<id>, not as a section
    const L = require('./listening-router');
    if (cur && cur.data && Number(cur.data.no)) { data.no = Number(cur.data.no); return data; }
    data.no = L.nextNumber(ROOT, (await store.listMaterials('listening')).filter((x) => !cur || x.id !== cur.id));
    return data;
  }
  if (type !== 'reading') return data;
  const R = require('./reading-router'); const kind = R.kindOf({ data });
  // a built-in Full test keeps its own address (test-v7-1) and the name its answers are saved under; the panel never sends them, a copy never gets them
  if (cur && cur.data && R.kindOf(cur) === kind) ['slug', 'storeKey'].forEach((k) => { if (cur.data[k]) data[k] = cur.data[k]; });
  if (cur && cur.data && Number(cur.data.no) && R.kindOf(cur) === kind) { data.no = Number(cur.data.no); return data; }
  data.no = R.nextNumber(ROOT, kind, (await store.listMaterials('reading')).filter((x) => !cur || x.id !== cur.id));
  return data;
}
function cleanMaterialData(type, d) {
  d = d && typeof d === 'object' ? d : {};
  if (type === 'article') return cleanArticleData(d);   // text, cover, vocabulary and grammar (the article reader at /collections/article)
  const out = { durationMin: Math.max(0, Math.min(300, Math.floor(Number(d.durationMin) || 0))), instructions: cut(d.instructions, 3000) };
  if (MODE_TYPES.includes(type)) out.mode = d.mode === 'full' ? 'full' : 'part';
  // a picture / question belongs to Passage 1-3 (full reading) or Part 1-4 (full listening)
  const sections = type === 'listening' ? [1, 2, 3, 4] : [1, 2, 3];
  out.images = (Array.isArray(d.images) ? d.images : []).slice(0, 12).map((i) => ({ url: cleanUrl(i && i.url), caption: cut(i && i.caption, 200), passage: sections.includes(Number(i && i.passage)) ? Number(i.passage) : 1 })).filter((i) => i.url);
  if (type === 'reading') {
    // Reading comes in two formats: "part" = one passage (like pessages/test-19), "full" = three passages (like full-tests/reading/test-1)
    out.mode = d.mode === 'full' ? 'full' : 'part';
    out.passage = out.mode === 'full' ? '' : cut(d.passage, 60000);
    // the words of the Vocabulary tab of the review, one per line: word | definition | translation | example (reading-exam.js)
    out.vocabText = out.mode === 'full' ? '' : cut(d.vocabText, 20000);
    if (out.mode === 'full') out.passages = [0, 1, 2].map((i) => { const x = (Array.isArray(d.passages) ? d.passages[i] : null) || {}; return { title: cut(x.title, 200).trim(), passage: cut(x.passage, 60000), vocabText: cut(x.vocabText, 20000) }; });
    out.ui = cleanTestUi(d.ui);   // the look of this test ("" = the default of the website)
    out.no = Math.max(0, Math.floor(Number(d.no) || 0));
    // the card on the Reading practice page: picture, "Passage 1/2/3" tag, question-type chips (empty = taken from the questions)
    out.coverUrl = cleanUrl(d.coverUrl);
    out.passageLabel = ['Passage 1', 'Passage 2', 'Passage 3'].includes(d.passageLabel) ? d.passageLabel : 'Passage 1';
    out.cardTypes = (Array.isArray(d.cardTypes) ? d.cardTypes : String(d.cardTypes || '').split(/[,\n]/)).slice(0, 8).map((x) => cut(x, 40).trim()).filter(Boolean);   // the test-N number; the server sets it, see keepReadingNo()
  }
  if (type === 'listening') {
    out.audioUrl = cleanUrl(d.audioUrl); out.transcript = cut(d.transcript, 60000);
    out.ui = cleanTestUi(d.ui);   // the look of this test ("" = the default of the website)
    // the words of the Vocabulary tab of the review, one per line: word | definition | translation | example (one list per part in a full paper)
    out.vocabText = out.mode === 'full' ? '' : cut(d.vocabText, 20000);
    if (out.mode === 'full') out.vocabs = [0, 1, 2, 3].map((i) => cut((Array.isArray(d.vocabs) ? d.vocabs : [])[i], 20000));
    // the part of a longer recording this test uses (seconds; 0/0 = the whole file), and the test-N number (set by keepReadingNo)
    out.audioStart = Math.max(0, Math.min(36000, Math.floor(Number(d.audioStart) || 0))); out.audioEnd = Math.max(0, Math.min(36000, Math.floor(Number(d.audioEnd) || 0)));
    out.no = Math.max(0, Math.floor(Number(d.no) || 0));
    if (out.mode === 'part' && Number(d.from) >= 1 && Number(d.from) <= 40) out.from = Math.floor(Number(d.from));   // the first question number, when it is not the first of the section
    // the card on the Listening practice page: picture, "Section N" tag, question-type chips (empty = taken from the questions)
    out.coverUrl = cleanUrl(d.coverUrl);
    out.sectionLabel = ['Section 1', 'Section 2', 'Section 3', 'Section 4'].includes(d.sectionLabel) ? d.sectionLabel : 'Section 1';
    out.cardTypes = (Array.isArray(d.cardTypes) ? d.cardTypes : String(d.cardTypes || '').split(/[,\n]/)).slice(0, 8).map((x) => cut(x, 40).trim()).filter(Boolean);
  }
  if (type === 'writing') {   // the card on the Writing practice page: picture (empty = the picture of Task 1), tier tag and type chip
    out.coverUrl = cleanUrl(d.coverUrl); out.tier = cut(d.tier, 20).trim() || 'Tier 1'; out.cardTypes = (Array.isArray(d.cardTypes) ? d.cardTypes : String(d.cardTypes || '').split(/[,\n]/)).slice(0, 4).map((x) => cut(x, 40).trim()).filter(Boolean);
  }
  if (type === 'pdf') {       // a downloadable PDF with its own card on the PDF Library page
    out.fileUrl = cleanUrl(d.fileUrl); out.coverUrl = cleanUrl(d.coverUrl);
    out.category = ['reading', 'listening', 'writing', 'speaking', 'magazine', 'other'].includes(d.category) ? d.category : 'reading';
    out.badge = cut(d.badge, 30).trim(); out.corner = cut(d.corner, 30).trim(); out.pages = Math.max(0, Math.min(5000, Math.floor(Number(d.pages) || 0)));
    out.tags = (Array.isArray(d.tags) ? d.tags : String(d.tags || '').split(/[,\n]/)).slice(0, 6).map((x) => cut(x, 40).trim()).filter(Boolean);
    delete out.images; delete out.instructions; delete out.durationMin;
  }
  if (type === 'reading' || type === 'listening') {
    out.questions = (Array.isArray(d.questions) ? d.questions : []).slice(0, 120).map((q, i) => {
      q = q || {}; const t = Q_TYPES.includes(q.type) ? q.type : (type === 'listening' ? 'gap' : 'short');
      return { id: 'q' + (i + 1), type: t, title: type === 'listening' ? cut(q.title, 200) : undefined, blockTitle: cut(q.blockTitle, 200).trim() || undefined, passage: sections.includes(Number(q.passage)) ? Number(q.passage) : 1, gi: (q.gi === undefined || q.gi === null || q.gi === '' || !Number.isFinite(Number(q.gi))) ? undefined : Math.max(0, Math.min(999, Math.floor(Number(q.gi)))), group: cut(q.group, 300), prompt: cut(q.prompt, 1000), table: t === 'table' ? (cut(q.table, 12000) || undefined) : undefined, text: TEXT_Q_TYPES.includes(t) ? (cut(q.text, 8000) || undefined) : undefined, diagram: t === 'diagram' ? cleanDiagram(q.diagram) : undefined,
        options: OPTION_TYPES.includes(t) ? (Array.isArray(q.options) ? q.options : []).slice(0, 20).map((o) => cut(o, 300)).filter(Boolean) : [],
        answer: cut(q.answer, 300), explanation: cut(q.explanation, 1500), explanationUz: type === 'reading' ? (cut(q.explanationUz, 1500) || undefined) : undefined, evidence: cut(q.evidence, 600) || undefined,
        // where the question came from (printed in the source / written by the AI Test Generator) and, for listening, the second the answer is heard
        origin: ['source', 'ai'].includes(q.origin) ? q.origin : undefined, at: type === 'listening' && Number(q.at) > 0 ? Math.min(36000, Math.round(Number(q.at))) : undefined };
    }).filter((q) => q.prompt);
  }
  if (type === 'vocab') {
    // a vocabulary collection (or a "study by test" word list): kind, level, source and the cards themselves
    out.kind = d.kind === 'test' ? 'test' : 'collection';
    out.level = cut(d.level, 40) || 'Intermediate';
    out.source = cut(d.source, 120);
    out.icon = d.icon === 'listening' ? 'listening' : 'reading';
    const list = (v) => (Array.isArray(v) ? v : String(v || '').split(/[,;]/)).slice(0, 12).map((x) => cut(x, 60).trim()).filter(Boolean);
    const seen = new Set();
    out.words = (Array.isArray(d.words) ? d.words : []).slice(0, 2000).map((w) => { w = w || {};
      return { word: cut(w.word, 80).trim(), pos: cut(w.pos, 30).trim(), definition: cut(w.definition, 600).trim(), example: cut(w.example, 600).trim(), synonyms: list(w.synonyms), opposites: list(w.opposites) };
    }).filter((w) => { const k = w.word.toLowerCase(); if (!w.word || !w.definition || seen.has(k)) return false; seen.add(k); return true; });
    delete out.images; delete out.instructions; delete out.durationMin;
  }
  if (type === 'speaking') {
    // Speaking: Part 1 (questions), Part 2 (cue card), Part 3 (discussion). Optional model-answer audio / text.
    out.cardTypes = (Array.isArray(d.cardTypes) ? d.cardTypes : String(d.cardTypes || '').split(/[,\n]/)).slice(0, 4).map((x) => cut(x, 40).trim()).filter(Boolean);   // the topic chips of the card
    out.parts = (Array.isArray(d.parts) ? d.parts : []).slice(0, 3).map((t, i) => { t = t || {};
      const qs = (Array.isArray(t.questions) ? t.questions : String(t.questions || '').split('\n')).slice(0, 40).map((x) => cut(x, 400).trim()).filter(Boolean);
      return { id: 'p' + (i + 1), title: cut(t.title, 120) || 'Part ' + (i + 1), prompt: cut(t.prompt, 2000), questions: qs, imageUrl: cleanUrl(t.imageUrl), audioUrl: cleanUrl(t.audioUrl),
        prepSeconds: Math.max(0, Math.min(600, Math.floor(Number(t.prepSeconds) || 0))), speakSeconds: Math.max(0, Math.min(1200, Math.floor(Number(t.speakSeconds) || 0))), sample: cut(t.sample, 8000) };
    }).filter((t) => t.prompt || t.questions.length || t.imageUrl);
  }
  if (type === 'writing') {
    out.tasks = (Array.isArray(d.tasks) ? d.tasks : []).slice(0, 4).map((t, i) => { t = t || {};
      return { id: 't' + (i + 1), title: cut(t.title, 120) || 'Task ' + (i + 1), kind: ['task1', 'task2'].includes(t.kind) ? t.kind : (i === 0 ? 'task1' : 'task2'),
        prompt: cut(t.prompt, 4000), imageUrl: cleanUrl(t.imageUrl), chart: cleanChart(t.chart),
        minWords: Math.max(0, Math.min(1000, Math.floor(Number(t.minWords) || 0))), minutes: Math.max(0, Math.min(180, Math.floor(Number(t.minutes) || 0))), sample: cut(t.sample, 8000) };
    }).filter((t) => t.prompt || t.imageUrl || t.chart);
  }
  return out;
}
/* Built-in tests are added to the materials ONCE, as ordinary admin tests:
     reading-src/part    Reading Part passages written from the PDFs: Published, Free, /pessages/test-N after the tests already there
     reading-src/full.js Full Reading tests (Pack 3, Volume 7, 8, 9, 10): Published, locked, each at its own address /full-tests/reading/test-v7-1
     reading-src/linked.js  Part tests from the passages of the Full tests, and Full tests from Part passages: links, not copies
     listening-src/linked.js  the same for Listening: a part of a Full test with its piece of the recording, and Full tests from Part sections
     listening-src/part  Listening sections written from the PDFs: Hidden (the audio is added in the panel), /sections/test-N
     listening-src/full.js Full Listening tests (Volume 7, 9): Published, locked, /exam/listening/<id>
     writing-src         Task 1 / Task 2 cards and Full tests: Published, some of them Free
     reading-src/study   vocabulary collections, articles and grammar lessons: Published, some of them Free
   The keys that were added are kept in the setting "builtin-tests", so a test an admin edited keeps the edits and one an admin
   removed is not added again. The id comes from the key, so two servers starting at the same moment cannot add a test twice. */
let builtinRun = null; let builtinFailedAt = 0;
const builtinId = (key) => { const h = crypto.createHash('sha256').update('ieltsx-builtin:' + key).digest('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-${'89ab'[parseInt(h[16], 16) % 4]}${h.slice(17, 20)}-${h.slice(20, 32)}`; };
const BUILTIN_SETS = [   // literal require()s, so Vercel bundles the source files with the function
  { prefix: 'reading-part:', type: 'reading', name: 'Reading Part', src: () => require('./reading-src/part'), no: (all) => require('./reading-router').nextNumber(ROOT, 'part', all) },
  { prefix: 'reading-full:', type: 'reading', name: 'Full Reading', src: () => require('./reading-src/full'), no: (all) => require('./reading-router').nextNumber(ROOT, 'full', all) },
  { prefix: 'listening-part:', type: 'listening', name: 'Listening Part', src: () => require('./listening-src/part'), no: (all) => require('./listening-router').nextNumber(ROOT, all) },
  { prefix: 'listening-full:', type: 'listening', name: 'Full Listening', src: () => require('./listening-src/full'), no: () => 0 },   // a full paper opens at /exam/listening/<id>
  { prefix: 'speaking:', type: 'speaking', name: 'Speaking', src: () => require('./speaking-src/topics'), no: () => 0 },
  { prefix: 'writing:', type: 'writing', name: 'Writing', src: () => require('./writing-src'), no: () => 0 },
  { prefix: 'vocab:', type: 'vocab', name: 'Vocabulary', src: () => require('./reading-src/study/vocab'), no: () => 0 },   // the most useful words of the Full Reading tests
  { prefix: 'article:', type: 'article', name: 'Article', src: () => require('./reading-src/study/articles'), no: () => 0 }   // on the subjects of the Reading passages
];
/* the plans of new built-in tests are saved before the tests themselves, so a locked test is never open for a moment; a rule an admin made stays */
async function planBuiltins(list) {
  if (!list.length) return;
  const saved = (await store.getSetting('access-rules', { fresh: true })) || {}; const rules = { ...(saved.rules || {}) };
  for (const [id, plan] of list) if (!rules['mat:' + id]) rules['mat:' + id] = { locked: true, plan };
  await store.setSetting('access-rules', { ...saved, rules, updatedAt: new Date().toISOString() }); rulesCache = { t: 0, v: {} };
}
/* before a test is removed or becomes another format: the tests made of its passages / parts get their own copy of them */
async function settleLinks(type, id) {
  const K = linkedSet(type); if (!K) return; const list = await store.listMaterials(type);
  for (const m of list) if (K.isLinked(m) && m.data.links.some((l) => l.id === id) && m.data.links.every((l) => list.some((x) => x.id === l.id)))
    await store.updateMaterial(m.id, { data: K.unlinked(m.data), updatedAt: new Date().toISOString() });
}
function seedBuiltinTests() {
  if (builtinRun) return builtinRun;
  if (Date.now() - builtinFailedAt < 5 * 60000) return Promise.resolve();   // the database was not ready: try again in a few minutes
  builtinRun = (async () => {
    const saved = (await store.getSetting('builtin-tests')) || {};
    const keys = new Set(Array.isArray(saved.keys) ? saved.keys : []);
    let changed = false;
    for (const set of BUILTIN_SETS) {
      const { LIST, toMaterial } = set.src();
      const todo = LIST.filter((t) => !keys.has(set.prefix + t.key));
      if (!todo.length) continue;
      const all = await store.listMaterialsRaw(set.type);
      await planBuiltins(todo.filter((t) => t.plan && !all.some((m) => m.id === builtinId(set.prefix + t.key))).map((t) => [builtinId(set.prefix + t.key), t.plan]));
      const t0 = Date.now(); let added = 0;
      for (const [i, t] of todo.entries()) {
        const id = builtinId(set.prefix + t.key);
        if (!all.some((m) => m.id === id)) {
          const m = toMaterial(t); const data = cleanMaterialData(set.type, m.data);
          data.no = set.no(all); Object.assign(data, m.fixed || {});   // fixed: the address and the saved-answers name of a Full test
          const at = new Date(t0 - i * 1000).toISOString();   // the first file of the list is the newest card
          const item = { id, type: set.type, title: cleanTitle(m.title), pack: materialPack(m.pack), description: '', content: '', premium: !!m.premium, published: m.published !== false, data, createdAt: at, updatedAt: at };
          try { await store.insertMaterial(item); all.push(item); added++; } catch (e) {
            if (!(await store.listMaterialsRaw(set.type)).some((x) => x.id === id)) throw e;   // another server added it a moment ago: fine
          }
        }
        keys.add(set.prefix + t.key); changed = true;
      }
      if (added) { console.log('Built-in ' + set.name + ' tests added: ' + added); await audit(null, 'material.builtin', added + ' ' + set.name + ' tests', { keys: todo.map((t) => t.key) }); }
    }
    for (const [type, no] of [['reading', (t, all) => require('./reading-router').nextNumber(ROOT, t.mode, all)], ['listening', (t, all) => (t.mode === 'full' ? 0 : require('./listening-router').nextNumber(ROOT, all))]]) {   // tests made of the parts of the tests above
      const K = linkedSet(type), prefix = type + '-linked:'; const joined = K.LIST.filter((t) => !keys.has(prefix + t.key)); if (!joined.length) continue;
      const all = await store.listMaterialsRaw(type); const byId = new Map(all.map((m) => [m.id, m])); const t0 = Date.now(); const todo = [];
      for (const t of joined) { const m = K.toMaterial(t, byId, builtinId); if (m) todo.push({ t, m, id: builtinId(prefix + t.key) }); }
      await planBuiltins(todo.filter((x) => !byId.has(x.id)).map((x) => [x.id, x.t.plan]));
      let added = 0; const rows = [];
      for (const [i, { t, m, id }] of todo.entries()) {
        keys.add(prefix + t.key); changed = true; if (byId.has(id)) continue;
        const data = { ...K.stored(cleanMaterialData(type, m.data)), ...m.fixed }; data.no = no(t, all);
        const at = new Date(t0 - i * 1000).toISOString();
        const item = { id, type, title: cleanTitle(m.title), pack: materialPack(m.pack), description: '', content: '', premium: true, published: true, data, createdAt: at, updatedAt: at };
        all.push(item); rows.push(item);
      }
      for (let i = 0; i < rows.length; i += 8) await Promise.all(rows.slice(i, i + 8).map(async (item) => {   // small rows, a few at a time
        try { await store.insertMaterial(item); added++; } catch (e) { if (!(await store.materialsByIds([item.id])).length) throw e; }   // another server added it a moment ago: fine
      }));
      if (added) { console.log('Tests made of other tests added (' + type + '): ' + added); await audit(null, 'material.builtin', added + ' ' + type + ' tests made of other tests', { count: added }); }
    }
    const G = require('./reading-src/study/grammar'); const topics = G.LIST.filter((t) => !keys.has('grammar:' + t.key));   // the lessons of the Grammar page live in one setting (panels.js)
    if (topics.length) {
      const n = await require('./panels').addGrammar({ store, HttpError }, topics.map((t) => ({ id: 'g-' + builtinId('grammar:' + t.key).slice(0, 8), topic: G.toTopic(t) })));
      topics.forEach((t) => keys.add('grammar:' + t.key)); changed = true;
      if (n) await audit(null, 'material.builtin', n + ' Grammar topics', { keys: topics.map((t) => t.key) });
    }
    const N = require('./news-src'); const reads = N.LIST.filter((t) => !keys.has('news:' + t.key));   // the passages of News & Updates (panels.js, the list "news")
    if (reads.length) {
      const n = await require('./panels').addNews({ store, HttpError }, reads.map((t) => ({ id: 'n-' + builtinId('news:' + t.key).slice(0, 8), post: N.toPost(t) })));
      reads.forEach((t) => keys.add('news:' + t.key)); changed = true;
      if (n) await audit(null, 'material.builtin', n + ' News passages', { keys: reads.map((t) => t.key) });
    }
    if (changed) await store.setSetting('builtin-tests', { keys: [...keys], updatedAt: new Date().toISOString() });
  })().catch((e) => { console.error('Built-in tests were not added (will try again):', e.message); builtinRun = null; builtinFailedAt = Date.now(); });
  return builtinRun;
}
/* ---- the plans of the Part practice tests, in rising order ----
   In every skill: the Free tests stay free, the first 30 locked tests are Standard, the rest is halved into Max and Ultra. A test
   keeps its plan where it can (Standard tests are taken for Standard first, Max tests for Max), and older tests come before newer ones.
   Done once (setting "part-plans"; the rules that were there before are kept in it): after that the plan of a test is changed in
   Admin → Access as always. */
const PART_STANDARD = 30;
function ladderOf(list) {   // [{ id, plan, createdAt }] of the locked tests -> { id: plan }
  const by = (order) => (a, b) => order.indexOf(a.plan) - order.indexOf(b.plan) || String(a.createdAt || '').localeCompare(String(b.createdAt || '')) || String(a.id).localeCompare(String(b.id));
  const first = list.slice().sort(by(['standard', 'max', 'ultra'])); const std = first.slice(0, PART_STANDARD);
  const rest = first.slice(PART_STANDARD).sort(by(['max', 'standard', 'ultra'])); const half = Math.ceil(rest.length / 2);
  return Object.fromEntries([...std.map((x) => [x.id, 'standard']), ...rest.map((x, i) => [x.id, i < half ? 'max' : 'ultra'])]);
}
let ladderRun = null; let ladderFailedAt = 0;
function setPartPlans() {
  if (ladderRun) return ladderRun;
  if (Date.now() - ladderFailedAt < 5 * 60000) return Promise.resolve();
  ladderRun = (async () => {
    const old = await store.getSetting('part-plans', { fresh: true }); if (old && old.done) return;   // not done: a server stopped half way, so start again from the rules it kept
    const saved = await store.getSetting('access-rules', { fresh: true }); const before = (old && old.before) || (saved && saved.rules) || {}; const rules = { ...before }; const count = {};
    await accessRules(true);   // the names of the packs, which materialRule() needs
    for (const type of MODE_TYPES) {
      const list = (await store.listMaterials(type)).filter((m) => m.published !== false && materialMode(m) === 'part')
        .map((m) => ({ id: m.id, createdAt: m.createdAt, ...materialRule(m, rules) })).filter((m) => m.locked);
      const plans = ladderOf(list); count[type] = {};
      for (const [id, plan] of Object.entries(plans)) { rules['mat:' + id] = { locked: true, plan }; count[type][plan] = (count[type][plan] || 0) + 1; }
    }
    if (!Object.values(count).some((c) => c.standard)) return;   // no tests yet
    const note = { at: new Date().toISOString(), count, before }; await store.setSetting('part-plans', note);
    await store.setSetting('access-rules', { ...(saved || {}), rules, updatedAt: new Date().toISOString() });
    await store.setSetting('part-plans', { ...note, done: true }); rulesCache = { t: 0, v: {} };
    await audit(null, 'access.part-plans', 'Part practice', count);
  })().catch((e) => { console.error('The plans of Part practice were not set (will try again):', e.message); ladderRun = null; ladderFailedAt = Date.now(); });
  return ladderRun;
}
const READING_BANDS = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]];
const LISTENING_BANDS = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]];
function bandFor(type, correct, total) {
  const raw40 = total ? Math.round((correct / total) * 40) : 0;
  const hit = (type === 'listening' ? LISTENING_BANDS : READING_BANDS).find(([min]) => raw40 >= min);
  return hit ? hit[1] : (raw40 >= 2 ? 2 : raw40 >= 1 ? 1 : 0);
}
const norm = (v) => String(v == null ? '' : v).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^\p{L}\p{N}\s'/-]+/gu, ' ').replace(/\s+/g, ' ').trim();
function isCorrect(q, given) {
  const g = norm(given); if (!g) return false;
  if (q.type === 'tfng' || q.type === 'ynng') {
    const map = { t: 'true', f: 'false', y: 'yes', n: 'no', ng: 'not given', 'not given': 'not given', notgiven: 'not given' };
    return (map[g] || g) === (map[norm(q.answer)] || norm(q.answer));
  }
  if (q.type === 'mcq') return g.charAt(0) === norm(q.answer).charAt(0);
  if (q.type === 'matching' || q.type === 'map' || /^matching-/.test(q.type) || q.type === 'summary-words') { const tok = (v) => (norm(v).match(/^[a-z0-9]+/) || [''])[0]; return tok(given) === tok(q.answer); }
  if (q.type === 'mcq-multi') { const set = (v) => String(v || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).sort().join(','); return set(given) === set(q.answer); }
  // "a|b" = either is right; "(the) river" = "river" and "the river"; a hyphen counts as a space (the same rule as the exam engines)
  const loose = (v) => norm(v).replace(/-+/g, ' ').replace(/\s+/g, ' ').trim();
  const want = []; String(q.answer || '').split('|').forEach((a) => { want.push(loose(a)); if (a.includes('(')) want.push(loose(a.replace(/\([^)]*\)/g, ' '))); });
  return want.filter(Boolean).includes(loose(given));
}
/* Pre-test: a Part practice pack whose tests have up to 49 questions, numbered from 1 (any skill can be in it) */
const PRE_TEST_MAX = 49;
const isPreTestPack = (v) => /^pre[\s_-]*test$/i.test(String(v == null ? '' : v).trim());
const materialPack = (v) => (isPreTestPack(v) ? 'Pre-test' : cleanName(v));
function checkPreTest(type, pack, data) {
  if (!isPreTestPack(pack) || (type !== 'reading' && type !== 'listening')) return;
  const n = ((data && data.questions) || []).reduce((s, q) => s + (q.type === 'mcq-multi' ? Math.max(1, String(q.answer || '').split(/[^A-Za-z]+/).filter(Boolean).length) : 1), 0);
  if (n > PRE_TEST_MAX) throw new HttpError(400, `A Pre-test has at most ${PRE_TEST_MAX} questions; this one has ${n}.`);
}
/* the question-type chips of a card: what the admin typed, or taken from the questions */
function cardTypesOf(d) {
  if (Array.isArray(d.cardTypes) && d.cardTypes.length) return d.cardTypes;
  const L = { short: 'Short Answer', completion: 'Completion', table: 'Table Completion', notes: 'Note Completion', summary: 'Summary Completion', 'summary-words': 'Summary Completion', sentence: 'Sentence Completion', flowchart: 'Flow-chart Completion', diagram: 'Diagram Labelling', 'matching-headings': 'Matching Headings', 'matching-info': 'Matching Information', 'matching-features': 'Matching Features', 'matching-endings': 'Sentence Endings', tfng: 'True False Not Given', ynng: 'Yes No Not Given', mcq: 'Multiple Choice', 'mcq-multi': 'Multiple Choice', map: 'Map Labelling', gap: 'Completion', box: 'Word Box Completion' };
  const out = [];
  for (const q of require('./reading-exam').inheritGroups(d.questions)) {
    let t = L[q.type];
    if (q.type === 'matching') t = (q.options || []).length && (q.options || []).every((o) => /^\s*(i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii)[.)]/i.test(o)) ? 'Matching Headings' : 'Matching Information';
    if (t && !out.includes(t)) out.push(t);
  }
  return out.slice(0, 6);
}
const publicMaterial = (m, withData) => {
  const d = m.data || {};
  const base = { id: m.id, type: m.type, title: m.title, pack: m.pack || '', description: m.description || '', premium: !!m.premium, published: m.published !== false, createdAt: m.createdAt,
    questionCount: (d.questions || []).length, durationMin: d.durationMin || 0, hasAudio: !!d.audioUrl, tasks: (d.tasks || []).length, parts: (d.parts || []).length };
  if (MODE_TYPES.includes(m.type)) base.mode = materialMode(m);
  if (m.type === 'speaking') { const ps = d.parts || []; base.href = '/test?id=' + encodeURIComponent(m.id); base.partLabels = ps.map((t) => t.title || ''); base.types = d.cardTypes || []; base.coverUrl = (ps.find((t) => t.imageUrl) || {}).imageUrl || ''; base.questionCount = ps.reduce((n, t) => n + ((t.questions || []).length || 1), 0); }
  if (m.type === 'reading') { base.no = Number(d.no) || 0; base.href = require('./reading-router').hrefFor(m); base.coverUrl = d.coverUrl || ''; base.passageLabel = d.passageLabel || 'Passage 1'; base.types = cardTypesOf(d); }
  if (m.type === 'listening') { base.no = Number(d.no) || 0; base.href = require('./listening-router').hrefFor(m); base.coverUrl = d.coverUrl || ''; base.sectionLabel = d.sectionLabel || 'Section 1'; base.types = cardTypesOf(d); }
  if (m.type === 'writing') { const ts = d.tasks || []; base.coverUrl = d.coverUrl || (ts.find((t) => t.imageUrl) || {}).imageUrl || ''; base.tier = d.tier || 'Tier 1'; base.types = d.cardTypes || [];
    base.taskLabel = ts.length > 1 ? 'Task 1 & 2' : ((ts[0] && ts[0].title) || 'Task 1'); base.href = '/writing/?id=' + encodeURIComponent(m.id); }
  if (m.type === 'pdf') Object.assign(base, { coverUrl: d.coverUrl || '', category: d.category || 'reading', badge: d.badge || '', corner: d.corner || '', pages: d.pages || 0, tags: d.tags || [] });
  if (m.type === 'article') {   // older admin articles kept the cover in coverUrl and the level in passageLabel
    const imageUrl = d.imageUrl || d.coverUrl || '', level = d.level || d.passageLabel || '';
    Object.assign(base, { topic: d.topic || '', level, imageUrl, lead: d.lead || '', date: d.date || '', href: '/collections/article?id=' + encodeURIComponent(m.id),
      vocabCount: (d.vocabulary || []).length, grammarCount: (d.grammar || []).length });
    return withData ? { ...base, data: { ...d, imageUrl, level } } : base;
  }
  if (m.type === 'vocab') {   // the list never carries the cards; they are sent only by the single-item call, after the Premium check
    base.wordCount = (d.words || []).length; base.kind = d.kind || 'collection'; base.level = d.level || 'Intermediate'; base.source = d.source || ''; base.icon = d.icon || 'reading';
    return withData ? { ...base, data: { kind: base.kind, level: base.level, source: base.source, icon: base.icon, words: d.words || [] } } : base;
  }
  if (!withData) return base;
  return { ...base, data: { ...d, questions: (d.questions || []).map(({ answer, explanation, explanationUz, evidence, origin, at, ...q }) => q), transcript: undefined,
    tasks: (d.tasks || []).map(({ sample, ...t }) => ({ ...t, hasSample: !!sample })), parts: (d.parts || []).map(({ sample, ...t }) => ({ ...t, hasSample: !!sample })) } };
};
function parseMultipart(buf, contentType) {
  const m = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType || '');
  if (!m) throw new HttpError(400, 'Not a multipart upload.');
  const boundary = Buffer.from('--' + (m[1] || m[2]));
  const fields = {}; let file = null; let pos = buf.indexOf(boundary);
  while (pos !== -1) {
    pos += boundary.length;
    if (buf.slice(pos, pos + 2).toString() === '--') break;
    pos += 2; // CRLF
    const headEnd = buf.indexOf('\r\n\r\n', pos);
    if (headEnd === -1) break;
    const head = buf.slice(pos, headEnd).toString('utf8');
    const next = buf.indexOf(boundary, headEnd + 4);
    if (next === -1) break;
    const data = buf.slice(headEnd + 4, next - 2);
    const name = /name="([^"]*)"/i.exec(head); const fn = /filename="([^"]*)"/i.exec(head);
    if (name && fn) { if (fn[1]) file = { field: name[1], filename: fn[1], data }; }
    else if (name) fields[name[1]] = data.toString('utf8');
    pos = next;
  }
  return { fields, file };
}

/* ───────────────────────── API ───────────────────────── */
async function requireUser(req) {
  const u = await currentUser(req);
  if (!u) throw new HttpError(401, 'Please sign in.');
  return u;
}
async function requireAdmin(req) {
  const u = await requireUser(req);
  if (!isAdmin(u)) throw new HttpError(403, 'Admin access required.');
  return u;
}
async function verifyGoogleToken(idToken) {
  if (!GOOGLE_CLIENT_ID) throw new HttpError(501, 'Google sign-in is not configured.');
  if (!idToken) throw new HttpError(400, 'Google did not send a sign-in token. Please try again.');
  let r, d;
  try {
    r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken));
    d = await r.json().catch(() => ({}));
  } catch (e) {
    console.error('Google tokeninfo unreachable:', e.message);
    throw new HttpError(503, 'Could not reach Google to confirm the sign-in. Please try again in a moment.');
  }
  if (!r.ok) throw new HttpError(401, 'The Google sign-in expired or is invalid. Please try again.');
  if (d.aud !== GOOGLE_CLIENT_ID) {
    console.error('Google client id mismatch. Token aud:', d.aud, '| server GOOGLE_CLIENT_ID:', GOOGLE_CLIENT_ID);
    throw new HttpError(401, 'Google Client ID does not match the server setting. Set GOOGLE_CLIENT_ID in Vercel to the same Client ID that the login page uses, then redeploy.');
  }
  if (String(d.email_verified) !== 'true' || !d.email) throw new HttpError(401, 'This Google account has no verified email address.');
  return { email: normEmail(d.email), name: cleanName(d.name || d.given_name || d.email.split('@')[0]) };
}

/* ───────────────────────── access rules: free / locked + plan for every pack and test ─────────────────────────
 * The catalog (assets/js/full-tests-data.js) says what is locked by default. The admin panel (Access) stores overrides:
 *   rules['pack:<skill>/<slug>']            a whole pack (its tests inherit it unless they have their own rule)
 *   rules['test:<skill>/<slug>/<id>']       one test of the catalog
 *   rules['mat:<materialId>']               a test that was made in the admin panel
 * A rule is { locked: false }  (free for everybody)  or  { locked: true, plan: 'standard' | 'max' }.
 * Levels: Demo/Free 0, Standard 1, Max 2, Ultra 3 (Admin 3; any other paid plan name, e.g. "Premium", counts as Max so nobody loses access).
 */
const vm = require('vm');
const PLAN_ORDER = { standard: 1, max: 2, ultra: 3 };
/* the newest tests of a skill carry a NEW mark and stand first in Part practice: at most this many, for two weeks.
   A test made of the parts of other tests (data.links) is as old as the newest of them, so a copy of an old test is not called new. */
const NEW_DAYS = 14, NEW_MAX = { part: 30, full: 10 };
function newestTests(list, mode, now) {
  const at = new Map(list.map((m) => [m.id, Date.parse(m.createdAt) || 0]));
  const made = (m) => { const from = ((m.data && m.data.links) || []).map((l) => at.get(l.id)).filter(Boolean); return from.length ? Math.max(...from) : at.get(m.id); };
  return new Set(list.filter((m) => m.published !== false && MODE_TYPES.includes(m.type) && materialMode(m) === mode).map((m) => ({ id: m.id, made: made(m), at: at.get(m.id) }))
    .filter((x) => x.made > (now || Date.now()) - NEW_DAYS * 864e5).sort((a, b) => b.made - a.made || b.at - a.at).slice(0, NEW_MAX[mode]).map((x) => x.id));
}
const SKILL_LIST = ['reading', 'listening', 'writing', 'speaking', 'article'];
const planOf = (v) => { const s = String(v || '').toLowerCase(); return s.includes('ultra') ? 'ultra' : s.includes('max') ? 'max' : (s.includes('standard') ? 'standard' : ''); };
/* The address of a pack: Latin letters and digits. Cyrillic names (Russian, Uzbek) are written in Latin letters first, and a
   name with no letter at all gets a short fixed code, so a pack named "Пакет 7" or "★" still has its own address (before,
   both became "" and the second one was refused as "already exists"). assets/js/access.js and full-tests.js do the same. */
const CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h' };
const slugOf = (s) => {
  const raw = String(s || '').toLowerCase().trim();
  const out = raw.replace(/[а-яёўқғҳ]/g, (c) => CYR[c] || '').replace(/[^a-z0-9_]+/g, '-').replace(/^-+|-+$/g, '');
  if (out || !raw) return out;
  let h = 5381; for (let i = 0; i < raw.length; i++) h = ((h * 33) ^ raw.charCodeAt(i)) >>> 0;
  return 'p' + h.toString(36);
};
const hrefPath = (h) => String(h || '').split(/[?#]/)[0].replace(/\/+$/, '').replace(/\.html$/i, '').toLowerCase();
function userLevel(u) {
  if (!u) return 0;
  if (isAdmin(u)) return 3;
  if (!isPremium(u)) return 0;
  const n = String(u.plan || '').toLowerCase();
  if (/ultra/.test(n)) return 3;
  return /standard/.test(n) && !/max/.test(n) ? 1 : 2;
}
const levelName = (l) => (l >= 3 ? 'ultra' : l === 2 ? 'max' : l === 1 ? 'standard' : 'free');
const levelNeeded = (r) => (r.locked ? PLAN_ORDER[r.plan] || 1 : 0);
const allowsLevel = (r, level) => level >= levelNeeded(r);
function effectiveRule(own, parent, def) {
  const has = (r) => r && typeof r === 'object';
  const locked = has(own) && typeof own.locked === 'boolean' ? own.locked : (has(parent) && typeof parent.locked === 'boolean' ? parent.locked : !!def.locked);
  const plan = has(own) && PLAN_ORDER[own.plan] ? own.plan : (has(parent) && PLAN_ORDER[parent.plan] ? parent.plan : (def.plan || 'standard'));
  return { locked, plan };
}
const modeOf = (own) => (!own || typeof own !== 'object' ? 'default' : own.locked === false ? 'free' : (PLAN_ORDER[own.plan] ? own.plan : 'default'));
const ruleFromMode = (mode) => (mode === 'free' ? { locked: false } : (PLAN_ORDER[mode] ? { locked: true, plan: mode } : null));

let CATALOG = null;
function loadCatalog() {
  if (CATALOG) return CATALOG;
  const skills = [];
  try {
    const ctx = { window: {} }; vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets', 'js', 'full-tests-data.js'), 'utf8'), ctx, { timeout: 2000 });
    const D = ctx.window.IELTSX_FULL_TESTS || { packs: {}, skills: {} };
    let PRACTICE = {};
    try { const c2 = { window: {} }; vm.createContext(c2); vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets', 'js', 'practice-cards.js'), 'utf8'), c2, { timeout: 2000 }); PRACTICE = c2.window.IELTSX_PRACTICE || {}; }
    catch (e) { console.warn('practice-cards.js could not be read:', e.message); }
    for (const skill of SKILL_LIST) {
      const packs = ((D.packs || {})[skill] || []).map((p) => {
        const def = { locked: !!p.premium, plan: planOf(p.minPlan) || 'standard' };   // the old "MAX" label is only a label; access follows minPlan (default: any paid plan)
        const seen = {};
        const tests = (p.tests || []).map((t, i) => ({ t, i })).sort((a, b) => ((a.t.number || 0) - (b.t.number || 0)) || (a.i - b.i)).map((x, n) => {
          const t = x.t;
          let id = t.number != null ? String(t.number) : slugOf(String(t.href || '').split(/[?#]/)[0].split('/').filter(Boolean).pop() || ('test-' + (x.i + 1)));
          if (seen[id]) id += '-' + (x.i + 1);
          seen[id] = true;
          return { key: `test:${skill}/${p.slug}/${id}`, id, title: 'Test ' + (n + 1), source: String(t.source || ''), href: String(t.href || ''), tags: t.tags || [],
            def: { locked: t.premium === undefined ? def.locked : !!t.premium, plan: planOf(t.minPlan) || def.plan } };
        });
        const group = (((D.groups || {})[skill] || []).find((g) => (g.packs || []).includes(p.slug)) || {}).title || '';
        return { key: `pack:${skill}/${p.slug}`, slug: p.slug, title: p.title, tier: p.tier || '', plan: String(p.plan || ''), group, description: String(p.description || ''), def, tests };
      });
      const pc = PRACTICE[skill];
      if (pc) {   // the cards of the practice page (practice/…) are managed from the same panel
        const def = { locked: !pc.cards.every((c) => c.free), plan: 'standard' };
        packs.push({ key: `pack:${skill}/practice-cards`, slug: 'practice-cards', title: 'Practice cards - ' + pc.title, tier: '', practice: true, def,
          tests: pc.cards.map((c, n) => ({ key: `test:${skill}/practice-cards/${c.id}`, id: c.id, title: c.title, source: 'Practice page card ' + (n + 1), href: c.href || pc.page, practiceHref: c.href || '', tags: [], def: { locked: !c.free, plan: 'standard' } })) });
      }
      skills.push({ skill, title: ((D.skills || {})[skill] || {}).title || (skill === 'article' ? 'Articles' : skill), packs });
    }
  } catch (e) { console.warn('full-tests-data.js could not be read:', e.message); }
  return (CATALOG = { skills });
}

let rulesCache = { t: 0, v: {} };
async function accessRules(force) {
  if (!force && Date.now() - rulesCache.t < 3000) return rulesCache.v;
  let v = rulesCache.v;
  try { const s = await store.getSetting('access-rules', { fresh: !!force }); v = s && typeof s === 'object' && s.rules && typeof s.rules === 'object' ? s.rules : {}; }
  catch (e) { console.warn('Access rules unavailable (defaults are used):', e.message); }
  try {
    const titles = {}; const cat = loadCatalog();
    for (const ap of await getAdminPacks()) {
      if (ap.published === false) continue;
      const sk = cat.skills.find((x) => x.skill === ap.skill); const own = sk && sk.packs.find((p) => p.slug === ap.slug); const t = slugOf(ap.title);
      if (own && t && t !== own.slug) titles[ap.skill + '/' + t] = own.slug;
    }
    packTitles = titles;
  } catch (e) { /* the names of the catalogue are used */ }
  rulesCache = { t: Date.now(), v };
  return v;
}
const KEY_RE = /^(pack|test|mat):[A-Za-z0-9_.\/-]{1,120}$/;
function cleanRules(input) {
  const out = {};
  for (const [k, r] of Object.entries(input && typeof input === 'object' ? input : {})) {
    if (!KEY_RE.test(k) || !r || typeof r !== 'object') continue;
    if (r.locked === false) out[k] = { locked: false };
    else if (r.locked === true && PLAN_ORDER[r.plan]) out[k] = { locked: true, plan: r.plan };
  }
  return out;
}
/* A built-in pack renamed in the panel (pack-5 shown as "Pack 3") owns the tests that name it by its new title, as on the pages
   (mergeAdminTests() in full-tests.js) and in Access. packTitles: "reading/pack-3" -> "pack-5", read together with the rules. */
let packTitles = {};
function catalogPackFor(type, packName) {
  const want = slugOf(packName || 'Practice');
  const sk = loadCatalog().skills.find((x) => x.skill === type);
  const renamed = sk && packTitles[type + '/' + want]; if (renamed) { const p = sk.packs.find((x) => x.slug === renamed); if (p) return p; }
  return (sk && sk.packs.find((p) => p.slug === want || slugOf(p.title) === want)) || null;
}
/* a locked test needs the plan of its pack (Volume 7: Max) unless the panel says otherwise */
const matDefault = (m, pack) => ({ locked: !!m.premium, plan: (pack && !pack.practice && pack.def && pack.def.plan) || 'standard' });
function materialRule(m, rules) {
  if (m.type === 'vocab') return { locked: !!m.premium, plan: 'standard' };      // vocabulary keeps its own Free / Premium switch
  const pack = catalogPackFor(m.type, m.pack);
  const parent = pack ? rules[pack.key] : rules[`pack:${m.type}/${slugOf(m.pack || 'Practice')}`];
  return effectiveRule(rules['mat:' + m.id], parent, matDefault(m, pack));
}
// the rule that guards one /full-tests/<skill>/test-N.html file (the most generous one when several tests point at it)
async function gateForPath(tl) {
  const isFull = /^\/full-tests\/(reading|listening|writing|speaking)\/test-[^/]+\.html$/.test(tl);
  const isPractice = /^\/(pessages|sections)\/test-\d+\.html$/.test(tl);     // practice passages / sections (Reading, Listening practice cards)
  if (!isFull && !isPractice) return null;
  const rules = await accessRules(); const want = hrefPath(tl); let best = null;
  for (const sk of loadCatalog().skills) for (const pk of sk.packs) for (const t of pk.tests) {
    if (hrefPath(t.href) !== want) continue;
    const r = effectiveRule(rules[t.key], rules[pk.key], t.def);
    if (!best || levelNeeded(r) < levelNeeded(best)) best = r;
  }
  if (!best && isFull) best = await panelGate(want, rules);
  return best || (isPractice ? null : { locked: true, plan: 'standard' });
}
/* a full Reading test of the admin panel has no card in the catalogue: its own rule (test, then pack), as reading-router.js uses, so that the check
   middleware.js makes on Vercel names the right plan and lets everybody into a test the panel made free */
async function panelGate(want, rules) {
  if (!want.startsWith('/full-tests/reading/')) return null;
  const { hrefFor } = require('./reading-router');
  try { const m = (await store.listMaterials('reading')).find((x) => x.published !== false && hrefPath(hrefFor(x)) === want); return m ? materialRule(m, rules) : null; }
  catch (e) { return null; }   // the router checks the test again before it is sent
}
/* what reading-pdf.js needs (the PDFs of the Reading tests on the PDF Library page) */
const pdfCtx = () => ({ root: ROOT, uploads: UPLOAD_DIR, supabase: SUPA_ORIGIN, store, currentUser, userLevel, allowsLevel, materialRule, effectiveRule, accessRules, adminPacks: getAdminPacks, catalog: loadCatalog, hrefPath,
  hrefFor: require('./reading-router').hrefFor, cardTypes: cardTypesOf, quotaBlocks, rateLimit, clientIp, send, HttpError, headers: SECURITY_HEADERS,
  media: async (id) => { const r = await store.getSetting('media:' + id); return r && r.b64 ? Buffer.from(r.b64, 'base64') : null; } });
const priceUrl = (plan, next) => `/Price?premium=required&plan=${plan || 'standard'}` + (next ? `&next=${encodeURIComponent(next)}` : '');

/* ---- packs made in the admin panel (cards of the Full Tests pages), kept in settings ---- */
const PACK_SKILLS = ['reading', 'listening', 'writing', 'speaking'];
async function getAdminPacks(fresh) {
  let v;
  try { v = await store.getSetting('admin-packs', { fresh: !!fresh }); }
  catch (e) {
    if (fresh) throw e;   // an admin change must not start from an empty list (it would delete every pack when saved)
    return [];
  }
  return Array.isArray(v && v.packs) ? v.packs : [];
}
const savePacks = (packs) => store.setSetting('admin-packs', { packs, updatedAt: new Date().toISOString() });
function cleanPack(b, cur) {
  b = b || {}; const title = cleanName(b.title !== undefined ? b.title : (cur && cur.title)); if (!title) throw new HttpError(400, 'Pack name is required.');
  const skill = PACK_SKILLS.includes(b.skill) ? b.skill : (cur && cur.skill) || 'reading';
  const pick = (k, n) => (b[k] !== undefined ? cut(b[k], n).trim() : (cur && cur[k]) || '');
  // a built-in pack keeps its address when it is renamed: the override stays tied to the slug it was made for
  const slug = slugOf(b.slug !== undefined ? b.slug : (cur && cur.slug)) || slugOf(title);
  const order = b.order !== undefined ? Math.max(0, Math.min(999, Math.floor(Number(b.order) || 0))) : (cur && cur.order) || 0;
  return { id: (cur && cur.id) || newId(), skill, title, slug, tier: pick('tier', 20), plan: pick('plan', 12).toUpperCase(), group: pick('group', 60), description: pick('description', 200), order,
    premium: b.premium !== undefined ? !!b.premium : !!(cur && cur.premium), published: b.published !== undefined ? b.published !== false : !cur || cur.published !== false, createdAt: (cur && cur.createdAt) || new Date().toISOString() };
}
async function adminAccessView() {
  const rules = await accessRules(true);
  const cat = loadCatalog();
  const view = (own, parent, def) => { const r = effectiveRule(own, parent, def); return { locked: r.locked, plan: r.plan, mode: modeOf(own) }; };
  const skills = cat.skills.map((sk) => ({
    skill: sk.skill, title: sk.title,
    packs: sk.packs.map((pk) => ({ key: pk.key, slug: pk.slug, title: pk.title, tier: pk.tier, plan: pk.plan || '', group: pk.group || '', description: pk.description || '', builtIn: !pk.practice, practice: !!pk.practice, rule: view(rules[pk.key], null, pk.def), def: pk.def,
      tests: pk.tests.map((t) => ({ key: t.key, id: t.id, title: t.title, source: t.source, href: t.href, rule: view(rules[t.key], rules[pk.key], t.def), def: t.def })) }))
  }));
  for (const ap of await getAdminPacks(true).catch(() => getAdminPacks())) {
    const sk = skills.find((x) => x.skill === ap.skill); if (!sk) continue;
    // the pack with this address first: a hidden "pack-3" must not hide pack-5 that was renamed to "Pack 3"
    let pk = sk.packs.find((p) => !p.practice && p.slug === ap.slug) || sk.packs.find((p) => !p.practice && !p.adminId && slugOf(p.title) === ap.slug);
    if (!pk) { pk = { key: `pack:${ap.skill}/${ap.slug}`, slug: ap.slug, title: ap.title, tier: ap.tier, extra: true, def: { locked: !!ap.premium, plan: 'standard' }, tests: [] }; pk.rule = view(rules[pk.key], null, pk.def); sk.packs.push(pk); }
    // the settings made in the Packs page (a built-in pack keeps its tests and address, only its card changes)
    Object.assign(pk, { title: ap.title, tier: ap.tier || pk.tier, plan: ap.plan || pk.plan || '', group: ap.group || pk.group || '', description: ap.description || pk.description || '',
      order: ap.order || 0, hidden: ap.published === false, adminId: ap.id });
  }
  const mats = (await store.listMaterials()).filter((m) => m.type !== 'vocab');
  for (const m of mats) {
    const sk = skills.find((x) => x.skill === m.type); if (!sk) continue;
    const slug = slugOf(m.pack || 'Practice');
    let pk = sk.packs.find((p) => p.slug === slug || slugOf(p.title) === slug);
    if (!pk) { pk = { key: `pack:${m.type}/${slug}`, slug, title: m.pack || 'Practice', tier: '', extra: true, def: { locked: false, plan: 'standard' }, tests: [] }; pk.rule = view(rules[pk.key], null, pk.def); sk.packs.push(pk); }
    const parent = rules[pk.key]; const def = matDefault(m, pk);
    const href = m.type === 'reading' ? require('./reading-router').hrefFor(m) : m.type === 'listening' ? require('./listening-router').hrefFor(m) : m.type === 'writing' ? '/writing/?id=' + encodeURIComponent(m.id) : '';
    pk.tests.push({ key: 'mat:' + m.id, id: m.id, title: m.title, source: m.description || '', href: href || '/test?id=' + m.id, material: true, type: m.type, mode: MODE_TYPES.includes(m.type) ? materialMode(m) : '', published: m.published !== false, rule: view(rules['mat:' + m.id], parent, def), def });
  }
  return { skills, plans: ['standard', 'max', 'ultra'] };
}


async function api(req, res, url) {
  const p = url.pathname.replace(/\/+$/, '') || '/';
  const method = req.method;
  const secureHeaders = (u) => ({ 'Set-Cookie': sessionCookie(req, u) });

  // Payme's own server calls this (no browser, no cookie): it is checked by the merchant key inside payme.js and always
  // answers in JSON-RPC, so it comes before the browser-only checks below
  if (p === '/api/payme') return payme().route(req, res, paymeCtx());

  if (method !== 'GET' && method !== 'HEAD' && req.headers.origin) {
    let ok = false;
    try { ok = new URL(req.headers.origin).host === req.headers.host || (PUBLIC_URL && req.headers.origin === PUBLIC_URL); } catch (e) { /* bad origin */ }
    if (!ok && !(p === '/api/payments/webhook')) throw new HttpError(403, 'Cross-site request blocked.');
  } else if (method !== 'GET' && method !== 'HEAD' && p !== '/api/payments/webhook') {
    const site = String(req.headers['sec-fetch-site'] || '');
    if (site && site !== 'same-origin' && site !== 'none') throw new HttpError(403, 'Cross-site request blocked.');
  }
  if (method === 'GET' && /^\/api\/media\/[A-Za-z0-9_-]{8,40}$/.test(p)) {   // a picture kept in the database (see POST /api/admin/uploads on Vercel)
    const rec = await store.getSetting('media:' + p.split('/').pop()).catch(() => null);
    if (!rec || !rec.b64 || !/^image\//.test(rec.mime || '')) return send(res, 404, 'Not found.');
    const buf = Buffer.from(rec.b64, 'base64');
    res.writeHead(200, { 'Content-Type': rec.mime, 'Content-Length': buf.length, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox" });
    return res.end(req.method === 'HEAD' ? undefined : buf);
  }
  if (method === 'GET' && p === '/api/health') {
    rateLimit('health:' + clientIp(req), 60, 60000);
    let database = USE_SUPABASE ? 'ok' : (IS_VERCEL ? 'not configured' : 'file');
    if (USE_SUPABASE) {
      try {
        await Promise.all([
          sb('ieltsx_users?select=id,emailVerified,lastLoginAt,loginCount,blocked,blockedReason,note,sessionEpoch&limit=1'),
          sb('ieltsx_results?select=id&limit=1'), sb('ieltsx_orders?select=id&limit=1'),
          sb('ieltsx_audit?select=id&limit=1'), sb('ieltsx_materials?select=id&limit=1')
        ]);
      } catch (e) { database = e instanceof HttpError ? e.message : 'Database check failed.'; }
    }
    return send(res, 200, {
      ok: true, time: new Date().toISOString(), storage: USE_SUPABASE ? 'supabase' : 'file',
      vercel: IS_VERCEL, sessionSecret: !!SESSION_SECRET, google: !!GOOGLE_CLIENT_ID, database, mail: MAIL_PROVIDER || false,
      problems: [
        IS_VERCEL && !USE_SUPABASE ? 'SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not set: accounts cannot be saved on Vercel.' : null,
        USE_SUPABASE && database !== 'ok' ? database : null,
        !SESSION_SECRET ? 'SESSION_SECRET is not set.' : null
      ].filter(Boolean)
    });
  }
  if (method !== 'GET' && method !== 'HEAD' && p !== '/api/payments/webhook') {
    if (!SESSION_SECRET && p.startsWith('/api/auth')) throw new HttpError(500, 'Server setup is incomplete: add SESSION_SECRET in Vercel > Settings > Environment Variables, then redeploy.');
    if (IS_VERCEL && !USE_SUPABASE) throw new HttpError(503, 'Database is not connected: add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Vercel > Settings > Environment Variables (and run supabase-schema.sql), then redeploy.');
  }

  /* ---- auth ---- */
  if (method === 'GET' && p === '/api/auth/config') return send(res, 200, { googleClientId: GOOGLE_CLIENT_ID || null });

  if (method === 'POST' && p === '/api/auth/register') {
    rateLimit('reg:' + clientIp(req), 10, 15 * 60000);
    const b = await readJson(req);
    const email = normEmail(b.email), name = cleanName(b.name), password = String(b.password || '');
    if (!name) throw new HttpError(400, 'Please enter your name.');
    if (!validEmail(email)) throw new HttpError(400, 'Please enter a valid email address.');
    checkPassword(password, email, name);
    if (await store.findUserByEmail(email)) throw new HttpError(409, 'An account with this email already exists. Try signing in.');
    const hp = hashPassword(password);
    const u = await createUser({ name, email, passwordHash: hp.hash, passwordSalt: hp.salt });
    await mailWithin(sendVerification(req, u));
    return send(res, 201, { user: publicUser(u) }, secureHeaders(u));
  }
  if (method === 'POST' && p === '/api/auth/login') {
    const b = await readJson(req); const email = normEmail(b.email);
    rateLimit('login:' + clientIp(req) + ':' + email, 8, 15 * 60000);
    if (rateBlocked('loginfail:' + email, 15)) throw new HttpError(429, 'Too many failed attempts for this account. Please wait 15 minutes or reset your password.');
    if (!validEmail(email)) throw new HttpError(400, 'Please enter a valid email address.');
    const found = await store.findUserByEmail(email);
    // an account made with "Continue with Google" has no password: "Incorrect email or password" sent people round in circles
    if (found && !found.passwordHash) {
      verifyPassword('x', DUMMY.salt, DUMMY.hash); rateHit('loginfail:' + email, 15 * 60000);
      throw new HttpError(401, 'This account was created with Google, so it has no password yet. Press "Continue with Google" above. (You can add a password later on your Account page.)');
    }
    const ok = found ? verifyPassword(String(b.password || ''), found.passwordSalt, found.passwordHash) : (verifyPassword('x', DUMMY.salt, DUMMY.hash), false);
    if (!ok) { rateHit('loginfail:' + email, 15 * 60000); throw new HttpError(401, 'Incorrect email or password.'); }
    attempts.delete('loginfail:' + email);
    if (found.blocked && !isAdmin(found)) throw new HttpError(403, 'This account has been suspended. Please contact support.');
    const u = await touchLogin(await syncAdminRole(found));
    return send(res, 200, { user: publicUser(u) }, secureHeaders(u));
  }
  if (method === 'POST' && p === '/api/auth/google') {
    rateLimit('google:' + clientIp(req), 20, 15 * 60000);
    const b = await readJson(req);
    const g = await verifyGoogleToken(String(b.credential || ''));
    let u = await store.findUserByEmail(g.email);
    if (!u) u = await createUser({ name: g.name, email: g.email, emailVerified: true });
    else if (!u.emailVerified) u = (await store.updateUser(u.id, { emailVerified: true })) || u;
    if (u.blocked && !isAdmin(u)) throw new HttpError(403, 'This account has been suspended. Please contact support.');
    u = await touchLogin(await syncAdminRole(u));
    return send(res, 200, { user: publicUser(u) }, secureHeaders(u));
  }
  if (method === 'POST' && p === '/api/auth/logout') return send(res, 200, { ok: true }, { 'Set-Cookie': clearCookie(req) });
  if (method === 'GET' && p === '/api/auth/me') {
    const u = await currentUser(req);
    return send(res, 200, { user: u ? publicUser(u) : null });
  }
  if (method === 'POST' && p === '/api/auth/profile') {
    const u = await requireUser(req); const b = await readJson(req); const name = cleanName(b.name);
    if (!name) throw new HttpError(400, 'Please enter your name.');
    return send(res, 200, { user: publicUser(await store.updateUser(u.id, { name })) });
  }
  if (method === 'POST' && p === '/api/auth/password') {
    const u = await requireUser(req); const b = await readJson(req);
    rateLimit('pwd:' + u.id, 10, 15 * 60000);
    const next = String(b.newPassword || '');
    if (u.passwordHash && !verifyPassword(String(b.currentPassword || ''), u.passwordSalt, u.passwordHash)) throw new HttpError(401, 'Current password is incorrect.');
    checkPassword(next, u.email, u.name);
    const hp = hashPassword(next);
    const updated = await store.updateUser(u.id, { passwordHash: hp.hash, passwordSalt: hp.salt });
    return send(res, 200, { user: publicUser(updated) }, secureHeaders(updated)); // other devices are signed out
  }

  /* ---- forgot / reset password, verify email ---- */
  if (method === 'POST' && p === '/api/auth/forgot') {
    const email = normEmail((await readJson(req)).email);
    rateLimit('forgot:' + clientIp(req), 5, 15 * 60000);
    const u = validEmail(email) ? await store.findUserByEmail(email) : null;
    const work = u ? sendMail({ to: u.email, subject: 'Reset your IELTS X password', text: `Hi ${u.name},\n\nChoose a new password:\n${siteUrl(req)}/reset.html?token=${encodeURIComponent(purposeToken('reset', { sub: u.id, sv: sessionVersion(u) }, 60 * 60000))}\n\nThe link works for 1 hour and only once. If you did not ask for this, ignore this message.` }) : Promise.resolve(false);
    // the same answer, and about the same time, whether or not the account exists
    await Promise.all([mailWithin(work), sleep(700 + crypto.randomInt(400))]);
    return send(res, 200, MAIL_READY ? { ok: true, mail: true } : { ok: true, mail: false, contact: PAYMENT_CONTACT });
  }
  if (method === 'POST' && p === '/api/auth/reset') {
    rateLimit('reset:' + clientIp(req), 10, 15 * 60000);
    const b = await readJson(req); const t = readPurposeToken(String(b.token || ''), 'reset');
    const next = String(b.newPassword || '');
    if (next.length < 8 || next.length > 200) throw new HttpError(400, 'Password must be 8-200 characters.');
    const u = t ? await store.findUserById(t.sub) : null;
    if (!u || sessionVersion(u) !== t.sv) throw new HttpError(400, 'This reset link is invalid or has already been used. Request a new one.');
    checkPassword(next, u.email, u.name);
    const hp = hashPassword(next);
    const updated = await store.updateUser(u.id, { passwordHash: hp.hash, passwordSalt: hp.salt, emailVerified: true });
    return send(res, 200, { user: publicUser(updated) }, secureHeaders(updated));
  }
  if (method === 'POST' && p === '/api/auth/verify/send') {
    const u = await requireUser(req); rateLimit('vsend:' + u.id, 3, 60 * 60000);
    if (u.emailVerified) return send(res, 200, { ok: true, alreadyVerified: true });
    const sent = await sendVerification(req, u).catch((e) => { console.error('mail failed:', e.message); return false; });
    return send(res, 200, { ok: true, sent, mail: MAIL_READY });
  }
  if (method === 'POST' && p === '/api/auth/verify') {
    rateLimit('verify:' + clientIp(req), 20, 15 * 60000);
    const t = readPurposeToken(String((await readJson(req)).token || ''), 'verify');
    const u = t ? await store.findUserById(t.sub) : null;
    if (!u || u.email !== t.em) throw new HttpError(400, 'This verification link is invalid or has expired.');
    if (!u.emailVerified) await store.updateUser(u.id, { emailVerified: true });
    return send(res, 200, { ok: true });
  }

  /* ---- test results + progress (per account, any device) ---- */
  if (p === '/api/results' && method === 'POST') {
    const u = await requireUser(req); rateLimit('result:' + u.id, 120, 60 * 60000);
    const b = await readJson(req);
    const testKey = String(b.testKey || '').slice(0, 200);
    const section = ['Reading', 'Listening', 'Writing', 'Speaking'].includes(b.section) ? b.section : null;
    const total = Math.floor(Number(b.scoreTotal)), correct = Math.floor(Number(b.scoreCorrect));
    if (!testKey.startsWith('/') || !section) throw new HttpError(400, 'testKey and section are required.');
    if (!(total >= 1 && total <= 1000) || !(correct >= 0 && correct <= total)) throw new HttpError(400, 'Invalid score.');
    // the band the exam worked out; without one, the official table (Writing and Speaking only ever come with a band from the examiner)
    let band = b.band === null || b.band === undefined || b.band === '' ? NaN : Number(b.band);
    if (!(band >= 0 && band <= 9)) band = section === 'Reading' || section === 'Listening' ? bandFor(section.toLowerCase(), correct, total) : 0;
    const recent = (await store.listResults(u.id, 20)).find((r) => r.testKey === testKey && r.scoreCorrect === correct && r.scoreTotal === total && Date.now() - new Date(r.createdAt).getTime() < 60000);
    if (recent) return send(res, 200, { result: recent, duplicate: true });
    const row = await store.insertResult({ id: newId(), userId: u.id, testKey, section, bucket: b.bucket === 'Mock' ? 'Mock' : 'Practice', pageLabel: cleanName(b.pageLabel).slice(0, 120) || 'Practice test',
      scoreCorrect: correct, scoreTotal: total, band, durationSec: Math.max(0, Math.min(86400, Math.floor(Number(b.durationSec) || 0))), createdAt: new Date().toISOString() });
    return send(res, 201, { result: row });
  }
  if (p === '/api/results' && method === 'GET') {
    const u = await requireUser(req);
    return send(res, 200, { results: await store.listResults(u.id, 500) });
  }
  if (p === '/api/progress' && method === 'GET') {
    const u = await requireUser(req);
    return send(res, 200, { completed: [...new Set((await store.listResults(u.id, 1000)).map((r) => r.testKey))] });
  }

  /* ---- plans + orders (manual payment confirmed by an admin, or by a signed webhook) ---- */
  // no-cache: a browser that kept the old (empty) answer used to take a just-saved logo off the next page it opened
  if (method === 'GET' && p === '/api/branding') return send(res, 200, await getBranding(), { 'Cache-Control': 'no-cache' });
  // the designs of the Settings page (assets/js/site-design.js) and a signed-in visitor's own choice
  // (each visitor gets their own list: what is locked or hidden for them depends on the account)
  if (method === 'GET' && p === '/api/design') return send(res, 200, designFor(await getDesign(), await currentUser(req)), { 'Cache-Control': 'private, no-cache', Vary: 'Cookie' });
  // the drawing code of Cosmic, Snowfall and New Year lights: only for a visitor who may use it.
  // Asked for as /api/design/fx/<id> (no ".js": Vercel takes ".js" off the end of an /api/ address before it reaches
  // this handler, so "/api/design/fx/cosmic.js" arrived here as "/api/design/fx/cosmic" and was not found); ".js" still works.
  const fxm = method === 'GET' && p.match(/^\/api\/design\/fx\/([a-z]+)(?:\.js)?$/);
  if (fxm) {
    const it = DESIGN_BUILTINS[fxm[1]] ? designFor(await getDesign(), await currentUser(req)).builtins[fxm[1]] : null;
    if (!it) return send(res, 404, { error: 'Not found.' });
    if (!it.allowed) return send(res, 403, { error: `${it.name} is for the ${it.plan.charAt(0).toUpperCase() + it.plan.slice(1)} plan.`, plan: it.plan, price: priceUrl(it.plan, '/settings') }, { 'Cache-Control': 'no-store, private' });
    res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'private, max-age=600', Vary: 'Cookie', ...SECURITY_HEADERS });
    return res.end(designFxCode(fxm[1]));
  }
  if (p === '/api/account/design' && (method === 'GET' || method === 'POST')) {
    const u = await requireUser(req);
    const view = designFor(await getDesign(), u);
    if (method === 'GET') {
      let v = null; try { v = await store.getSetting('ui:' + u.id); } catch (e) { /* none yet */ }
      v = v ? cleanDesignPref(v) : null;
      // a choice that was locked or hidden since (or a plan that ended) is not handed back
      if (v && v.design && !designUsable(view, 'design', v.design)) v.design = '';
      if (v && v.effect && v.effect !== 'none' && !designUsable(view, 'effect', v.effect)) v.effect = '';
      return send(res, 200, { pref: v }, { 'Cache-Control': 'no-store' });
    }
    rateLimit('design:' + u.id, 60, 10 * 60000);
    const pref = cleanDesignPref(await readJson(req, 4 * 1024));
    for (const [kind, id] of [['design', pref.design], ['effect', pref.effect === 'none' ? '' : pref.effect]]) {
      if (!id) continue;
      const it = designItem(view, kind, id);
      if (!it) throw new HttpError(404, kind === 'design' ? 'This design is not available.' : 'This animation is not available.');
      if (!it.allowed) return send(res, 403, { error: `${it.name || 'This design'} is for the ${it.plan.charAt(0).toUpperCase() + it.plan.slice(1)} plan.`, plan: it.plan, price: priceUrl(it.plan, '/settings') });
    }
    await store.setSetting('ui:' + u.id, pref, { minimal: true });
    return send(res, 200, { pref });
  }
  // the look of the Reading and Listening tests: asked by every test page, and by Account -> Interface
  const uiOf = uiKind(p, /^\/api\/(reading|listening)-ui$/);
  if (method === 'GET' && uiOf) {
    const cfg = await getTestUi(uiOf); const u = await currentUser(req); let pref = null;
    if (u) { try { pref = await store.getSetting(uiOf + '-ui:' + u.id); } catch (e) { /* no choice yet */ } }
    return send(res, 200, { default: cfg.default, choice: cfg.choice, pages: cfg.pages, pref: cleanTestUi(pref && pref.ui), signedIn: !!u }, { 'Cache-Control': 'private, no-store', Vary: 'Cookie' });
  }
  const uiMine = uiKind(p, /^\/api\/account\/(reading|listening)-ui$/);
  if (uiMine && method === 'POST') {
    const u = await requireUser(req);
    rateLimit(uiMine + '-ui:' + u.id, 60, 10 * 60000);
    const ui = cleanTestUi(((await readJson(req, 1024)) || {}).ui);
    if (!(await getTestUi(uiMine)).choice) throw new HttpError(403, 'The interface of the tests is set by IELTSX right now.');
    await store.setSetting(uiMine + '-ui:' + u.id, { ui, at: new Date().toISOString() }, { minimal: true });
    return send(res, 200, { pref: ui });
  }
  if (method === 'GET' && p === '/api/plans') { const cfg = await getPricing(); return send(res, 200, { currency: cfg.currency, usdRate: cfg.usdRate, months: cfg.months, plans: cfg.plans.filter((x) => x.active), contact: cfg.contact, instructions: cfg.instructions, promo: promoPublic(bannerPromo(cfg)), payme: payme().enabled() }, { 'Cache-Control': 'no-store' }); }
  // a promo code typed on the Price page: is it valid (and for which plans)? Only the code in the promo strip is public.
  if (method === 'POST' && p === '/api/promo/check') {
    rateLimit('promo:' + clientIp(req), 30, 15 * 60000);
    const promo = findPromo(await getPricing(), (await readJson(req)).code);
    if (!promo) throw new HttpError(404, 'This promo code is not valid or has ended.');
    return send(res, 200, { promo: promoPublic(promo) });
  }
  if (p === '/api/orders' && method === 'POST') {
    const u = await requireUser(req); rateLimit('order:' + u.id, 10, 60 * 60000);
    const b = await readJson(req); const cfg = await getPricing(); const plan = cfg.plans.find((x) => x.active && x.id === String(b.plan || '')); const months = Math.floor(Number(b.months));
    if (!plan || !cfg.months.includes(months) || !plan.prices[String(months)]) throw new HttpError(400, 'Choose a plan and a duration.');
    let promo = null;
    if (String(b.promo || '').trim()) {
      promo = findPromo(cfg, b.promo);
      if (!promo) throw new HttpError(400, 'This promo code is not valid or has ended.');
      if (!promoFits(promo, plan.id)) throw new HttpError(400, `The code ${promo.code} is for the ${promo.plans.map((x) => PLAN_NAMES[x]).join(' / ')} plan only.`);
    }
    const full = plan.prices[String(months)], amount = promo ? promoPrice(full, promo.percent) : full;
    const payment = { contact: cfg.contact, instructions: cfg.instructions };
    let open = (await store.listOrders({ userId: u.id, status: 'pending', limit: 20 }));
    const same = open.find((o) => o.plan === plan.id && o.months === months);
    if (same && same.amount === amount && (same.promoCode || '') === (promo ? promo.code : '')) return send(res, 200, { order: same, payment });
    if (same && await payme().busy(same.id, paymeCtx())) throw new HttpError(409, `Order ${same.ref} is being paid in Payme right now. Finish or cancel that payment first.`);
    if (same) { await store.updateOrder(same.id, { status: 'cancelled' }); open = open.filter((o) => o.id !== same.id); }   // the same plan with another code: the new order replaces it
    if (open.length >= 5) throw new HttpError(429, 'You already have several unpaid orders. Cancel or finish them first.');
    const ref = 'IX-' + crypto.randomBytes(4).toString('hex').toUpperCase().slice(0, 6);
    const row = { id: newId(), ref, userId: u.id, userEmail: u.email, plan: plan.id, planName: plan.name, months, amount, currency: cfg.currency, status: 'pending', createdAt: new Date().toISOString(), paidAt: null };
    const withPromo = promo ? { ...row, promoCode: promo.code, discount: full - amount, fullAmount: full } : row;
    let order;
    try { order = await store.insertOrder(withPromo); }
    catch (e) {   // Supabase without the v8 columns (supabase-schema.sql): the order keeps the lower price, the code goes to the log
      if (!promo || !(e instanceof HttpError) || !/out of date|column/i.test(e.message)) throw e;
      order = { ...(await store.insertOrder(row)), promoCode: promo.code, discount: full - amount, fullAmount: full };
    }
    if (promo) await audit({ id: u.id, email: u.email }, 'order.promo', ref, { code: promo.code, percent: promo.percent, full, amount });
    return send(res, 201, { order, payment });
  }
  if (p === '/api/orders' && method === 'GET') {
    const u = await requireUser(req);
    return send(res, 200, { orders: await store.listOrders({ userId: u.id, limit: 20 }), contact: (await getPricing()).contact, payme: payme().enabled() });
  }
  let om = p.match(/^\/api\/orders\/([^/]+)\/cancel$/);
  if (om && method === 'POST') {
    const u = await requireUser(req); const o = await store.findOrder(decodeURIComponent(om[1]));
    if (!o || o.userId !== u.id) throw new HttpError(404, 'Order not found.');
    if (o.status !== 'pending') throw new HttpError(400, 'Only unpaid orders can be cancelled.');
    if (await payme().busy(o.id, paymeCtx())) throw new HttpError(409, 'This order is being paid in Payme right now. Finish or cancel the payment in Payme first.');
    return send(res, 200, { order: await store.updateOrder(o.id, { status: 'cancelled' }) });
  }
  /* one order of the signed-in student, with its Payme payment: the payment status page reads only this (the plan is
     switched on by Payme's PerformTransaction call, never by the page or the address Payme sends the student back to) */
  om = p.match(/^\/api\/orders\/([^/]+)$/);
  if (om && method === 'GET') {
    const u = await requireUser(req); rateLimit('order-status:' + u.id, 240, 10 * 60000);
    const o = await store.findOrder(decodeURIComponent(om[1]));
    if (!o || o.userId !== u.id) throw new HttpError(404, 'Order not found.');
    return send(res, 200, { order: o, payment: await payme().orderPayment(o, paymeCtx()), payme: payme().enabled(), premium: { active: isPremium(u), plan: publicUser(u).plan, expiresAt: u.premiumExpiresAt || null } });
  }
  /* "Pay with Payme": the checkout form for one unpaid order of the signed-in student (the amount comes from the order) */
  om = p.match(/^\/api\/orders\/([^/]+)\/payme$/);
  if (om && method === 'POST') {
    const u = await requireUser(req); rateLimit('payme-checkout:' + u.id, 30, 60 * 60000);
    if (!payme().enabled()) throw new HttpError(501, 'Online payment is not available right now. Please use the other payment option.');
    const o = await store.findOrder(decodeURIComponent(om[1]));
    if (!o || o.userId !== u.id) throw new HttpError(404, 'Order not found.');
    if (o.status !== 'pending') throw new HttpError(400, o.status === 'paid' ? 'This order is already paid.' : 'This order is closed. Make a new order on the Price page.');
    const b = await readJson(req, 4 * 1024);
    return send(res, 200, { checkout: payme().checkoutForm(o, { origin: siteUrl(req), lang: String(b.lang || '') }) });
  }
  if (method === 'POST' && p === '/api/payments/webhook') {
    if (!PAYMENT_WEBHOOK_SECRET) throw new HttpError(501, 'Payment webhook is not configured.');
    const raw = await readBody(req);
    const given = Buffer.from(String(req.headers['x-signature'] || ''), 'hex');
    const good = crypto.createHmac('sha256', PAYMENT_WEBHOOK_SECRET).update(raw).digest();
    if (given.length !== good.length || !crypto.timingSafeEqual(given, good)) throw new HttpError(401, 'Bad signature.');
    let b; try { b = JSON.parse(raw.toString('utf8')); } catch (e) { throw new HttpError(400, 'Invalid JSON.'); }
    const o = await store.findOrder(String(b.reference || b.orderId || ''));
    if (!o) throw new HttpError(404, 'Order not found.');
    if (b.status === 'paid' && o.status === 'pending') {
      if (b.amount !== undefined && Number(b.amount) < o.amount) throw new HttpError(400, 'Amount is lower than the order total.');
      const u = await store.findUserById(o.userId);
      if (u) await grantPremium(u, o.planName, o.months * 30);
      await store.updateOrder(o.id, { status: 'paid', paidAt: new Date().toISOString() });
      await audit({ email: 'webhook' }, 'order.paid', o.ref, { amount: o.amount });
    }
    return send(res, 200, { ok: true, status: (await store.findOrder(o.id)).status });
  }

  /* ---- premium ---- */
  if (method === 'GET' && p === '/api/premium/status') {
    const u = await currentUser(req);
    return send(res, 200, { authenticated: !!u, premium: isPremium(u), admin: isAdmin(u), level: userLevel(u), planKey: levelName(userLevel(u)), expiresAt: u ? u.premiumExpiresAt || null : null, plan: u ? publicUser(u).plan : 'Free', quota: await (async () => { try { const q = u && !isAdmin(u) ? await store.getSetting('quota:' + u.id) : null; return q && q.limit > 0 ? { limit: q.limit, used: (q.keys || []).length } : null; } catch (e) { return null; } })() });
  }

  /* ---- access rules (which packs / tests are free, locked, and for which plan) ---- */
  if (method === 'GET' && p === '/api/access') {
    const u = await currentUser(req); const level = userLevel(u);
    return send(res, 200, { rules: await accessRules(), level, planKey: levelName(level), authenticated: !!u, admin: isAdmin(u) }, { 'Cache-Control': 'no-store, private' });
  }
  if (method === 'GET' && p === '/api/access/check') {      // used by the test pages themselves (assets/js/access-gate.js)
    const u = await currentUser(req); const level = userLevel(u);
    // the page is sent as ?page=. The older ?path= clashes on Vercel: the "/api/:path*" rewrite adds its own path=access/check
    // to the query, so only a value that starts with "/" can be the page.
    let want = String(url.searchParams.get('page') || url.searchParams.getAll('path').find((v) => String(v).startsWith('/')) || ''); try { want = decodeURIComponent(want); } catch (e) { /* keep */ }
    // Mock tests and /premium-audio/ (PREMIUM_PATHS) need a paid plan too; middleware.js asks this before Vercel sends the file
    if (/^\/full-mock\//i.test(want)) {   // a mock paper: only inside the student's own attempt (mock-tests.js)
      const g = await require('./mock-tests').gateFile(mockCtx(), req, want);
      return send(res, 200, { allowed: !g || g.ok, locked: !!g, authenticated: !!u, price: !g || g.ok ? null : (u ? '/Mock%20tests' : '/login?next=' + encodeURIComponent('/Mock tests')) }, { 'Cache-Control': 'no-store, private' });
    }
    const gate = await gateForPath(hrefPath(want) + '.html') || (isPremiumPath(hrefPath(want) + '.html') || isPremiumPath(hrefPath(want)) ? { locked: true, plan: 'standard' } : { locked: false, plan: 'standard' });
    let allowed = allowsLevel(gate, level); let limited = false;
    if (allowed && gate.locked && await quotaBlocks(u, gate, hrefPath(want) + '.html')) { allowed = false; limited = true; }
    return send(res, 200, { allowed, limited, locked: gate.locked, plan: gate.plan, authenticated: !!u, price: allowed ? null : (limited ? '/Price?premium=limit&next=' + encodeURIComponent(want) : priceUrl(gate.plan, want)) }, { 'Cache-Control': 'no-store, private' });
  }

  /* ---- public materials (tests the admins added) ---- */
  if (method === 'GET' && p === '/api/packs') {   // the packs the admins made (cards of the Full Tests pages)
    const sk = url.searchParams.get('skill');
    // a hidden pack is only named (so the page can drop a built-in card the admin switched off), never described
    const packs = (await getAdminPacks()).filter((x) => !sk || x.skill === sk).map((x) => (x.published === false ? { skill: x.skill, slug: x.slug, hidden: true } : x));
    return send(res, 200, { packs }, { 'Cache-Control': 'no-store, private' });
  }
  if (method === 'GET' && p === '/api/materials') {
    const type = MATERIAL_TYPES.includes(url.searchParams.get('type')) ? url.searchParams.get('type') : '';
    const mode = ['part', 'full'].includes(url.searchParams.get('mode')) ? url.searchParams.get('mode') : '';   // practice pages ask for "part", the Full Tests pages for "full"
    await seedBuiltinTests(); await setPartPlans();
    const u = await currentUser(req); const level = userLevel(u); const rules = await accessRules();
    const all = await store.listMaterials(type); const fresh = mode ? newestTests(all, mode) : new Set();
    const items = all.filter((m) => m.published !== false && (!mode || !MODE_TYPES.includes(m.type) || materialMode(m) === mode)).map((m) => {
      const r = materialRule(m, rules);
      return { ...publicMaterial(m, false), premium: r.locked, plan: r.plan, locked: !allowsLevel(r, level), ...(fresh.has(m.id) ? { isNew: true } : {}) };
    });
    if (type === 'pdf') items.push(...await require('./reading-pdf').list(pdfCtx(), u).catch((e) => { console.error('reading-pdf:', e); return []; }),   // every Reading test as a PDF
      ...await require('./study-pdf').list(pdfCtx(), u).catch((e) => { console.error('study-pdf:', e); return []; }));   // vocabulary, grammar and articles
    items.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));   // newest first
    if (mode === 'part') { const place = (x) => (x.isNew ? 0 : 10) + 3 - (x.premium ? PLAN_ORDER[x.plan] || 1 : 0); items.sort((a, b) => place(a) - place(b)); }   // Part practice: the new tests, then the others; in both Ultra, Max, Standard, Free
    return send(res, 200, { items }, { 'Cache-Control': 'no-store, private' });
  }
  if (p.startsWith('/api/pdf/reading/')) return require('./reading-pdf').route(req, res, p, pdfCtx(), url);   // the PDF of a Reading test, with the plan of the test
  if (p.startsWith('/api/pdf/study/')) return require('./study-pdf').route(req, res, p, pdfCtx(), url);   // vocabulary, grammar, article
  let mm = p.match(/^\/api\/materials\/([^/]+)(\/grade|\/sample)?$/);
  if (mm) {
    const m = await store.getMaterial(decodeURIComponent(mm[1]));
    const u = await currentUser(req);
    if (!m || (m.published === false && !isAdmin(u))) throw new HttpError(404, 'Test not found.');
    const rule = materialRule(m, await accessRules());
    if (!allowsLevel(rule, userLevel(u))) {
      const what = m.type === 'article' ? 'article' : 'test'; const plan = ({ standard: 'Standard', max: 'Max', ultra: 'Ultra' })[rule.plan] || 'Premium';
      throw new HttpError(u ? 403 : 401, u ? `This ${what} is for ${plan} members.` : `Please sign in to open this ${what}.`);
    }
    const d = m.data || {};
    if (method === 'GET' && !mm[2]) {
      if (m.type === 'vocab') {   // cards are only handed to people who may see them, never cached, and not to scrapers
        rateLimit('vocab:' + (u ? u.id : clientIp(req)), 240, 60 * 60000);
        return send(res, 200, { item: publicMaterial(m, true), signedIn: !!u }, { 'Cache-Control': 'no-store, private', 'X-Robots-Tag': 'noindex' });
      }
      const item = publicMaterial(m, true);
      if (m.type === 'listening' && d.audioUrl) { const a = await audioFrom(d.audioUrl); item.data = { ...item.data, audioUrl: a.src, ...(a.spare ? { audioSpare: a.spare } : {}) }; }   // a copy in UzCloud: a link that works for some hours
      return send(res, 200, { item, signedIn: !!u });
    }
    if (method === 'GET' && mm[2] === '/sample') {
      return send(res, 200, { samples: (d.tasks || d.parts || []).map((t) => ({ id: t.id, sample: t.sample || '' })) });
    }
    if (method === 'POST' && mm[2] === '/grade') {
      if (m.type !== 'reading' && m.type !== 'listening') throw new HttpError(400, 'This content is not auto-graded.');
      rateLimit('grade:' + (u ? u.id : clientIp(req)), 200, 60 * 60000);
      const b = await readJson(req); const given = b.answers && typeof b.answers === 'object' ? b.answers : {};
      const qs = d.questions || []; if (!qs.length) throw new HttpError(400, 'This test has no questions yet.');
      const details = qs.map((q) => ({ id: q.id, correct: isCorrect(q, given[q.id]), given: cut(given[q.id], 300), answer: q.answer, explanation: q.explanation || '' }));
      const correct = details.filter((x) => x.correct).length; const band = bandFor(m.type, correct, qs.length);
      let saved = false;
      if (u) {
        try {
          await store.insertResult({ id: newId(), userId: u.id, testKey: '/test/' + m.id, section: m.type === 'listening' ? 'Listening' : 'Reading', bucket: 'Practice', pageLabel: cut(m.title, 120),
            scoreCorrect: correct, scoreTotal: qs.length, band, durationSec: Math.max(0, Math.min(86400, Math.floor(Number(b.durationSec) || 0))), createdAt: new Date().toISOString() });
          saved = true;
        } catch (e) { /* the score is still shown */ }
      }
      return send(res, 200, { correct, total: qs.length, band, details, saved, transcript: d.transcript || '' });
    }
    throw new HttpError(405, 'Method not allowed.');
  }

  /* ---- Predictions (predictions.js): the published collections; questions and links only with the plan ---- */
  if (p === '/api/predictions' || p.startsWith('/api/predictions/')) return require('./predictions').route(req, res, p, method, predCtx());
  if (p === '/api/sidebar') return require('./sidebar').route(req, res, p, method, predCtx());   // the menu of every page, managed in Admin -> Sidebar
  // Videos, Books, Grammar, Music (panels.js; locked items come without their video / file / text) and the link rules of every page
  if (p.startsWith('/api/panels/grammar')) await seedBuiltinTests();   // the built-in lessons are added once
  if (p === '/api/news' || p.startsWith('/api/news/')) { await seedBuiltinTests(); return require('./news-feed').route(req, res, p, method, predCtx({ accessRules, materialRule, allowsLevel })); }   // News & Updates
  if (p === '/api/links' || p.startsWith('/api/panels/')) return require('./panels').route(req, res, p, method, predCtx());
  if (p === '/api/ebooks' || p.startsWith('/api/ebooks/')) return ebooks().route(req, res, p, method, teachCtx());   // the e-books of the Books page: units, exercises checked here, progress
  if (p.startsWith('/api/teacher/')) return teachers().teacherRoute(req, res, p, method, url, teachCtx());           // the teacher's panel (/teacher)
  if (p === '/api/class' || p.startsWith('/api/class/')) return teachers().classRoute(req, res, p, method, teachCtx()); // a student joins a class (/join)
  if (p === '/api/client-errors' && method === 'POST') return require('./site-watch').clientError(req, res, guardCtx(req));   // errors in visitors' browsers (assets/js/loading.js) -> Site Guard
  if (p === '/api/cron/site-watch' && (method === 'GET' || method === 'POST')) return require('./site-watch').cron(req, res, url, guardCtx(req));   // Vercel cron / an outside pinger (CRON_SECRET)

  /* ---- Full Mock Tests (mock-tests.js): the cards, starting / resuming / finishing an attempt ---- */
  if (p === '/api/mocks' || p.startsWith('/api/mocks/') || p.startsWith('/api/mock/')) return require('./mock-tests').route(req, res, p, method, url, mockCtx());

  /* ---- live quiz games (quiz-game.js): joining with a PIN, the player's screen, answers (no account needed) ---- */
  if (p.startsWith('/api/game/')) return require('./quiz-game').route(req, res, p, method, url, gameCtx());

  /* ---- the AI check of Writing and Speaking (ai-examiner.js): any signed-in student, within the checks of the plan ---- */
  if (p.startsWith('/api/ai/')) return require('./ai-examiner').route(req, res, p, method, url, { store, currentUser, isAdmin, userLevel, materialRule, accessRules, allowsLevel, send, readJson, readBody, rateLimit, HttpError, UPLOAD_DIR, aiStore: aiStore(),
    mockWritingTask: (u, token, which) => require('./mock-tests').writingTask(mockCtx(), u, token, which) });

  /* ---- admin ---- */
  if (p.startsWith('/api/admin/')) {
    const admin = await requireAdmin(req);
    rateLimit('admin:' + admin.id, 600, 60000);
    // AI Test Generator (ai-generator.js): admins only, like everything here; it never saves or publishes anything itself
    if (p.startsWith('/api/admin/ai/')) return require('./ai-generator').route(req, res, p, method, { admin, send, readJson, audit, rateLimit, HttpError, UPLOAD_DIR, SUPABASE_URL, MEDIA_BUCKET, IS_VERCEL, USE_SUPABASE, AUDIO_EXT, PDF_EXT });
    if (p === '/api/admin/file-store' || p.startsWith('/api/admin/file-store/')) return require('./file-store').adminRoute(req, res, p, method, fileCtx({ admin }));   // UzCloud files
    if (p === '/api/admin/mocks' || p.startsWith('/api/admin/mocks/')) return require('./mock-tests').adminRoute(req, res, p, method, url, mockCtx({ admin }));
    if (p === '/api/admin/games' || p.startsWith('/api/admin/games/')) return require('./quiz-game').adminRoute(req, res, p, method, url, gameCtx({ admin }));
    if (p === '/api/admin/predictions' || p.startsWith('/api/admin/predictions/')) return require('./predictions').adminRoute(req, res, p, method, predCtx({ admin }));
    if (p === '/api/admin/sidebar' || p.startsWith('/api/admin/sidebar/')) return require('./sidebar').adminRoute(req, res, p, method, predCtx({ admin }));
    if (p === '/api/admin/links' || p.startsWith('/api/admin/panels/')) return require('./panels').adminRoute(req, res, p, method, predCtx({ admin }));
    if (p === '/api/admin/ebooks' || p.startsWith('/api/admin/ebooks/')) return ebooks().adminRoute(req, res, p, method, teachCtx({ admin }));
    if (p === '/api/admin/teachers' || p.startsWith('/api/admin/teachers/')) return teachers().adminRoute(req, res, p, method, url, teachCtx({ admin }));
    if (method === 'GET' && p === '/api/admin/orders') return send(res, 200, { orders: await store.listOrders({ status: url.searchParams.get('status') || '', limit: 300 }) });
    let am = p.match(/^\/api\/admin\/orders\/([^/]+)\/(approve|reject)$/);
    if (am && method === 'POST') {
      const o = await store.findOrder(decodeURIComponent(am[1])); if (!o) throw new HttpError(404, 'Order not found.');
      if (o.status !== 'pending') throw new HttpError(400, 'This order is already ' + o.status + '.');
      if (await payme().busy(o.id, paymeCtx())) throw new HttpError(409, 'The student is paying this order in Payme right now: it is confirmed automatically when the payment completes.');
      if (am[2] === 'approve') {
        const u = await store.findUserById(o.userId); if (!u) throw new HttpError(404, 'The buyer account no longer exists.');
        const updatedUser = await grantPremium(u, o.planName, o.months * 30);
        const order = await store.updateOrder(o.id, { status: 'paid', paidAt: new Date().toISOString() });
        await audit(admin, 'order.approve', o.ref, { user: u.email, plan: o.planName, months: o.months });
        return send(res, 200, { order, user: publicUser(updatedUser) });
      }
      const order = await store.updateOrder(o.id, { status: 'rejected' });
      await audit(admin, 'order.reject', o.ref, { user: o.userEmail });
      return send(res, 200, { order });
    }
    if (method === 'GET' && p === '/api/admin/pricing') return send(res, 200, { pricing: await getPricing(), defaults: defaultPricing() }, { 'Cache-Control': 'no-store' });
    if (method === 'POST' && p === '/api/admin/pricing') {
      const b = await readJson(req, 64 * 1024);
      if (b && b.reset) { await store.setSetting('pricing-config', null); await audit(admin, 'pricing.reset', 'pricing'); return send(res, 200, { pricing: await getPricing() }); }
      const cfg = normalizePricing(b && (b.pricing || b));
      if (!cfg.plans.some((x) => x.active)) throw new HttpError(400, 'Keep at least one plan switched on, with a price for at least one duration.');
      await store.setSetting('pricing-config', { ...cfg, updatedAt: new Date().toISOString() });
      await audit(admin, 'pricing.save', 'pricing', { months: cfg.months, plans: cfg.plans.map((x) => x.id + ':' + (x.active ? 'on' : 'off') + ':' + x.testsLimit),
        promos: cfg.promos.map((x) => `${x.code}:${x.percent}%${x.active ? '' : ':off'}${x.banner ? ':strip' : ''}`) });
      return send(res, 200, { pricing: cfg });
    }
    if (method === 'GET' && p === '/api/admin/branding') return send(res, 200, { branding: await getBranding() }, { 'Cache-Control': 'no-store' });
    if (method === 'POST' && p === '/api/admin/branding') {
      const b = cleanBranding(await readJson(req, 16 * 1024));
      await store.setSetting('branding', { ...b, updatedAt: new Date().toISOString() });
      await audit(admin, 'branding.save', 'logo', { logo: !!b.logoUrl, icon: !!b.iconUrl });
      return send(res, 200, { branding: await getBranding() });
    }
    if (method === 'GET' && p === '/api/admin/design') return send(res, 200, { design: await getDesign() }, { 'Cache-Control': 'no-store' });
    if (method === 'POST' && p === '/api/admin/design') {
      const d = cleanDesign(await readJson(req, 64 * 1024));
      await store.setSetting('design', { ...d, updatedAt: new Date().toISOString() });
      const acc = Object.fromEntries([...Object.entries(d.builtins), ...d.themes.map((t) => [t.id, t])].map(([id, r]) => [id, r.access === 'locked' ? r.plan : r.access]));
      await audit(admin, 'design.save', 'design', { default: d.default, effect: d.defaultEffect, themes: d.themes.length, accents: d.accents.length, access: acc, holiday: d.holiday.on });
      return send(res, 200, { design: await getDesign() });
    }
    const uiAdmin = uiKind(p, /^\/api\/admin\/(reading|listening)-ui$/);
    if (method === 'GET' && uiAdmin) return send(res, 200, { config: await getTestUi(uiAdmin, true) }, { 'Cache-Control': 'no-store' });
    if (method === 'POST' && uiAdmin) {
      const cfg = cleanTestUiConfig(uiAdmin, await readJson(req, 64 * 1024));
      await store.setSetting(uiAdmin + '-ui', { ...cfg, updatedAt: new Date().toISOString() });
      await audit(admin, uiAdmin + '-ui.save', cfg.default, { choice: cfg.choice, pages: Object.keys(cfg.pages).length });
      return send(res, 200, { config: await getTestUi(uiAdmin, true) });
    }
    if (method === 'GET' && p === '/api/admin/site-check') {   // Website check (site-check.js): read only
      const report = await runSiteCheck(url.searchParams.get('fresh') === '1');
      return send(res, 200, report, { 'Cache-Control': 'no-store' });
    }
    if (p === '/api/admin/guard' || p.startsWith('/api/admin/guard/')) return require('./site-watch').adminRoute(req, res, p, method, guardCtx(req, { admin }));   // Site Guard (site-watch.js)
    if (method === 'GET' && p === '/api/admin/audit') return send(res, 200, { entries: await store.listAudit(Math.min(500, Number(url.searchParams.get('limit')) || 100)) });
    if (method === 'GET' && p === '/api/admin/users') {
      const [users, results] = await Promise.all([store.listUsers(), store.listAllResults()]);
      const st = resultStats(results);
      return send(res, 200, { users: users.map((u) => adminUser(u, st.get(u.id))), me: admin.id });
    }
    if (method === 'GET' && p === '/api/admin/users.csv') {
      const [users, results] = await Promise.all([store.listUsers(), store.listAllResults()]);
      const st = resultStats(results);
      const head = ['name', 'email', 'verified', 'plan', 'premium', 'premium_until', 'role', 'blocked', 'tests_taken', 'avg_band', 'last_login', 'joined'];
      const rows = users.map((u) => { const a = adminUser(u, st.get(u.id)); return [a.name, a.email, a.emailVerified ? 'yes' : 'no', a.plan, a.premiumActive ? 'yes' : 'no', a.premiumExpiresAt || '', a.role, a.blocked ? 'yes' : 'no', a.testsCount, a.avgBand ?? '', a.lastLoginAt || '', a.createdAt || '']; });
      await audit(admin, 'users.export', String(users.length));
      return send(res, 200, '\uFEFF' + [head, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n'),
        { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="ieltsx-users-${dayKey(Date.now())}.csv"` });
    }
    if (method === 'GET' && p === '/api/admin/results') {
      const sec = url.searchParams.get('section') || '';
      const [users, results] = await Promise.all([store.listUsers(), store.listAllResults(2000)]);
      const names = new Map(users.map((u) => [u.id, u]));
      const list = results.filter((r) => !sec || r.section === sec).slice(0, Math.min(300, Number(url.searchParams.get('limit')) || 100))
        .map((r) => ({ ...r, userName: (names.get(r.userId) || {}).name || 'Deleted user', userEmail: (names.get(r.userId) || {}).email || '' }));
      return send(res, 200, { results: list });
    }
    if (method === 'GET' && p === '/api/admin/stats') {
      const [users, results, orders] = await Promise.all([store.listUsers(), store.listAllResults(), store.listOrders({ limit: 5000 })]);
      const now = Date.now(), day = 86400000;
      const members = users.filter((u) => !isAdmin(u));
      const premium = members.filter(isPremium).length;
      const expiring = members.filter((u) => isPremium(u) && u.premiumExpiresAt && new Date(u.premiumExpiresAt).getTime() - now < 7 * day).length;
      const paid = orders.filter((o) => o.status === 'paid');
      const sum = (list) => list.reduce((a, o) => { a[o.currency || 'UZS'] = (a[o.currency || 'UZS'] || 0) + Number(o.amount || 0); return a; }, {});
      const days = lastDays(14);
      const count = (list, key) => days.map((d) => list.filter((x) => dayKey(x[key]) === d).length);
      const bySection = {}; let bandSum = 0;
      for (const r of results) { bySection[r.section] = (bySection[r.section] || 0) + 1; bandSum += Number(r.band) || 0; }
      return send(res, 200, { users: users.length, admins: users.filter(isAdmin).length, premium, free: members.length - premium,
        reading: (await store.listMaterials('reading')).length, listening: (await store.listMaterials('listening')).length,
        pendingOrders: orders.filter((o) => o.status === 'pending').length,
        newUsers7: users.filter((u) => now - new Date(u.createdAt).getTime() < 7 * day).length,
        newUsers30: users.filter((u) => now - new Date(u.createdAt).getTime() < 30 * day).length,
        verified: users.filter((u) => u.emailVerified).length, blocked: users.filter((u) => u.blocked).length, expiringSoon: expiring,
        testsTotal: results.length, tests7: results.filter((r) => now - new Date(r.createdAt).getTime() < 7 * day).length,
        avgBand: results.length ? Math.round((bandSum / results.length) * 10) / 10 : null, bySection,
        revenue: sum(paid), revenue30: sum(paid.filter((o) => now - new Date(o.paidAt || o.createdAt).getTime() < 30 * day)),
        chart: { days, signups: count(users, 'createdAt'), tests: count(results, 'createdAt') } });
    }
    let dm = p.match(/^\/api\/admin\/users\/([^/]+)$/);
    if (dm && method === 'GET') {
      const u = await store.findUserById(decodeURIComponent(dm[1])); if (!u) throw new HttpError(404, 'User not found.');
      const results = await store.listResults(u.id, 1000);
      // the AI checks: only the bands and criteria (the student's own texts and the feedback stay with the student)
      const [orders, aiReports, mocks] = await Promise.all([store.listOrders({ userId: u.id, limit: 50 }), aiStore().list(u.id, { limit: 20 }).catch(() => []),
        require('./mock-tests').readAttempts(mockCtx(), u).catch(() => ({ items: [] }))]);
      // the mock attempts: the bands, the integrity log count and the marking flags (never which papers they had)
      const mockAttempts = mocks.items.slice(0, 20).map(({ id, title, mode, startedAt, finishedAt, L, R, overall, viol, flags }) => ({ id, title, mode, startedAt, finishedAt, L, R, overall, viol, flags }));
      return send(res, 200, { user: adminUser(u, resultStats(results).get(u.id)), results: results.slice(0, 100), orders, mockAttempts, aiReports: aiReports.map(({ id, section, title, band, criteria, words, createdAt }) => ({ id, section, title, band, criteria, words, createdAt })) });
    }
    dm = p.match(/^\/api\/admin\/users\/([^/]+)\/(block|note|logout-all)$/);
    if (dm && method === 'POST') {
      const u = await store.findUserById(decodeURIComponent(dm[1])); if (!u) throw new HttpError(404, 'User not found.');
      const b = await readJson(req);
      if (dm[2] === 'note') {
        const note = String(b.note || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, 500);
        await audit(admin, 'user.note', u.email);
        return send(res, 200, { user: adminUser(await store.updateUser(u.id, { note })) });
      }
      if (u.id === admin.id) throw new HttpError(400, 'You cannot do this to your own account.');
      if (isAdmin(u)) throw new HttpError(400, 'Remove the admin role first.');
      if (dm[2] === 'logout-all') {
        await audit(admin, 'user.logout_all', u.email);
        return send(res, 200, { user: adminUser(await store.updateUser(u.id, { sessionEpoch: (Number(u.sessionEpoch) || 0) + 1 })) });
      }
      const blocked = !!b.blocked; const reason = cleanName(b.reason).slice(0, 200);
      await audit(admin, blocked ? 'user.block' : 'user.unblock', u.email, reason ? { reason } : undefined);
      return send(res, 200, { user: adminUser(await store.updateUser(u.id, { blocked, blockedReason: blocked ? reason : '', sessionEpoch: (Number(u.sessionEpoch) || 0) + 1 })) });
    }
    let m = p.match(/^\/api\/admin\/users\/([^/]+)\/premium$/);
    if (m && method === 'POST') {
      const u = await store.findUserById(decodeURIComponent(m[1])); if (!u) throw new HttpError(404, 'User not found.');
      const b = await readJson(req); const days = Math.max(0, Math.min(3650, Math.floor(Number(b.days) || 0)));
      const plan = cleanName(b.plan) || 'Premium';
      // default: an active plan is extended (never shortened); {mode:'set'} restarts the clock from today
      const cur = isPremium(u) && !isAdmin(u) ? (u.premiumExpiresAt ? new Date(u.premiumExpiresAt).getTime() : Infinity) : 0;
      const keepLifetime = days > 0 && b.mode !== 'set' && cur === Infinity;
      const from = b.mode === 'set' ? Date.now() : Math.max(Date.now(), cur === Infinity ? 0 : cur);
      const updated = await store.updateUser(u.id, { premiumActive: true, plan, premiumExpiresAt: days > 0 && !keepLifetime ? new Date(from + days * 86400000).toISOString() : null });
      await audit(admin, 'premium.grant', u.email, { plan, days, mode: b.mode === 'set' ? 'set' : 'extend' });
      return send(res, 200, { user: adminUser(updated) });
    }
    if (m && method === 'DELETE') {
      const u = await store.findUserById(decodeURIComponent(m[1])); if (!u) throw new HttpError(404, 'User not found.');
      if (isAdmin(u)) throw new HttpError(400, 'Admins always have full access.');
      await audit(admin, 'premium.revoke', u.email);
      return send(res, 200, { user: adminUser(await store.updateUser(u.id, { premiumActive: false, plan: 'Free', premiumExpiresAt: null })) });
    }
    // a new password chosen by an admin (no e-mail service: "Forgot password" cannot send a link, so support does it here).
    // The person is signed out on every device (the session version follows the password).
    m = p.match(/^\/api\/admin\/users\/([^/]+)\/password$/);
    if (m && method === 'POST') {
      const u = await store.findUserById(decodeURIComponent(m[1])); if (!u) throw new HttpError(404, 'User not found.');
      if (u.id === admin.id) throw new HttpError(400, 'Change your own password on your Account page.');
      if (isAdmin(u)) throw new HttpError(400, 'Remove the admin role first: another admin sets their own password.');
      rateLimit('admin-pwd:' + admin.id, 20, 60 * 60000);
      const next = String((await readJson(req)).password || '');
      checkPassword(next, u.email, u.name);
      const hp = hashPassword(next);
      const updated = await store.updateUser(u.id, { passwordHash: hp.hash, passwordSalt: hp.salt });
      attempts.delete('loginfail:' + normEmail(u.email));
      await audit(admin, 'user.password', u.email);
      return send(res, 200, { user: adminUser(updated) });
    }
    m = p.match(/^\/api\/admin\/users\/([^/]+)\/role$/);
    if (m && method === 'POST') {
      const u = await store.findUserById(decodeURIComponent(m[1])); if (!u) throw new HttpError(404, 'User not found.');
      const role = (await readJson(req)).role === 'admin' ? 'admin' : 'user';
      if (role === 'user') {
        if (u.id === admin.id) throw new HttpError(400, 'You cannot remove your own admin role.');
        if (ADMIN_EMAILS.has(normEmail(u.email))) throw new HttpError(400, 'This account is listed in ADMIN_EMAILS. Remove it there first.');
        const admins = (await store.listUsers()).filter(isAdmin);
        if (admins.length <= 1) throw new HttpError(400, 'There must be at least one admin.');
      }
      const patch = role === 'admin' ? { role: 'admin', plan: 'Admin', premiumActive: true, premiumExpiresAt: null } : { role: 'user', plan: 'Free', premiumActive: false, premiumExpiresAt: null };
      await audit(admin, 'role.' + role, u.email);
      return send(res, 200, { user: publicUser(await store.updateUser(u.id, patch)) });
    }
    m = p.match(/^\/api\/admin\/users\/([^/]+)$/);
    if (m && method === 'DELETE') {
      const u = await store.findUserById(decodeURIComponent(m[1])); if (!u) throw new HttpError(404, 'User not found.');
      if (u.id === admin.id) throw new HttpError(400, 'You cannot delete your own account here.');
      await store.deleteResultsByUser(u.id);
      await aiStore().removeByUser(u.id).catch(() => null);   // the saved AI checks go with the account
      await teachers().forgetUser(teachCtx(), u.id).catch(() => null);   // out of their class, their own class and e-book progress go
      await store.deleteSetting('reading-ui:' + u.id).catch(() => null); await store.deleteSetting('listening-ui:' + u.id).catch(() => null);
      await store.deleteUser(u.id);
      await audit(admin, 'user.delete', u.email);
      return send(res, 200, { ok: true });
    }
    if (method === 'GET' && p === '/api/admin/packs') return send(res, 200, { packs: await getAdminPacks(true) }, { 'Cache-Control': 'no-store' });
    if (method === 'POST' && p === '/api/admin/packs') {
      const all = await getAdminPacks(true); const pk = cleanPack(await readJson(req, 64 * 1024));
      if (all.some((x) => x.skill === pk.skill && x.slug === pk.slug)) throw new HttpError(409, 'A pack with this name already exists.');
      all.push(pk); await savePacks(all); await audit(admin, 'pack.add', pk.title, { skill: pk.skill });
      return send(res, 201, { pack: pk });
    }
    m = p.match(/^\/api\/admin\/packs\/([^/]+)$/);
    if (m && (method === 'PATCH' || method === 'DELETE')) {
      const all = await getAdminPacks(true); const id = decodeURIComponent(m[1]); const idx = all.findIndex((x) => x.id === id); if (idx < 0) throw new HttpError(404, 'Pack not found.');
      if (method === 'DELETE') { const [gone] = all.splice(idx, 1); await savePacks(all); await audit(admin, 'pack.delete', gone.title); return send(res, 200, { ok: true }); }
      const pk = cleanPack(await readJson(req, 64 * 1024), all[idx]);
      if (all.some((x, i) => i !== idx && x.skill === pk.skill && x.slug === pk.slug)) throw new HttpError(409, 'A pack with this name already exists.');
      all[idx] = pk; await savePacks(all); await audit(admin, 'pack.edit', pk.title); return send(res, 200, { pack: pk });
    }
    if (method === 'GET' && p === '/api/admin/access') return send(res, 200, await adminAccessView(), { 'Cache-Control': 'no-store' });
    if (method === 'POST' && p === '/api/admin/access') {
      const b = await readJson(req, 512 * 1024);
      const list = Array.isArray(b.changes) ? b.changes : [];
      if (!list.length) throw new HttpError(400, 'Nothing to change.');
      if (list.length > 800) throw new HttpError(400, 'Too many changes at once (800 max).');
      const rules = { ...(await accessRules(true)) }; const matIds = [];
      for (const c of list) {
        const key = String(c && c.key || '');
        if (!KEY_RE.test(key)) throw new HttpError(400, 'Unknown item: ' + cut(key, 60));
        const mode = String(c.mode || '');
        if (mode !== 'default' && !ruleFromMode(mode)) throw new HttpError(400, 'Mode must be default, free, standard or max.');
        if (mode === 'default') delete rules[key]; else rules[key] = ruleFromMode(mode);
        if (key.startsWith('mat:') && mode !== 'default') matIds.push([key.slice(4), mode !== 'free']);
      }
      await store.setSetting('access-rules', { rules: cleanRules(rules), updatedAt: new Date().toISOString() });
      rulesCache = { t: 0, v: {} };
      for (const [id, locked] of matIds) { try { await store.updateMaterial(id, { premium: locked, updatedAt: new Date().toISOString() }); } catch (e) { /* the rule still applies */ } }   // keeps the old Free / Premium flag in step
      await audit(admin, 'access.set', list.length === 1 ? list[0].key : list.length + ' items', { mode: list.length === 1 ? list[0].mode : 'bulk' });
      return send(res, 200, { ok: true, ...(await adminAccessView()) });
    }
    if (method === 'GET' && p === '/api/admin/materials') return send(res, 200, { items: (await store.listMaterials(url.searchParams.get('type') || '')).map(lightTest) });   // a linked test without the text, which is in the list already
    if (method === 'POST' && p === '/api/admin/materials') {
      const b = await readJson(req, 2 * 1024 * 1024); const type = MATERIAL_TYPES.includes(b.type) ? b.type : 'reading';
      const title = cleanTitle(b.title); if (!title) throw new HttpError(400, 'Title is required.');
      const now = new Date().toISOString(); const clean0 = cleanMaterialData(type, b.data);
      checkPreTest(type, b.pack, clean0);
      const item = await store.insertMaterial({ id: newId(), type, title, pack: materialPack(b.pack), description: cut(b.description, 2000), content: '', premium: !!b.premium,
        published: b.published !== false, data: await keepReadingNo(type, clean0, null), createdAt: now, updatedAt: now });
      await audit(admin, 'material.add', title, { type });
      return send(res, 201, { item });
    }
    m = p.match(/^\/api\/admin\/materials\/([^/]+)$/);
    if (m && method === 'GET') {
      const item = await store.getMaterial(decodeURIComponent(m[1])); if (!item) throw new HttpError(404, 'Material not found.');
      return send(res, 200, { item });
    }
    if (m && method === 'PATCH') {
      const id = decodeURIComponent(m[1]); const cur = await store.getMaterial(id); if (!cur) throw new HttpError(404, 'Material not found.');
      const b = await readJson(req, 2 * 1024 * 1024); const patch = { updatedAt: new Date().toISOString() };
      if (b.title !== undefined) { patch.title = cleanTitle(b.title); if (!patch.title) throw new HttpError(400, 'Title is required.'); }
      if (b.pack !== undefined) patch.pack = materialPack(b.pack);
      if (b.data !== undefined || b.pack !== undefined) checkPreTest(cur.type, b.pack !== undefined ? b.pack : cur.pack, b.data !== undefined ? cleanMaterialData(cur.type, b.data) : cur.data);
      if (b.description !== undefined) patch.description = cut(b.description, 2000);
      if (b.premium !== undefined) { patch.premium = !!b.premium; try { const r0 = { ...(await accessRules(true)) }; if (r0['mat:' + id]) { delete r0['mat:' + id]; await store.setSetting('access-rules', { rules: cleanRules(r0), updatedAt: new Date().toISOString() }); rulesCache = { t: 0, v: {} }; } } catch (e) { /* the flag still applies */ } }
      if (b.published !== undefined) patch.published = !!b.published;
      if (b.data !== undefined) patch.data = await keepReadingNo(cur.type, cleanMaterialData(cur.type, b.data), cur);
      else if (b.ui !== undefined && (cur.type === 'reading' || cur.type === 'listening')) patch.data = { ...(isLinked(cur) ? linkedSet(cur.type).stored(cur.data) : cur.data || {}), ui: cleanTestUi(b.ui) };   // only the look (the cards of the Reading lists)
      if (patch.data && materialMode(cur) !== materialMode({ data: patch.data })) await settleLinks(cur.type, id);
      const item = await store.updateMaterial(id, patch); if (!item) throw new HttpError(404, 'Material not found.');
      await audit(admin, 'material.edit', item.title, b.premium !== undefined ? { premium: patch.premium } : undefined);
      return send(res, 200, { item });
    }
    if (m && method === 'DELETE') { const cur = (await store.materialsByIds([decodeURIComponent(m[1])]))[0]; if (cur) await settleLinks(cur.type, cur.id); await store.deleteMaterial(decodeURIComponent(m[1])); await audit(admin, 'material.delete', decodeURIComponent(m[1])); return send(res, 200, { ok: true }); }
    if (method === 'POST' && p === '/api/admin/upload-url') {            // big files go straight to Supabase Storage (Vercel has no disk)
      const b = await readJson(req); const ext = path.extname(String(b.filename || '')).toLowerCase();
      const kind = AUDIO_EXT.includes(ext) ? 'audio' : IMAGE_EXT.includes(ext) ? 'images' : PDF_EXT.includes(ext) ? 'pdf' : '';
      if (!kind) throw new HttpError(400, `Allowed files: ${[...AUDIO_EXT, ...IMAGE_EXT, ...PDF_EXT].join(', ')}`);
      if (!USE_SUPABASE) return send(res, 200, { local: true });
      await ensureBucket();
      const safe = path.basename(String(b.filename)).replace(/[^a-zA-Z0-9._-]/g, '_').slice(-80);
      const key = `${kind}/${Date.now()}-${safe}`;
      const r = await fetch(`${SUPABASE_URL}/storage/v1/object/upload/sign/${MEDIA_BUCKET}/${key}`, { method: 'POST',
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json' }, body: '{}' }).catch(() => null);
      const j = r ? await r.json().catch(() => ({})) : {};
      if (!r || !r.ok || !j.url) throw new HttpError(503, 'Could not prepare the upload: ' + cut(j.message || j.error || 'Supabase Storage error', 140));
      await audit(admin, 'upload', key, { kind });
      return send(res, 200, { local: false, kind, uploadUrl: `${SUPABASE_URL}/storage/v1${j.url}`, publicUrl: `${SUPABASE_URL}/storage/v1/object/public/${MEDIA_BUCKET}/${key}` });
    }
    if (method === 'POST' && p === '/api/admin/uploads' && IS_VERCEL) {   // Vercel has no disk: pictures are kept in the database (audio / PDF need Supabase Storage)
      const { file } = parseMultipart(await readBody(req, 4 * 1024 * 1024), req.headers['content-type']);
      if (!file) throw new HttpError(400, 'No file uploaded.');
      const ext = path.extname(file.filename).toLowerCase();
      if (!IMAGE_EXT.includes(ext)) throw new HttpError(501, 'Audio and PDF files go to Supabase Storage on Vercel: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. Or paste a link to the file instead.');
      if (file.data.length > 3 * 1024 * 1024) throw new HttpError(413, 'This picture is larger than 3 MB. Make it smaller (for example a JPG under 1 MB) and try again.');
      const mid = crypto.randomBytes(12).toString('base64url');
      await store.setSetting('media:' + mid, { mime: { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif' }[ext], b64: file.data.toString('base64'), name: cut(file.filename, 120), at: new Date().toISOString() });
      await audit(admin, 'upload', mid, { type: 'image-db' });
      return send(res, 201, { ok: true, type: 'images', filename: file.filename, url: '/api/media/' + mid });
    }
    if (method === 'POST' && p === '/api/admin/uploads') {
      if (IS_VERCEL) throw new HttpError(501, 'On Vercel files go to Supabase Storage: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (the panel then uploads directly).');
      const { fields, file } = parseMultipart(await readBody(req, MAX_UPLOAD_BYTES + 1024 * 1024), req.headers['content-type']);
      if (!file) throw new HttpError(400, 'No file uploaded.');
      const type = UPLOAD_TYPES[fields.type] ? fields.type : 'reading';
      const ext = path.extname(file.filename).toLowerCase();
      if (!UPLOAD_TYPES[type].includes(ext)) throw new HttpError(400, `Allowed ${type} files: ${UPLOAD_TYPES[type].join(', ')}`);
      if (file.data.length > MAX_UPLOAD_BYTES) throw new HttpError(413, 'File is too large (50 MB max).');
      const safe = path.basename(file.filename).replace(/[^a-zA-Z0-9._-]/g, '_');
      const folder = AUDIO_EXT.includes(ext) ? 'audio' : IMAGE_EXT.includes(ext) ? 'images' : PDF_EXT.includes(ext) ? 'pdf' : type;
      const dir = path.join(UPLOAD_DIR, folder); fs.mkdirSync(dir, { recursive: true });
      const stored = Date.now() + '-' + safe; fs.writeFileSync(path.join(dir, stored), file.data);
      await audit(admin, 'upload', stored, { type: folder });
      return send(res, 201, { ok: true, type: folder, filename: stored, originalName: file.filename, url: '/uploads/' + folder + '/' + encodeURIComponent(stored) });
    }
  }
  throw new HttpError(404, 'API endpoint not found.');
}

/* ───────────────────────── static files ───────────────────────── */
const MIME = {
  '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon', '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg', '.mp4': 'video/mp4', '.webm': 'video/webm', '.pdf': 'application/pdf',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.txt': 'text/plain; charset=utf-8', '.map': 'application/json'
};
// never served: server code, data, docs, secrets, config
const BLOCKED_DIRS = new Set(['node_modules', 'data', 'api', 'scripts', 'reading-src', 'listening-src', 'speaking-src', 'writing-src', 'news-src', 'design-src', '.git', '.vscode', '.github']);   // reading-src, listening-src, writing-src: test sources with their answers; design-src: sent by /api/design/fx/ to who may use it
const BLOCKED_FILES = new Set(['server.js', 'reading-pdf.js', 'study-pdf.js', 'package.json', 'package-lock.json', 'vercel.json', 'supabase-schema.sql', '.env', '.env.example',
  // server-only modules (required by server.js, never loaded by a page): the AI prompts and routing stay private
  'ai-provider.js', 'ai-generator.js', 'ai-examiner.js', 'ai-store.js', 'mock-tests.js', 'reading-router.js', 'test-links.js', 'listening-router.js', 'reading-exam.js', 'listening-exam.js', 'middleware.js', 'site-check.js', 'quiz-game.js', 'predictions.js', 'sidebar.js', 'site-watch.js', 'file-store.js', 'payme.js', 'panels.js', 'news-feed.js', 'teachers.js', 'ebooks.js', 'ebooks-sample.js', 'ebooks-collocations.js', 'ebooks-course.js', 'ebooks-workbook.js', 'ebook-doc.js']);
function isBlocked(rel) {
  const parts = rel.split('/').filter(Boolean).map((s) => s.toLowerCase());
  if (!parts.length) return false;
  if (parts.some((s) => (s.startsWith('.') && s !== '.well-known') || BLOCKED_DIRS.has(s))) return true;
  const name = parts[parts.length - 1];
  if (BLOCKED_FILES.has(name) || /^(readme|license|changelog)/.test(name) || /\.(md|sql|env|log|bak|sh)$/.test(name)) return true;
  return !MIME[path.extname(name)];
}
// old links that still exist in saved pages -> the real file
const ALIASES = {
  '/home': '/index.html', '/features': '/index.html', '/teachers': '/index.html', '/support': '/index.html',
  '/privacy-policy': '/privacy-policy.html', '/terms-of-service': '/terms-of-service.html', '/feedback': '/index.html', '/favicon.ico': '/assets/ieltsx-mark.png',
  '/login': '/login.html', '/account': '/account.html', '/pricing': '/Price.html', '/practice/mock': '/Mock tests.html',
  '/listening.html': '/practice/sections.html', '/reading.html': '/practice/passages.html', '/writing.html': '/practice/writing.html', '/speaking.html': '/practice/speaking.html',
  '/full-tests/reading.html': '/full/reading.html', '/full-tests/listening.html': '/full/listening.html',
  '/full-tests/writing.html': '/full/writing.html', '/full-tests/speaking.html': '/full/speaking.html',
  '/full reading.html': '/full/reading.html', '/full listening.html': '/full/listening.html',
  '/full writing.html': '/full/writing.html', '/full speaking.html': '/full/speaking.html',
  '/pdf materials.html': '/pdf-materials.html', '/materials.html': '/pdf-materials.html',
  // links that existed before the tests were numbered test-1, test-2, ... in listing order
  '/pessage6.html': '/pessages/test-3.html', '/pessage5.html': '/pessages/test-4.html', '/pessage4.html': '/pessages/test-5.html', '/pessage14.html': '/pessages/test-6.html',
  '/pessage16.html': '/pessages/test-7.html', '/pessage17.html': '/pessages/test-8.html', '/pessage18.html': '/pessages/test-9.html', '/pessage19.html': '/pessages/test-10.html',
  '/pessage20.html': '/pessages/test-11.html', '/pessage21.html': '/pessages/test-12.html', '/pessage22.html': '/pessages/test-13.html', '/pessage23.html': '/pessages/test-14.html',
  '/pessage24.html': '/pessages/test-15.html', '/pessage25.html': '/pessages/test-16.html',
  '/free/section-2/library-services': '/sections/test-2.html', '/free/section-3/recycling-discussion': '/sections/test-3.html', '/free/section-4/ancient-civilizations': '/sections/test-4.html',
  '/full_reading_test_8.html': '/full-tests/reading/test-1.html', '/full_reading_test_9.html': '/full-tests/reading/test-2.html', '/full_reading_test_11.html': '/full-tests/reading/test-3.html', '/full_reading_test_14.html': '/full-tests/reading/test-4.html',
  '/dark_chocolate_passage_2.html': '/pessages/test-19.html', '/growing_more_for_less_passsage_2.html': '/pessages/test-20.html', '/in_deep_water_p1_v3.html': '/pessages/test-21.html',
  '/admin': '/admin.html', '/admin-login.html': '/admin.html', '/admin/': '/admin/admin.html'
};
/* The addresses of the pages before they got their short names -> the new ones (vercel.json has the same list for the live site).
   A test page (/full-tests/reading/test-1) is not here: test-links.js sends it to /reading/?id=… */
function movedPage(pathname) {
  let p; try { p = decodeURIComponent(pathname); } catch (e) { return ''; }
  p = p.replace(/\.html$/i, '').replace(/\/index$/i, '').replace(/\/+$/, '').toLowerCase();
  const LIST = { reading: 'passages', passages: 'passages', pessages: 'passages', listening: 'sections', sections: 'sections', writing: 'writing', speaking: 'speaking' };
  let m = /^\/part\/practice\/([a-z]+)$/.exec(p); if (m) return LIST[m[1]] ? '/practice/' + LIST[m[1]] : '';
  m = /^\/practice\/(reading|listening|pessages)$/.exec(p); if (m) return '/practice/' + LIST[m[1]];
  m = /^\/study\/tools\/(performance|pdf materials|articles)$/.exec(p); if (m) return '/' + m[1].replace(' ', '-');
  m = /^\/full-tests\/(reading|listening|writing|speaking)(?:\/(?!test-)([a-z0-9][a-z0-9_-]*))?$/.exec(p); if (m) return '/full/' + m[1] + (m[2] ? '/' + m[2] : '');
  return '';
}
const aliasMap = new Map(Object.entries(ALIASES).map(([k, v]) => [k.toLowerCase(), v]));
for (const [k, v] of Object.entries(ALIASES)) { if (/\.html$/i.test(k)) { const bare = k.toLowerCase().replace(/\.html$/, ''); if (!aliasMap.has(bare) && !['/listening', '/reading', '/writing', '/speaking'].includes(bare)) aliasMap.set(bare, v); } }
// clean URLs: the address bar never shows ".html" (/Price instead of /Price.html, /study/Tools/Performance ...)
function cleanUrlPath(p) { return String(p).replace(/\/index\.html$/i, '/').replace(/\.html$/i, '').replace(/^$/, '/'); }
const encPath = (p) => p.split('/').map((seg) => encodeURIComponent(decodeURIComponent(seg))).join('/');

/* Speed: text files (pages, styles, scripts, data) are sent compressed — brotli or gzip, made once and kept in memory
   until the file changes — and the browser keeps pictures and fonts for a day instead of asking again on every page.
   Pages are always checked again (no-cache: a short 304 when unchanged). The styles and scripts a page loads get
   ?v=<time of the file> added to their address (versionedPage), so the browser keeps them for a year and loads them
   again only when the file really changed: moving to another page no longer asks the server about ~25 files. */
const zlib = require('zlib');
const COMPRESSIBLE = /^(text\/|application\/(javascript|json|xml|manifest\+json)|image\/svg\+xml)/;
const packed = new Map(); let packedBytes = 0;
function pack(key, raw, enc) {
  if (packed.has(key)) return packed.get(key);
  const body = enc === 'br' ? zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }) : zlib.gzipSync(raw, { level: 6 });
  if (packedBytes + body.length > 64 * 1024 * 1024) { packed.clear(); packedBytes = 0; }   // keep the memory bounded
  packed.set(key, body); packedBytes += body.length;
  return body;
}
function compressedBody(file, st, enc) {
  const key = enc + '|' + file + '|' + st.size + '|' + st.mtimeMs;
  return packed.has(key) ? packed.get(key) : pack(key, fs.readFileSync(file), enc);
}
const pages = new Map();   // page file -> { stamp, checked, refs: [[file, mtimeMs]], body: Buffer, tag }
const fileTime = (f) => { try { return fs.statSync(f).mtimeMs; } catch (e) { return -1; } };
function versionedPage(file, st) {
  const stamp = st.size + ':' + st.mtimeMs; const hit = pages.get(file);
  if (hit && hit.stamp === stamp) {
    if (Date.now() - hit.checked < 2000) return hit;                       // the files it loads were looked at a moment ago
    if (hit.refs.every(([f, t]) => fileTime(f) === t)) { hit.checked = Date.now(); return hit; }
  }
  const dir = path.dirname(file); const refs = [];
  const html = fs.readFileSync(file, 'utf8').replace(/<(script|link)\b[^>]*>/gi, (tag, name) => {
    if (/\btype\s*=\s*["']?module/i.test(tag)) return tag;                       // modules import each other by the plain address: keep one copy
    if (name.toLowerCase() === 'link' && !/\brel\s*=\s*["']?(stylesheet|preload|modulepreload)/i.test(tag)) return tag;
    return tag.replace(/(\s(?:src|href)\s*=\s*)(["'])([^"'?#\s]+\.(?:css|js))\2/i, (all, pre, q, url) => {
      if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) return all;                   // another site
      let f; try { f = url.startsWith('/') ? path.join(ROOT, decodeURIComponent(url)) : path.resolve(dir, decodeURIComponent(url)); } catch (e) { return all; }
      if (!f.startsWith(ROOT + path.sep)) return all;
      const t = fileTime(f); if (t < 0) return all;                               // missing here (the server finds another copy): leave it
      refs.push([f, t]);
      return pre + q + url + '?v=' + Math.floor(t).toString(36) + q;
    });
  });
  const body = Buffer.from(html);
  const tag = crypto.createHash('sha1').update(body).digest('base64url').slice(0, 12);
  const out = { stamp, checked: Date.now(), refs, body, tag };
  if (pages.size > 500) pages.clear();
  pages.set(file, out);
  return out;
}
function cacheFor(ext) {
  if (ext === '.html' || ext === '.json') return 'no-cache';
  if (ext === '.css' || ext === '.js' || ext === '.mjs') return 'no-cache';   // always the latest version after an update (a 304 when unchanged)
  return 'public, max-age=86400, stale-while-revalidate=604800';   // pictures, fonts, audio, PDFs
}
function serveFile(req, res, file, extraHeaders = {}) {
  const st = fs.statSync(file); const ext = path.extname(file).toLowerCase();
  if (ext === '.html') return servePage(req, res, file, st, extraHeaders);
  const etag = `W/"${st.size.toString(16)}-${Math.floor(st.mtimeMs).toString(16)}"`;
  const hashed = /-[A-Za-z0-9_-]{8}\.(js|css|png|avif)$/.test(file) && file.includes(path.sep + 'assets' + path.sep);
  const versioned = (ext === '.css' || ext === '.js') && /[?&]v=[0-9a-z]+(&|$)/.test(String(req.url || '').replace(/^[^?]*/, ''));
  const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream', ETag: etag, 'Last-Modified': st.mtime.toUTCString(), 'Accept-Ranges': 'bytes',
    'Cache-Control': hashed || versioned ? 'public, max-age=31536000, immutable' : cacheFor(ext), Vary: 'Accept-Encoding', ...SECURITY_HEADERS, ...extraHeaders };
  if (req.headers['if-none-match'] === etag) { res.writeHead(304, headers); return res.end(); }
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (range && (range[1] || range[2])) {
    let start = range[1] ? parseInt(range[1], 10) : st.size - parseInt(range[2], 10);
    let end = range[1] && range[2] ? parseInt(range[2], 10) : st.size - 1;
    start = Math.max(0, start); end = Math.min(end, st.size - 1);
    if (start > end || start >= st.size) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
    res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Content-Length': end - start + 1 });
    return req.method === 'HEAD' ? res.end() : fs.createReadStream(file, { start, end }).pipe(res);
  }
  const accept = String(req.headers['accept-encoding'] || '');
  const enc = st.size > 1024 && st.size < 20 * 1024 * 1024 && COMPRESSIBLE.test(headers['Content-Type']) ? (/\bbr\b/.test(accept) ? 'br' : /\bgzip\b/.test(accept) ? 'gzip' : '') : '';
  if (enc) {
    try {
      const body = compressedBody(file, st, enc);
      res.writeHead(200, { ...headers, 'Content-Encoding': enc, 'Content-Length': body.length });
      return res.end(req.method === 'HEAD' ? undefined : body);
    } catch (e) { /* send it as it is */ }
  }
  res.writeHead(200, { ...headers, 'Content-Length': st.size });
  return req.method === 'HEAD' ? res.end() : fs.createReadStream(file).pipe(res);
}
function servePage(req, res, file, st, extraHeaders) {
  let page;
  try { page = versionedPage(file, st); } catch (e) { page = { body: fs.readFileSync(file), tag: st.size.toString(16) + '-' + Math.floor(st.mtimeMs).toString(16) }; }
  if (req.ixPage) { const body = Buffer.from(require('./test-links').page(page.body.toString('utf8'), req.ixPage)); page = { body, tag: crypto.createHash('sha1').update(body).digest('base64url').slice(0, 12) }; }
  const etag = `W/"p-${page.tag}"`;
  const headers = { 'Content-Type': MIME['.html'], ETag: etag, 'Last-Modified': st.mtime.toUTCString(), 'Cache-Control': 'no-cache', Vary: 'Accept-Encoding', ...SECURITY_HEADERS, ...extraHeaders };
  if (req.headers['if-none-match'] === etag) { res.writeHead(304, headers); return res.end(); }
  const accept = String(req.headers['accept-encoding'] || '');
  const enc = page.body.length > 1024 ? (/\bbr\b/.test(accept) ? 'br' : /\bgzip\b/.test(accept) ? 'gzip' : '') : '';
  let body = page.body;
  if (enc) { try { body = pack(enc + '|page|' + file + '|' + page.tag, page.body, enc); headers['Content-Encoding'] = enc; } catch (e) { body = page.body; } }
  res.writeHead(200, { ...headers, 'Content-Length': body.length });
  return res.end(req.method === 'HEAD' ? undefined : body);
}
function notFound(req, res) {
  const page = path.join(ROOT, '404.html');
  if (fs.existsSync(page) && /text\/html/.test(String(req.headers.accept || ''))) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', ...SECURITY_HEADERS });
    return res.end(fs.readFileSync(page));
  }
  return send(res, 404, 'Not found');
}

async function staticFile(req, res, pathname) {
  if (/^\/test\/[^/]+\/?$/.test(pathname)) pathname = '/test.html';
  // /full/<skill>/<pack> (e.g. /full/reading/pack-5) is one shared page
  if (/^\/full\/(listening|reading|writing|speaking)\/[a-z0-9][a-z0-9_-]*\/?$/i.test(pathname)) pathname = '/full-tests/pack.html';   // /test/<id> shows the same player as /test?id=<id>
  let decoded;
  try { decoded = decodeURIComponent(pathname); } catch (e) { return send(res, 400, 'Bad URL'); }
  if (decoded.includes('\0')) return send(res, 400, 'Bad URL');
  decoded = '/' + decoded.replace(/\\/g, '/').replace(/^\/+/, '');
  const lower = decoded.toLowerCase();

  // user uploads (served sandboxed so an uploaded page can never act as a signed-in user)
  if (lower.startsWith('/uploads/')) {
    const f = path.resolve(UPLOAD_DIR, decoded.slice('/uploads/'.length));
    if (!f.startsWith(path.resolve(UPLOAD_DIR) + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return notFound(req, res);
    return serveFile(req, res, f, { 'Content-Security-Policy': 'sandbox allow-scripts allow-forms allow-popups' });
  }

  let guarded = false;
  if (lower.startsWith('/full-mock/')) {   // the papers of a mock test (with their answers) only inside the student's own attempt
    const g = await require('./mock-tests').gateFile(mockCtx(), req, decoded);
    if (g && !g.ok) {
      if (/text\/html/.test(String(req.headers.accept || '')) && g.status !== 404) return redirect(res, g.status === 401 ? '/login?next=' + encodeURIComponent('/Mock tests') : '/Mock%20tests');
      return g.status === 404 ? notFound(req, res) : send(res, g.status, { error: g.status === 401 ? 'Please sign in.' : 'This file opens only inside your mock test.' });
    }
    guarded = !!(g && g.ok);   // never kept by the browser: the next attempt must ask again
  }
  let target = aliasMap.get(lower) || decoded;
  if (target === '/') target = '/index.html';
  if (!path.extname(target) && !target.endsWith('/')) {          // /Price -> /Price.html (clean URLs)
    const withHtml = path.resolve(ROOT, '.' + target + '.html');
    if (withHtml.startsWith(ROOT + path.sep) && fs.existsSync(withHtml) && fs.statSync(withHtml).isFile()) target += '.html';
  }
  const probe = path.resolve(ROOT, '.' + target);          // /folder/ -> /folder/index.html (checked for blocking below)
  if ((probe === ROOT || probe.startsWith(ROOT + path.sep)) && fs.existsSync(probe) && fs.statSync(probe).isDirectory()) target = target.replace(/\/$/, '') + '/index.html';
  if (isBlocked(target)) return notFound(req, res);
  let file = path.resolve(ROOT, '.' + target);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return send(res, 403, 'Forbidden');
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) { file = path.join(file, 'index.html'); target = target.replace(/\/$/, '') + '/index.html'; }
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    // saved pages ask for files like /auth-bridge.js from any folder: fall back to the real copy
    const name = path.basename(target).toLowerCase();
    const legacy = { 'filters.js': 'assets/filters.js', 'unlock-cards.js': 'assets/unlock-cards.js', 'unlock-cards.css': 'assets/unlock-cards.css' }[name];
    const alt = legacy ? path.join(ROOT, legacy) : path.join(ROOT, name);
    const webp = /^\/assets\/img\/(?:writing|articles)\/[\w-]+\.(?:png|jpe?g)$/i.test(target) ? file.replace(/\.\w+$/, '.webp') : '';   // these pictures became WebP: a saved test may still name the old file (on Vercel: rewrites)
    if (webp && fs.existsSync(webp)) file = webp;
    else if (fs.existsSync(alt) && fs.statSync(alt).isFile() && !isBlocked('/' + path.relative(ROOT, alt).replace(/\\/g, '/'))) file = alt; else return notFound(req, res);
  }

  const tl = target.toLowerCase();
  const isHtml = tl.endsWith('.html');
  const needsAdmin = isHtml && (tl === '/admin.html' || tl.startsWith('/admin/'));
  // the teacher's panel: signed-in only, sent like the admin page (no cache, no frames, not indexed); the page itself
  // asks /api/teacher/me, and every number on it comes from the teacher API, which checks the teacher role
  if (isHtml && tl === '/teacher.html') {
    if (!(await currentUser(req))) return redirect(res, '/login?next=' + encodeURIComponent('/teacher'));
    return serveFile(req, res, file, { 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY', 'X-Robots-Tag': 'noindex, nofollow', 'Content-Security-Policy': ADMIN_CSP });
  }
  const gate = isHtml ? await gateForPath(tl) : null;                // full test pages: free / Standard / Max, set in the admin panel
  const gateLocked = !!(gate && gate.locked);
  const needsPremium = isPremiumPath(tl) || gateLocked;
  const needLevel = gateLocked ? levelNeeded(gate) : 1;
  if (needsAdmin || needsPremium) {
    // a page fetched early by the browser (hover prefetch) must not count as an opened test: it is sent when really opened
    if (/prefetch|prerender/i.test(String(req.headers['sec-purpose'] || req.headers.purpose || req.headers['x-moz'] || ''))) {
      res.writeHead(503, { 'Cache-Control': 'no-store', 'Retry-After': '0', ...SECURITY_HEADERS }); return res.end();
    }
    const u = await currentUser(req);
    const next = encodeURIComponent(pathname);
    if (!isHtml) { // audio, files: no page to redirect to
      if (!u) return send(res, 401, { error: 'Please sign in.' });
      if (needsPremium && userLevel(u) < needLevel) return send(res, 403, { error: 'Premium required.' });
    }
    if (!u) return redirect(res, `/login?next=${next}`);
    if (needsAdmin && !isAdmin(u)) return redirect(res, '/?admin=denied');
    if (needsPremium && userLevel(u) < needLevel) return redirect(res, priceUrl(gateLocked ? gate.plan : 'standard', pathname));
    if (gateLocked && await quotaBlocks(u, gate, tl)) return redirect(res, '/Price?premium=limit&next=' + encodeURIComponent(pathname));
  }
  const extra = needsAdmin ? { 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY', 'X-Robots-Tag': 'noindex, nofollow', 'Content-Security-Policy': ADMIN_CSP }
    : needsPremium || guarded ? { 'Cache-Control': 'no-store, private' } : {};
  return serveFile(req, res, file, extra);
}

/* ───────────────────────── the site logo at fixed addresses ─────────────────────────
   /favicon.ico, /favicon.png, /icon.png, /apple-touch-icon.png -> the square icon chosen in Admin -> Logo (or the logo);
   /logo.png -> the wide logo. Browsers, Google (the icon next to the site in the search results), link previews and
   the structured data of the home page ask for these fixed addresses, so a new logo reaches them without changing any
   page; nothing chosen = the built-in files. On Vercel these addresses are sent here (vercel.json). */
const BRAND_FILES = { icon: 'assets/ieltsx-mark.png', logo: 'assets/ieltsx-logo-transparent.png' };
const brandCache = new Map();
async function brandBytes(src) {
  const hit = brandCache.get(src);
  if (hit && Date.now() - hit.t < 10 * 60000) return hit;
  let out = null;
  const media = /^\/api\/media\/([A-Za-z0-9_-]{8,40})$/.exec(src);
  if (media) {
    const rec = await store.getSetting('media:' + media[1]).catch(() => null);
    if (rec && rec.b64 && /^image\//.test(rec.mime || '')) out = { type: rec.mime, buf: Buffer.from(rec.b64, 'base64') };
  } else if (/^\/(uploads|assets)\//.test(src) && !src.includes('..')) {
    const base = src.startsWith('/uploads/') ? UPLOAD_DIR : ROOT;
    const f = path.resolve(base, '.' + decodeURIComponent(src.replace(/^\/uploads/, '')));
    const type = MIME[path.extname(f).toLowerCase()];
    if (f.startsWith(path.resolve(base) + path.sep) && /^image\//.test(type || '') && fs.existsSync(f) && fs.statSync(f).isFile()) out = { type, buf: fs.readFileSync(f) };
  } else if (SUPABASE_URL && src.startsWith(SUPABASE_URL + '/storage/v1/object/public/')) {   // an upload kept in Supabase Storage
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 5000);
    try {
      const r = await fetch(src, { signal: ctl.signal });
      const type = String(r.headers.get('content-type') || '').split(';')[0];
      if (r.ok && /^image\//.test(type)) { const buf = Buffer.from(await r.arrayBuffer()); if (buf.length <= 5 * 1024 * 1024) out = { type, buf }; }
    } finally { clearTimeout(tm); }
  } else if (/^https:\/\//i.test(src)) out = { redirect: src };   // a picture on another site: the browser is sent there
  if (out) { out.t = Date.now(); if (brandCache.size > 20) brandCache.clear(); brandCache.set(src, out); }
  return out;
}
async function brandImage(req, res, kind) {
  const b = await getBranding();
  const src = kind === 'logo' ? b.logoUrl || b.iconUrl : b.iconUrl || b.logoUrl;
  const headers = { 'Cache-Control': 'public, max-age=3600, s-maxage=600, stale-while-revalidate=86400', 'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox", 'Access-Control-Allow-Origin': '*' };
  let img = null;
  try { img = src ? await brandBytes(src) : null; } catch (e) { img = null; }
  if (img && img.redirect) { res.writeHead(302, { Location: img.redirect, 'Cache-Control': 'public, max-age=600' }); return res.end(); }
  if (!img) return serveFile(req, res, path.join(ROOT, BRAND_FILES[kind]), headers);
  const etag = '"' + crypto.createHash('sha1').update(img.buf).digest('hex').slice(0, 20) + '"';
  if (req.headers['if-none-match'] === etag) { res.writeHead(304, { ETag: etag, ...headers }); return res.end(); }
  res.writeHead(200, { 'Content-Type': img.type, 'Content-Length': img.buf.length, ETag: etag, ...headers });
  return res.end(req.method === 'HEAD' ? undefined : img.buf);
}

/* ───────────────────────── sitemap and robots.txt (public pages only) ─────────────────────────
   Every public page names https://ielts-x.uz as its one address (<link rel="canonical">), so the sitemap and robots.txt
   use it too, on whatever address they are asked (the *.vercel.app one included). PUBLIC_URL wins when it is set; the
   server on this computer (npm start, the self-test) keeps its own address. No <lastmod>: on Vercel every file carries
   the same made-up date (2018), and a wrong date only teaches Google to ignore it. */
const CANONICAL_ORIGIN = 'https://ielts-x.uz';
function seoOrigin(req) {
  if (PUBLIC_URL) return PUBLIC_URL;
  return /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(String(req.headers.host || '')) ? siteUrl(req) : CANONICAL_ORIGIN;
}
async function sitemap(origin) {
  const urls = [];
  for (const u of publicUrls()) {
    if (/^\/(pessages|sections)\/test-\d+$/.test(u)) {   // a practice page locked in the admin panel sends Google to the Price page: not listed
      const gate = await gateForPath(u + '.html').catch(() => null);
      if (gate && gate.locked) continue;
    }
    urls.push(require('./test-links').publicHref(u) || u);
  }
  const body = urls.map((u) => `  <url><loc>${origin}${u}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}
/* Google may read the API answers the public pages are drawn from (test cards, articles, packs, plans, the logo), else
   it sees those pages empty; the rest of /api/, the admin panel and uploaded files stay closed. Sign-in, account and
   test pages are not listed here on purpose: they say "noindex" themselves, and Google can only see that if it may open them. */
function robotsTxt(req) {
  const open = ['/api/branding', '/api/materials', '/api/packs', '/api/plans', '/api/predictions', '/api/mocks', '/api/access', '/api/sidebar', '/api/media/'];
  return ['User-agent: *', 'Allow: /', 'Disallow: /admin', 'Disallow: /api/', ...open.map((p) => 'Allow: ' + p), 'Disallow: /uploads/', '', `Sitemap: ${seoOrigin(req)}/sitemap.xml`, ''].join('\n');
}
/* the public pages: the sitemap, and the search-engine check of the admin Website check (site-check.js) */
function publicUrls() {
  const urls = new Set(['/', '/Price', '/Predictions', '/Mock%20tests', '/practice/sections', '/practice/passages', '/practice/writing', '/practice/speaking',
    '/articles', '/performance', '/pdf-materials', '/full/reading', '/full/listening', '/full/writing', '/full/speaking',
    '/vocabulary', '/game', '/privacy-policy', '/terms-of-service', '/videos', '/books', '/grammar', '/news']);
  for (const dir of ['pessages', 'sections']) {
    try {
      for (const f of fs.readdirSync(path.join(ROOT, dir))) {
        if (!/^test-\d+\.html$/.test(f)) continue;
        const text = fs.readFileSync(path.join(ROOT, dir, f), 'utf8');
        if (text.length < 6000 && text.includes('being prepared')) continue; // not ready yet
        if (/<meta\s+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(text.slice(0, 20000))) continue;   // a page kept out of Google
        urls.add(`/${dir}/${f.replace(/\.html$/, '')}`);
      }
    } catch (e) { /* folder missing */ }
  }
  return [...urls];
}

/* ───────────────────────── server ───────────────────────── */
const requestHandler = async (req, res) => {
  try {
    if (isHttps(req)) res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    if (url.pathname === '/robots.txt' || url.pathname === '/api/robots') {
      return send(res, 200, robotsTxt(req), { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' });
    }
    const bi = /^\/(favicon\.ico|favicon\.png|icon\.png|apple-touch-icon(?:-precomposed)?\.png|logo\.png)$/i.exec(url.pathname);
    if (bi && (req.method === 'GET' || req.method === 'HEAD')) return await brandImage(req, res, /^logo/i.test(bi[1]) ? 'logo' : 'icon');   // the logo of the admin panel at a fixed address (favicon, Google, link previews)
    if (url.pathname === '/sitemap.xml' || url.pathname === '/api/sitemap') {
      return send(res, 200, await sitemap(seoOrigin(req)), { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' });
    }
    if ((url.pathname === '/test' || url.pathname === '/test.html') && url.searchParams.get('id')) {   // an old /test?id= link of a Listening test -> its new page
      const lm = await store.getMaterial(url.searchParams.get('id')).catch(() => null);
      if (lm && lm.type === 'listening') { res.statusCode = 302; res.setHeader('Location', require('./listening-router').hrefFor(lm)); res.end(); return; }
    }
    if (req.method === 'GET' || req.method === 'HEAD') {   // the addresses the visitor sees: short page names, /reading/?id=… and /listening/?id=… for the tests
      const moved = movedPage(url.pathname); if (moved) { res.writeHead(301, { Location: moved + url.search, 'Cache-Control': 'public, max-age=300', ...SECURITY_HEADERS }); return res.end(); }
      const t = await require('./test-links').route(req, url, { root: ROOT, store });
      if (t && t.redirect) return redirect(res, t.redirect);
      if (t && t.missing) return notFound(req, res);
      if (t) { url.pathname = t.inner; req.ixPage = t.inner; }   // from here on the test is known by its inner address: access, allowance, results
    }
    const sendTest = !req.ixPage ? send : (r, status, body, h) => send(r, status, status === 200 && typeof body === 'string' ? require('./test-links').page(body, req.ixPage) : body, h);
    if (await require('./listening-router').route(req, res, url, { root: ROOT, store, currentUser, isAdmin, materialRule, accessRules, allowsLevel, userLevel, audioFrom, send: sendTest })) return;   // Listening tests made in the admin panel (new listening engine)
    if (await require('./reading-router').route(req, res, url, { root: ROOT, store, currentUser, isAdmin, materialRule, accessRules, allowsLevel, userLevel, send: sendTest, builtinId, slugOf, priceUrl })) return;   // Reading tests made in the admin panel (Part = 1 passage, Full = 3 passages)
    const mp = /^\/full-mock\/paper\/(reading|listening)\/([0-9a-f-]{36})\/?$/i.exec(url.pathname);
    if (mp && (req.method === 'GET' || req.method === 'HEAD')) return await require('./mock-tests').servePaper(req, res, mockCtx(), mp[1].toLowerCase(), mp[2].toLowerCase());
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
    if (/\.html$/i.test(url.pathname) && !url.pathname.toLowerCase().startsWith('/uploads/')) {
      let dec = ''; try { dec = decodeURIComponent(url.pathname); } catch (e) { /* bad url: staticFile answers 400 */ }
      const low = dec.toLowerCase();
      const aliased = aliasMap.get(low);
      const real = path.resolve(ROOT, '.' + dec);
      if (dec && (aliased || (real.startsWith(ROOT + path.sep) && fs.existsSync(real) && !isBlocked(dec)))) {
        const dest = cleanUrlPath(aliased || dec);
        res.writeHead(301, { Location: encPath(dest) + url.search, 'Cache-Control': 'public, max-age=300', ...SECURITY_HEADERS });
        return res.end();
      }
    }
    return await staticFile(req, res, url.pathname);
  } catch (e) {
    if (e instanceof HttpError) return send(res, e.status, { error: e.message });
    console.error(e);
    return send(res, 500, { error: 'Server error. Please try again.' });
  }
};

if (require.main === module) {
  /* Several workers: WEB_CONCURRENCY=4 (or "auto" = one per CPU core) runs that many copies of the server on the same port,
     so many visitors at once no longer queue behind one process, and a worker that stops is started again. Only with
     Supabase: the local data file (data/db.json) can be written safely by one process only. On Vercel this setting is not
     needed: every request already gets its own instance and Vercel adds more as visitors come. */
  const cluster = require('cluster');
  const want = String(process.env.WEB_CONCURRENCY || process.env.WORKERS || '').trim().toLowerCase();
  const workers = want === 'auto' ? require('os').cpus().length : Math.max(1, parseInt(want, 10) || 1);
  if (workers > 1 && cluster.isPrimary && USE_SUPABASE) {
    console.log(`IELTSX: ${workers} workers on http://localhost:${PORT}`);
    for (let i = 0; i < workers; i++) cluster.fork();
    cluster.on('exit', (w, code, signal) => { console.log(`worker ${w.process.pid} stopped (${signal || code}); starting a new one`); setTimeout(() => cluster.fork(), 1000); });
  } else {
    if (workers > 1 && !USE_SUPABASE) console.log('WEB_CONCURRENCY needs Supabase (the local data file is written by one process): running one worker.');
    if (!USE_SUPABASE) { try { fs.mkdirSync(DATA_DIR, { recursive: true }); if (!fs.existsSync(DB_FILE)) saveDb({ users: [], materials: [], results: [], orders: [], audit: [], settings: {} }); } catch (e) { /* read-only disk */ } }
    const server = http.createServer(requestHandler);
    server.keepAliveTimeout = 65000; server.headersTimeout = 66000;   // longer than a typical proxy's, so kept-alive connections are reused
    server.listen(PORT, () => {
      if (cluster.isWorker && cluster.worker.id > 1) return;   // one worker says hello
      console.log(`IELTSX server running at http://localhost:${PORT}`);
      console.log(ADMIN_EMAILS.size ? `Admins: ${[...ADMIN_EMAILS].join(', ')}` : 'No ADMIN_EMAILS set: register an account, then run  node scripts/make-admin.js <email>');
      if (!GOOGLE_CLIENT_ID) console.log('Google sign-in is off (set GOOGLE_CLIENT_ID to enable it).');
    });
    /* Site Guard (site-watch.js): one worker looks at the site every few minutes and runs the check when its interval
       (Admin -> Site Guard) has passed. On Vercel there is no long-running server: vercel.json's cron job does it. */
    if (!(cluster.isWorker && cluster.worker.id > 1) && process.env.GUARD_TIMER !== 'off') {
      const guardTick = () => require('./site-watch').tick(guardCtx(null));
      setTimeout(guardTick, 90 * 1000).unref();
      setInterval(guardTick, 5 * 60 * 1000).unref();
    }
  }
}
module.exports = requestHandler;
module.exports.store = store;
module.exports.hashPassword = hashPassword;
module.exports.smtpSend = smtpSend;
