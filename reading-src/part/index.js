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
 *   plan          optional: 'standard' | 'max' | 'ultra' — the plan the test is locked for when it is added (files 84 and later); without it
 *                 the test is Free. Afterwards the plan is changed in Admin → Access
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
  require('./83-what-is-social-history'),
  require('./84-memory-champions-or-just-good-at-tricks'),
  require('./85-the-geography-of-taste-buds'),
  require('./86-the-seed-hunters'),
  require('./87-brains-trust-learning-about-ourselves'),
  require('./88-mark-strizic-career'),
  require('./89-the-fashion-industry'),
  require('./90-the-development-of-the-bicycle'),
  require('./91-socotra-island'),
  require('./92-the-burgess-shale-fossils'),
  require('./93-biological-control-of-pests'),
  require('./94-a-look-at-the-history-of-poetry'),
  require('./95-the-dead-sea-scrolls'),
  require('./96-development-of-libraries-in-australia'),
  require('./97-a-brief-history-of-tea'),
  require('./98-fishbourne-roman-palace'),
  require('./99-life-casting-and-art'),
  require('./100-science-in-the-kitchen'),
  require('./101-the-origins-of-weather-forecasting'),
  require('./102-katherine-mansfield'),
  require('./103-easter-island-civilisation'),
  require('./104-when-people-are-deaf-to-music'),
  require('./105-creative-problem-solving'),
  require('./106-rebranding-art-museums'),
  require('./107-preserving-gardens'),
  require('./108-sweet-trouble'),
  require('./109-james-hargreaves-and-the-spinning-jenny'),
  require('./110-understanding-the-lessons-of-the-past'),
  require('./111-tasmanias-museum-of-old-and-new-art'),
  require('./112-keystone-species'),
  require('./113-katsushika-hokusai'),
  require('./114-architecture-in-the-united-states'),
  require('./115-back-to-wild'),
  require('./116-bees-and-pollination'),
  require('./117-bipedalism'),
  require('./118-bovids'),
  require('./119-brassicas'),
  require('./120-childrens-literature-studies-today'),
  require('./121-deserts-and-desert-life'),
  require('./122-education-philosophy'),
  require('./123-effect-and-cause'),
  require('./124-the-last-march-of-the-emperor-penguins'),
  require('./125-flower-power'),
  require('./126-great-migrations'),
  require('./127-the-hollywood-film-industry'),
  require('./128-ice-skating-through-history'),
  require('./129-insect-inspired-robots'),
  require('./130-leo-burnett-1891-1971'),
  require('./131-terraforming-mars'),
  require('./132-marketing-and-mind-control'),
  require('./133-mind-music'),
  require('./134-multi-tasking-and-the-brain'),
  require('./135-museums-and-family-visitors-in-australia'),
  require('./136-new-zealand-seaweed'),
  require('./137-dyes-and-fabric-dyeing'),
  require('./138-the-tuatara-of-new-zealand'),
  require('./139-thomas-cole-american-nature-painter'),
  require('./140-keeping-an-eye-on-shoppers'),
  require('./141-the-power-of-music'),
  require('./142-why-do-singers-lose-their-voices'),
  require('./143-are-we-born-able-to-imitate'),
  require('./144-coinage-in-ancient-greece'),
  require('./145-king-croc'),
  require('./146-stress-less'),
  require('./147-red-and-brown-seaweed'),
  require('./148-skyscraper-farming'),
  require('./149-sorry-who-are-you'),
  require('./150-the-history-of-pencil'),
  require('./151-the-impact-of-environment-on-children'),
  require('./152-the-strange-world-of-sight'),
  require('./153-the-contradictions-of-tourism'),
  require('./154-the-origin-of-language'),
  require('./155-the-placebo-effect-the-power-of-nothing'),
  require('./156-the-tuatara-past-and-future'),
  require('./157-the-university-of-life'),
  require('./158-traditional-maori-fishing-hooks')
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
    type: 'reading', title: t.title, pack: '', description: '', premium: !!t.plan, plan: t.plan, published: true,
    data: { mode: 'part', durationMin: 20, instructions: '', images: images.map((url) => ({ url, caption: '', passage: 1 })), coverUrl: t.cover || images[0] || '', passageLabel: t.passageLabel || 'Passage 1',
      cardTypes: t.cardTypes || [], passage: t.text ? FULL.passageText(t) : String(t.passage || '').trim(),
      vocabText: t.vocab ? FULL.vocabText(t.vocab, t, miss) : '', questions }
  };
}

module.exports = { LIST, toMaterial };
