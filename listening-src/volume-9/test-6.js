/* Volume 9 Full Listening, Test 6. Format: listening-src/full.js */
const AK = 'ABCDEFGHIJK'.split('');
module.exports = {
  no: 6, image: '/assets/img/listening-full/v9-6-complex.webp',
  groups: [
    { p: 1, type: 'notes', title: 'Kiwi Air Customer Complaint Form', limit: '1n', instr: 'Complete the form below.',
      text: `## Booking details
- Name: Janet ____
- Ticket details: one adult and three children (Wellington to Christchurch): four ____ tickets
- Flight details: November 10th–15th
- Time: departing at ____ am
## Details of the problem
- the website changes the rate for one child
- the website keeps giving the customer ____ messages
## Customer informed that Kiwi Air policy:
- allows no more than ____ child fares per adult (domestic flights only)
## Customer’s reasons for complaint
- none of her children are ____ years old or older
- child passengers require less ____
- the rule is unfair for large families and ____ groups
## Customer invited to send written complaint
- letter to go to the ____
- reply predicted within a week
- Reference number: ____`,
      a: ['Quigley', 'return', '11.45|11:45', 'error', '2|two', '12|twelve', 'food', 'school', 'manager', 'GBK8422|GBK 8422'] },
    { p: 2, type: 'mcq', title: 'Linwood Apartment Complex', items: [
      ['When was the first apartment complex completed?', 'A', ['1 year ago', '3 years ago', '5 years ago']],
      ['What does the manager say he enjoys most about the job?', 'A', ['resolving problems between residents', 'dealing with financial matters', 'organizing building maintenance']],
      ['Regarding restrictions in the complex, the manager says', 'B', ['only some types of flowers can be planted', 'only the interiors of apartments can be painted', 'only certain colors can be used on the walls']],
      ['What does the manager ask residents to do for the welcome party?', 'C', ['bring food', 'prepare name tags', 'decorate the hall']]
    ] },
    { p: 2, type: 'map', title: 'Linwood Apartment Complex: map', group: 'Label the map. Choose the correct letter, **A–K**, for each place.', options: AK,
      items: [['Shop', 'F'], ['Barbecue area', 'C'], ['Childcare centre', 'D'], ['Laundry', 'E'], ['Recreation room', 'H'], ['Hall', 'A']] },
    { p: 3, type: 'mcq', title: 'The History and Development of the Bicycle', items: [
      ['Izzy believes the ‘safety bicycle’ is significant because it was', 'B', ['specifically made for children to use.', 'the first bicycle to be similar to modern bicycles.', 'designed to travel at higher speeds than previous models.']],
      ['What effect of bicycles on the 19th-century working classes does Max want to highlight?', 'C', ['how people spent their free time', 'where people were employed', 'the way people found romantic partners']],
      ['What will Max and Izzy stress about attitudes to bicycles in the 20th century?', 'A', ['The popularity of cars reduced the status of bicycles in the 1950s.', 'New designs led to an increase in sales of bicycles in the 1960s.', 'An interest in fitness promoted demand for bicycles in the 1980s.']],
      ['What does Max say about a scheme to provide free bikes to school pupils?', 'A', ['He wants to see more evidence of its benefits.', 'He thinks it could cost the government a lot of money.', 'He questions whether all parents would support it.']]
    ] },
    { p: 3, type: 'matching', title: 'Reasons for using a bike', group: 'Which reason did each of the following people give for using a bike? Choose the correct answer, **A–H**.',
      options: ['A. Cycling is a convenient way to travel.', 'B. Bikes are environmentally friendly.', 'C. Riding a bike can be a social activity.', 'D. Bikes are a cheap form of transport.', 'E. Cycling is a way to spend time outdoors.', 'F. Riding a bike is good for mental health.', 'G. Riding a bike is good exercise.', 'H. Cycling can be done by all ages.'],
      items: [['David', 'C'], ['Marlene', 'G'], ['Annabelle', 'D'], ['Rashid', 'F'], ['Sai', 'E'], ['Giovanni', 'A']] },
    { p: 4, type: 'notes', title: 'The Patagon People of South America', limit: '1',
      text: `## Clothing
- One type of coat is culturally important.
- Young guanaco were used to make the coats because of their ____ skin.
- Men hunted the guanaco.
- Women sewed the skins together into coats.
- Scrapers made from ____ are today displayed in museums.
- Colours from natural ____ were used.
## The arrival of the Spanish
- More guanaco were caught because of the use of the ____ for hunting.
- Coats played a ____ role rather than just being for personal use.
- New materials such as ____ improved the scraping process.
## Conclusions
- Coat designs date from pre-historic times: similar designs are found inside ____
- Coat designs may have been a link with people’s ____
- Large Patagon settlements were not built on the ____
- Shepherds still make ____ using similar techniques.`,
      a: ['soft', 'stones|stone', 'minerals|mineral', 'horse|horses', 'commercial', 'glass', 'caves|cave', 'ancestors', 'coast', 'blankets|blanket'] }
  ]
};
