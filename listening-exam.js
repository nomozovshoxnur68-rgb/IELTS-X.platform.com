'use strict'
/* listening-exam.js -- turns a Listening test made in the admin panel into a page on the NEW listening engine
   (listening/js/listening.js + listening/css/listening.css), exactly like reading-exam.js does for Reading.
   The question types match the engine's helpers: gap (typed), mcq, multi (choose TWO/THREE...), matching (drag),
   map (letter matrix over a picture), box (drag words into the text). */
const fs = require('fs')
const path = require('path')
const { inheritGroups, vocabularyOf, evidenceOf } = require('./reading-exam')
const diagram = require('./assets/js/diagram-core')   // "Label the diagram" with typed answers

const KINDS = ['gap', 'table', 'mcq', 'multi', 'matching', 'map', 'box', 'diagram']
const TEXT_KINDS = ['notes', 'sentence', 'summary', 'flowchart']   // the block's text is typed once, ____ = a gap
const KIND_FROM_TYPE = { gap: 'gap', table: 'table', notes: 'text', sentence: 'text', summary: 'text', flowchart: 'text', short: 'gap', completion: 'gap', tfng: 'gap', ynng: 'gap', mcq: 'mcq', 'mcq-multi': 'multi', multi: 'multi', matching: 'matching', map: 'map', box: 'box', diagram: 'diagram' }
const DEFAULT_INSTR = {
  gap: 'Complete the notes below. Write **ONE WORD AND/OR A NUMBER** for each answer.',
  table: 'Complete the table below. Write **ONE WORD AND/OR A NUMBER** for each answer.',
  text: 'Complete the notes below. Write **ONE WORD AND/OR A NUMBER** for each answer.',
  sentence: 'Complete the sentences below. Write **ONE WORD ONLY** for each answer.',
  summary: 'Complete the summary below. Write **ONE WORD ONLY** for each answer.',
  flowchart: 'Complete the flow-chart below. Write **ONE WORD ONLY** for each answer.',
  diagram: 'Label the diagram below. Write **NO MORE THAN TWO WORDS AND/OR A NUMBER** for each answer.',
  textbox: 'Complete the notes below. Choose the correct answer and move it into the gap.',
  mcq: 'Choose the correct letter, **A**, **B** or **C**.',
  multi: 'Choose the correct letters.',
  matching: 'Match each item with the correct option. Move the correct answer into the gap.',
  map: 'Label the map or plan. Choose the correct letter next to each question.',
  box: 'Complete the text using the words in the box. Move the correct answer into each gap.'
}
const TEMPLATE = path.join(__dirname, 'listening', 'exam-template.html')

const esc = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const jsonForScript = (o) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')

function parseOptions(list) {
  const out = []
  ;(Array.isArray(list) ? list : []).forEach((raw, i) => {
    const s = String(raw == null ? '' : raw).trim()
    if (!s) return
    const m = /^([A-Za-z])\s*[.):\-]\s*(.+)$/.exec(s)
    out.push(m ? { l: m[1].toUpperCase(), t: m[2].trim() } : { l: String.fromCharCode(65 + out.length), t: s })
  })
  return out
}
const letters = (ans) => String(ans || '').toUpperCase().split(/[^A-Z]+/).filter(Boolean)

const isFull = (material) => !!(material && material.data && material.data.mode === 'full')
/* a Part test in the "Pre-test" pack has up to 49 questions, numbered from 1, whatever the section tag says */
const isPreTest = (material) => !isFull(material) && /^pre[\s_-]*test$/i.test(String((material && material.pack) || '').trim())
/* a full paper (Parts 1-4 on one page): every question carries its part in q.passage (1-4) */
const partOfQ = (q) => Math.min(4, Math.max(1, parseInt(q && q.passage, 10) || 1))

