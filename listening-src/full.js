'use strict';
/*
 * Built-in FULL Listening tests (Parts 1–4, 40 questions), written from the PDFs and their answer keys.
 *
 * Like reading-src/full.js: the server adds each of them ONCE to the admin panel (Admin → Listening · Full tests) as an ordinary
 * test of its pack on /full/listening, opening at /exam/listening/<id>. From then on the copy in the panel IS the test:
 * edit, lock, hide or remove it there. The explanations and the words are empty (in Volume 7 and 9 the transcript too): they are typed in the panel.
 * A test without a recording in audio.json is added Hidden.
 *
 *   listening-src/<volume>/test-N.js     the questions and the answers
 *   listening-src/<volume>/audio.json    N -> the address of the recording
 *
 * A block (groups) of a test:
 *   p part 1–4 · type as in the panel · title · instr / limit ("Complete … Write ONE WORD ONLY") or group = the whole instruction
 *   notes / sentence / summary / flowchart / box: text with ____ for every gap ("- " bullet, "## " sub-heading), a: the answers in order
 *   table: rows of cells, the headings first, a: the answers · mcq / mcq-multi: items [question, answer, options]
 *   matching / map: options, items [question, letter]; the picture of the map is `image` of the test (imagePart: the part it belongs to, 2 when not said)
 *   ev: the words of the transcript that give each answer, in the order of the answers (" || " between two)
 * transcript of a test: the recording in words, one "Speaker: text" line each; a line "PART 2" opens the next part
 */
const VOL7 = { code: 'v7', pack: 'Volume 7', title: 'Volume 7 Listening Full Test ', audio: require('./volume-7/audio.json') };
const PACK1 = { code: 'p1', pack: 'Pack 1', title: 'Pack 1 Listening Full Test ', audio: require('./pack-1/audio.json') };   // Tests 1–3 of the pack were typed in the panel
const PACK2 = { code: 'p2', pack: 'Pack 2', title: 'Pack 2 Listening Full Test ', audio: require('./pack-2/audio.json') };   // Tests 4–8 are made of other tests: listening-src/linked-list.js
const PACK3 = { code: 'p3', pack: 'Pack 3', title: 'Pack 3 Listening Full Test ', audio: require('./pack-3/audio.json') };
const PACK4 = { code: 'p4', pack: 'Pack 4', title: 'Pack 4 Listening Full Test ', audio: require('./pack-4/audio.json') };
const VOL9 = { code: 'v9', pack: 'Volume 9', title: 'Volume 9 Listening Full Test ', audio: require('./volume-9/audio.json') };
/* literal require()s, so Vercel bundles the files with the function */
const of = (vol, specs) => specs.map((spec) => ({ key: `${vol.code}-${spec.no}`, vol, spec }));
const LIST = [
  ...of(VOL7, [
    require('./volume-7/test-1'), require('./volume-7/test-2'), require('./volume-7/test-3'), require('./volume-7/test-4'),
    require('./volume-7/test-5'), require('./volume-7/test-6'), require('./volume-7/test-7'), require('./volume-7/test-8')
  ]),
  ...of(VOL9, [
    require('./volume-9/test-1'), require('./volume-9/test-2'), require('./volume-9/test-3'), require('./volume-9/test-4'),
    require('./volume-9/test-5'), require('./volume-9/test-6'), require('./volume-9/test-7'), require('./volume-9/test-8')
  ]),
  ...of(PACK1, [
    require('./pack-1/test-4'), require('./pack-1/test-5'), require('./pack-1/test-6'), require('./pack-1/test-7'),
    require('./pack-1/test-8'), require('./pack-1/test-9'), require('./pack-1/test-10')
  ]),
  ...of(PACK2, [
    require('./pack-2/test-1'), require('./pack-2/test-2'), require('./pack-2/test-3'), require('./pack-2/test-9'), require('./pack-2/test-10')
  ]),
  ...of(PACK3, [
    require('./pack-3/test-1'), require('./pack-3/test-2'), require('./pack-3/test-3'), require('./pack-3/test-4'),
    require('./pack-3/test-5'), require('./pack-3/test-6'), require('./pack-3/test-7'), require('./pack-3/test-8'),
    require('./pack-3/test-9'), require('./pack-3/test-10')
  ]),
  ...of(PACK4, [
    require('./pack-4/test-1')
  ])
];

