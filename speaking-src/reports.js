'use strict';
/*
 * Speaking questions that candidates reported from the real exam in 2026, with the day and the place. The reports are in
 * ./reports as text, one block per report:
 *   # number | day | place | mix     "?" after the day = only the day it was posted is known
 *                                    mix = questions of several candidates in one post
 *   1 Topic: question / question     Part 1; a topic without questions = only the topic was remembered
 *   2 Cue card | point; point | end  Part 2 ("and explain <end>"); only the cue card when the points were not reported
 *   3 Topic: question / question     Part 3
 * What the site makes of them:
 *   - a report with all three parts is a Full test, in the pack of its months (PACKS)
 *   - of the other reports every cue card, and every Part 1 or Part 3 topic with 3 questions or more, is a card on the
 *     Speaking Topics page (the same title only once)
 *   - every topic, cue card and question is in the Predictions collection of the pack
 * The wording was corrected lightly; there are no names of examiners or candidates.
 *   number   never change it (it is how the server knows the test was added)
 */
const PACKS = [   // newest first; from = the first month of the pack
  { id: 'pred-speaking-dec-2026', period: 'December 2026', from: '2026-12' },
  { id: 'pred-speaking-nov-2026', period: 'November 2026', from: '2026-11' },
  { id: 'pred-speaking-oct-2026', period: 'October 2026', from: '2026-10' },
  { id: 'pred-speaking-jun-aug-2026', period: 'June–August 2026', from: '2026-06' },
  { id: 'pred-speaking-may-2026', period: 'May 2026', from: '2026-05' },
  { id: 'pred-speaking-jan-apr-2026', period: 'January–April 2026', from: '0000' }
];
const split = (s, by) => s.split(by).map((x) => x.trim()).filter(Boolean);

function parse(text) {
  return text.trim().split(/\n\s*\n/).map((block) => {
    const [head, ...lines] = block.trim().split('\n');
    const [no, day, place, mix] = head.replace(/^#\s*/, '').split('|').map((x) => x.trim());
    const r = { no: Number(no), date: day.slice(0, 10), dayKnown: !day.endsWith('?'), place: place || '', mix: mix === 'mix', p1: [], p2: [], p3: [] };
    for (const l of lines) {
      const n = l[0], rest = l.slice(2).trim();
      if (n === '2') { const [cue, points, end] = rest.split('|').map((x) => x.trim()); r.p2.push({ cue, points: split(points || '', ';'), end: end || '' }); continue; }
      const at = rest.indexOf(':');
      r['p' + n].push(at < 0 ? { topic: rest, qs: [] } : { topic: rest.slice(0, at).trim(), qs: split(rest.slice(at + 1), ' / ') });
    }
    return r;
  });
}
const REPORTS = [...parse(require('./reports/2026-b')), ...parse(require('./reports/2026-a'))].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.no - a.no));
PACKS.forEach((p, i) => { p.pack = 'Speaking ' + p.period; p.reports = REPORTS.filter((r) => r.date.slice(0, 7) >= p.from && (!i || r.date.slice(0, 7) < PACKS[i - 1].from)); });

const cueText = (c) => c.cue + '.' + (c.points.length ? '\nYou should say:\n' + c.points.map((x) => '- ' + x).join('\n') : '') + (c.end ? (/^whether/.test(c.end) ? '\nand say ' : '\nand explain ') + c.end + '.' : '');
const part1 = (list) => ({ title: 'Part 1 · Introduction and interview', prompt: "Let's talk about: " + list.map((t) => t.topic).join(', ') + '.', questions: list.flatMap((t) => t.qs), prepSeconds: 0, speakSeconds: 0 });
const part2 = (c) => ({ title: 'Part 2 · Long turn (cue card)', prompt: cueText(c), questions: [], prepSeconds: 60, speakSeconds: 120 });
const part3 = (t) => ({ title: 'Part 3 · Discussion', prompt: `Let's discuss: ${t.topic}.`, questions: t.qs, prepSeconds: 0, speakSeconds: 0 });
const asked = (list) => list.filter((t) => t.qs.length);
const isFull = (r) => !r.mix && r.p2.length === 1 && asked(r.p1).flatMap((t) => t.qs).length >= 2 && r.p3.length === 1 && r.p3[0].qs.length >= 2;

