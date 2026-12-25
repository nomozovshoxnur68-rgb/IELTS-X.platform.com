'use strict';
/*
 * Built-in FULL Reading tests (three passages, 40 questions), written from the PDFs.
 *
 * They are not pages. The server adds each of them ONCE to the admin panel (Admin → Reading · Full tests) as an ordinary
 * test: it is listed in its pack on /full-tests/reading and opens at /full-tests/reading/<slug> (test-v7-1, test-p3-2 …).
 * From then on the copy in the admin panel IS the test – edit, lock, hide or remove it there. Changing a source file later
 * does not change that copy, and a test removed in the panel is not added again (seedBuiltinTests() in server.js).
 *
 *   reading-src/<pack>/test-N.js   the passages, the questions, the answers and the explanations (see README.md)
 *   reading-src/vocab/<pack>.js    the words of the Vocabulary tab, one text per passage:
 *                                  word (part of speech) | definition | o‘zbekcha      (the example is found in the passage)
 * LIST: `key` is the stable name of the built-in test and never changes (the server knows by it what was added).
 */
const set = (code, pack, vocab, tests) => tests.map(([spec, cardTypes], i) => ({
  key: `${code}-${i + 1}`, slug: `test-${code}-${i + 1}`, pack, cardTypes, spec, vocab: vocab[i + 1] || []
}));
const TF = 'True False Not Given', YN = 'Yes No Not Given', MH = 'Matching Headings', MI = 'Matching Information', MF = 'Matching Features';
const NC = 'Notes Completion', SC = 'Summary Completion', SE = 'Sentence Endings', SN = 'Sentence Completion', TC = 'Table Completion', MC = 'Multiple Choice', SA = 'Short Answer';
const DG = require('../assets/js/diagram-core');   // "Label the diagram"
/* literal require()s, so Vercel bundles the files with the function */
const LIST = [].concat(
  set('p3', 'Pack 3', require('./vocab/pack-3'), [
    [require('./pack-3/test-1'), [TF, MI, SE]], [require('./pack-3/test-2'), [NC, MH, MC]], [require('./pack-3/test-3'), [SC, MH, SA]],
    [require('./pack-3/test-4'), [SA, MH, MF]], [require('./pack-3/test-5'), [NC, MH, YN]]
  ]),
  set('v7', 'Volume 7', require('./vocab/volume-7'), [
    [require('./volume-7/test-1'), [NC, MH, YN]], [require('./volume-7/test-2'), [TF, MH, SA]], [require('./volume-7/test-3'), [NC, MI, MF]],
    [require('./volume-7/test-4'), [TC, MH, SN]], [require('./volume-7/test-5'), [TF, MH, SC]], [require('./volume-7/test-6'), [NC, MI, YN]],
    [require('./volume-7/test-7'), [TF, MI, MC]], [require('./volume-7/test-8'), [TC, MI, SC]], [require('./volume-7/test-9'), [TF, MH, SE]],
    [require('./volume-7/test-10'), [NC, MI, MC]]
  ]),
  set('v8', 'Volume 8', require('./vocab/volume-8'), [
    [require('./volume-8/test-1'), [TC, MF, MC]], [require('./volume-8/test-2'), [NC, MI, YN]], [require('./volume-8/test-3'), [TF, MH, SN]],
    [require('./volume-8/test-4'), [NC, MF, MC]], [require('./volume-8/test-5'), [MH, SC, SE]], [require('./volume-8/test-6'), [SC, SE, YN]]
  ]),
  set('v9', 'Volume 9', require('./vocab/volume-9'), [
    [require('./volume-9/test-1'), [TF, MH, SC]], [require('./volume-9/test-2'), [NC, MF, YN]], [require('./volume-9/test-3'), [TC, MH, YN]],
    [require('./volume-9/test-4'), [SN, MI, SE]], [require('./volume-9/test-5'), [NC, MH, SA]], [require('./volume-9/test-6'), [TC, MH, MC]],
    [require('./volume-9/test-7'), [NC, MC, SE]]
  ]),
  set('v10', 'Volume 10', require('./vocab/volume-10'), [
    [require('./volume-10/test-1'), [MF, MI, MC]], [require('./volume-10/test-2'), [TF, MF, SC]], [require('./volume-10/test-3'), [NC, MH, MF]],
    [require('./volume-10/test-4'), [SN, MH, YN]], [require('./volume-10/test-5'), [TF, MH, SE]], [require('./volume-10/test-6'), [NC, MI, MC]],
    [require('./volume-10/test-7'), [NC, MI, MC]], [require('./volume-10/test-8'), [NC, MI, SE]], [require('./volume-10/test-9'), [NC, MF, SC]]
  ])
);

