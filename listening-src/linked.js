'use strict';
/*
 * Listening tests made of the parts of other Listening tests (the same idea as reading-src/linked.js).
 *
 *   PARTS   a part of a Full test as a Part practice test (/practice/sections): it plays its own piece of the recording of the Full test
 *   FULLS   four Part practice sections as a Full test: the four recordings one after the other in one file (audio), `at` = the second each one starts
 *
 * Such a test keeps only data.links = [{ id, p }]; the questions, answers, explanations, words, pictures and the transcript are read from the
 * sources each time (resolve()). The recording of a Part test is that of its Full test, so audioStart / audioEnd have to be set again when the
 * Full test gets a recording with other timing. The server adds each test once (seedBuiltinTests() in server.js).
 */
const { PARTS, FULLS } = require('./linked-list');

const LIST = [].concat(
  PARTS.map(([from, p, start, end, plan, title, noText]) => ({ key: `part:${from}:${p}`, mode: 'part', plan, title, start, end, noText: !!noText, from: [[from, p]] })),
  FULLS.map((x) => ({ key: 'full:' + x.from.join('+'), mode: 'full', plan: x.plan, title: x.title, pack: x.pack, audio: x.audio, at: x.at, from: x.from.map((f) => [f, 1]) }))
);

const idOf = (from, builtinId) => (/^(?:full|part):/.test(from) ? builtinId('listening-' + from) : from);
const isLinked = (m) => !!(m && m.type === 'listening' && m.data && Array.isArray(m.data.links) && m.data.links.length);
const partNo = (x) => Math.min(4, Math.max(1, Number(x && x.passage) || 1));
const sectionOf = (d) => Number(String(d.sectionLabel || '').replace(/\D/g, '')) || 1;

/* the lines of one part of the transcript of a Full test ("PART 2", "Part 2 · Questions 11–20", "PART 2 – Driving lessons" open a part) */
function transcriptOf(text, p) {
  const out = []; let now = 0, seen = false;
  String(text || '').split(/\r?\n/).forEach((l) => {
    const m = /^\W*(?:part|section)\s*([1-4])\s*(?:$|[:.\-–—·]\s*(?!You will)|questions?\b)/i.exec(l.trim());
    if (m && Number(m[1]) >= now) { now = Number(m[1]); seen = true; return; }
    if (now === p) out.push(l);
    const end = /\bend of (?:part|section)\s+(1|2|3|one|two|three)\b/i.exec(l);   // a transcript without the line "PART 3": what follows the end of Part 2
    if (end && now) now = Math.max(now, (Number(end[1]) || ['one', 'two', 'three'].indexOf(end[1].toLowerCase()) + 1) + 1);
  });
  return seen ? out.join('\n').trim() : '';
}
/* the pictures of a part of a Full test: the one marked for it; a single unmarked map belongs to the part that has the map */
function imagesOf(d, p) {
  const list = d.images || []; const unmarked = list.length && list.every((x) => partNo(x) === 1);
  const map = unmarked ? (d.questions || []).find((q) => q.type === 'map') : null;
  return list.filter((x) => (map ? partNo(map) : partNo(x)) === p);
}

/* the test as the panel keeps it, or null when a source is missing (sources: Map id -> test) */
function toMaterial(t, sources, builtinId) {
  const links = t.from.map(([from, p], i) => ({ id: idOf(from, builtinId), p, ...(t.at ? { at: t.at[i] } : {}), ...(t.noText ? { noText: true } : {}) }));
  if (!links.every((l) => sources.has(l.id))) return null;
  const full = t.mode === 'full';
  return { title: t.title, pack: t.pack || '', premium: true, published: true, fixed: { links },
    data: { mode: t.mode, durationMin: full ? 30 : 10, sectionLabel: 'Section ' + (full ? 1 : links[0].p), audioUrl: full ? t.audio : '', audioStart: full ? 0 : t.start, audioEnd: full ? 0 : t.end } };
}

/* a linked test with its questions, in the same shape as every other test */
function resolve(m, sources) {
  const d = m.data, full = d.mode === 'full'; const questions = [], images = [], vocabs = [], transcript = []; let missing = false, audioUrl = d.audioUrl || '';
  d.links.forEach((l, k) => {
    const s = sources.get(l.id); if (!s || isLinked(s)) { missing = true; vocabs.push(''); return; }
    const sd = s.data, fromFull = sd.mode === 'full'; const no = full ? k + 1 : 1; const shift = full ? (Number(l.at) || 0) - (Number(sd.audioStart) || 0) : 0;
    if (!full) audioUrl = sd.audioUrl || '';
    vocabs.push((fromFull ? (sd.vocabs || [])[l.p - 1] : sd.vocabText) || '');
    const text = l.noText ? '' : fromFull ? transcriptOf(sd.transcript, l.p) : String(sd.transcript || '').trim();
    if (text) transcript.push(full ? `PART ${no}\n${text}` : text);
    (fromFull ? imagesOf(sd, l.p) : sd.images || []).forEach((x) => images.push({ ...x, passage: no }));
    (sd.questions || []).filter((q) => !fromFull || partNo(q) === l.p).forEach((q) => questions.push({ ...q, id: 'q' + (questions.length + 1), passage: no,
      gi: q.gi === undefined || q.gi === null || q.gi === '' ? q.gi : k * 100 + Number(q.gi), ...(Number(q.at) > 0 ? { at: Number(q.at) + shift } : {}) }));
  });
  return { ...m, published: missing ? false : m.published, data: { ...d, audioUrl, images, questions, transcript: transcript.join('\n'), ...(full ? { vocabText: '', vocabs } : { vocabText: vocabs[0] }) } };
}
/* what is kept in the database of a linked test: the recording only when it is its own */
function stored(data) { const { images, questions, transcript, vocabText, vocabs, audioUrl, ...rest } = data; return rest.mode === 'full' ? { ...rest, audioUrl } : rest; }
function unlinked(data) { const { links, ...rest } = data; return rest; }
const light = (m) => (isLinked(m) ? { ...m, data: { ...stored(m.data), audioUrl: m.data.audioUrl, questions: m.data.questions.map((q) => ({ explanation: q.explanation ? '+' : '' })) } } : m);

module.exports = { LIST, idOf, toMaterial, resolve, isLinked, stored, unlinked, light };