/* the tests, in the form of topics.js: the Full tests, then the cards of the other reports */
const LIST = [], names = new Map(), cards = new Set();
PACKS.forEach((p) => {
  p.reports.filter(isFull).forEach((r, i) => {   // the newest Full test of every pack is open to everybody
    const day = new Date(r.date + 'T00:00:00Z').toLocaleDateString('en-GB', { ...(r.dayKnown ? { day: 'numeric' } : {}), month: 'long', year: 'numeric', timeZone: 'UTC' });
    const name = day + ' · ' + (r.place || 'Real exam'), n = (names.get(name) || 0) + 1; names.set(name, n);
    LIST.push({ key: 'report-' + r.no, mode: 'full', title: name + (n > 1 ? ' (' + n + ')' : ''), pack: p.pack, free: i === 0, report: true,
      tags: [r.p3[0].topic, ...asked(r.p1).map((t) => t.topic)].filter((t, k, a) => a.indexOf(t) === k).slice(0, 3), parts: [part1(asked(r.p1)), part2(r.p2[0]), part3(r.p3[0])] });
  });
});
const inFull = new Set(REPORTS.filter(isFull).map((r) => r.p2[0].cue));
PACKS.forEach((p) => p.reports.filter((r) => !isFull(r)).forEach((r) => {
  const add = (k, title, topic, part) => { if (cards.has(title)) return; cards.add(title); LIST.push({ key: `report-${r.no}-${k}`, mode: 'part', title, pack: p.pack, free: false, report: true, tags: [topic], parts: [part] }); };
  r.p2.forEach((c, i) => { if (!inFull.has(c.cue)) add('p2-' + (i + 1), 'P2: ' + c.cue, r.p3.length === 1 && !r.mix ? r.p3[0].topic : 'Cue card', part2(c)); });
  r.p3.forEach((t, i) => { if (t.qs.length >= 3) add('p3-' + (i + 1), 'P3: ' + t.topic, t.topic, part3(t)); });
  r.p1.forEach((t, i) => { if (t.qs.length >= 3) add('p1-' + (i + 1), 'P1: ' + t.topic, t.topic, part1([t])); });
}));

/* the Predictions collection of a pack: every Part 1 topic, cue card and Part 3 topic once, with all the questions asked about it */
function collection(p) {
  const day = (r) => (r.dayKnown ? new Date(r.date + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }) : 'the day was not reported') + (r.place ? ' ' + r.place.replace(', ', ' ') : '');
  const items = new Map();
  const add = (part, title, r, qs, cue) => {
    const k = part + title, old = items.get(k);
    const x = old || { id: `rs${part}-${r.no}-${items.size}`, part: 'Part ' + part, title, qs: [], cue: null, date: r.date, place: r.place, seen: 0, first: r, also: [] };
    x.seen++; if (old) x.also.push(day(r));
    qs.forEach((q) => { if (!x.qs.includes(q)) x.qs.push(q); });
    if (cue && (!x.cue || cue.points.length > x.cue.points.length)) x.cue = cue;
    items.set(k, x);
  };
  p.reports.forEach((r) => {
    r.p1.forEach((t) => add(1, t.topic, r, t.qs)); r.p2.forEach((c) => add(2, c.cue, r, [], c)); r.p3.forEach((t) => add(3, t.topic, r, t.qs));
  });
  const at = '2026-12-24T00:00:00.000Z';
  const list = [...items.values()].sort((a, b) => (a.part < b.part ? -1 : a.part > b.part ? 1 : b.seen - a.seen));
  return { id: p.id, title: p.pack, skill: 'speaking', period: p.period, description: `Part 1 topics, Part 2 cue cards and Part 3 questions reported from real exams, ${p.period}, with the day and the place. The ones that came up more than once are marked.`,
    plan: 'max', status: 'updating', published: true, createdAt: at, updatedAt: at,
    items: list.map((x) => ({ id: x.id, kind: 'question', title: x.title, part: x.part, text: x.cue ? cueText(x.cue) : x.qs.length ? x.qs.map((q) => '- ' + q).join('\n') : 'The topic came up, but the questions were not reported.', href: '', image: '', hot: x.seen > 1,
      date: x.date, place: x.place, module: '', format: '', seen: x.seen, note: x.also.length ? ('Also: ' + x.also.join('; ')).slice(0, 160) : x.first.dayKnown ? '' : 'The exact day was not reported' })) };
}

module.exports = { LIST, PACKS, REPORTS, collections: () => PACKS.map(collection) };