/* ── the passage ── */
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii'];
const paragraphsOf = (p) => String(p.text || '').replace(/\r/g, '').split(/\n\s*\n/).map((x) => x.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean);
/* the text as the admin panel keeps it: the italic line first, "[A] …" marks a lettered paragraph (assets/js/passage-core.js) */
function passageText(p) {
  const list = paragraphsOf(p); let want = 0;
  const start = p.lettered ? list.findIndex((t, i) => /^A\s/.test(t) && /^B\s/.test(list[i + 1] || '')) : -1;
  // a letter may cover more than one paragraph, so without "A …" + "B …" side by side the first "A …" starts the letters
  const from = start >= 0 ? start : p.lettered ? list.findIndex((t) => /^A\s/.test(t)) : -1;
  const out = list.map((t, i) => {
    if (from < 0 || i < from || t.charAt(0) !== LETTERS[want] || !/^[A-Z]\s/.test(t)) return t;
    want++; return `[${t.charAt(0)}] ${t.slice(1).trim()}`;
  });
  if (p.subtitle) out.unshift(String(p.subtitle).trim().replace(/\.$/, ''));   // without a full stop the first line is set in italics
  return out.join('\n\n');
}

/* ── the words of a passage, each with the sentence it is used in ── */
const flat = (s) => String(s || '').replace(/[‘’]/g, "'").toLowerCase();
/* "coin (v)" -> coin, coins, coined, coining; "rely on" -> relies on; other forms are written in the list as { … }: "withhold {withheld} (v)" */
function finder(word) {
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const one = (w, i, all) => {
    const x = esc(flat(w)); if (w.length < 4 || (all.length > 1 && i > 0)) return x + '(?:s|es)?';
    const stem = x.replace(/(?:e|y)$/, '');
    return `${stem}(?:${x.slice(stem.length)}|${/y$/.test(x) ? 'i' : ''}(?:s|es|ed|d|ing|er|ers|ies|ied))(?:'s)?|${x}(?:${x.slice(-1)}(?:ed|ing)|s|es|ed|ing|ly)`;
  };
  return new RegExp(`(?:^|[^a-z])(${word.split(/\s+/).map((w, i, all) => `(?:${one(w, i, all)})`).join('\\s+')})(?![a-z])`);
}
function exampleOf(word, forms, p) {
  const sentences = paragraphsOf(p).map((t) => t.replace(/^(?:[A-Z]|##|\*)\s+(?=\S)/, (m, i, s) => (p.lettered || /^[#*]/.test(m) ? '' : m)))
    .concat(p.subtitle || []).reduce((a, t) => a.concat(t.match(/[^.!?]+(?:[.!?]+(?=[^\s’”)])[^.!?]*)*[.!?]*[’”)]*\s*/g) || [t]), []).map((s) => s.trim()).filter(Boolean);
  for (const w of [word].concat(forms)) {
    const re = finder(w);
    for (const s of sentences) {
      const m = re.exec(flat(s)); if (!m) continue;
      if (s.length <= 170) return s;
      // a long sentence: the words around ours
      const at = m.index; let a = Math.max(0, at - 75), b = Math.min(s.length, at + m[0].length + 80);
      if (a > 0) a = s.indexOf(' ', a) + 1; if (b < s.length) b = s.lastIndexOf(' ', b);
      return (a > 0 ? '… ' : '') + s.slice(a, b).replace(/[,;:–\s]+$/, '') + (b < s.length ? ' …' : '');
    }
  }
  return '';
}
function vocabText(lines, p, miss) {
  return String(lines || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const c = l.split('|').map((x) => x.trim()); const f = /\s*\{([^}]*)\}/.exec(c[0]); const head = c[0].replace(/\s*\{[^}]*\}/, '');
    const word = head.replace(/\s*\([^)]*\)\s*$/, '').trim();
    const ex = c[3] || exampleOf(word, f ? f[1].split(',').map((x) => x.trim()) : [], p);
    if (!ex && miss) miss.push(word);
    return [head, c[1] || '', c[2] || '', ex.replace(/\|/g, '/')].join(' | ');
  }).join('\n');
}

