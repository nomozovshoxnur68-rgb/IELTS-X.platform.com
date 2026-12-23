'use strict';
/*
 * Built-in Reading Part practice tests (one passage each), written from the PDFs (October 2026).
 *
 * They are not pages. The server adds each of them ONCE to the admin panel (Admin → Reading · Part practice) as an
 * ordinary test: its card is on /part/practice/reading and it opens at /pessages/test-N like every admin test. From then
 * on the copy in the admin panel IS the test – edit, lock, hide or remove it there. Changing a file here later does not
 * change that copy, and a test removed in the panel is not added again (seedReadingParts() in server.js remembers the keys).
 * A new file here (and its line in LIST) is added on the next start.
 *
 * One file = one passage:
 *   key           stable name of the built-in test; never change it (it is how the server knows the test was added)
 *   title         the card title and the title above the passage
 *   passageLabel  'Passage 1' | 'Passage 2' | 'Passage 3' — the card tag and the numbering (P2 = Questions 14–26, P3 = 27–40)
 *   cardTypes     question-type chips on the card
 *   images        optional: site pictures ('/assets/img/reading-part/….jpg'); the first one is also the card cover, all of them are
 *                 shown above the passage; cover: a picture for the card only
 *   passage       first line = the italic line under the title; one paragraph per line, a blank line between;
 *                 "A …", "B …" make lettered paragraphs
 *   groups        one block of the paper each ("Questions 1–6 …"):
 *     { type, group: 'the instruction', title: 'title above the notes / summary, or of the option list', options, items }
 *     type  tfng | ynng | mcq (each item has opts) | mcq-multi (one item, a: 'B,D') | completion (q has ____ where the gap is)
 *           | diagram (the picture with boxes on it: diagram: { img, iw, ih, pad, labels: [{ x, y, w, t: 'made of ____', line }] },
 *             see assets/js/diagram-core.js; one item for every ____ of the labels, in their order)
 *           | matching (options: 'A. …' features / word list, 'i. …' headings with q 'Paragraph A', or 'A'…'G' paragraph letters)
 *     item  { q: question, a: answer ('|' between accepted answers), en: explanation, ev: passage words to light up (string or list) }
 *
 * Files 66 and up use the format of the full tests (reading-src/README.md): text + subtitle + lettered instead of passage, the groups of
 * reading-src/full.js ({{}} gaps, uz: the explanation in Uzbek), and vocab: the words of the Vocabulary tab.
 */
const DG = require('../../assets/js/diagram-core');   // "Label the diagram": the picture with its labels
const FULL = require('../full');
const LIST = [
  require('./01-ambergris'),
  require('./02-dark-chocolate'),
  require('./03-asteroid'),
  require('./04-growing-more-for-less'),
  require('./05-marketing-information-age'),
  require('./06-headphones'),
  require('./07-termite-mounds'),
  require('./08-clipper-races'),
  require('./09-walking-and-shoes'),
  require('./10-the-pearl'),
  require('./11-ahead-of-its-time'),
  require('./12-roller-coaster'),
  require('./13-science-and-filmmaking'),
  require('./14-talbot-park'),
  require('./15-playing-soccer'),
  require('./16-facial-expressions'),
  require('./17-plants-talk'),
  require('./18-robert-louis-stevenson'),
  require('./19-practical-learning'),
  require('./20-all-in-the-family'),
  require('./21-clean-a-beach'),
  require('./22-william-gilbert'),
  require('./23-sign-baby-sign'),
  require('./24-malaria-italy'),
  require('./25-why-dont-we-sleep'),
  require('./26-roman-transport'),
  require('./27-what-lucy-taught-us'),
  require('./28-t-rex'),
  require('./29-mite-harvestmen'),
  require('./30-thomas-young'),
  require('./31-what-happiness-is'),
  require('./32-ancient-chinese-chariots'),
  require('./33-bird-migration'),
  require('./34-musical-maladies'),
  require('./35-global-warming-new-zealand'),
  require('./36-what-do-babies-know'),
  require('./37-the-rainmaker'),
  require('./38-mother-tongue-in-education'),
  require('./39-nintendo-preschoolers'),
  require('./40-renewable-energy'),
  require('./41-morse-code'),
  require('./42-corporate-social-responsibility'),
  require('./43-tasmanian-tiger'),
  require('./44-why-good-ideas-fail'),
  require('./45-grimms-fairy-tales'),
  require('./46-elephant-communication'),
  require('./47-quantitative-research-education'),
  require('./48-company-innovation'),
  require('./49-accidental-scientists'),
  require('./50-radiocarbon-dating'),
  require('./51-man-or-machine'),
  require('./52-the-sound-of-dolphin'),
  require('./53-the-return-of-monkey-life'),
  require('./54-innovation-of-grocery-stores'),
  require('./55-biomimetic-design'),
  require('./56-the-research-for-intelligence'),
  require('./57-how-deserts-are-formed'),
  require('./58-facial-expressions-ekman'),
  require('./59-leaf-cutting-ants-and-fungus'),
  require('./60-left-handed-or-right-handed'),
  require('./61-revolutions-in-mapping'),
  require('./62-are-artists-liars'),
  require('./63-the-concept-of-childhood'),
  require('./64-sand-dunes'),
  require('./65-texting-the-television'),
  require('./66-la-bella-principessa'),
  require('./67-australian-society-before-european-settlement'),
  require('./68-images-and-places'),
  require('./69-insect-decision-making'),
  require('./70-sosus-listening-to-the-ocean'),
  require('./71-is-graffiti-art-or-crime'),
  require('./72-shipwreck-in-the-forbidden-zone'),
  require('./73-the-life-of-louis-braille'),
  require('./74-war-of-the-plants'),
  require('./75-marine-diversity'),
  require('./76-mark-strizic'),
  require('./77-development-of-the-silk-industry'),
  require('./78-the-sunlight-soap-story'),
  require('./79-pluto-seen-up-close'),
  require('./80-history-of-londons-coffeehouses'),
  require('./81-jellyfish-the-dominant-species'),
  require('./82-lets-all-be-friends'),
  require('./83-what-is-social-history')
];

/* one file -> the test as the admin panel saves it (POST /api/admin/materials) */
function toMaterial(t, miss) {
  let questions = [];
  if (t.text) questions = FULL.questionsOf(t).map((q) => ({ ...q, passage: 1 }));
  else (t.groups || []).forEach((g, gi) => (g.items || []).forEach((it) => questions.push({
    type: g.type, passage: 1, gi, diagram: g.type === 'diagram' ? DG.write(g.diagram) : undefined, group: g.group || '', blockTitle: g.title || '', prompt: it.q,
    options: g.type === 'matching' ? (g.options || []) : (it.opts || []), answer: it.a,
    explanation: it.en || '', evidence: [].concat(it.ev || []).join('\n')
  })));
  const images = [].concat(t.images || []);
  return {
    type: 'reading', title: t.title, pack: '', description: '', premium: false, published: true,
    data: { mode: 'part', durationMin: 20, instructions: '', images: images.map((url) => ({ url, caption: '', passage: 1 })), coverUrl: t.cover || images[0] || '', passageLabel: t.passageLabel || 'Passage 1',
      cardTypes: t.cardTypes || [], passage: t.text ? FULL.passageText(t) : String(t.passage || '').trim(),
      vocabText: t.vocab ? FULL.vocabText(t.vocab, t, miss) : '', questions }
  };
}

module.exports = { LIST, toMaterial };
