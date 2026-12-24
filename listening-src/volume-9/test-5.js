/* Volume 9 Full Listening, Test 5. Format: listening-src/full.js */
const AK = 'ABCDEFGHIJK'.split('');
module.exports = {
  no: 5, image: '/assets/img/listening-full/v9-5-village.webp',
  groups: [
    { p: 1, type: 'notes', title: 'How to Become a Tea Taster', limit: '1n',
      text: `A trainee tea taster mainly works in the company’s ____
He/she learns how to:
- taste the tea using a ____
- give a ____ to samples of tea according to their quality
- select the right size of leaves for teabags
- remember the ____ of different kinds of tea
He/she only qualifies after ____ of training
## What the tea company is looking for in new staff:
- a degree (____ is an advantage)
- able to do ____ quickly
- ability to distinguish different kinds of ____ accurately
- effective ____ skills in different situations
- being prepared to ____`,
      a: ['lab|laboratory', 'spoon', 'grade', 'names|name', '5 years|five years', 'science', 'maths|math|mathematics', 'colour|color|colours|colors', 'communication', 'travel'] },
    { p: 2, type: 'mcq', title: 'Pioneer Historical Village', items: [
      ['When did Pioneer Historical Village open to the public?', 'C', ['1962', '1970', '1980']],
      ['How much will each adult in the group pay for a ticket?', 'A', ['$11.00', '$12.50', '$16.00']],
      ['What sort of demonstration will the visitors be able to watch?', 'C', ['an unusual approach to baking bread', 'a quick way of making candles', 'a traditional method of making sweets']],
      ['What kind of experience with animals can visitors have at Pioneer Village?', 'A', ['gathering eggs', 'milking cows', 'feeding goats']]
    ] },
    { p: 2, type: 'map', title: 'Pioneer Historical Village: map', group: 'Label the map. Choose the correct letter, **A–K**, for each place.', options: AK,
      items: [['Schoolhouse', 'I'], ['Mill', 'B'], ['Stables', 'H'], ['Doctor’s Office', 'E'], ['Hotel', 'F'], ['Workshop', 'J']] },
    { p: 3, type: 'mcq-multi', title: 'Waste disposal and recycling', items: [['Which TWO things do Annie and Ryan agree are surprising about people’s behaviour and attitudes to waste disposal?', 'B,E', ['People like to be reminded about what to recycle.', 'People often forget what is dangerous.', 'People are prepared to pay more for safer products.', 'People recycle cheap items less often than expensive ones.', 'People think waste disposal is boring.']]] },
    { p: 3, type: 'mcq-multi', items: [['Which TWO things does Ryan think will improve recycling rates in the local area?', 'B,C', ['giving people financial rewards for recycling', 'giving a fine to households which don’t recycle', 'involving children in more schemes', 'passing laws which require local councils to recycle more', 'having more research on people’s current habits']]] },
    { p: 3, type: 'matching', title: 'Types of waste', group: 'What advice do Ryan and Annie agree should be given about each of the following types of waste? Choose the correct answer, **A–H**.',
      options: ['A. should be disposed of more regularly', 'B. should have better labelling', 'C. should normally be used up completely', 'D. should be saved for later disposal', 'E. should be made available for others’ use', 'F. should be repaired rather than thrown away', 'G. should be further modified to be made less harmful', 'H. should be retained and used for different purposes'],
      items: [['paint', 'E'], ['batteries', 'D'], ['medicines', 'C'], ['pesticides', 'B'], ['tyres', 'H'], ['fridges', 'G']] },
    { p: 4, type: 'notes', title: 'Whale Shark Conservation Field Trip', limit: '1',
      text: `## Background
Whale sharks are the world’s biggest fish.
Comparison with whales:
- Similarities: They’re large and they feed on plankton and krill.
- Differences: They stay near the ____ and they lack any actual ____
A large number head to the waters off Ningaloo, Western Australia, each year.
The coral reef, where the whale sharks feed, is unusually close to the ____
## Research centre activities
Existing methods of monitoring whale sharks are imperfect:
- tracking devices attached to the whale shark’s ____ (expensive and unreliable)
- from a ____ (imprecise)
New research project on whale shark feeding habits:
- Analysis of plankton shows different amounts of ____ varieties.
- Researchers are comparing plankton data using special maps.
Study on the impact of humans on whale shark behaviour: noise caused whale sharks to ____
Community outreach programme: the whale shark race
- A mature whale shark is tagged and assigned to a ____ to follow.
- Results are displayed on the research centre website.
## Conservation and management
- Record any ____ to whale sharks in photo-identification libraries.
- Ban scuba activities as whale sharks are affected by the ____ the activities produce.`,
      a: ['surface', 'bones|bone', 'shore', 'fin|fins', 'drone', 'carbon', 'dive', 'school', 'injuries|injury', 'bubbles'] }
  ]
};
