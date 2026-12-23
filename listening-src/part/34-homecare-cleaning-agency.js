/* Homecare Cleaning Agency — Listening Part 1 (Listening Mastery, Test 10). Format: listening-src/part/index.js */
module.exports = {
  key: 'homecare-cleaning-agency',
  title: 'Homecare Cleaning Agency',
  section: 1,
  groups: [
    { type: 'notes', title: 'Homecare Cleaning Agency – House Details',
      group: 'Complete the form below. Write **NO MORE THAN TWO WORDS** for each answer.',
      text: [
        '- Customer referred by: friend',
        '- Location: in the ____',
        '- Type of cleaning: regular',
        '## Rooms',
        '- two ____ bedrooms (third bedroom used as ____ )',
        '- kitchen/diner',
        '- ____',
        '- family room',
        '- two bathrooms'
      ].join('\n'),
      items: [
        { a: 'south-west|south west|southwest' },
        { a: 'double' },
        { a: 'office|an office' },
        { a: 'lounge' }
      ] },
    { type: 'mcq', title: '',
      group: 'Choose the correct letter, **A**, **B** or **C**.',
      items: [
        { q: 'Which extra service does the agency agree to provide?', options: ['changing the bed linen', 'washing the windows', 'cleaning the fridge'], a: 'A' },
        { q: 'What will be cleaned more thoroughly every three months?', options: ['the children’s room', 'the carpet', 'the bathroom'], a: 'B' },
        { q: 'The woman would like the cleaners to', options: ['do the washing.', 'iron the clothes.', 'put the clothes away.'], a: 'B' }
      ] },
    { type: 'notes', title: 'Homecare Cleaning Agency – Customer Details',
      group: 'Complete the form below. Write **NO MORE THAN TWO WORDS AND/OR A NUMBER** for each answer.',
      text: [
        '- Name: Rose Kelly',
        '- Address: 48 ____ Road, Mount Eden',
        '- Day of job: ____',
        '- Time: 9.30 a.m.',
        '- Cost per hour: $25',
        '- Maximum length of job: ____'
      ].join('\n'),
      items: [
        { a: 'Amyes' },
        { a: 'Thursday' },
        { a: '3 hours|three hours' }
      ] }
  ]
};
