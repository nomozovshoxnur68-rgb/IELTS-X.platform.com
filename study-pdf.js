'use strict';
/*
 * IELTSX — vocabulary collections, grammar lessons and articles as clean A4 PDFs for the PDF Library page, in the same look as the
 * Reading PDFs (reading-pdf.js draws the sheet). Nothing is stored: the file is made from the saved item when a student presses
 * Download, so an edit, a hidden item or a new plan in the admin panel changes its PDF at once.
 *   vocabulary   No. | word | meaning (English — O‘zbekcha) | sentence and synonyms
 *   grammar      the lesson, its exercises, then the answers with the reasons
 *   article      the text with its picture, its words, its grammar notes and the sources
 *
 *   list(ctx, user)      the cards, each with the plan of the item
 *   route(req, res, …)   GET /api/pdf/study/<id>  -> the file, for the people who may open the item itself
 */
const { Sheet, loadPicture, sendPdf, NOT_AS_PDF } = require('./reading-pdf');

const LEFT = 68.2, WIDTH = 459;
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/* the admin's marks: **bold**, *italic*, `code`, ==marked== ("→" is not in the font) */
const inline = (s) => esc(String(s == null ? '' : s).replace(/\s*→\s*/g, ' — ')).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>').replace(/`([^`]+)`/g, '<b>$1</b>').replace(/==([^=]+)==/g, '<b>$1</b>');
const head = (sh, kind, title, sub) => {
  sh.para(kind.toUpperCase(), { b: true, size: 9.6, after: 9.8 }); sh.para(esc(title), { b: true, size: 14, lead: 18, center: true, after: sub ? 5 : 14 });
  if (sub) sh.para(esc(sub), { i: true, size: 9.5, lead: 13.5, center: true, after: 14 });
};
const heading = (sh, t) => { sh.gap(5); sh.para(inline(t), { b: true, size: 11.5, lead: 16, after: 5, keep: 45 }); };

function vocabPdf(m) {
  const d = m.data || {}, sh = new Sheet(m.title); const words = d.words || [];
  head(sh, 'Vocabulary', m.title, [words.length + ' words', d.level, d.source].filter(Boolean).join(' · '));
  sh.table([['No.', 'Word', 'Meaning', 'Example and synonyms']].concat(words.map((w, i) => [String(i + 1), `<b>${esc(w.word)}</b>${w.pos ? `<br><i>${esc(w.pos)}</i>` : ''}`, esc(w.definition),
    [w.example ? `<i>${esc(w.example)}</i>` : '', (w.synonyms || []).length ? `<b>Synonyms:</b> ${esc(w.synonyms.join(', '))}` : '', (w.opposites || []).length ? `<b>Opposites:</b> ${esc(w.opposites.join(', '))}` : ''].filter(Boolean).join('<br>')])),
    [30, 92, 142, 195], { head: true, size: 8.8, lead: 11.8, pad: 5 });
  return sh.pdf.end();
}

