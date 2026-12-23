/* Museum tour — Listening Part 2 (Listening Mastery, Test 20). Format: listening-src/part/index.js */
module.exports = {
  key: 'museum-tour',
  title: 'Museum tour',
  section: 2,
  groups: [
    { type: 'mcq', title: 'Museum tour',
      group: 'Choose the correct letter, **A**, **B** or **C**.',
      items: [
        { q: 'What does the tour guide advise the visitors to do in the museum today?', options: ['see the most popular exhibits first', 'pay a brief visit to each gallery', 'go to the photography gallery last'], a: 'A' },
        { q: 'The museum was designed by William Craven, who also designed', options: ['a textile factory', 'the town hall', 'the railway station'], a: 'B' },
        { q: 'The museum won an award for the preservation of the …', options: ['staircase', 'floor', 'windows'], a: 'A' },
        { q: 'Most of the money for the project came from', options: ['the public', 'the government', 'local businesses'], a: 'C' },
        { q: 'Over the next five years, the museum will invest mainly in', options: ['restoring existing collections.', 'developing educational programmes.', 'purchasing new objects for display.'], a: 'A' },
        { q: 'Visitors who are interested in learning more about the exhibits should', options: ['visit the museum’s website', 'read the leaflets on display', 'attend the monthly lectures'], a: 'C' }
      ] },
    { type: 'matching', title: 'Information',
      group: 'What information does the guide give about each of the following collections? Choose **FOUR** answers from the box, **A–F**.',
      options: ['has been shown in different museums', 'consists of work by a local resident', 'has exhibits from various countries', 'is only on temporary display', 'shows things that are no longer common', 'is on loan from a foreign museum'],
      items: [
        { q: '18th-century paintings', a: 'C' },
        { q: 'Farnley collection', a: 'B' },
        { q: 'kitchen appliances', a: 'E' },
        { q: 'fashion gallery', a: 'D' }
      ] }
  ]
};