/** questions -> numbered blocks + the answer key */
function buildBlocks(material) {
  const d = material.data || {}
  const full = isFull(material)
  const pre = isPreTest(material)
  const part = full || pre ? 1 : Math.min(4, Math.max(1, parseInt(d.part, 10) || parseInt(String(d.sectionLabel || '').replace(/\D+/g, ''), 10) || 1))
  let n = full || pre ? 1 : Math.max(1, parseInt(d.from, 10) || ((part - 1) * 10 + 1))
  const from = n
  const answers = {}
  const times = {}   // the second of the recording where an answer is heard (set by the AI Test Generator)
  const explanations = {}   // question number -> why it is the answer, and the words of the transcript (the modern review)
  const explain = (id, q) => {
    const why = String(q.explanation || '').trim(), ev = why || q.evidence ? evidenceOf(q, d.transcript) : []
    if (why || ev.length) explanations[id] = { en: esc(why).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\r?\n/g, '<br>'), evidence: ev }
  }
  const blocks = []
  let cur = null
  let lastPart = 0
  // a full paper is played in the order of its parts, whatever order the groups were typed in
  const qs = inheritGroups(d.questions).map((q, i) => ({ q, i })).sort((a, b) => (full ? partOfQ(a.q) - partOfQ(b.q) : 0) || a.i - b.i).map((x) => x.q)
  // the map pictures of a full paper belong to the part chosen for them (when none was chosen, every map shows them all)
  const picsByPart = full && (d.images || []).some((im) => Number(im.passage || 1) !== 1)
  qs.forEach((q) => {
    const kind = q.type === 'box' && String(q.text || '').trim() ? 'textbox' : q.type === 'diagram' && !diagram.read(q.diagram) ? 'gap' : (KIND_FROM_TYPE[q.type] || 'gap')
    const opts = parseOptions(q.options)
    const gi = (q.gi === undefined || q.gi === null || q.gi === '') ? null : String(q.gi)
    const qPart = full ? partOfQ(q) : part
    const key = qPart + '|' + kind + '|' + (gi === null ? '' : gi) + '|' + (q.group || '') + (kind === 'matching' || kind === 'map' || kind === 'box' || kind === 'textbox' ? '|' + JSON.stringify(opts) : '')
    const grp = String(q.group || '').trim()
    const newPart = full && qPart !== lastPart
    const joinable = cur && !newPart && kind !== 'multi' && (cur.key === key || (gi === null && !grp && cur.kind === kind && (kind === 'gap' || kind === 'mcq' || JSON.stringify(cur.options) === JSON.stringify(opts))))
    if (!joinable) {
      cur = { key, kind, from: n, to: n, instruction: String(q.group || '').trim() || DEFAULT_INSTR[q.type] || DEFAULT_INSTR[kind], title: String(q.blockTitle || ''), options: opts, items: [] }
      cur.part = qPart
      if (newPart) cur.partHead = 'Part ' + qPart
      lastPart = qPart
      if (kind === 'table') cur.table = String(q.table || '')
      if (kind === 'diagram') cur.html = diagram.html(q.diagram, n, (no) => '{{' + no + '}}')   // the boxes: {{11}}, {{12}} … (listening-render.js draws them)
      if (kind === 'text' || kind === 'textbox') { cur.text = String(q.text || ''); cur.style = q.type }
      if (kind === 'map') cur.images = (d.images || []).filter((im) => !picsByPart || Number(im.passage || 1) === qPart).map((im) => ({ url: im.url, caption: im.caption || '' }))
      blocks.push(cur)
    }
    if (kind === 'multi') {
      const want = letters(q.answer).sort()
      const cnt = Math.max(2, want.length)
      const ids = []
      for (let i = 0; i < cnt; i++) ids.push(n + i)
      ids.forEach((id, i) => { answers[id] = want[i] || ''; if (Number(q.at) > 0) times[id] = Number(q.at); explain(id, q) })
      cur.items.push({ ids, prompt: q.prompt || '', options: opts, id: ids[0] })
      cur.to = n + cnt - 1
      n += cnt
      return
    }
    const id = n++
    if (Number(q.at) > 0) times[id] = Number(q.at)
    explain(id, q)
    if (kind === 'textbox') { const a = String(q.answer || '').trim(); const o = /^[A-Za-z]$/.test(a) && opts.find((x) => x.l === a.toUpperCase()); answers[id] = o ? o.t : a }   // the word itself
    else if (kind === 'gap' || kind === 'box' || kind === 'table' || kind === 'text' || kind === 'diagram') answers[id] = String(q.answer || '').trim()
    else answers[id] = (letters(q.answer)[0] || '')
    cur.items.push({ id, prompt: q.prompt || '', options: kind === 'mcq' ? opts : undefined, title: kind === 'gap' || kind === 'box' ? String(q.title || '') : undefined })
    cur.to = id
  })
  // a part without a map: its picture stands above the diagram it belongs to, or beside the first block
  if (!full && !pre && (d.images || []).length && blocks.length && !blocks.some((b) => b.kind === 'map' || b.kind === 'diagram')) {
    const dg = blocks.find((b) => /\b(diagram|map|plan)\b/i.test(b.instruction)); const to = dg || blocks[0]
    to.pics = d.images.map((im) => ({ url: im.url, caption: im.caption || '' })); to.wide = !!dg
  }
  return { part, from, to: n - 1, blocks, answers, times, explanations }
}

