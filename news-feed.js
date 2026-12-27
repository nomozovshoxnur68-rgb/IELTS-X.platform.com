'use strict';
/*
 * IELTSX — News & Updates (/news: news.html, assets/js/news-page.js). Only for reading: no questions and no answers.
 * Server only (BLOCKED_FILES, middleware.js). Four kinds of cards:
 *   n-xxxxxxxx     a post written in the admin panel (admin.html#news, the list "news" of panels.js); with "passage" it is a Reading
 *                  passage to read (the ones of news-src are added there by the server), with its vocabulary
 *   d-YYYY-MM-DD   "New on this day": made here from the tests, articles … that were added on that day (Tashkent time)
 *   p-<test id>    a new Reading passage, its text without the questions; the plan is the plan of the test itself
 *   t-<collection> the Speaking / Writing questions that were reported most often, from a Predictions collection (its plan)
 * A locked card is listed with its name only; its text is sent by /api/news/<id> to a visitor with the plan.
 */
const PLANS = ['free', 'standard', 'max', 'ultra'];
const LEVEL = { free: 0, standard: 1, max: 2, ultra: 3 };
const NAME = { free: 'Free', standard: 'Standard', max: 'Max', ultra: 'Ultra' };
const PASSAGES = 60, DAYS = 14, NEW_DAYS = 7, TOP = 12;
const DAY = 86400000;

const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const plainText = (html) => String(html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const short = (s, n) => { s = String(s || '').trim(); if (s.length <= n) return s; const c = s.slice(0, n); return c.slice(0, Math.max(c.lastIndexOf(' '), n - 20)).replace(/[\s,;:.–-]+$/, '') + '…'; };
const minutes = (words, perMin) => Math.max(1, Math.round(words / perMin));
const wordsOf = (html) => plainText(html).split(' ').filter(Boolean).length;
const isNew = (at) => { const t = Date.parse(at || ''); return t > 0 && Date.now() - t < NEW_DAYS * DAY; };

/* ───────── the text of a post -> HTML. Everything is escaped first; links and pictures: this site or https:// only ───────── */
const okHref = (u) => /^(?:\/(?!\/)|https:\/\/)[^\s"'<>\\]+$/i.test(u);
function inline(s) {
  return esc(s)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, alt, u) => (okHref(u) ? `<img src="${u}" alt="${alt}" loading="lazy">` : alt))
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => (okHref(u) ? `<a href="${u}"${/^https:/i.test(u) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>` : t))
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>');
}
function markup(src) {
  const out = []; const lines = String(src || '').replace(/\r/g, '').split('\n'); let i = 0;
  const LI = /^[-*•]\s+/, OL = /^\d{1,2}[.)]\s+/, H = /^(#{2,3})\s+(.*)$/, Q = /^>\s?/;
  while (i < lines.length) {
    const t = lines[i].trim(); let m;
    if (!t) { i++; continue; }
    if ((m = H.exec(t))) { out.push(m[1].length === 2 ? `<h2>${inline(m[2])}</h2>` : `<h3>${inline(m[2])}</h3>`); i++; continue; }
    const kind = [LI, OL, Q].find((r) => r.test(t));
    if (kind) {
      const rows = []; while (i < lines.length && kind.test(lines[i].trim())) rows.push(inline(lines[i++].trim().replace(kind, '')));
      out.push(kind === Q ? `<blockquote>${rows.join('<br>')}</blockquote>` : `<${kind === OL ? 'ol' : 'ul'}>${rows.map((r) => `<li>${r}</li>`).join('')}</${kind === OL ? 'ol' : 'ul'}>`);
      continue;
    }
    const p = []; while (i < lines.length && lines[i].trim() && ![LI, OL, H, Q].some((r) => r.test(lines[i].trim()))) p.push(inline(lines[i++].trim()));
    out.push(`<p>${p.join('<br>')}</p>`);
  }
  return out.join('');
}

/* ───────── the cards ───────── */
const card = (o) => ({ id: o.id, kind: o.kind, title: o.title, label: o.label || '', chip: o.chip || '', text: o.text || '', cover: o.cover || '', skill: o.skill || '', plan: o.plan || 'free', locked: !!o.locked, isNew: !!o.isNew, date: o.date || '' });

