'use strict';
/*
 * Reading tests made of the passages of other Reading tests.
 *
 *   PARTS   a passage of a Full test as a Part practice test  (/practice/passages)
 *   FULLS   three Part practice passages as a Full test        (Pack 7, Pack 8 … on /full/reading)
 *
 * Nothing is copied: such a test keeps only data.links = [{ id, p }] – the test the passage is in, and which passage of it. The text, the
 * questions, the answers, the explanations and the words are read from there each time (resolve()), so a correction made in the panel
 * is in both places at once and the database does not grow. The number of a passage never changes (Passage 2 = Questions 14–26).
 *
 * The server adds each of them once (seedBuiltinTests() in server.js), after the tests they are made of; a test whose source is not in the
 * database is left out. In the panel such a test is an ordinary one: when its questions or text are edited and saved it gets its own
 * copy and is linked no more; when a source is removed or moved, the tests made of it get their own copy first.
 */
const { PARTS, FULLS } = require('./linked-list');
const PER_PACK = 10, FIRST_PACK = 7;

const LIST = [].concat(
  PARTS.map(([from, p, plan]) => ({ key: `part:${from}:${p}`, mode: 'part', plan, from: [[from, p]] })),
  FULLS.map((x, i) => ({ key: 'full:' + x.slice(0, 3).join('+'), mode: 'full', plan: x[3], from: x.slice(0, 3).map((f) => [f, 1]),
    pack: 'Pack ' + (FIRST_PACK + Math.floor(i / PER_PACK)), title: `Pack ${FIRST_PACK + Math.floor(i / PER_PACK)} · Full Test ${i % PER_PACK + 1}` }))
);

/* "full:v7-1" -> the id of that built-in test; an id stays as it is */
const idOf = (from, builtinId) => (/^(?:full|part):/.test(from) ? builtinId('reading-' + from) : from);
const isLinked = (m) => !!(m && m.type === 'reading' && m.data && Array.isArray(m.data.links) && m.data.links.length);
const passageOf = (s, p) => (s.data.mode === 'full' ? (s.data.passages || [])[p - 1] || {} : { title: s.title, passage: s.data.passage, vocabText: s.data.vocabText });

/* the test as the panel keeps it, or null when a source is missing (sources: Map id -> test) */
function toMaterial(t, sources, builtinId) {
  const links = t.from.map(([from, p]) => ({ id: idOf(from, builtinId), p }));
  if (!links.every((l) => sources.has(l.id))) return null;
  const full = t.mode === 'full'; const first = passageOf(sources.get(links[0].id), links[0].p);
  return { title: t.title || first.title, pack: t.pack || '', premium: true, published: true,
    data: { mode: t.mode, durationMin: full ? 60 : 20, passageLabel: 'Passage ' + (full ? 1 : links[0].p) }, fixed: { links } };
}

/* a linked test with its passages and questions, in the same shape as every other test */
function resolve(m, sources) {
  const d = m.data, full = d.mode === 'full'; const passages = [], questions = [], images = []; let missing = false;
  d.links.forEach((l, k) => {
    const s = sources.get(l.id); if (!s || isLinked(s)) { missing = true; passages.push({ title: '', passage: '', vocabText: '' }); return; }
    const fromFull = s.data.mode === 'full'; const no = full ? k + 1 : Number(String(d.passageLabel || '').replace(/\D/g, '')) || 1; const p = passageOf(s, l.p);
    const mine = (x) => !fromFull || (Number(x && x.passage) || 1) === l.p;
    passages.push({ title: p.title || s.title, passage: p.passage || '', vocabText: p.vocabText || '' });
    (s.data.images || []).filter(mine).forEach((x) => images.push({ ...x, passage: full ? no : 1 }));
    (s.data.questions || []).filter(mine).forEach((q) => questions.push({ ...q, id: 'q' + (questions.length + 1), passage: full ? no : 1,
      gi: q.gi === undefined || q.gi === null || q.gi === '' ? q.gi : k * 100 + Number(q.gi),
      group: String(q.group || '').replace(/\b(Passage) [1-3]\b/gi, '$1 ' + no) }));
  });
  const text = full ? { passage: '', vocabText: '', passages } : { passage: passages[0].passage, vocabText: passages[0].vocabText };
  return { ...m, published: missing ? false : m.published, data: { ...d, ...text, images, questions } };   // a test that lost a passage is not shown
}
/* what is kept in the database of a linked test */
function stored(data) { const { passage, passages, vocabText, images, questions, ...rest } = data; return rest; }
/* the same test as its own copy: nothing is linked any more */
function unlinked(data) { const { links, ...rest } = data; return rest; }
/* for the list of the admin panel, which shows only how many questions there are and how many are explained */
const light = (m) => (isLinked(m) ? { ...m, data: { ...stored(m.data), questions: m.data.questions.map((q) => ({ explanation: q.explanation ? '+' : '' })) } } : m);

module.exports = { LIST, toMaterial, resolve, isLinked, stored, unlinked, light };
