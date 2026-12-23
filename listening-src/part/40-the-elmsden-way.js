/* The Elmsden Way — Listening Part 2 (Listening Mastery, Test 17). Format: listening-src/part/index.js */
module.exports = {
  key: 'the-elmsden-way',
  title: 'The Elmsden Way',
  section: 2,
  images: [{ url: '/assets/img/listening-part/elmsden-way-map.webp', caption: '' }],
  groups: [
    { type: 'map', title: 'The Elmsden Way',
      group: 'Label the map below. Write the correct letter, **A–I**.',
      options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
      items: [
        { q: 'Rocks', a: 'B' },
        { q: 'Colleen Nature Reserve', a: 'E' },
        { q: 'Ashington China Factory', a: 'F' },
        { q: 'Langton forest', a: 'I' }
      ] },
    { type: 'mcq', title: '',
      group: 'Choose the correct letter, **A**, **B** or **C**.',
      items: [
        { q: 'What kind of warning does the speaker give to cyclists?', options: ['there may be traffic jams', 'avoid wet cycle paths', 'there may be animals in the way'], a: 'C' },
        { q: 'The starting point of Elmsden station is', options: ['very busy', 'more modern', 're-opened recently'], a: 'C' },
        { q: 'What can people do at the visitors’ centre?', options: ['rent a bike', 'buy refreshments', 'learn local history'], a: 'A' },
        { q: 'To commute between Langton and Elmsden by train, you need to', options: ['book in advance', 'go on weekends', 'pay additional charges'], a: 'B' },
        { q: 'What should you be aware of when visiting River Elm?', options: ['it takes a long time', 'the waterfall is inaccessible', 'go by bike'], a: 'A' },
        { q: 'Where can you get the information if you want to join the local route?', options: ['the local newspaper', 'the station website', 'national cycling network'], a: 'A' }
      ] }
  ]
};
