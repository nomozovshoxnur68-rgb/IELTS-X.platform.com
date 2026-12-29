/* Solar water purifier (SW40) — Listening Part 4, Questions 31–40 (from Part 4 @realexamielts.pdf). Format: listening-src/part/index.js */
module.exports = {
  key: 'solar-water-purifier',
  title: 'Solar water purifier (SW40)',
  section: 4,
  cardTypes: ['Sentence Completion', 'Diagram Labelling'],
  images: [],
  cover: '/assets/img/listening-part/solar-water-purifier-diagram.svg',
  groups: [
    { type: 'gap', title: 'Solar water purifier (SW40)',
      group: 'Complete the sentences below. Write **NO MORE THAN TWO WORDS AND/OR A NUMBER** for each answer.',
      items: [
        { q: 'High levels of ____ make bore water unsafe to drink.', a: 'salts' },
        { q: 'The SW40 produces water that is so pure it can be used in ____.', a: 'hospitals' },
        { q: 'One problem with the present method of production of the SW40 is that it is quite ____.', a: 'slow' },
        { q: 'The speaker hopes to acquire financial support from an agency called ____.', a: 'Health International' },
        { q: 'The SW40 has a maximum output of ____ on a sunny day.', a: '9|9 liters|9 litres|nine|nine liters|nine litres' },
        { q: 'Each SW40 produces enough water for a ____.', a: 'family' }
      ] },
    { type: 'diagram', title: 'Cross-section of SW40 solar water purifier',
      diagram: { img: "/assets/img/listening-part/solar-water-purifier-diagram.svg", alt: "Cross-section of the SW40 solar water purifier", iw: 900, ih: 560, pad: [4,22,26,20], labels: [
        {"x":2.3,"y":26.1,"w":16,"t":"lid made of\n____","line":[17.4,32.7,35.6,42.9]},
        {"x":50.1,"y":89.3,"w":40,"t":"best inclined at angle ____ °","line":[59.5,88.7,53.4,52.2]},
        {"x":54.8,"y":3.8,"w":42,"t":"UV light destroys ____","line":[57.9,9.6,50.4,26.1]},
        {"x":22.7,"y":86.3,"w":25,"t":"water ____\ncontaining pure water","line":[31.5,86,31.5,76.9]},
        {"x":2.3,"y":6.9,"w":16,"t":"infra-red light\nheats water","line":[16,13,35.7,25.8]},
        {"x":81.4,"y":13.2,"w":16,"t":"impure water","line":[82.9,17.9,77.8,25.8]},
        {"x":84,"y":56.6,"w":12,"t":"pockets","line":null}
      ] },
      group: 'Label the diagram below. Write **NO MORE THAN TWO WORDS AND/OR A NUMBER** for each answer.',
      items: [
        { q: 'lid made of ____', a: 'glass' },
        { q: 'best inclined at angle ____°', a: '12.5|12.5 degrees' },
        { q: 'UV light destroys ____', a: 'germs' },
        { q: 'water ____ containing pure water', a: 'collection tank' }
      ] }
  ]
};
