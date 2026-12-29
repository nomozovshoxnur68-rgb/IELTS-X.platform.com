'use strict';
/*
 * Writing tasks that candidates reported from the real exam, with the day and the place, one file per month in ./reports:
 *   T1    the Task 1 tasks: key -> [type, title, question]. Every picture was drawn for IELTSX from the reported numbers
 *         (scripts/writing-figures): /assets/img/writing/r-<key>.webp. A month may use the tasks of any other month.
 *   R     one row per report: [number, day, place, Task 1 key, Task 2]; an empty Task 2 = the candidate did not remember it;
 *         an empty key = Task 1 was described too vaguely to draw it: only Task 2, and only in Predictions;
 *         a day with "?" at the end = only the month was reported (the day it was posted stands there)
 * Every month becomes a pack of Full tests (index.js) and a Predictions collection (predictions.js) of the same name.
 * There is no model answer: the reports have none.
 *   number   never change it (it is how the server knows the test was added)
 * A new month: a file in ./reports, a line in MONTHS (newest first), its pack in assets/js/full-tests-data.js.
 */
const MONTHS = [
  { id: 'pred-writing-dec-2026', period: 'December 2026', from: '29 November', to: '22 December 2026', ...require('./reports/2026-12') },
  { id: 'pred-writing-nov-2026', period: 'November 2026', from: '30 October', to: '28 November 2026', ...require('./reports/2026-11') },
  { id: 'pred-writing-oct-2026', period: 'October 2026', from: '1 October', to: '31 October 2026', ...require('./reports/2026-10') },
  { id: 'pred-writing-sep-2026', period: 'September 2026', from: '1 September', to: '30 September 2026', ...require('./reports/2026-09') },
  { id: 'pred-writing-aug-2026', period: 'August 2026', from: '1 August', to: '31 August 2026', ...require('./reports/2026-08') },
  { id: 'pred-writing-jul-2026', period: 'July 2026', from: '1 July', to: '31 July 2026', ...require('./reports/2026-07') }
];
const T1 = Object.assign({}, ...MONTHS.map((m) => m.T1));

const image = (key) => `/assets/img/writing/r-${key}.webp`;
/* the chip of a Task 2 card, from the last line of the question */
const type2 = (q) => (/Discuss both/.test(q) ? 'Discussion' : /agree or disagree/.test(q) ? 'Agree Disagree' : /^(?!.*(What|Why|How)).*outweigh/m.test(q) && !/reasons/.test(q) ? 'Advantages Disadvantages' : /(What|Why|How) /.test(q.split('\n').pop()) ? 'Two Part' : 'Positive Negative');
/* newest first; the reports of one day keep their order */
MONTHS.forEach((m) => {
  m.pack = 'Writing ' + m.period;
  m.reports = m.R.map(([no, day, place, key, q2]) => ({ no, date: day.slice(0, 10), dayKnown: !day.endsWith('?'), place, key, ...(key ? { type: T1[key][0], title1: T1[key][1], q1: T1[key][2], image: image(key) } : {}), q2, type2: q2 ? type2(q2) : '' }))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.no - a.no));
});

/* the Predictions collection of a month: every task once, with its last day; a task that came more than once says so */
function collection(m) {
  const day = (r) => (r.dayKnown ? new Date(r.date + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }) : m.period);
  const items = new Map();
  const add = (id, part, title, text, img, r) => {
    const old = items.get(id);
    if (old) { old.seen++; old.hot = true; old.also.push(day(r) + (r.place ? ' ' + r.place.replace(', ', ' ') : '')); return; }
    items.set(id, { id, kind: 'question', title, part, text, href: '', image: img, hot: false, date: r.date, place: r.place, module: 'academic', format: 'computer', seen: 1, note: r.dayKnown ? '' : 'The exact day was not reported', also: [] });
  };
  m.reports.filter((r) => r.key).forEach((r) => add('rw1-' + r.key, 'Task 1', r.title1, r.q1, r.image, r));
  m.reports.filter((r) => r.q2).forEach((r) => { const same = [...items.values()].find((x) => x.text === r.q2); add(same ? same.id : 'rw2-' + r.no, 'Task 2', '', r.q2, '', r); });
  const at = '2026-12-24T00:00:00.000Z';
  return { id: m.id, title: m.pack, skill: 'writing', period: m.period, description: `Writing tasks reported from real exams between ${m.from} and ${m.to}, with the day and the place. The tasks that came up more than once are marked.`,
    plan: 'max', status: 'updating', published: true, createdAt: at, updatedAt: at,
    items: [...items.values()].map(({ also, ...x }) => ({ ...x, title: x.title || x.text.split('\n')[0].slice(0, 120), note: also.length ? ('Also: ' + also.join('; ')).slice(0, 160) : x.note })) };
}
module.exports = { MONTHS, T1, type2, collections: () => MONTHS.map(collection) };