const RANGE = { 1: 'Q1–13', 2: 'Q14–26', 3: 'Q27–40' };
function postCard(it, level) {
  const locked = level < (LEVEL[it.plan] || 0), no = (/[123]$/.exec(it.passage || '') || [])[0];
  return card({ id: it.id, kind: no ? 'passage' : 'post', skill: no ? 'reading' : '', title: it.title, label: no ? 'Reading Passage ' + no : it.category || 'News', chip: no ? RANGE[no] : '', text: it.summary || (locked ? '' : short(plainText(markup(it.content)).replace(/^A (?=[A-Z])/, ''), 140)), cover: it.cover, plan: it.plan, locked, isNew: isNew(it.createdAt), date: it.createdAt });
}

function passageCard(m, rule, locked) {
  const d = m.data || {}; const label = d.passageLabel || 'Passage 1'; const lead = /^\s*(?:\*|_)?([^\n]{0,400})/.exec(String(d.passage || '')) || ['', ''];
  const pic = d.coverUrl || ((d.images || [])[0] || {}).url || '';
  return card({ id: 'p-' + m.id, kind: 'passage', title: m.title, label: 'Reading ' + label, chip: RANGE[(/([123])\s*$/.exec(label) || [])[1]] || '', cover: pic, skill: 'reading',
    text: locked ? '' : short(plainText(lead[1]).replace(/[*_]+/g, '') || plainText(d.passage), 110), plan: rule.locked ? rule.plan || 'standard' : 'free', locked, isNew: isNew(m.createdAt), date: m.createdAt });
}
/* a Reading test of one passage, with a text; the Pre-tests have no passage of their own */
const isPassage = (m) => m.type === 'reading' && m.published !== false && (m.data || {}).mode !== 'full' && String((m.data || {}).passage || '').trim().length > 400;

/* what was added on each day */
const TYPES = [['news', 'Passages to read', 'passages to read'], ['reading', 'Reading', 'Reading tests'], ['listening', 'Listening', 'Listening tests'], ['writing', 'Writing', 'Writing tasks'], ['speaking', 'Speaking', 'Speaking topics'], ['article', 'Articles', 'articles'], ['vocab', 'Vocabulary', 'vocabulary collections'], ['pdf', 'PDF materials', 'PDFs']];
const PAGE = { news: '/news', reading: '/part/practice/reading', listening: '/part/practice/listening', writing: '/part/practice/writing', speaking: '/part/practice/speaking', article: '/study/Tools/Articles', vocab: '/vocabulary', pdf: '/study/Tools/Pdf%20materials' };
const dayOf = (at) => { const t = Date.parse(at || ''); return t > 0 ? new Date(t + 5 * 3600000).toISOString().slice(0, 10) : ''; };
const dayName = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const all = (mats, reads) => [...reads.map((x) => ({ type: 'news', title: x.title, createdAt: x.createdAt })), ...mats];
function days(mats) {
  const from = dayOf(new Date(Date.now() - DAYS * DAY).toISOString()); const by = new Map();
  mats.forEach((m) => { const d = dayOf(m.createdAt); if (m.published === false || !d || d < from) return; if (!by.has(d)) by.set(d, []); by.get(d).push(m); });
  return [...by].sort((a, b) => (a[0] < b[0] ? 1 : -1)).map(([day, list]) => ({ day, list, parts: TYPES.map(([type, name, many]) => ({ type, name, many, items: list.filter((m) => m.type === type) })).filter((x) => x.items.length) }));
}
const dayCard = (x) => card({ id: 'd-' + x.day, kind: 'day', title: `${x.list.length} new material${x.list.length === 1 ? '' : 's'}`, label: dayName(x.day), text: x.parts.map((p) => `${p.items.length} ${p.many}`).join(', ') + '.', isNew: isNew(x.day + 'T00:00:00+05:00'), date: x.day });
const dayText = (x) => x.parts.map((p) => `## ${p.name}\n` + p.items.slice(0, 40).map((m) => '- ' + m.title.replace(/[[\]*]/g, '')).join('\n') + (p.items.length > 40 ? `\n- and ${p.items.length - 40} more` : '') + `\n\n[Open ${p.name}](${PAGE[p.type]})`).join('\n\n');

