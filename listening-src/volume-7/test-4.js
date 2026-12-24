/* Volume 7 Full Listening, Test 4. Format: listening-src/full.js */
module.exports = {
  no: 4,
  groups: [
    { p: 1, type: 'notes', title: 'Superior Home Appliances – Customer complaint form', instr: 'Complete the form below.', limit: '1n',
      text: `Type of appliance: fridge (Example)
Name: Jessica Brown
Tel: 5823 2210
Under warranty: yes
Model type: a ____ mount
Model number: S 654 391 X
Colour: ____
Date of purchase: ____
## Problems
- the ____ in the fridge sounded
- freezer temperature is ____ degrees
- main fridge not working
Nearest service centre: Ken’s Appliances (near the ____)
## Comments
- customer needs the fridge to store food for her ____ shop
- value of food in fridge: $____
## To do
- get the ____ to call her today
- replace damaged ____`,
      a: ['top', 'silver', '12th January|12 January|January 12th|January 12', 'alarm', '10|ten', 'station', 'sandwich', '180|$180', 'manager', 'door'] },
    { p: 2, type: 'mcq', title: 'Connections', items: [
      ['People who act as hosts for Connections', 'B', ['are given a little money.', 'do not receive payment.', 'can apply for expenses.']],
      ['Connections is for people from other countries who', 'A', ['have difficulty making friends.', 'are looking for temporary work.', 'can offer language support.']],
      ['According to the speaker, what can a guest expect to do during their stay?', 'C', ['cook food for their host family', 'explain their own family traditions', 'discuss matters of personal interest']],
      ['According to the speaker, a long-term benefit of the Connections scheme could be', 'A', ['an increased understanding between cultures.', 'a programme of weekly visits.', 'more involvement from people of different communities.']]
    ] },
    { p: 2, type: 'box', title: 'To apply to Connections as a guest', group: 'Complete the flow-chart below. Choose **SIX** answers from the box and move them into the gaps.',
      options: ['A. acknowledgement', 'B. decision', 'C. identity', 'D. an interview', 'E. legal status', 'F. records', 'G. rejection', 'H. vetting'],
      text: `The applicant makes an initial phone call to the ____ department.

↓ The applicant sends in a reference to confirm his/her ____

↓ Following approval, an application form is emailed to the applicant.

↓ The applicant returns the completed form with two photographs (one for ____ and one for the family).

↓ The applicant receives ____ within seven days.

↓ The applicant has ____ with a staff member.

↓ The applicant receives a final ____ in writing.`,
      a: ['H', 'C', 'F', 'A', 'D', 'B'] },
    { p: 3, type: 'mcq', title: 'Climate change and allergies', items: [
      ['Why is Beth unconvinced that allergies are linked to vitamin D deficiency?', 'C', ['because people’s diets have improved since the 1950s', 'because most people get enough vitamin D', 'because the evidence only applies in Britain']],
      ['Eliot explains that rising CO2 levels', 'C', ['will mean distribution of pollen over a wider area.', 'are having less impact on pollen than milder winters.', 'are responsible for higher quantities of pollen.']],
      ['What does Beth say about seasonal changes?', 'A', ['There is no clear short-term trend for the arrival of spring.', 'In general, spring is likely to continue arriving early.', 'Springs are becoming milder and longer.']],
      ['What point is made about the plant ragweed?', 'A', ['It is spreading to more countries.', 'It is the most widespread cause of allergies globally.', 'It causes the most severe type of allergy.']],
      ['Why is tree pollen a more serious problem in cities?', 'B', ['Trees produce more pollen there.', 'There is less to absorb the tree pollen.', 'There is not enough control over tree-planting.']]
    ] },
    /* the PDF prints "Australia" in this list of European countries */
    { p: 3, type: 'matching', title: 'European countries', group: 'What comment is made about the seasonal changes in pollen in each of the following European countries? Choose **FIVE** answers from the box, **A–G**.',
      options: ['A. greatest change recorded for oak pollen', 'B. changes identified for two pollen types only', 'C. a longer season for grass pollen', 'D. earlier start dates for all pollen types', 'E. significant change in start date of birch pollen', 'F. little difference in start dates', 'G. information only available for birch pollen'],
      items: [['Austria', 'G'], ['France', 'B'], ['The Netherlands', 'A'], ['Switzerland', 'D'], ['UK', 'C']] },
    { p: 4, type: 'notes', title: 'Saffron', limit: '1n',
      text: `Saffron: a spice which comes from the crocus flower
## Cultivation and production
Harvested in October
Number of stigmas needed for 50 grams: ____
Method of preservation: ____
Taste and aroma: like honey
Forms in which sold: as whole stigmas and as a ____
## Uses of saffron today
To colour and flavour food in many countries, especially for making ____ dishes
In medicine:
- as a drug in treatment of problems affecting the ____
- experiments with rats as protection from exposure to some types of ____
## History of saffron use
Ancient Crete: as a dye for ____
Roman Empire:
- in oil used for the production of ____
- as a ____ in public baths
Persia (Iran): as a dye used in the making of ____`,
      a: ['14,000|14000|14 000', 'drying', 'powder', 'rice', 'eye|eyes', 'lights|light', 'clothes', 'cosmetics', 'perfume', 'carpets|carpet'] }
  ]
};
