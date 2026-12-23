/* Foundation for Essay Writing — Listening Part 3 (Listening Mastery, Test 23). Format: listening-src/part/index.js */
module.exports = {
  key: 'foundation-for-essay-writing',
  title: 'Foundation for Essay Writing',
  section: 3,
  groups: [
    { type: 'flowchart', title: 'Foundation for Essay Writing',
      group: 'Complete the flow-chart below. Write **ONE WORD ONLY** for each answer.',
      text: [
        'Decide on ____ you like.',
        'Focus on ____ area of interest.',
        'Write ____ statement.',
        'Create ____ .',
        'Ensure this ____ clearly.'
      ].join('\n'),
      items: [
        { a: 'topic' },
        { a: 'current' },
        { a: 'thesis' },
        { a: 'outline' },
        { a: 'progress|progresses' }
      ] },
    { type: 'summary', title: '',
      group: 'Complete the summary below. Write **NO MORE THAN TWO WORDS AND/OR A NUMBER** for each answer.',
      text: [
        'There are several ____ involved in producing a good essay. The writer must think independently and give ____ examples as support, each one with a reference (which is a ____ ). The formatting must follow the ____ issued by the university, as well as the word count decided by the lecturer, although it can vary by ____ .'
      ].join('\n'),
      items: [
        { a: 'aspects' },
        { a: 'real-life|real life' },
        { a: 'necessity' },
        { a: 'style guide' },
        { a: '10%|10 percent|10 per cent|ten percent|ten per cent' }
      ] }
  ]
};
