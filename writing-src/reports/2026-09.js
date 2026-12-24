'use strict';
/* Exam days 1 – 30 September 2026. See ../reports.js for the columns; T1 has only the tasks the later months do not have. */
const AD = '\nTo what extent do you agree or disagree?', BOTH = '\nDiscuss both views and give your own opinion.', OUT = '\nDo the advantages of this outweigh the disadvantages?';

const T1 = {
  'mobile-contracts': ['Line Graph', 'The cost of four mobile phone contracts, 2002', 'The chart below shows the average cost of a monthly contract for four different mobile (cell) phones in a European country from January to September 2002, measured in euros.'],
  'five-work-types': ['Bar Chart', 'Five types of work in a region of Australia, 2001 and 2008', 'The chart below gives the number of people employed in five types of work in a certain region of Australia in 2001 and 2008.'],
  'favourite-subjects': ['Bar Chart', 'The favourite subjects of students at two middle schools', 'The bar chart below shows information about the favourite subjects of students from two middle schools, School A and School B.'],
  'sugar-yearly': ['Line Graph', 'Sugar in India, 2001–2011: production and consumption by year', 'The graph below gives information about sugar production and consumption in India from 2001 to 2011.'],
  'zoo-1990': ['Map', 'An Australian zoo in 1990 and now', 'The maps below show an Australian zoo in 1990 and now.'],
  'local-museum': ['Map', 'A small local museum in 1957 and 2007', 'The diagrams below show a small local museum and its surroundings in 1957 and 2007.'],
  'household-size': ['Bar Chart', 'Number of people per household in the UK, 1981 and 2001', 'The chart below compares the number of people per household by percentage in the UK in 1981 and 2001.'],
  'online-shopping': ['Mixed Charts', 'Online shopping in Australia and New Zealand, 2012', 'The charts and table below give information about online shopping by Australian and New Zealand customers in 2012.'],
  'uk-commuting': ['Mixed Charts', 'Travelling to work in the UK, 2009', 'The charts below show the average time UK workers spent travelling to work and their methods of transport in 2009.'],
  'hotel-bookings': ['Bar Chart', 'Bookings and prices at large and small hotels', 'The charts below compare the number of bookings and the cost of staying for one night at large and small three-star, four-star and five-star hotels.']
};

const S = (d) => '2026-09-' + String(d).padStart(2, '0');
const R = [
  [2140, S(4), '', 'mobile-contracts', "Art classes, such as painting or drawing, are important for children's development, so they should be compulsory in high school." + AD],
  [2150, S(1), '', '', 'In many countries today, people are having their first child when they are older.\nDo the advantages of this outweigh the disadvantages?'],
  [2181, S(21), '', 'housing-estate', 'Science tells us which activities are good for our health and which ones are bad for us. Despite knowing this, millions of people still do activities that are bad for them.\nWhy is this the case? What can be done to change it?'],
  [2182, S(20), '', 'five-work-types', 'Some people think that charity organisations should only offer help to people in their own country, while others believe that they should give aid to people in great need wherever they live.' + BOTH],
  [2183, S(20), '', 'favourite-subjects', 'Many parents go to work in other countries and take their families with them.' + OUT],
  [2184, S(20), '', 'sugar-yearly', 'The government should provide free public transport 24 hours a day, seven days a week, to reduce traffic congestion.' + AD],
  [2186, S(21), '', 'zoo-1990', 'In some countries, parents prefer to teach their children themselves instead of sending them to school.' + OUT],
  [2187, S(19), '', 'building-floor', 'It is neither possible nor useful to provide university places for a high proportion of young people.' + AD],
  [2188, S(20), '', 'local-museum', 'Countries with longer working hours are more economically successful than other countries.' + AD],
  [2195, S(21), '', 'household-size', 'Some people believe that the government should provide assistance to all artists, including painters, musicians and poets, while others think that this is a waste of money.' + BOTH],
  [2196, S(20), '', 'uk-technology', 'The best way to improve road safety is to introduce more serious punishments for drivers.' + AD],
  [2198, S(20), '', 'online-shopping', 'More and more people are choosing to move abroad for higher education.' + OUT],
  [2208, S(30), '', 'uk-commuting', 'Some people say that a good diet and regular exercise are not necessary for a long and healthy life.' + AD],
  [2209, S(29), '', 'hotel-bookings', 'Some people work harder than others.\nWhy is this? Is this a positive or negative habit?']
];

module.exports = { T1, R };
