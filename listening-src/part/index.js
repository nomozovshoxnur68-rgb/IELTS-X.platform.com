'use strict';
/*
 * Built-in Listening Part practice tests (one section each), written from the PDFs (October 2026). The PDFs have no audio.
 *
 * Like reading-src/part: the server adds each of them ONCE to the admin panel (Admin → Listening · Part practice) as an
 * ordinary test, opening at /sections/test-N. They are added as Hidden, because there is no recording yet: upload the audio
 * (or paste its link) in the test's form, check the answers, then make it Visible. From then on the copy in the admin panel
 * IS the test; changing a file here later does not change it, and a test removed in the panel is not added again.
 *
 * One file = one section:
 *   key       stable name of the built-in test; never change it
 *   title     the card title
 *   section   1–4 (Section 4 = Questions 31–40, Section 1 = 1–10)
 *   cardTypes question-type chips on the card
 *   groups    one block each: { type: 'gap', title: 'title above the notes', group: 'instruction (**bold**)', items }
 *     item    { q: 'text with ____ where the gap is (\n = new line)', a: 'answer|other accepted answer', sub: 'small sub-heading before the line', en: 'explanation' }
 *             a: '' = the PDF has no answer key: type the answer in the admin panel.
 *   Files 31+ (Listening Mastery) also use the other blocks of the panel:
 *     notes / sentence / summary / flowchart   text: the block as printed, ____ for each gap ("- " bullet, "## " sub-heading); items: only { a }
 *     table      table: rows of cells, the headings first; items: only { a }
 *     mcq / mcq-multi   item { q, options, a: 'B' or 'B,E' }
 *     matching / map    options shared by the block; item { q, a: 'letter' }; the picture of a map is in images
 *   Files 63+ (Prediction tests) also have:
 *     transcript  the recording in words, one "Speaker: text" line each;  ev of an item: the words of the transcript that give the answer (" || " between two)
 *     plan        'max' or 'ultra'
 *   Files 85+ (from the videos of the channel, key "video-…") also have:
 *     images      in a test without a map the picture stands beside the notes; a diagram stands above its questions. cover = the picture of the card
 *     diagram     a block of its own ({ type: 'diagram', diagram: { img, iw, ih, pad, labels } }), as in reading-src/part/index.js: one item for every ____ of the labels
 *     from        the first question number when it is not the first of the section (15 = Questions 15–20)
 *   Files 110+: single sections of the ssss papers whose other sections were on the site already
 *   audio.json: key -> the address of the recording. A test with a recording is added Visible (Premium), one without it Hidden.
 */