/* the questions that were reported more than once (or marked as very likely by an admin) */
const often = (c) => (c.items || []).filter((i) => i.kind === 'question' && (i.seen >= 2 || i.hot)).sort((a, b) => (b.seen || 0) - (a.seen || 0));
const byPart = (c) => { const parts = new Map(); often(c).forEach((i) => { const k = i.part || 'Questions'; if (!parts.has(k)) parts.set(k, []); if (parts.get(k).length < TOP) parts.get(k).push(i); }); return [...parts].sort((a, b) => (a[0] < b[0] ? -1 : 1)); };
const lastDay = (c) => (c.items || []).reduce((d, i) => (i.date > d ? i.date : d), '');
function topicCard(c, level) {
  const count = byPart(c).reduce((n, x) => n + x[1].length, 0); const skill = c.skill === 'writing' ? 'Writing' : 'Speaking';
  return card({ id: 't-' + c.id, kind: 'topics', title: `Most asked in ${skill}: ${c.period || c.title}`, label: `IELTS ${skill}`, chip: `${count} questions`, skill: c.skill,
    text: `The ${skill} ${c.skill === 'writing' ? 'tasks' : 'topics'} that came up again and again in the real exam.`, plan: c.plan, locked: level < (LEVEL[c.plan] || 0), date: c.updatedAt });
}
function topicHtml(c) {
  return byPart(c).map(([name, list]) => `<h2>${esc(name)}</h2>` + list.map((i) => {
    const body = String(i.text || '').trim(); const same = body.toLowerCase().replace(/\W+/g, '') === String(i.title).toLowerCase().replace(/\W+/g, '');
    return `<section class="rd-topic"><h3>${esc(i.title)}${i.seen >= 2 ? `<span class="rd-seen">${i.seen} times</span>` : ''}</h3>`
      + (i.image && okHref(i.image) ? `<img src="${esc(i.image)}" alt="" loading="lazy">` : '') + (same ? '' : markup(body.replace(/^\s*#+\s*/gm, ''))) + '</section>';
  }).join('')).join('');
}

/* the words of a passage: number, word and part of speech, meaning in English and Uzbek, the example with the word in bold */
const vocabOf = (src) => String(src || '').split('\n').map((l) => l.split('|').map((x) => x.trim())).filter((c) => c[0] && c[1]).map(([head, def, uz, model]) => {
  const m = /^(.*)\s\(([^()]*)\)$/.exec(head) || [null, head, '']; return { word: m[1], pos: m[2], def, uz: uz || '', model: model || '' };
});
function vocabHtml(words) {
  if (!words.length) return '';
  const bold = (w) => { const i = w.model.includes('**') ? -1 : w.model.toLowerCase().indexOf(w.word.toLowerCase()); return inline(i < 0 ? w.model : w.model.slice(0, i) + '**' + w.model.slice(i, i + w.word.length) + '**' + w.model.slice(i + w.word.length)); };
  return '<section class="rd-vocab"><h2>Vocabulary &amp; Collocations</h2><ol>' + words.map((w) => `<li><div class="rd-w"><b>${esc(w.word)}</b>${w.pos ? `<i>${esc(w.pos)}</i>` : ''}</div><div class="rd-m"><span>${esc(w.def)}</span>${w.uz ? `<span class="rd-uz">${esc(w.uz)}</span>` : ''}${w.model ? `<em>e.g. ${bold(w)}</em>` : ''}</div></li>`).join('') + '</ol></section>';
}

/* ───────── GET /api/news · GET /api/news/<id> ───────── */
async function route(req, res, p, method, ctx) {
  const { send, HttpError } = ctx;
  if (method !== 'GET' && method !== 'HEAD') throw new HttpError(405, 'Method not allowed.');
  ctx.rateLimit('news:' + ctx.clientIp(req), 240, 60000);
  const u = await ctx.currentUser(req).catch(() => null); const level = ctx.userLevel(u); const headers = { 'Cache-Control': 'no-store, private' };
  const posts = async () => { const v = await ctx.store.getSetting('panel-news').catch(() => null); return ((v && v.items) || []).filter((x) => x && x.published !== false); };
  const topics = async () => (await require('./predictions').load(ctx)).collections.filter((c) => c.published !== false && ['speaking', 'writing'].includes(c.skill) && often(c).length >= 3).sort((a, b) => lastDay(b).localeCompare(lastDay(a)));

  if (p === '/api/news') {
    const [mats, rules, own, top] = [await ctx.store.listMaterials(''), await ctx.accessRules(), await posts(), await topics()];
    const reads = own.filter((x) => x.passage), written = own.filter((x) => !x.passage);
    const passages = mats.filter(isPassage).sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    return send(res, 200, {
      signedIn: !!u, level, plan: PLANS[Math.min(3, level)], newPassages: [...passages, ...reads].filter((m) => isNew(m.createdAt)).length,
      news: [...written.map((x) => postCard(x, level)), ...days(all(mats, reads)).map(dayCard)].sort((a, b) => String(b.date).slice(0, 10).localeCompare(String(a.date).slice(0, 10))),
      passages: [...reads.map((x) => postCard(x, level)), ...passages.slice(0, PASSAGES).map((m) => { const r = ctx.materialRule(m, rules); return passageCard(m, r, !ctx.allowsLevel(r, level)); })],
      topics: top.map((c) => topicCard(c, level))
    }, headers);
  }

  const m = /^\/api\/news\/([ndpt])-([A-Za-z0-9_-]{4,80})$/.exec(p);
  if (!m) throw new HttpError(404, 'Not found.');
  const gone = () => new HttpError(404, 'This page is not available any more.');
  let c, html, sub = '', perMin = 180, words = [], source = '';
  if (m[1] === 'n') {
    const it = (await posts()).find((x) => x.id === 'n-' + m[2]); if (!it) throw gone();
    c = postCard(it, level); html = () => markup(it.content).replace(/<b>([A-H])<\/b> /g, '<strong class="para-letter">$1</strong> '); sub = it.summary || ''; words = vocabOf(it.vocab); source = it.source || ''; if (it.passage) perMin = 100;
  } else if (m[1] === 'd') {
    const x = days(all(await ctx.store.listMaterials(''), (await posts()).filter((k) => k.passage))).find((k) => k.day === m[2]); if (!x) throw gone();
    c = dayCard(x); html = () => markup(dayText(x)); sub = 'What was added to IELTSX on this day';
  } else if (m[1] === 'p') {
    const t = await ctx.store.getMaterial(m[2]); if (!t || !isPassage(t)) throw gone();
    const r = ctx.materialRule(t, await ctx.accessRules()); c = passageCard(t, r, !ctx.allowsLevel(r, level)); perMin = 60;   // a passage of ~900 words is read closely in ~15 minutes
    if (!c.locked) {
      const d = require('./reading-exam').buildData({ ...t, data: { ...t.data, questions: [] } }); let text = (Object.values(d.PASSAGES)[0] || {}).content || '';
      words = (Object.values(d.VOCAB)[0] || {}).words || [];
      const lead = /<p class="pass-lead">([\s\S]*?)<\/p>/.exec(text); if (lead) { sub = plainText(lead[1]); text = text.replace(lead[0], ''); }
      if (c.cover && text.includes(c.cover)) c.cover = '';   // the picture is in the text already
      html = () => text;
    }
  } else {
    const x = (await topics()).find((k) => k.id === m[2]); if (!x) throw gone();
    c = topicCard(x, level); html = () => topicHtml(x); sub = 'Reported by candidates after the real exam';
  }
  if (c.locked) return send(res, u ? 403 : 401, { error: u ? `This page is for ${NAME[c.plan] || 'Premium'} members.` : 'Sign in to read this page.', locked: true, signedIn: !!u, item: c,
    price: u ? '/Price?premium=required&plan=' + encodeURIComponent(c.plan) + '&next=' + encodeURIComponent('/news') : '/login?next=' + encodeURIComponent('/news') }, headers);
  const out = html(), more = vocabHtml(words) + (source ? `<p class="rd-source">Source: ${esc(source)}</p>` : '');
  return send(res, 200, { item: { ...c, subtitle: sub, minutes: minutes(wordsOf(out), perMin), words: words.length, html: out + more } }, headers);
}

module.exports = { route, markup };