/* the time a line of the transcript is said, typed in front of it: "[01:25] Eleanor: Hello" or "01:25 Eleanor: Hello" */
const LINE_TIME = /^([[(]?)(?:(\d{1,2}):)?(\d{1,3}):([0-5]\d)(?:[.,]\d{1,3})?([\])]?)\s*(?:[-\u2013\u2014]\s*)?(?=\S)/
function timeOf(line, sure) {
  const m = LINE_TIME.exec(line); if (!m) return null
  // a time without brackets is a time only when the transcript has several of them, or when a speaker follows it
  if (!(m[1] && m[5]) && !sure && !/^[^:]{1,24}:\s+\S/.test(line.slice(m[0].length))) return null
  return { t: (Number(m[2]) || 0) * 3600 + Number(m[3]) * 60 + Number(m[4]), rest: line.slice(m[0].length) }
}

/** "Speaker: text" lines -> transcript; marks the line that contains each typed answer */
function buildTranscript(text, part, from, to, answers, full) {
  const out = full ? [] : [{ type: 'break', label: 'Part ' + part + ' \u00b7 Questions ' + from + '\u2013' + to }]
  const lines = String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
  const timed = lines.filter((l) => LINE_TIME.test(l)).length >= 3
  lines.forEach((l) => {
    // a full paper: a line "PART 2" (or "Section 2") opens that part's tab of the transcript
    const pm = full && /^(?:part|section)\s*([1-4])\s*[:.\-\u2013\u2014]?\s*$/i.exec(l)
    if (pm) { out.push({ type: 'break', label: 'Part ' + pm[1] }); return }
    const at = timeOf(l, timed); if (at) l = at.rest
    const m = /^([^:]{1,24}):\s+(.+)$/.exec(l)
    const line = m ? { sp: m[1].trim(), tx: m[2].trim() } : { sp: '', tx: l }
    if (at) line.t = at.t
    out.push(line)
  })
  let cursor = full ? 0 : 1
  Object.keys(answers).map(Number).sort((a, b) => a - b).forEach((id) => {
    const a = String(answers[id] || '').split('|')[0].trim()
    if (!a || /^[A-Z]$/.test(a)) return
    const re = new RegExp('(^|[^\\w])' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\w])', 'i')
    for (let i = cursor; i < out.length; i++) {
      if (out[i].tx && !out[i].aw && re.test(out[i].tx)) { out[i].aw = a; out[i].answers = [id]; cursor = i; break }
    }
  })
  return out
}

