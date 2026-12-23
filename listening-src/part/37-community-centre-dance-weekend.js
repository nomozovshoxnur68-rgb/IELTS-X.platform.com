/* Dance weekend at the community centre — Listening Part 2 (Listening Mastery, Test 14). Format: listening-src/part/index.js */
module.exports = {
  key: 'community-centre-dance-weekend',
  title: 'Dance weekend at the community centre',
  section: 2,
  images: [{ url: '/assets/img/listening-part/community-centre-plan.webp', caption: '' }],
  groups: [
    { type: 'mcq-multi', title: '',
      group: 'Choose **TWO** letters, **A–E**.',
      items: [
        { q: 'Which TWO items will participants receive when they check in?', options: ['a class list', 'a face towel', 'a name tag', 'a shoe bag', 'a water bottle'], a: 'A,D' }
      ] },
    { type: 'mcq-multi', title: '',
      group: 'Choose **TWO** letters, **A–E**.',
      items: [
        { q: 'Which TWO activities will be hosted in the first afternoon and evening?', options: ['costume making', 'a musical show', 'an informal dance', 'a talk on dance history', 'a dance test'], a: 'C,D' }
      ] },
    { type: 'map', title: 'Plan of Community Centre',
      group: 'Label the map below. Write the correct letter, **A–J**.',
      options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'],
      items: [
        { q: 'shower room', a: 'C' },
        { q: 'bunkroom', a: 'E' },
        { q: 'games room', a: 'I' },
        { q: 'reception', a: 'F' },
        { q: 'medical centre', a: 'D' },
        { q: 'store', a: 'B' }
      ] }
  ]
};