/* the lesson text, with the marks of the Grammar page (assets/js/panels-page.js, markup) */
function lesson(sh, src) {
  const L = String(src || '').replace(/\r/g, '').split('\n'); let i = 0;
  while (i < L.length) {
    const t = L[i].trim(); let m;
    if (!t) { i++; continue; }
    if ((m = /^#{2,3}\s+(.*)$/.exec(t))) { heading(sh, m[1]); i++; continue; }
    if (t[0] === '|') {
      const rows = []; while (i < L.length && L[i].trim()[0] === '|') { const r = L[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()); if (!r.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(r.map(inline)); i++; }
      const n = Math.max(...rows.map((r) => r.length)); rows.forEach((r) => { while (r.length < n) r.push(''); });
      const size = rows[0].map((c, k) => Math.max(12, Math.min(45, ...[Math.max(...rows.map((r) => r[k].replace(/<[^>]+>/g, '').length))]))); const sum = size.reduce((a, b) => a + b, 0);
      sh.table(rows, size.map((x) => WIDTH * x / sum), { head: true, size: 9.2, lead: 12.8, pad: 5 }); continue;
    }
    if (/^[-*•]\s+/.test(t) || /^\d{1,2}[.)]\s+/.test(t)) {
      while (i < L.length && /^(?:[-*•]|\d{1,2}[.)])\s+/.test(L[i].trim())) { const x = L[i].trim(); const no = /^(\d{1,2})[.)]\s+/.exec(x); const body = inline(x.replace(/^(?:[-*•]|\d{1,2}[.)])\s+/, '')); if (no) sh.item(no[1] + '.', body, { ind: 16, after: 3, nb: false }); else sh.para('• ' + body, { after: 3 }); i++; }
      sh.gap(6); continue;
    }
    if (t[0] === '>') { while (i < L.length && L[i].trim()[0] === '>') { sh.para(inline(L[i].trim().replace(/^>\s?/, '')), { x: LEFT + 16, i: true, after: 1 }); i++; } sh.gap(8); continue; }
    sh.para(inline(t.replace(/^!\s+/, '')), t[0] === '!' ? { x: LEFT + 16, size: 9.6, lead: 14 } : { keep: 0 }); i++;
  }
}
function grammarPdf(it) {
  const sh = new Sheet(it.title); head(sh, 'Grammar', it.title, it.summary); lesson(sh, it.content); const ex = it.exercises || [];
  if (ex.length) {
    sh.gap(5); sh.para('Exercises', { b: true, size: 11.5, lead: 16, after: 5, keep: 115 }); ex.forEach((x, i) => { const opts = x.options || [];
      sh.item(i + 1, inline(x.q).replace(/_{2,}/g, '..............'), { ind: 20, after: opts.length ? 1 : 9, keep: Math.min(60, opts.length * 15) });
      opts.forEach((o, k) => sh.item(String.fromCharCode(65 + k), esc(o), { x: LEFT + 20, ind: 18, after: k === opts.length - 1 ? 9 : 0 })); });
    sh.newPage(); sh.para('ANSWER KEY', { b: true, size: 14, lead: 18, center: true, after: 12 });
    sh.table([['No.', 'Answer', 'Why']].concat(ex.map((x, i) => { const k = (x.options || []).indexOf(x.answer); return [String(i + 1), `<b>${k >= 0 ? String.fromCharCode(65 + k) + '. ' : ''}${esc(String(x.answer).split('|').join(' / '))}</b>`, inline(x.explain)]; })), [34, 175, 250], { head: true, boldFirst: true });
  }
  return sh.pdf.end();
}

