'use strict';
/* Exam days 1 – 31 August 2026. See ../reports.js for the columns; T1 has only the tasks the later months do not have. */
const AD = '\nTo what extent do you agree or disagree?', BOTH = '\nDiscuss both views and give your own opinion.', PN = '\nIs this a positive or negative development?';

const T1 = {
  'school-leavers': ['Pie Chart', 'What Australian school leavers did, 1980–2000', 'The charts below show what Australian school leavers did immediately after leaving secondary school in 1980, 1990 and 2000.'],
  'conferences': ['Line Graph', 'International conferences in three capital cities, 1980–2010', 'The graph below shows the number of international conferences in three capital cities between 1980 and 2010.'],
  'women-employment': ['Line Graph', 'Women in employment in five countries, 2003–2009', 'The line graph below gives information about the percentage of women aged 15–64 in employment in five countries between 2003 and 2009.'],
  'potatoes': ['Table', 'Consumption and production of potatoes, 2006', 'The tables below provide information about the consumption and production of potatoes in five parts of the world in 2006.'],
  'communication-services': ['Line Graph', 'Users of communication services worldwide, 1998–2008', 'The line graph below shows the number of people per 100 who used different communication services in the world between 1998 and 2008.'],
  'student-ages': ['Bar Chart', 'Full-time and part-time students by age, 2006', 'The charts below show the percentage of male and female students of different age groups who studied full-time and part-time in a particular country in 2006.'],
  'library-borrowing': ['Bar Chart', 'Borrowing from UK public libraries, 1995–2005', 'The chart below gives information about borrowing from public libraries in the UK over a ten-year period from 1995 to 2005.'],
  'supermarkets': ['Bar Chart', 'Food and goods bought in supermarkets, 1998 and 2008', 'The charts below show the percentage of food and goods bought in supermarkets in three European countries in 1998 and 2008.'],
  'soft-drinks': ['Bar Chart', 'Soft drinks and bottled water in five countries, 2002', 'The bar chart below shows the average consumption of soft drinks and bottled water per person in five countries in 2002.'],
  'river-quality': ['Line Graph', 'The chemical quality of river water in the UK, 1990–2002', 'The chart below shows the percentage of river water in the UK that was classified as having good chemical quality between 1990 and 2002.'],
  'uk-commuters': ['Line Graph', 'UK commuters by car, bus and train, 1970–2010', 'The graph below shows the average number of UK commuters travelling each day by car, bus or train between 1970 and 2010.'],
  'aged-60-64': ['Bar Chart', 'Employment of people aged 60–64 in four countries', 'The charts below show the percentage of men and women aged 60–64 who were employed in four countries in 1970 and 2000.'],
  'students-other-countries': ['Line Graph', 'Students from the US, the UK and Australia abroad, 2002–2007', 'The graph below provides information on the number of students from the US, the UK and Australia who studied in other countries between 2002 and 2007.'],
  'women-sports': ['Bar Chart', 'Young women watching and playing sports', 'The bar chart below shows the percentage of females aged 16–25 in a particular country who watch or take part in different sports.'],
  'college-layout': ['Map', 'A college now and its future development', 'The plans below show the present layout of a college and the developments planned for the future.']
};

const A = (d) => '2026-08-' + String(d).padStart(2, '0');
const R = [
  [2004, A(1), '', 'conferences', 'Some people think that printed books are no longer needed in the digital era, because all writing can be stored electronically, while others think that printed books will still play an important role.' + BOTH],
  [2011, A(2), '', 'uk-commuting', 'Some people think that schools should encourage children to avoid junk food, while others believe that parents should be responsible for what their children eat.' + BOTH],
  [2012, A(2), '', 'women-managers', 'Full-time students should spend a lot of time on their studies, but they should be involved in other activities too.' + AD],
  [2018, A(2), '', 'school-leavers', 'Many companies sponsor sports as a way to advertise themselves. Some people think that this has advantages for the world of sport, while others believe that there are disadvantages too.' + BOTH],
  [2019, A(2), '', 'gym-visits', 'Some people believe that the purpose of education is to prepare individuals to be useful members of society, while others say that it is to fulfil personal ambitions.' + BOTH],
  [2024, A(3), '', 'women-employment', 'Some people think that all lawbreakers should be sent to prison, while others think that there are better alternatives for those whose crimes are minor, such as making them do work for the local community.' + BOTH],
  [2025, A(3), '', 'cars-europe', 'More and more tasks at home and at work are being done by robots these days.' + PN],
  [2026, A(3), '', 'youth-expectations', 'Some people say that it is better to teach language students in small classes, whereas others think that the number of students does not matter.' + BOTH],
  [2027, A(3), '', 'potatoes', 'Training 65-year-old people to use computers would be a good use of government money.' + AD],
  [2028, A(3), '', 'communication-services', 'In some countries, governments have tried to reduce traffic, for instance by imposing a congestion tax during rush hours.' + PN],
  [2031, A(3), '', 'student-ages', 'Some people believe that cheap air travel should be encouraged because it gives ordinary people the freedom to travel further. However, others think that this leads to environmental problems, so air travel should be more expensive in order to discourage people from using it.' + BOTH],
  [2033, A(4), '', 'library-borrowing', 'Countries should try to produce all the food that their population eats and import as little food as possible.' + AD],
  [2037, A(9), '', 'supermarkets', 'Parents should be required to take childcare training courses.' + AD],
  [2038, A(9), '', 'soft-drinks', 'In some countries, more people nowadays wear Western-style clothes than traditional clothing.\nWhat are the reasons for this? Is it a positive or negative development?'],
  [2041, A(9), '', 'soft-cheese', "The best way to improve children's lives is for fathers and mothers to attend courses on parenting and child development." + AD],
  [2042, A(9), '', 'river-quality', 'The best way for countries to prepare for the future is to invest more resources in their young people.' + AD],
  [2043, A(9), '', 'uk-commuters', 'Nowadays, many people use the internet to get medical advice instead of going to see a doctor.\nWhy is this? Do you think it is a positive or negative development?'],
  [2044, A(10), '', 'aged-60-64', 'Some people think that it is important for governments to pay for large pieces of art, such as sculptures, to be put on public display in outdoor spaces.' + AD],
  [2049, A(10) + '?', '', 'students-other-countries', 'All fathers should have time off from work when their children are born.' + AD],
  [2066, A(10), '', 'women-sports', 'In many countries, a small number of people earn extremely high salaries. Some people believe that this is good for the country, but others think that governments should not allow salaries above a certain level.' + BOTH],
  [2123, A(30), '', 'college-layout', 'Interviews form the basic selection criterion for most large companies. However, some people think that the interview is not a reliable method of choosing whom to employ, and that there are better methods.' + AD]
];

module.exports = { T1, R };