const LIMIT = { 1: 'ONE WORD ONLY', '1n': 'ONE WORD AND/OR A NUMBER', 2: 'NO MORE THAN TWO WORDS', '2n': 'NO MORE THAN TWO WORDS AND/OR A NUMBER', 3: 'NO MORE THAN THREE WORDS', '3n': 'NO MORE THAN THREE WORDS AND/OR A NUMBER' };
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function instructionOf(g) {
  if (g.group) return g.group;
  if (g.type === 'mcq') return 'Choose the correct letter, **A**, **B** or **C**.';
  if (g.type === 'mcq-multi') return `Choose **TWO** letters, **A–${LETTERS[g.items[0][2].length - 1]}**.`;
  const what = { sentence: 'Complete the sentences below.', table: 'Complete the table below.' }[g.type] || 'Complete the notes below.';
  return `${g.instr || what} Write **${LIMIT[g.limit]}** for each answer.`;
}
/* the words around every gap (the question text of a typed block), as syncText() / syncTable() of admin-content.js make it */
const TRANSCRIPTS = require('./transcripts.json');   // Volume 7 and 9: the recordings in words, 'Volume 9 8' -> lines
const wordsAround = (line) => { const p = line.split('____'); return p.slice(1).map((after, k) => (p[k].split(/\s+/).filter(Boolean).slice(-9).join(' ') + ' ____ ' + after.split(/\s+/).filter(Boolean).slice(0, 7).join(' ')).trim()); };
const promptsOf = (g) => (g.table ? g.table.slice(1).flat().join('\n') : g.text || '').split('\n').flatMap((l) => wordsAround(l.replace(/^\s*##\s*/, '').replace(/^\s*[-–•*]\s*/, '')));

function questionsOf(t) {
  const out = [];
  t.spec.groups.forEach((g, gi) => {
    const around = promptsOf(g);
    const items = g.a ? g.a.map((a, k) => [around[k], a]) : g.items;
    if (g.a && around.length !== g.a.length) throw new Error(`${t.key}: group ${gi + 1} has ${around.length} gaps and ${g.a.length} answers`);
    items.forEach(([q, a, options], k) => out.push({ type: g.type, passage: g.p, gi, group: instructionOf(g), blockTitle: g.title || '', title: '', prompt: q, text: g.text,
      table: g.table ? JSON.stringify({ v: 2, rows: g.table, head: true, rowHead: false }) : undefined, options: options || g.options || [], answer: a, explanation: '', evidence: (g.ev && g.ev[k]) || '' }));
  });
  return out;
}

/* one test -> the material as the admin panel saves it (POST /api/admin/materials) */
function toMaterial(t) {
  const audio = t.vol.audio[t.spec.no] || '';
  return {
    type: 'listening', title: t.vol.title + t.spec.no, pack: t.vol.pack, description: '', premium: true, published: !!audio,   // Hidden until it has a recording
    data: { mode: 'full', durationMin: 30, instructions: '', images: t.spec.image ? [{ url: t.spec.image, caption: '', passage: t.spec.imagePart || 2 }] : [], audioUrl: audio, audioStart: 0, audioEnd: 0,
      transcript: t.spec.transcript || (TRANSCRIPTS[t.vol.pack + ' ' + t.spec.no] || []).join('\n'), vocabs: ['', '', '', ''], coverUrl: '', cardTypes: [], questions: questionsOf(t) }
  };
}

module.exports = { LIST, toMaterial };