/* ── the questions ── */
const WORDS = { 1: 'ONE WORD ONLY', 2: 'NO MORE THAN TWO WORDS', 3: 'NO MORE THAN THREE WORDS',
  '1n': 'ONE WORD AND/OR A NUMBER', '2n': 'NO MORE THAN TWO WORDS AND/OR A NUMBER', '3n': 'NO MORE THAN THREE WORDS AND/OR A NUMBER' };
const TYPE = { headings: 'matching-headings', endings: 'matching-endings', wordbank: 'summary-words' };
const NB = ' NB You may use any letter more than once.';
const gaps = (s) => String(s || '').replace(/\{\{\}\}/g, '____');
/* the instruction without the "answer sheet" of the paper test */
const plainInstr = (s) => String(s || '').replace(/&ndash;/g, '–').replace(/<[^>]+>/g, '').replace(/ \(Questions \{R\}\)/g, '')
  .replace(/ Write your answers in box(?:es)? \{R\} on your answer sheet\./g, '').replace(/ In boxes \{R\} on your answer sheet, write$/, '')
  .replace(/,? in box(?:es)? \{R\} on your answer sheet/g, '').replace(/\s+/g, ' ').trim();
function instructionOf(g) {
  if (g.instruction) return plainInstr(g.instruction);
  const P = 'Reading Passage ' + (g.p || 1); const W = WORDS[g.limit] || WORDS[1]; const choose = ` Choose ${W} from the passage for each answer.`;
  const last = (n) => LETTERS[Math.max(0, n - 1)]; const count = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const n = (g.items || []).length;
  switch (g.type) {
    case 'tfng': return `Do the following statements agree with the information given in ${P}?`;
    case 'ynng': return `Do the following statements agree with the claims of the writer in ${P}?`;
    case 'mcq': return 'Choose the correct letter, A, B, C or D.';
    case 'mcq-multi': { const k = String(g.items[0].a).split(/[^A-Z]+/).filter(Boolean).length; return `Choose ${['', '', 'TWO', 'THREE', 'FOUR'][k]} letters, A–${last(g.items[0].opts.length)}.`; }
    case 'notes': return 'Complete the notes below.' + choose;
    case 'summary': return 'Complete the summary below.' + choose;
    case 'flowchart': return 'Complete the flow-chart below.' + choose;
    case 'table': return 'Complete the table below.' + choose;
    case 'sentence': return 'Complete the sentences below.' + choose;
    case 'diagram': return 'Label the diagram below.' + choose;
    case 'short': return 'Answer the questions below.' + choose;
    case 'headings': return `${P} has ${count[n] || n} paragraphs. Choose the correct heading for each paragraph from the list of headings below.`;
    case 'matching-info': return `${P} has ${count[g.count || 7]} paragraphs, A–${last(g.count || 7)}. Which paragraph contains the following information?` + (g.nb ? NB : '');
    case 'matching-features': return `Match each statement with the correct option, A–${last((g.options || []).length)}.` + (g.nb ? NB : '');
    case 'endings': return `Complete each sentence with the correct ending, A–${last((g.endings || []).length)}, below.`;
    case 'wordbank': return `Complete the summary using the list of words, A–${last((g.bank || []).length)}, below.`;
    default: return '';
  }
}
/* the words around every gap, as the admin panel writes them (gapContexts() in admin-content.js) */
const contexts = (line) => {
  const parts = String(line).split(/_{2,}/); const out = []; const w = (s) => s.split(/\s+/).filter(Boolean);
  for (let k = 0; k < parts.length - 1; k++) out.push((w(parts[k]).slice(-9).join(' ') + ' ____ ' + w(parts[k + 1]).slice(0, 7).join(' ')).trim());
  return out;
};
const lineGaps = (text) => String(text).split('\n').reduce((a, l) => a.concat(contexts(l.replace(/^\s*##\s*/, '').replace(/^\s*[-–•*]\s*/, ''))), []);
function questionsOf(spec) {
  const out = [];
  (spec.groups || []).forEach((g, gi) => {
    const items = g.items || []; const lettered = (list) => (list || []).map((t, k) => `${LETTERS[k]}. ${t}`);
    const base = { type: TYPE[g.type] || g.type, passage: g.p || 1, gi, group: instructionOf(g), blockTitle: g.type === 'matching-features' ? g.listTitle || '' : g.title || '', options: [] };
    let prompts = items.map((it) => it.q || '');
    if (g.type === 'headings') { base.options = g.headings.map((t, k) => `${ROMAN[k]}. ${t}`); prompts = items.map((it) => 'Paragraph ' + it.para); }
    else if (g.type === 'matching-info') base.options = LETTERS.slice(0, g.count || 7).split('');
    else if (g.type === 'matching-features') base.options = lettered(g.options);
    else if (g.type === 'endings') base.options = lettered(g.endings);
    else if (g.type === 'wordbank') { base.options = lettered(g.bank); base.text = gaps(g.prose); }
    else if (g.type === 'summary') base.text = gaps(g.prose);
    else if (g.type === 'diagram') base.diagram = DG.write(g.diagram);
    else if (g.type === 'notes') base.text = g.lines.map((l) => gaps(l).replace(/^--\s*/, '- ')).join('\n');
    else if (g.type === 'sentence') base.text = items.map((it) => it.q).join('\n');
    else if (g.type === 'flowchart') base.text = g.boxes.map((b) => gaps(b).split('\n').map((l) => l.trim()).filter(Boolean).join(' ')).join('\n');
    else if (g.type === 'table') {
      const rows = [g.headers || []].concat(g.rows).map((r) => r.map(gaps));
      base.table = JSON.stringify({ v: 2, rows, head: !!(g.headers || []).length, rowHead: false });
      if (!(g.headers || []).length) rows.shift();
      prompts = [].concat(...(g.rows || []).map((r) => [].concat(...r.map((c) => lineGaps(gaps(c))))));
    }
    if (base.text !== undefined) prompts = lineGaps(base.text);
    if (prompts.length !== items.length) throw new Error(`${spec.title}: group ${gi + 1} (${g.type}) has ${prompts.length} gaps and ${items.length} answers`);
    items.forEach((it, k) => out.push({ ...base, prompt: prompts[k], options: it.opts ? lettered(it.opts) : base.options, answer: String(it.a),
      explanation: it.en || '', explanationUz: it.uz || '', evidence: [].concat(it.ev || []).join('\n') }));
  });
  return out;
}

/* one test -> the material as the admin panel saves it (POST /api/admin/materials) */
function toMaterial(t, miss) {
  const s = t.spec;
  return {
    type: 'reading', title: s.title, pack: t.pack, description: '', premium: true, published: true,
    data: { mode: 'full', durationMin: s.minutes || 60, instructions: '', images: [], cardTypes: t.cardTypes,
      passages: s.passages.map((p, i) => ({ title: p.title, passage: passageText(p), vocabText: vocabText(t.vocab[i], p, miss) })), questions: questionsOf(s) },
    // kept by the server next to the content (the panel cannot change them): the address, and the name the browser saves the answers under
    fixed: { slug: t.slug, storeKey: 'cdi_reading_v3_' + s.key + '_' + s.no }
  };
}

// questionsOf, passageText and vocabText also serve the part passages written in this format (reading-src/part)
module.exports = { LIST, toMaterial, questionsOf, passageText, vocabText };
