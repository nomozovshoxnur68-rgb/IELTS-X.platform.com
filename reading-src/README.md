# Reading tests from one simple file (`reading-src/`)

Every built-in Full Reading test is written as **one small text file** here. `npm run build:reading` checks the files.

The server adds each test of the list in `reading-src/full.js` **once** to Admin → Reading · Full tests
(Pack 3, Volume 7, 8, 9 and 10). After that the test **is** the copy in the admin panel: edit the passage, the questions, the
answers, the vocabulary and the explanations (English + O‘zbekcha) there. Changing a file here later does not change a test
that was already added. The address (`/full-tests/reading/test-v9-1`) stays the same.

## Tests made of other tests (`linked.js`, `linked-list.js`)

A passage of a Full test is also a Part practice test, and three Part passages are also a Full test (Pack 7 and later). Such a test
keeps only links to its sources, never a copy: a correction of the source is in both places. Add a line to `linked-list.js` and the
server adds the test on the next start. Edited in the panel, it becomes a test of its own.

## Add a new test in 5 steps

1. Copy `reading-src/volume-9/test-1.js` to a new file, e.g. `reading-src/volume-11/test-1.js`.
2. Change `title`, `key`, `no`, and paste the three passages.
3. Write the question groups (types below). Question numbers 1–40, "Questions 1–6" headings,
   the instructions and the TRUE/FALSE key are added by themselves.
4. Write its words in `reading-src/vocab/volume-11.js` (one text per passage, a word on a line:
   `word (n) | definition | o‘zbekcha`; the example sentence is found in the passage; another form of the word used in the
   passage goes in braces: `withhold {withheld} (v) | …`).
5. Run `npm run build:reading`, then add the test to `LIST` in `reading-src/full.js` with the name of its pack. (The pack
   itself is in `assets/js/full-tests-data.js` or made in Admin → Packs.)

A file with `out: 'full-tests/reading/test-….html'` is built as a hand-made page instead.

The build prints `ok` or a list of what to fix (wrong answer letters, a missing gap, a highlight that is
not in the passage, fewer than 40 questions …).

## Passages

```js
passages: [
  { title: 'Coins – the first form of money', subtitle: 'optional italic line under the title', lettered: true,
    text: `
A Few people pay much attention to coins …

B In the modern media environment …

## A bold sub-heading inside the passage

* a small footnote
` }
]
```
One blank line between paragraphs. `lettered: true` makes "A …", "B …" bold paragraph letters
(needed for matching headings / which paragraph).

## Every question has

```js
{ q: 'question text', a: 'ANSWER', en: 'English explanation with “the passage words” in quotes', uz: 'O‘zbekcha izoh' }
```
* `a` — several accepted answers with `|`: `'taste buds|taste bud'`.
* The words in “quotes” (or "quotes" / 'quotes') in `en` are lit up in the passage when the student opens
  the explanation. Put `ev: ['exact passage words']` to choose the highlight yourself.

## Group types

| type | what it is | extra fields |
|---|---|---|
| `tfng` / `ynng` | True/False/Not Given, Yes/No/Not Given | – |
| `mcq` | one correct letter | each item: `opts: ['…','…','…','…']` |
| `mcq-multi` | choose TWO / THREE | one item: `q`, `opts`, `a: 'A,C'` |
| `headings` | matching headings | `headings: ['…']` (i, ii … in order); items: `{ para: 'A', a: 'vii', en, uz }` |
| `matching-info` | which paragraph (A–?) | `count: 8` (letters A–H), `nb: true` |
| `matching-features` | people / dates / list of options | `options: ['…']`, `listTitle: 'List of Researchers'` |
| `endings` | sentence endings A–F | `endings: ['…']`; items `q` = sentence start |
| `notes` | notes completion | `lines: ['## sub-heading', '- bullet with {{}}', '-- sub-bullet']`, `title`, `limit` |
| `summary` | summary completion | `prose: 'text with {{}} gaps'`, `title`, `limit` |
| `wordbank` | summary with a box of words A–D | `bank: ['poverty', …]`, `prose`; answers are letters |
| `flowchart` | flow-chart completion (boxes joined by arrows) | `title`, `limit`, `boxes: ['step 1', 'step 2 {{}}', …]` (`\n` = new line in a box) |
| `table` | table completion | `headers: [...]`, `rows: [['cell', 'text {{}}'], …]` |
| `sentence` | sentence completion | items `q: 'text ____ text'` |
| `short` | short-answer questions | items `q: 'Question? ____'` |

`{{}}` is a gap; gaps are numbered in order and take the answers of `items` in the same order.
`limit`: 1 = ONE WORD ONLY, 2 = NO MORE THAN TWO WORDS, 3 = THREE, `'3n'` = THREE WORDS AND/OR A NUMBER.
Any group can override the standard text with `instruction: '… boxes {R} …'` (`{R}` becomes "14–19").

## Tests made in the Admin panel

The fastest way there: Admin → Reading → **+ New test** → Full → **Paste the whole test at once** and paste the
PDF text exactly as it is, **including the ANSWERS section at the end** — answers, explanations and highlights
are filled in from it. Check the groups, then Save.

## Part practice passages (`reading-src/part/`)

One file per passage (format at the top of `reading-src/part/index.js`). The server adds each one **once** to
Admin → Reading · Part practice; after that the test is edited in the admin panel, not here.