const AUDIO = require('./audio.json');
const DG = require('../../assets/js/diagram-core');   // "Label the diagram": the picture with its labels and boxes
const LIST = [
  require('./01-tinned-food'),
  require('./02-solar-water-purifier'),
  require('./03-fly-glow-worms'),
  require('./04-portraits'),
  require('./05-underwater-archaeology'),
  require('./06-otago-gold-mining'),
  require('./07-bridlington'),
  require('./08-railways'),
  require('./09-cape-breton-mining'),
  require('./10-nz-architecture-1960s'),
  require('./11-geography-field-trip'),
  require('./12-kakapo'),
  require('./13-vikings'),
  require('./14-calotype-photography'),
  require('./15-manmade-objects-in-space'),
  require('./16-ethics-in-engineering'),
  require('./17-marys-apartment'),
  require('./18-health-club'),
  require('./19-rock-art'),
  require('./20-development-of-pencil'),
  require('./21-insects-and-pest-control'),
  require('./22-beavers-in-britain'),
  require('./23-adwaita-turtles'),
  require('./24-pharmacy-notes'),
  require('./25-history-of-sneakers'),
  require('./26-women-in-us-computing'),
  require('./27-nocturnal-animals'),
  require('./28-soundscapes'),
  require('./29-beehive-discovery'),
  require('./30-male-lizards'),
  require('./31-asia-pacific-tours'),
  require('./32-film-club'),
  require('./33-new-guinea-tribes'),
  require('./34-homecare-cleaning-agency'),
  require('./35-cooking-tours-and-classes'),
  require('./36-coconut-beach-resort'),
  require('./37-community-centre-dance-weekend'),
  require('./38-becoming-a-millionaire'),
  require('./39-heritage-museum-exhibitions'),
  require('./40-the-elmsden-way'),
  require('./41-the-game-of-curling'),
  require('./42-red-squirrel-photography'),
  require('./43-museum-tour'),
  require('./44-bitublocks'),
  require('./45-foundation-for-essay-writing'),
  require('./46-employee-absence-research'),
  require('./47-performance-arts-course'),
  require('./48-forensic-linguistics-project'),
  require('./49-willows-studies'),
  require('./50-song-writing-course'),
  require('./51-water-hyacinth-research'),
  require('./52-business-analysis-methods'),
  require('./53-archaeological-site-of-trimera'),
  require('./54-the-lontar-palm'),
  require('./55-animal-senses'),
  require('./56-transhumance'),
  require('./57-sea-lion-tracking-study'),
  require('./58-the-salamander'),
  require('./59-photic-sneezing'),
  require('./60-crisis-communication-theory'),
  require('./61-nanotechnology-applications'),
  require('./62-employment-survey-on-graduates'),
  require('./63-prediction-accommodation-enquiry'),
  require('./64-prediction-au-pair-job'),
  require('./65-prediction-chatswood-art-centre'),
  require('./66-prediction-interstate-moves-made-easy'),
  require('./67-prediction-lawson-primary-school'),
  require('./68-prediction-local-walks'),
  require('./69-prediction-part-time-student-jobs'),
  require('./70-prediction-two-bedroomed-flats-in-jaysburg'),
  require('./71-prediction-beach-clean-up-day'),
  require('./72-prediction-blue-bay-pier-museum'),
  require('./73-prediction-bruce-county'),
  require('./74-prediction-fextus-school-open-day'),
  require('./75-prediction-makeover-shopping'),
  require('./76-prediction-photographer-josef-nakash'),
  require('./77-prediction-songfest-singing-event'),
  require('./78-prediction-storm-clean-up'),
  require('./79-prediction-the-national-coal-mining-museum'),
  require('./80-prediction-morgan-recruitment-agency-request-for-new-staff'),
  require('./81-prediction-perfect-day-catering-booking-form'),
  require('./82-prediction-working-in-a-summer-camp-in-the-usa'),
  require('./83-prediction-summer-sports-camp-talk-to-job-applicants'),
  require('./84-prediction-the-story-of-the-lunette-an-ocean-going-canoe'),
  require('./85-video-four-stroke-engine'),
  require('./86-video-silverwood-coastal-country-park'),
  require('./87-video-bakersville-historical-precinct'),
  require('./88-video-zoo-to-do-clean-up-day'),
  require('./89-video-irrigation-machine'),
  require('./90-video-grain-mill-and-water-incubator'),
  require('./91-video-adventure-land-theme-park'),
  require('./92-video-iwi-island'),
  require('./93-video-area-to-be-redeveloped'),
  require('./94-video-global-travel'),
  require('./95-video-the-painter-david-cox'),
  require('./96-video-natural-rubber-production'),
  require('./97-video-ancient-egyptian-medicine'),
  require('./98-video-school-building-design'),
  require('./99-video-white-lipped-grove-snail'),
  require('./100-video-maori-arts-and-design'),
  require('./101-video-history-of-musical-instruments'),
  require('./102-video-crocodile-study'),
  require('./103-video-dolphin-intelligence'),
  require('./104-video-history-of-paint'),
  require('./105-video-early-history-of-salt'),
  require('./106-video-patagon-people-of-south-america'),
  require('./107-video-autonomous-underwater-vehicle'),
  require('./108-video-urban-biodiversity'),
  require('./109-video-watermelons-in-the-past'),
  require('./110-local-community-survey'),
  require('./111-healthy-hearing-clinic'),
  require('./112-wind-farms-and-birds'),
  require('./113-upper-provence-folk-festival'),
  require('./114-beekeeping-for-beginners'),
  require('./115-st-ninians-isle'),
  require('./116-staging-beowulf'),
  require('./117-land-diving-in-vanuatu'),
  require('./118-food-packaging-project'),
  require('./119-improving-local-hospital-services')
];

/* the words around every gap (the question text of a typed block), as syncText() / syncTable() of admin-content.js make it */
const BULLET = /^\s*[-–•●▪◦·*]\s*/;
const wordsAround = (line) => { const p = line.split('____'); return p.slice(1).map((after, k) => (p[k].split(/\s+/).filter(Boolean).slice(-9).join(' ') + ' ____ ' + after.split(/\s+/).filter(Boolean).slice(0, 7).join(' ')).trim()); };
const promptsOf = (g) => (g.table ? g.table.slice(1).flat().join('\n') : g.text || '').split('\n').flatMap((l) => wordsAround(l.replace(/^\s*##\s*/, '').replace(BULLET, '')));

/* one file -> the test as the admin panel saves it (POST /api/admin/materials) */
function toMaterial(t) {
  const questions = [];
  (t.groups || []).forEach((g, gi) => { const around = promptsOf(g); (g.items || []).forEach((it, k) => questions.push({
    type: g.type || 'gap', passage: 1, gi, group: g.group || '', blockTitle: g.title || '', title: it.sub || '', prompt: it.q || around[k] || '',
    diagram: g.type === 'diagram' ? DG.write(g.diagram) : undefined,
    text: g.text, table: g.table ? JSON.stringify({ v: 2, rows: g.table, head: true, rowHead: false }) : undefined,
    options: it.options || g.options || [], answer: it.a || '', explanation: it.en || '', evidence: it.ev || ''
  })); });
  const audio = AUDIO[t.key] || '';
  return {
    type: 'listening', title: t.title, pack: '', description: '', premium: !!audio, published: !!audio && !t.hidden,   // Hidden until the audio is added (hidden: true = an answer is still to be confirmed)
    data: { mode: 'part', durationMin: 10, instructions: '', images: t.images || [], audioUrl: audio, audioStart: 0, audioEnd: 0, transcript: t.transcript || '',
      coverUrl: t.cover || '', from: t.from || 0, sectionLabel: 'Section ' + (t.section || 1), cardTypes: t.cardTypes || [], questions }
  };
}

module.exports = { LIST, toMaterial };