function buildConfig(material) {
  const d = material.data || {}
  const { part, from, to, blocks, answers, times, explanations } = buildBlocks(material)
  const full = isFull(material)
  // the words of the Vocabulary tab of the review: one list for a section, one per part for a full paper
  const vocab = {}
  if (full) [1, 2, 3, 4].forEach((p) => { const w = vocabularyOf((Array.isArray(d.vocabs) ? d.vocabs : [])[p - 1]); if (w.length) vocab[p] = w })
  else { const w = vocabularyOf(d.vocabText); if (w.length) vocab[part] = w }
  const rows = []
  for (let i = from; i <= to; i++) rows.push([i])
  const cfg = {
    id: 'ix-' + String(material.id || 'x').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 24),
    part, from, to,
    label: full ? 'Full test' : isPreTest(material) ? 'Pre-test' : undefined,
    finishUrl: full ? '/full/listening' : '/practice/sections',   // "Finish" on the results screen goes back to the list

    minutes: Math.min(60, Math.max(1, parseInt(d.durationMin, 10) || (full || isPreTest(material) ? 30 : 10))),
    name: String(material.title || 'Listening'),
    title: String(material.title || 'Listening'), pack: String(material.pack || '').trim(), no: Number(d.no) || 0,   // the header of the modern look
    audioStart: Math.max(0, +d.audioStart || 0),
    audioEnd: Math.max(0, +d.audioEnd || 0),
    navGroups: rows, answers, answerTimes: times, explanations, vocab,
    transcript: buildTranscript(d.transcript, part, from, to, answers, full)
  }
  // a full paper is shown part by part, as in the computer test (listening.js reads cfg.parts)
  const parts = []
  blocks.forEach((b) => { const p = parts.find((x) => x.part === b.part); if (p) { p.from = Math.min(p.from, b.from); p.to = Math.max(p.to, b.to) } else parts.push({ part: b.part, from: b.from, to: b.to }) })
  const paged = full && parts.length > 1
  if (paged) cfg.parts = parts
  return { cfg, data: { blocks, paged }, part }
}

/* from = where the recording is played from (file-store.js): { src, spare }. The browser takes the second address by itself
   when the first one does not answer. Without it: the address saved in the test. */
function renderPage(material, from) {
  const tpl = fs.readFileSync(TEMPLATE, 'utf8')
  const { cfg, data, part } = buildConfig(material)
  const d = material.data || {}
  const audio = (from && from.src) || String(d.audioUrl || ''), spare = (from && from.spare) || ''
  const script = 'window.LISTENING_DATA = ' + jsonForScript(data) + ';\n' +
    'window.PART_PRACTICE = ' + jsonForScript(cfg).slice(0, -1) +
    ',"build":null};\nwindow.PART_PRACTICE.build = function (h) { return window.IXListeningRender(window.LISTENING_DATA, ' + part + ')(h); };'
  // the look chosen for this test in the admin panel (assets/js/listening-ui.js reads it; none = the default of the website)
  const look = d.ui === 'classic' || d.ui === 'modern' ? d.ui : ''
  return (data.blocks.some((b) => b.kind === 'diagram') ? tpl.replace('</head>', '<link rel="stylesheet" href="/assets/css/diagram.css">\n</head>') : tpl)
    .replace(/<html\b/i, (m) => (look ? m + ' data-lui-test="' + look + '"' : m))
    .replace(/\{\{TITLE\}\}/g, () => esc(material.title || 'Listening'))
    .replace(/\{\{PARTNO\}\}/g, isFull(material) ? '1–4' : String(part))
    .replace(/\{\{MINUTES\}\}/g, String(cfg.minutes))
    .replace('<source src="{{AUDIO}}">', () => '<source src="' + esc(audio) + '">' + (spare ? '<source src="' + esc(spare) + '">' : ''))
    .replace('{{DATA_SCRIPT}}', () => script)
}

module.exports = { renderPage, buildConfig, buildBlocks, buildTranscript, parseOptions, isFull, isPreTest, KINDS, KIND_FROM_TYPE, DEFAULT_INSTR }