const pictureLine = (b) => /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(b);
async function articlePdf(m, ctx) {
  const d = m.data || {}, sh = new Sheet(m.title); const blocks = String(d.body || '').replace(/\r/g, '').split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  head(sh, 'Article', m.title, d.lead || m.description); let left = 3.6e6;   // Vercel sends at most 4.5 MB from a function
  const pic = async (u, w, h) => { const k = u ? await loadPicture(u, ctx) : null; if (k && k.data.length < left) { left -= k.data.length; sh.picture(k, w, h); } };
  await pic(d.imageUrl || d.coverUrl, 330, 150);
  for (const b of blocks) { const p = pictureLine(b); if (p) { await pic(p[2], 400, 240); continue; } const h = /^#{1,3}\s+(.+)$/.exec(b); if (h && !b.includes('\n')) heading(sh, h[1]); else sh.para(esc(b).replace(/\n/g, '<br>')); }
  const words = d.vocabulary || [], gram = d.grammar || [];
  if (words.length) {
    heading(sh, 'Vocabulary'); const tr = words.some((w) => w.definition_uz);
    sh.table([['Word', 'Meaning'].concat(tr ? ['O‘zbekcha'] : [], 'Synonyms')].concat(words.map((w) => [esc(w.word), esc(w.definition)].concat(tr ? [cyr(w.definition_uz)] : [], esc((w.synonyms || []).join(', '))))), tr ? [90, 155, 110, 104] : [100, 205, 154], { head: true, boldFirst: true, size: 9, lead: 12.2, pad: 5 });
  }
  if (gram.length) {
    heading(sh, 'Grammar in the text'); gram.forEach((g, i) => { sh.item(i + 1, `<b>${esc(g.title)}</b>${cyr(g.pattern) ? ' — ' + cyr(g.pattern) : ''}`, { ind: 20, after: 0, keep: 30 });
      [esc(cyr(g.explanation, 1)), cyr(g.explanation_uz) && `<b>O‘zbekcha:</b> ${cyr(g.explanation_uz)}`, g.example && `<i>${esc(g.example)}</i>`].filter(Boolean).forEach((x) => sh.para(x, { x: LEFT + 20, size: 9.6, lead: 14, after: 0 })); sh.gap(8); });
  }
  if (d.source) { sh.gap(4); sh.para(`<b>Sources:</b> ${esc(d.source)}`, { size: 8.8, lead: 12.5 }); }
  return sh.pdf.end();
}
/* the PDF font has no Russian letters: a note written in Russian is left out, not printed as question marks */
function cyr(s, raw) { s = String(s || ''); return /[\u0400-\u04ff]/.test(s) ? '' : raw ? s : esc(s); }

/* ───────── the list and the download ───────── */
/* a list made from a published book is for the site only, like the Cambridge tests */
const ok = (m) => m.published !== false && ![m.title, m.pack, m.description, (m.data || {}).source].some((s) => NOT_AS_PDF.test(s || '') || /\bin use\b/i.test(s || ''));
const PLAN = { standard: 'Standard', max: 'Max', ultra: 'Ultra' };
async function all(ctx) {
  const rules = await ctx.accessRules(); const out = [];
  for (const type of ['vocab', 'article']) (await ctx.store.listMaterials(type)).filter(ok).forEach((m) => { const d = m.data || {}; if (type === 'vocab' ? !(d.words || []).length : !d.body) return;
    out.push({ id: m.id, kind: type, title: m.title, rule: ctx.materialRule(m, rules), at: m.createdAt, cover: type === 'article' ? d.imageUrl || d.coverUrl || '' : '',
      text: type === 'vocab' ? 'Meanings in English and Uzbek, examples and synonyms' : 'Text, vocabulary and grammar notes', tags: type === 'vocab' ? [d.words.length + ' words', d.level] : [d.topic, d.level || d.passageLabel], make: () => (type === 'vocab' ? vocabPdf(m) : articlePdf(m, ctx)) }); });
  const g = await ctx.store.getSetting('panel-grammar').catch(() => null);
  ((g && g.items) || []).filter((x) => x && x.published !== false && (x.content || (x.exercises || []).length)).forEach((x) => out.push({ id: x.id, kind: 'grammar', title: x.title, rule: { locked: !!PLAN[x.plan], plan: PLAN[x.plan] ? x.plan : 'standard' }, at: x.createdAt, cover: '',
    text: 'The lesson, exercises and answers', tags: [x.level, x.category], make: () => grammarPdf(x) }));
  return out;
}
const BADGE = { vocab: 'Vocabulary', grammar: 'Grammar', article: 'Article' };
async function list(ctx, user) {
  const level = ctx.userLevel(user);
  return (await all(ctx)).map((x) => ({ id: x.id, title: x.title, type: 'pdf', category: x.kind, badge: BADGE[x.kind], corner: x.rule.locked ? PLAN[x.rule.plan] || 'Premium' : 'Free', coverUrl: x.cover, description: x.text, tags: x.tags.filter(Boolean).map((t) => cap(String(t))),
    file: '/api/pdf/study/' + encodeURIComponent(x.id), group: x.kind, plan: x.rule.plan, premium: !!x.rule.locked, locked: !ctx.allowsLevel(x.rule, level), createdAt: x.at || '' }));
}
async function route(req, res, p, ctx, url) {
  const m = /^\/api\/pdf\/study\/([A-Za-z0-9_-]{1,80})$/.exec(p); const Err = ctx.HttpError; const x = m && (await all(ctx)).find((k) => k.id === m[1]); if (!x) throw new Err(404, 'PDF not found.');
  return sendPdf(req, res, ctx, url, { rule: x.rule, title: x.title, make: x.make });
}
module.exports = { list, route, vocabPdf, grammarPdf, articlePdf };
