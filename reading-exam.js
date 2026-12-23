'use strict';
/* ====
   reading-exam.js -- turns a Reading test made in the admin panel into the same
   real-exam page that pessages/test-19, 20 and 21 use (reading.js + reading.css).

   buildExamHtml(material, templateHtml) -> full HTML string.
   The template is pessages/test-19.html; only its data script, its titles and
   its relative paths are replaced. Every question type below is understood by
   reading.js: tfng, ynng, mcq, mcq-multi, notes, matching-info,
   matching-features, matching-headings, diagram (a picture with labels and
   boxes to type in: assets/js/diagram-core.js, assets/css/diagram.css).
   ==== */

const esc = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const passageCore = require('./assets/js/passage-core');   // the paragraphs of a passage and their letters (the admin panel uses the same)
const diagram = require('./assets/js/diagram-core');       // "Label the diagram" with typed answers
const safeUrl = (u) => (/^(\/(uploads|assets|api\/media)\/[^"'<>\s]*|https:\/\/[^"'<>\s]+)$/i.test(String(u || '')) ? String(u) : '');
const ROMAN = /^(i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii)$/i;
/* the word limit of a completion block, read from its instruction ("ONE WORD ONLY", "NO MORE THAN TWO WORDS" …) */
const wordLimitOf = (g) => { const s = String(g || '').toUpperCase(); return /\bONE WORD/.test(s) ? 1 : /\bTWO WORDS/.test(s) ? 2 : /\bTHREE WORDS/.test(s) ? 3 : /\bNAMES OF\b/.test(s) ? 6 : 0; };   // "the names of TWO PLACES": longer answers
/* a Part test is numbered like its passage in the real paper: Passage 1 = 1–13, Passage 2 = 14–26, Passage 3 = 27–40 */
const partSlot = (d) => (/3/.test(String(d && d.passageLabel || '')) ? 3 : /2/.test(String(d && d.passageLabel || '')) ? 2 : 1);
const FIRST_NO = { 1: 1, 2: 14, 3: 27 };
/* "Questions 1–5" is printed by the player itself, so it is cut off a typed / pasted instruction */
const cleanInstr = (g) => String(g || '').replace(/^\s*(?:questions?|savollar)\s+\d+\s*(?:[-\u2013\u2014]|to|dan)\s*\d+\s*[:.\-\u2013\u2014]?\s*/i, '').trim();

/* ── Evidence for the passage highlight ──
   Each explanation gets `highlights`: the words the student should see lit up in the passage.
   Taken from the question's own "evidence" field, else from the words quoted in the explanation
   ("..." or '...', cut at ellipses). Only phrases really found in the passage are kept, so a typo
   never breaks anything; with none found, the player falls back to the best-matching sentence. */
const normTxt = (t) => String(t || '').replace(/[\u2018\u2019\u201b\u02bc]/g, "'").replace(/[\u201c\u201d\u201f]/g, '"').replace(/[\u2010-\u2015]/g, '-').replace(/\s+/g, ' ').toLowerCase();
function quotedPhrases(text) {
  const t = String(text || '').replace(/\s+/g, ' '); const out = [];
  const re = /["\u201c\u201d]([^"\u201c\u201d]{6,}?)["\u201c\u201d]|(?:^|[\s(\u2014\u2013:-])['\u2018]((?:[^'\u2018\u2019]|['\u2019](?=[a-z]))+?)['\u2019](?=[\s.,;:)!?\u2014\u2013-]|$)/g;
  let m;
  while ((m = re.exec(t))) (m[1] || m[2] || '').split(/\s*(?:\u2026|\.\.\.)\s*/).forEach((f) => {
    f = f.replace(/^[\s,.;:\u2014\u2013-]+|[\s,.;:\u2014\u2013-]+$/g, '');
    if (f.split(/\s+/).length >= 2 && f.length >= 8) out.push(f);
  });
  return out;
}
function evidenceOf(q, passageText) {
  const hay = normTxt(passageText);
  const raw = [].concat(String(q.evidence || '').split(/\n|\s*\|\|\s*/)).map((x) => x.trim()).filter(Boolean);
  const cands = raw.length ? raw.reduce((a, x) => a.concat(x.split(/\s*(?:\u2026|\.\.\.)\s*/)), []) : quotedPhrases(q.explanation);
  return cands.map((x) => x.replace(/^["'\u201c\u2018]+|["'\u201d\u2019]+$/g, '').trim()).filter((x) => x.length >= 4 && hay.includes(normTxt(x)));
}

/* A block of questions ("Questions 1-5 ...") is typed once in the admin panel. Older tests repeated the heading and the option list on every
   question; newer ones carry a group number (gi). Either way: a question that has no heading / no options of its own continues the block above
   when it is the same type, so one block never falls apart into several. */
function inheritGroups(list) {
  const SHARED = ['matching', 'map', 'box'];
  const out = []; let prev = null;
  (Array.isArray(list) ? list : []).forEach((q0) => {
    const q = Object.assign({}, q0 || {});
    const hasGi = q.gi !== undefined && q.gi !== null && q.gi !== '';
    if (prev && prev.type === q.type && (!hasGi || prev.gi === q.gi)) {
      if (!String(q.group || '').trim()) q.group = prev.group || '';
      if (!String(q.blockTitle || '').trim()) q.blockTitle = prev.blockTitle || '';
      if (SHARED.includes(q.type) && !(Array.isArray(q.options) && q.options.length)) q.options = (prev.options || []).slice();
    }
    out.push(q); prev = q;
  });
  return out;
}

function passageHtml(d, title) {
  const imgs = (d.images || []).map((i) => safeUrl(i.url)).filter(Boolean)
    .map((u) => `<p><img class='pass-img' alt='' src='${esc(u)}'></p>`).join('');
  const rows = passageCore.split(d.passage).filter((r, i) => !(i === 0 && !r.l && r.k === 'p' && r.t.toLowerCase() === String(title || '').trim().toLowerCase()));
  const start = rows.findIndex((r) => r.l);
  const paras = rows.map((r, i) => {
    // the letter stands on its own line above its paragraph (reading.css: .para-letter), as in the computer test
    if (r.l) return `<p class="para-lettered"><strong class="para-letter">${esc(r.l)}</strong> ${esc(r.t).replace(/\n/g, '<br>')}</p>`;
    if (r.k === 'sub') return `<p class="pass-sub"><strong>${esc(r.t)}</strong></p>`;              // "## Coasting through history": a bold sub-heading
    if (r.k === 'foot') return `<p class="pass-foot"><small>* ${esc(r.t)}</small></p>`;            // "* state housing: …": a small footnote
    // the short line under the title ("Could the vast towers … of the future?"), set apart from the passage (.pass-lead):
    // the first paragraph when it is short and does not end like a sentence, or any short paragraph before paragraph A
    const p = r.t; const lead = i === 0 && p.length < 200 && !/[.!]$/.test(p) || (start > 0 && i < start && p.length < 260);
    return lead ? `<p class="pass-lead"><em>${esc(p)}</em></p>` : `<p>${esc(p).replace(/\n/g, '<br>')}</p>`;
  }).join('');
  return `<div>${imgs}${paras}</div>`;
}

const tfWord = (v, yn) => {
  const g = String(v || '').trim().toLowerCase();
  if (/^n(ot)?\s*g|^ng$|not\s*given/.test(g)) return 'NOT GIVEN';
  if (yn) return /^y/.test(g) ? 'YES' : 'NO';
  return /^t/.test(g) ? 'TRUE' : 'FALSE';
};
const optTok = (o, i) => { const m = /^\s*([A-Za-z0-9]{1,5})[.):]\s+([\s\S]*)$/.exec(String(o || '')); return m ? { l: m[1], t: m[2] } : { l: String.fromCharCode(65 + i), t: String(o || '') }; };

/* A flow-chart: one box per step. The arrows typed or pasted with it ("↓" on its own line, or "box ↓ box" on one line)
   only separate the boxes; the player draws the arrows itself (before, every "↓" line became an empty-looking box and
   "step ↓ step" stayed in one box). */
const FLOW_SPLIT = /\s*[↓▼▾⬇→➡⇓⇩⤵]+\s*/;
const FLOW_GAP = /_{2,}|\.{4,}|…{2,}/;
const flowBoxes = (text) => String(text || '').replace(/\r/g, '').split('\n')
  .reduce((all, l) => all.concat(l.split(FLOW_SPLIT)), [])
  .map((l) => l.replace(BULLET, '').trim()).filter((l) => l && !/^[|vV]+$/.test(l));
/* Older tests (and pasted ones) keep a flow-chart as single "completion" questions whose prompts carry the steps and the
   arrows ("Tobin found a human skull ↓ The ____ were called"): such a run of questions becomes one flow-chart block,
   one box per step, every question keeping its own gap and answer. */
function legacyFlowcharts(questions) {
  const isFlowQ = (q) => ['completion', 'short', 'notes'].includes(q.type) && (/flow-?\s?chart/i.test(String(q.group || '')) || FLOW_SPLIT.test(String(q.prompt || '')));
  const keyOf = (q) => String(q.gi == null ? '' : q.gi) + '|' + String(q.group || '') + '|' + String(q.passage || '');
  const out = questions.slice();
  for (let i = 0; i < out.length; i++) {
    if (!isFlowQ(out[i]) || String(out[i].text || '').trim()) continue;
    let j = i; const k = keyOf(out[i]);
    while (j + 1 < out.length && isFlowQ(out[j + 1]) && keyOf(out[j + 1]) === k) j++;
    const run = out.slice(i, j + 1);
    // a run is a flow-chart when the instruction says so, or its prompts carry arrows
    if (!/flow-?\s?chart/i.test(String(out[i].group || '')) && !run.some((q) => FLOW_SPLIT.test(String(q.prompt || '')))) { i = j; continue; }
    const lines = [];
    run.forEach((q) => {
      const parts = flowBoxes(q.prompt);
      if (!parts.length) parts.push('');
      if (!parts.some((x) => FLOW_GAP.test(x))) parts[parts.length - 1] = (parts[parts.length - 1] + ' ____').trim();   // every question has its gap
      lines.push(...parts);
    });
    const text = lines.join('\n');
    for (let n = i; n <= j; n++) out[n] = { ...out[n], type: 'flowchart', text };
    i = j;
  }
  return out;
}

function buildSections(questions, startN) {
  questions = legacyFlowcharts(inheritGroups(questions));
  const sections = []; let n = startN || 1; let cur = null; let key = ''; const built = new Set();
  const headings = []; const slots = [];
  const defaultTitle = { notes: 'Note Completion', summary: 'Summary Completion', wordbank: 'Summary Completion', sentence: 'Sentence Completion', short: 'Short Answer', flowchart: 'Flow-chart Completion', diagram: 'Diagram Labelling', 'sentence-endings': 'Sentence Endings', table: 'Table Completion', tfng: 'True / False / Not Given', ynng: 'Yes / No / Not Given', mcq: 'Multiple Choice', 'matching-info': 'Matching Information', 'matching-features': 'Matching', 'matching-headings': 'Matching Headings' };
  const defaultInstr = {
    notes: 'Complete the answers below. Write <b>NO MORE THAN THREE WORDS</b> from the passage for each answer.',
    table: 'Complete the table below. Write <b>NO MORE THAN THREE WORDS</b> from the passage for each answer.',
    summary: 'Complete the summary below. Write <b>NO MORE THAN THREE WORDS</b> from the passage for each answer.',
    wordbank: 'Complete the summary using the list of words. Choose the correct answer and move it into the gap.',
    sentence: 'Complete the sentences below. Write <b>NO MORE THAN THREE WORDS</b> from the passage for each answer.',
    short: 'Answer the questions below. Write <b>NO MORE THAN THREE WORDS</b> from the passage for each answer.',
    flowchart: 'Complete the flow-chart below. Write <b>NO MORE THAN THREE WORDS</b> from the passage for each answer.',
    diagram: 'Label the diagram below. Write <b>NO MORE THAN THREE WORDS</b> from the passage for each answer.',
    'sentence-endings': 'Complete each sentence with the correct ending below.',
    tfng: 'Do the following statements agree with the information given in the passage? Choose <b>TRUE</b>, <b>FALSE</b> or <b>NOT GIVEN</b>.',
    ynng: 'Do the following statements agree with the views of the writer? Choose <b>YES</b>, <b>NO</b> or <b>NOT GIVEN</b>.',
    mcq: 'Choose the correct letter, <b>A</b>, <b>B</b>, <b>C</b> or <b>D</b>.',
    'matching-info': 'Which paragraph contains the following information? Write the correct letter in the boxes.',
    'matching-features': 'Match each statement with the correct option. Write the correct letter in the boxes.',
    'matching-headings': 'Choose the correct heading for each paragraph from the list of headings below.'
  };
  const open = (type, q, extra) => {
    const gi = (q.gi === undefined || q.gi === null || q.gi === '') ? '' : String(q.gi);
    const k = type + '|' + gi + '|' + (q.group || '') + '|' + (extra || '');
    if (cur && k === key) return cur;
    cur = { type, num: '', title: defaultTitle[type] || 'Questions', instruction: cleanInstr(q.group) ? esc(cleanInstr(q.group)) : (defaultInstr[type] || ''), items: [] };
    // the title printed above a summary / flow-chart / table ("How ambergris is formed") or above an option list ("List of Categories")
    const bt = String(q.blockTitle || '').trim();
    if (bt && type === 'notes') cur.noteTitle = esc(bt);
    if (bt && type === 'matching-features') cur.bankLabel = esc(bt);
    key = k; sections.push(cur); return cur;
  };
  for (const q of questions) {
    // a one-column "table" reads better as notes
    const t = q.type === 'table' && tableCols(q.table) < 2 ? 'completion' : q.type;
    if (t === 'table') {
      const sec = open('table', q); sec.wordLimit = sec.wordLimit || wordLimitOf(q.group) || 3;
      if (!sec.rows) {   // the first gap of this table: its gaps are numbered from here, row by row
        const tb = tableOf(q.table); const cols = tableCols(q.table); let g = n;
        const pad = (r) => r.concat(Array(Math.max(0, cols - r.length)).fill(''));
        const fill = (s) => esc(s).replace(TABLE_GAP, () => '{{' + (g++) + '}}');
        if (tb.head) sec.headers = pad(tb.rows[0] || []).map((c) => cellHtml(c, esc));
        sec.rows = (tb.head ? tb.rows.slice(1) : tb.rows).map((r) => pad(r).map((c) => cellHtml(c, fill)));
        if (tb.rowHead) sec.rowHeaders = true;   // the first column in bold
        const bt = String(q.blockTitle || '').trim(); if (bt) sec.tableTitle = esc(bt);   // printed in the first row of the table
      }
      sec.items.push({ id: n, answer: String(q.answer || ''), label: '' }); n += 1;
      continue;
    }
    if (t === 'diagram' && diagram.read(q.diagram)) {   // a picture with its labels: the boxes are numbered label by label
      const sec = open('diagram', q);
      if (!sec.dg) {
        sec.wordLimit = wordLimitOf(q.group) || 3;
        const bt = String(q.blockTitle || '').trim(); if (bt) sec.noteTitle = esc(bt);
        sec.dg = diagram.html(q.diagram, n, (no) => '{{' + no + '}}');
      }
      sec.items.push({ id: n, answer: String(q.answer || ''), label: esc(q.prompt || '') }); n += 1;
      continue;
    }
    if (TEXT_SEC[t]) {   // the text of the block, its gaps numbered from here
      const sec = open(TEXT_SEC[t], q);
      if (!built.has(sec)) {
        built.add(sec); let g = n; const fill = (s) => esc(s).replace(TABLE_GAP, () => '{{' + (g++) + '}}');
        const text = String(q.text || '').replace(/\r/g, ''); const bt = String(q.blockTitle || '').trim(); if (bt) sec.noteTitle = esc(bt);
        if (t === 'summary' || t === 'summary-words') sec.prose = text.split(/\n\s*\n/).map((p) => fill(p.replace(/\s*\n\s*/g, ' ').trim())).filter(Boolean).join('<br><br>');
        else if (t === 'flowchart') sec.boxes = flowBoxes(text).map(fill);
        else sec.lines = text.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const h = /^##\s*(.*)$/.exec(l); return h ? '## ' + fill(h[1]) : BULLET.test(l) ? '- ' + fill(l.replace(BULLET, '')) : fill(l); });
        // a list of words: the student moves one into each gap; the words sit under the text, as in the computer test
        if (t === 'summary-words') { sec.bank = (q.options || []).map(optTok).map((k) => ({ id: String(k.l).toUpperCase(), word: esc(k.t) })); sec.bankBelow = true; }
        else sec.wordLimit = sec.wordLimit || wordLimitOf(q.group) || 3;
      }
      sec.items.push({ id: n, answer: t === 'summary-words' ? String(q.answer || '').trim().toUpperCase() : String(q.answer || ''), label: '' }); n += 1;
      continue;
    }
    if (t === 'matching-headings') {
      const toks = (q.options || []).map(optTok);
      if (!headings.length) toks.forEach((k, i) => headings.push({ id: (ROMAN.test(k.l) ? k.l : ROMAN_LIST[i] || String(i + 1)).toLowerCase(), text: esc(k.t) }));
      const m = /^(?:paragraph|section)?\s*([A-Z])\b/i.exec(String(q.prompt || '').trim());
      slots.push({ letter: m ? m[1].toUpperCase() : String.fromCharCode(64 + slots.length + 1), qNum: n });
      open('matching-headings', q).items.push({ id: n, answer: String(q.answer || '').trim().toLowerCase() }); n += 1;
      continue;
    }
    if (t === 'matching-info') {   // which paragraph: the letters only (typed, or "A–H" in the instruction, else A–G)
      let letters = (q.options || []).map(optTok).map((k) => String(k.l).toUpperCase());
      if (!letters.length) { const hm = /\bA\s*[\u2013\u2014-]\s*([B-L])\b/.exec(String(q.group || '')); letters = 'ABCDEFGHIJKL'.slice(0, hm ? hm[1].charCodeAt(0) - 64 : 7).split(''); }
      const sec = open('matching-info', q, letters.join('')); sec.options = letters;
      sec.items.push({ id: n, answer: String(q.answer || '').trim().toUpperCase(), label: gapLabel(q.prompt, n) }); n += 1;
      continue;
    }
    if (t === 'matching-features' || t === 'matching-endings') {
      const toks = (q.options || []).map(optTok);
      if (t === 'matching-features') {
        const sec = open('matching-features', q, JSON.stringify(toks));
        sec.bankLabel = sec.bankLabel || 'List of options'; sec.people = toks.map((k) => ({ l: String(k.l).toUpperCase(), name: esc(k.t) }));
        sec.items.push({ id: n, answer: String(q.answer || '').trim().toUpperCase(), label: gapLabel(q.prompt, n) });
      } else {
        const sec = open('sentence-endings', q, JSON.stringify(toks)); sec.endings = toks.map((k) => ({ l: String(k.l).toUpperCase(), text: esc(k.t) }));
        sec.items.push({ id: n, answer: String(q.answer || '').trim().toUpperCase(), stem: esc(q.prompt) });
      }
      n += 1;
      continue;
    }
    if (t === 'short') {   // a question (or a sentence with ____) and a typed answer
      const parts = String(q.prompt || '').split(/_{2,}|\.{4,}|\u2026{2,}/);
      const sec = open('short', q); sec.wordLimit = sec.wordLimit || wordLimitOf(q.group) || 3;
      sec.items.push({ id: n, answer: String(q.answer || ''), label: esc((parts[0] || '').trim()), after: esc(parts.slice(1).join(' ').trim()) }); n += 1;
      continue;
    }
    if (t === 'tfng' || t === 'ynng') {
      open(t, q).items.push({ id: n, answer: tfWord(q.answer, t === 'ynng'), label: esc(q.prompt) }); n += 1;
    } else if (t === 'mcq') {
      open('mcq', q).items.push({ id: n, answer: String(q.answer || 'A').trim().charAt(0).toUpperCase(), label: esc(q.prompt), options: (q.options || []).map((o, i) => { const k = optTok(o, i); return k.l + '. ' + esc(k.t); }) }); n += 1;
    } else if (t === 'mcq-multi') {
      const letters = String(q.answer || '').toUpperCase().split(/[^A-Z]+/).filter(Boolean);
      const sec = { type: 'mcq-multi', gid: 'g' + n, num: '', title: 'Choose ' + (letters.length === 2 ? 'TWO' : letters.length) + ' answers', instruction: cleanInstr(q.group) ? esc(cleanInstr(q.group)) : 'Choose the correct letters.', prompt: esc(q.prompt),
        options: (q.options || []).map((o, i) => { const k = optTok(o, i); return { l: String.fromCharCode(65 + i), t: esc(k.t) }; }), items: [] };
      (letters.length ? letters : ['A']).forEach((l) => { sec.items.push({ id: n, answer: l }); n += 1; });
      sections.push(sec); cur = null; key = '';
    } else if (t === 'matching' || t === 'map') {
      const toks = (q.options || []).map(optTok);
      if (toks.length && toks.every((k) => ROMAN.test(k.l)) && t === 'matching') {
        if (!headings.length) toks.forEach((k) => headings.push({ id: k.l.toLowerCase(), text: esc(k.t) }));
        const m = /^(?:paragraph\s*)?([A-Z])\b/i.exec(String(q.prompt || '').trim());
        slots.push({ letter: m ? m[1].toUpperCase() : String.fromCharCode(64 + slots.length + 1), qNum: n });
        open('matching-headings', q).items.push({ id: n, answer: String(q.answer || '').trim().toLowerCase() }); n += 1;
      } else if (toks.length && toks.every((k) => k.t.length <= 1 || k.t === k.l)) {
        const sec = open('matching-info', q, JSON.stringify(toks.map((k) => k.l)));
        sec.options = toks.map((k) => k.l);
        sec.items.push({ id: n, answer: String(q.answer || '').trim().toUpperCase(), label: gapLabel(q.prompt, n) }); n += 1;
      } else {
        const sec = open('matching-features', q, JSON.stringify(toks));
        sec.bankLabel = sec.bankLabel || 'List of options'; sec.people = toks.map((k) => ({ l: k.l, name: esc(k.t) }));
        sec.items.push({ id: n, answer: String(q.answer || '').trim().toUpperCase(), label: gapLabel(q.prompt, n) }); n += 1;
      }
    } else {   // short / completion
      const parts = String(q.prompt || '').split(/_{2,}|\.{4,}|…{2,}/);
      const sec = open('notes', q); sec.wordLimit = sec.wordLimit || wordLimitOf(q.group) || 3;
      sec.items.push({ id: n, answer: String(q.answer || ''), label: esc((parts[0] || '').trim()), after: esc(parts.slice(1).join(' ').trim()) }); n += 1;
    }
  }
  return { sections, headings, slots, total: n - 1 };
}

/* a table typed in the admin panel: first line = column headings, one row per line, cells split by | (or a tab), ____ = a gap */
const TABLE_GAP = /_{2,}|\.{4,}|\u2026{2,}/g;
/* a row of a matching grid with ____ in it (a summary with a list of words typed as matching: "... has changed the ____ the
   wearers have ...") showed the underscores. The gap is the place of the answer: a box with the number of the question, as on the paper. */
const gapLabel = (prompt, no) => esc(prompt).replace(TABLE_GAP, () => `<span class="mg-blank">${no}</span>`);
const tableRowsOf = (t) => String(t || '').replace(/\r/g, '').split('\n').map((l) => l.trim()).filter(Boolean)
  .map((l) => l.replace(/^\|\s*|\s*\|$/g, '').split(/\s*\|\s*|\t+/).map((c) => c.trim()));
/* the table of an admin test: { rows, head, rowHead } saved as JSON (a cell may have several lines, "- " = a bullet),
   or, in older tests, "a | b" rows with the column headings on the first line */
function tableOf(t) {
  const s = String(t || '').trim();
  if (s.charAt(0) === '{') { try { const o = JSON.parse(s); if (Array.isArray(o.rows)) return { rows: o.rows.map((r) => (Array.isArray(r) ? r.map((c) => String(c == null ? '' : c)) : [''])), head: o.head !== false, rowHead: !!o.rowHead }; } catch (e) { /* old rows */ } }
  return { rows: tableRowsOf(s), head: true, rowHead: false };
}
const tableCols = (t) => tableOf(t).rows.reduce((m, r) => Math.max(m, r.length), 0);
/* one cell -> HTML: its lines, bullets as a list, every ____ through fill() */
function cellHtml(text, fill) {
  let html = ''; let ul = false;
  String(text || '').split('\n').map((l) => l.trim()).filter(Boolean).forEach((l) => {
    if (BULLET.test(l)) { if (!ul) { html += '<ul class="tc-ul">'; ul = true; } html += '<li>' + fill(l.replace(BULLET, '')) + '</li>'; }
    else { if (ul) { html += '</ul>'; ul = false; } html += '<div class="tc-line">' + fill(l) + '</div>'; }
  });
  return html + (ul ? '</ul>' : '');
}
/* notes, summaries, sentences, flow-charts typed in the admin panel: the block's text, ____ = a gap. Notes: "- " a bullet,
   "## " a sub-heading; a summary is running text (an empty line = a new paragraph); a flow-chart has one box per line. */
const TEXT_SEC = { notes: 'notes', summary: 'summary', 'summary-words': 'wordbank', sentence: 'sentence', flowchart: 'flowchart' };
const BULLET = /^\s*[-\u2013\u2022\u25cf\u25aa\u25e6\u00b7*]\s*/;
const ROMAN_LIST = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii'];

const isFull = (material) => !!(material && material.data && material.data.mode === 'full');
/* a Part test in the "Pre-test" pack has up to 49 questions, numbered from 1, whatever the passage tag says */
const isPreTest = (material) => !isFull(material) && /^pre[\s_-]*test$/i.test(String((material && material.pack) || '').trim());

/* The words of the Vocabulary tab (the modern answer review), one per line as typed in the admin panel:
     word (part of speech) | definition | translation | example        (or columns copied from a table)
   Two columns are the word and its translation: "venerable | hurmatli". */
function vocabularyOf(text) {
  const seen = new Set();
  return String(text || '').replace(/\r/g, '').split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 80).map((l) => {
    const c = l.split(l.includes('\t') ? '\t' : '|').map((x) => x.trim());
    const m = /^(.*?)\s*\(([^)]{1,24})\)\s*$/.exec(c[0]) || [null, c[0], ''];
    const word = String(m[1] || '').replace(/^\d+[.)]\s*/, '').trim(); if (!word) return null;
    const two = c.length === 2;
    return { word, pos: m[2] || '', def: two ? '' : c[1] || '', uz: two ? c[1] : c[2] || '', model: c[3] || '' };
  }).filter((w) => { const k = w && w.word.toLowerCase(); if (!k || seen.has(k)) return false; seen.add(k); return true; });
}
/* The passages of a test: one for a "part" test, three for a "full" test. Pictures and questions
   carry the number of the passage they belong to (default 1). */
function passagesOf(material) {
  const d = material.data || {};
  const imgs = Array.isArray(d.images) ? d.images : [];
  if (!isFull(material)) return [{ no: isPreTest(material) ? 1 : partSlot(d), title: material.title, text: d.passage, vocab: d.vocabText, images: imgs }];
  const ps = Array.isArray(d.passages) ? d.passages : [];
  return [1, 2, 3].map((i) => {
    const p = ps[i - 1] || {};
    return { no: i, title: String(p.title || '').trim() || (String(p.passage || '').trim() ? material.title + ' \u2014 Passage ' + i : ''),
      text: p.passage, vocab: p.vocabText, images: imgs.filter((im) => (Number(im && im.passage) || 1) === i) };
  });
}

function buildData(material) {
  const d = material.data || {};
  const full = isFull(material);
  const qs = Array.isArray(d.questions) ? d.questions : [];
  const SECTIONS = { 1: [], 2: [], 3: [] }; const PASSAGES = {}; const VOCAB = {}; const ordered = []; const passText = {};
  const pre = isPreTest(material);
  const first = full || pre ? 1 : FIRST_NO[partSlot(d)];   // a Part test of Passage 2 is Questions 14–26
  let last = first - 1;
  passagesOf(material).forEach((ps) => {
    const mine = qs.filter((q) => (full ? (Number(q.passage) || 1) : ps.no) === ps.no);
    mine.forEach((q) => { passText[ordered.length + mine.indexOf(q)] = String(ps.text || ''); });
    if (full && !mine.length && !String(ps.text || '').trim()) return;           // an empty passage is simply left out
    const b = buildSections(mine, last + 1); last = b.total;
    SECTIONS[ps.no] = b.sections; ordered.push(...mine);
    const passage = { title: esc(ps.title || material.title), content: passageHtml({ images: ps.images, passage: ps.text }, ps.title || material.title) };
    if (b.headings.length) { passage.headings = b.headings; passage.headingSlots = b.slots; }
    PASSAGES[ps.no] = passage;
    VOCAB[ps.no] = { passageTitle: passage.title, words: vocabularyOf(ps.vocab) };
  });
  // explanation per question number (numbers follow passage order, exactly as the sections above)
  const expl = {}; let n = first;
  ordered.forEach((q, k) => {
    const span = q.type === 'mcq-multi' ? Math.max(1, String(q.answer || '').split(/[^A-Za-z]+/).filter(Boolean).length) : 1;
    const hl = (q.explanation || q.evidence) ? evidenceOf(q, passText[k]) : [];
    const en = esc(q.explanation || ''), uz = esc(String(q.explanationUz || '').trim());   // the Uzbek text stands under the English one
    for (let i = 0; i < span; i++, n++) if (en || uz || hl.length) expl[n] = { explanation: en + (uz ? '<div class="ep-uz"><b>O\u02bbzbekcha:</b> ' + uz + '</div>' : ''), highlights: hl, paraphraseMap: [], en, uz };
  });
  const dflt = full || pre ? 60 : 20;
  return { full, SECTIONS, PASSAGES, VOCAB, expl, total: Math.max(1, last - first + 1), slot: full || pre ? 1 : partSlot(d), minutes: Math.max(1, Math.min(180, Number(d.durationMin) || dflt)) };
}

function buildExamHtml(material, templates) {
  const b = buildData(material);
  const tpl = typeof templates === 'string' ? { part: templates, full: templates } : (templates || {});
  const template = b.full ? tpl.full : tpl.part;
  if (!template) throw new Error('Reading template is missing (' + (b.full ? 'full' : 'part') + ').');
  // the name the browser saves the answers under (a built-in Full test keeps the one of its first page, so nothing a student saved is lost)
  const key = String((material.data && material.data.storeKey) || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60) || 'ieltsx_reading_' + String(material.id).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);
  const json = (o) => JSON.stringify(o, null, 1).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '');
  const script = 'window.READING_TEST = (function () {\n'
    + 'const STORAGE_KEY = ' + JSON.stringify(key) + ';\nconst QTOTAL = ' + b.total + ';\nconst PONLY = ' + b.slot + ';\n'
    + 'const SECTIONS = ' + json(b.SECTIONS) + ';\n'
    + 'const PASSAGES = ' + json(b.PASSAGES) + ';\n'
    + 'const VOCABULARY_DATA = ' + json(b.VOCAB) + ';\n'
    + 'const READING_EXPLANATIONS = ' + json(b.expl) + ';\n'
    + 'return { STORAGE_KEY: STORAGE_KEY, QTOTAL: QTOTAL, PONLY: PONLY, MINUTES: ' + b.minutes + ', FINISH_URL: ' + JSON.stringify(b.full ? tpl.finish || '/full-tests/reading/' : '/part/practice/reading') + ', SECTIONS: SECTIONS, PASSAGES: PASSAGES, VOCABULARY_DATA: VOCABULARY_DATA,\n'
    + '         READING_EXPLANATIONS: READING_EXPLANATIONS };\n})();\n';
  let html = String(template);
  const start = html.indexOf('window.READING_TEST = (function');
  const end = html.indexOf('</script>', start);
  if (start < 0 || end < 0) throw new Error('Reading template is missing its data script.');
  html = html.slice(0, start) + script + html.slice(end);
  const title = esc(material.title);
  if (b.full) {   // pessages-style full paper (template: full-tests/reading/test-1.html)
    html = html.split('Full Reading Test 8').join(title).split('[Demo] Test 8 - ').join('[Demo] ' + title + ' - ');
  } else {        // single passage (template: pessages/test-19.html)
    html = html.split('Dark Chocolate&rsquo;s Health-giving Benefits - P2').join(title + ' - P' + b.slot)
      .split('Dark Chocolate&rsquo;s Health-giving Benefits').join(title).split('Dark Chocolate\u2019s Health-giving Benefits').join(title);
  }
  html = html.replace(/(href|src)="(?:\.\.\/)+/g, '$1="/');
  // the look chosen for this test in the admin panel (assets/js/reading-ui.js reads it; none = the default of the website)
  const look = String((material.data && material.data.ui) || '');
  if (look === 'classic' || look === 'modern') html = html.replace(/<html\b/i, '<html data-rui-test="' + look + '"');
  if (Object.values(b.SECTIONS).some((list) => list.some((sec) => sec.dg))) html = html.replace('</head>', '<link rel="stylesheet" href="/assets/css/diagram.css">\n</head>');
  return html;
}

module.exports = { buildExamHtml, buildData, isFull, isPreTest, inheritGroups, vocabularyOf, evidenceOf };
