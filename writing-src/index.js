'use strict';
/*
 * Built-in Writing tests: 20 Part cards with a Task 1, 20 Part cards with a Task 2, and 10 Full tests (Task 1 + Task 2 of
 * their own) in the pack "Writing Pack 1" of the Full Tests page. The tasks are in task1.js and task2.js.
 *
 * They are not pages. The server adds each of them ONCE to the admin panel as an ordinary test (seedBuiltinTests() in
 * server.js). From then on the copy in the admin panel IS the test: edit, lock, hide or remove it there. Changing these
 * files later does not change that copy, and a test removed in the panel is not added again.
 *   key   never change it (it is how the server knows the test was added)
 */
const TASK1 = require('./task1'), TASK2 = require('./task2');
const PACK = 'Writing Pack 1';
const FREE_PARTS = 5, FREE_FULL = 1;   // the first 5 cards of each task and the first Full test are open to everybody; the others need the Standard plan

const task1 = (t) => ({ kind: 'task1', title: 'Task 1', minWords: 150, minutes: 20, imageUrl: `/assets/img/writing/${t.key}.png`, sample: t.sample,
  prompt: t.q + '\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.' + (t.credit ? '\n' + t.credit : '') });
const task2 = (t) => ({ kind: 'task2', title: 'Task 2', minWords: 250, minutes: 40, imageUrl: '', sample: t.sample,
  prompt: t.q + '\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.' });

// newest first on the page: a Task 1 and a Task 2 card in turn, then the Full tests
const LIST = [];
const p1 = TASK1.filter((t) => !t.full), p2 = TASK2.filter((t) => !t.full);
p1.forEach((t, i) => {
  LIST.push({ key: 't1-' + t.key, mode: 'part', title: t.title, tags: [t.type], free: i < FREE_PARTS, tasks: [task1(t)] });
  const u = p2[i]; if (u) LIST.push({ key: 't2-' + u.key, mode: 'part', title: u.title, tags: [u.type], free: i < FREE_PARTS, tasks: [task2(u)] });
});
TASK1.filter((t) => t.full).forEach((t) => {
  const u = TASK2.find((x) => x.full === t.full);
  LIST.push({ key: 'full-' + t.full, mode: 'full', title: 'Full Writing Test ' + t.full, pack: PACK, tags: [t.type, u.type], free: t.full <= FREE_FULL, tasks: [task1(t), task2(u)] });
});

/* one entry -> the test as the admin panel saves it (POST /api/admin/materials) */
function toMaterial(x) {
  return { type: 'writing', title: x.title, pack: x.pack || '', description: '', premium: !x.free, published: true,
    data: { mode: x.mode, durationMin: x.tasks.reduce((n, t) => n + t.minutes, 0), tier: 'Tier 1', cardTypes: x.tags, tasks: x.tasks } };
}

module.exports = { LIST, toMaterial, TASK1, TASK2, PACK };
