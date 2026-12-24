'use strict';
/* Exam days 1 – 31 July 2026. See ../reports.js for the columns; T1 has only the tasks the later months do not have. */
const AD = '\nTo what extent do you agree or disagree?', BOTH = '\nDiscuss both views and give your own opinion.', PN = '\nIs this a positive or negative development?';

const T1 = {
  'tourism-jobs': ['Bar Chart', 'Tourism-related jobs in one UK city, 1989–2009', 'The chart below shows the number of jobs in tourism-related industries in one UK city between 1989 and 2009.'],
  'research-spending': ['Line Graph', 'US government spending on research, 1980–2008', 'The graph below gives information about US government spending on research between 1980 and 2008.'],
  'course-types': ['Pie Chart', 'Types of courses followed by students, 1994, 1999 and 2004', 'The pie charts below show the different types of courses followed by students in 1994, 1999 and 2004.'],
  'walton-museum': ['Map', 'The South Wing of Walton Museum in 2008 and 2012', 'The plans below show the South Wing of Walton Museum in 2008 and in 2012, after it was redeveloped.'],
  'goods-services': ['Bar Chart', 'Spending on goods and services, 1998 and 2008', "The chart below shows the proportion of people's total spending on different goods and services in a particular European country in 1998 and 2008."],
  'three-states': ['Table', 'Age, income and poverty in three states of the USA', 'The table below shows information about age, average income per person and population below the poverty line in three states of the USA.'],
  'weekly-food': ['Table', 'Weekly food consumption in a European country, 1992–2012', 'The table below shows weekly food consumption in one European country in 1992, 2002 and 2012.'],
  'population-share': ['Bar Chart', 'The share of four countries in the world population, 1950–2050', 'The chart below shows the percentage of the whole world population living in four countries in 1950 and 2000, with projections for 2050.'],
  'carbonated-drinks': ['Process', 'Making carbonated drinks', 'The diagram below gives information about the process of making carbonated drinks.'],
  'olive-oil': ['Process', 'The production of olive oil', 'The diagram below shows the production of olive oil.'],
  'travel-modes': ['Table', 'Distance travelled by adults, 1977 and 2007', 'The table below gives information about transport and travel in terms of the average distance travelled by an adult in a European country in 1977 and 2007.'],
  'china-transport': ['Line Graph', 'Transporting goods in China, 2001–2015', 'The graph below shows the amount of goods transported by three different methods in China between 2001 and 2015.'],
  'office-plan': ['Map', 'An office at present and in the future', 'The plans below show how an office looks at present and its future development.'],
  'home-smokery': ['Process', 'A home smokery', 'The diagram below shows a home smokery and how it works.']
};

const HOUSING = 'In many big cities, housing shortages can have severe social consequences. Some people think that only government action can solve this problem.' + AD;
const STARS = 'Nowadays, young people admire media and sports stars, even though these stars do not always set a good example.\nDo you think this is a positive or negative development?';
const CITIES = "Living in big cities is bad for people's health." + AD;
const NEWS = 'Many people no longer read newspapers or watch TV news programmes. Instead, they get news about the world from the internet.' + PN;
const ELDERLY = 'If old people are no longer physically, mentally or financially able to look after themselves, younger family members should be legally responsible for supporting them.' + AD;

const J = (d) => '2026-07-' + String(d).padStart(2, '0');
const R = [
  [1789, J(2), '', 'tourism-jobs', 'Full-time students only need to study, but it is essential for them to be involved in other activities too.' + AD],
  [1822, J(7), '', 'zoo-1990', 'The best way for a government to prepare for the future is to invest resources in its young people.' + AD],
  [1823, J(5), '', 'holiday-accommodation', HOUSING],
  [1827, J(5), '', 'research-spending', 'Some people think that it is better for older schoolchildren to study a large number of subjects and develop a range of knowledge, while others argue that they should study a smaller number of subjects in detail.' + BOTH],
  [1828, J(5), '', 'football-attendance', "Today, news plays an important role in people's lives, and the news media are more influential than ever before.\nWhy is this the case? Is it a positive or negative development?"],
  [1850, J(11), '', 'clothing-price', 'Some people think that the best way to improve road safety is to have drivers tested every year.' + AD],
  [1851, J(10), '', 'health-satisfaction', STARS],
  [1854, J(10), '', 'course-types', 'Some people believe that success in life depends on hard work and determination, while others believe that other factors, such as money and personal appearance, are more important.' + BOTH],
  [1856, J(11), '', 'tourism-jobs', 'Some people think that libraries are a waste of resources and money and that computers should replace them, while others do not agree.' + BOTH],
  [1857, J(10), '', 'walton-museum', 'In many countries, imprisonment is the most common solution to crime. However, some people believe that better education would be a more effective solution.' + AD],
  [1858, J(11), '', 'trips-purpose', 'Many students leave high school without learning how to manage their money.\nWhat are the reasons for this? What solutions can you suggest?'],
  [1861, J(12), '', 'research-spending', 'With the increased global demand for oil and gas, undiscovered areas of the world should be opened up to access more resources.' + AD],
  [1862, J(12), '', 'shalton-village', 'Some people think that it is more effective for students to study in a group, while others believe that it is better for them to study alone.' + BOTH],
  [1863, J(12), '', 'goods-services', CITIES],
  [1864, J(12), '', 'school-leavers', CITIES],
  [1865, J(12), '', 'cinema-visits', 'Some people think that the development of technology helps to reduce crime, while others think that it encourages crime.' + BOTH],
  [1866, J(12), '', 'student-profiles', "In today's world, people spend a lot of money on their appearance because they want to look younger.\nWhy does this happen? Do you think this is a positive or negative development?"],
  [1869, J(12), '', 'concerts', HOUSING],
  [1870, J(13), '', 'shalton-village', 'Some people think that the amount of time children spend watching TV influences their behaviour, while others argue that what they watch influences them most.' + BOTH],
  [1871, J(12), '', 'three-states', 'Some people believe that increasing the price of petrol is the best way to solve growing traffic and environmental problems.' + AD],
  [1872, J(15), '', 'weekly-food', 'Criminals should be educated in prison, to reduce crime and to help them find a job when they leave.' + AD],
  [1873, J(15), '', 'population-share', 'Many children spend a lot of time playing computer games and less time doing sports.\nWhy is this? Is it a positive or negative development?'],
  [1878, J(15), '', 'uk-trips', 'Some people think that crimes are the result of circumstances such as poverty and other social problems, while others believe that they are caused by people who are bad in nature.' + BOTH],
  [1879, J(15), '', 'carbonated-drinks', 'Museums should only display objects from their own country.' + AD],
  [1895, J(18), '', 'olive-oil', 'Some people believe that zoos should be closed, while others think that zoos are important for protecting rare animals.' + BOTH],
  [1896, J(18), '', 'local-museum', NEWS],
  [1900, J(18), '', 'travel-modes', NEWS],
  [1901, J(18), '', 'mobile-contracts', 'Traffic and housing problems could be solved by moving large companies, factories and their employees to the countryside.' + AD],
  [1902, J(17), '', 'citrus', 'Many people think that modern communication technology is having some negative effects on social relationships.' + AD],
  [1918, J(19), '', 'china-transport', ELDERLY],
  [1926, J(19), '', 'office-plan', 'A lot of money is spent on space exploration. It would be better to spend it on improving the lives of humans on Earth.' + AD],
  [1933, J(21) + '?', '', 'cars-europe', 'Education for young people is important in many countries. However, some people think that governments should spend more money on educating the adults who cannot read and write.' + AD],
  [1934, J(21), '', 'community-website', 'People still value artists in the age of advanced science and technology.\nWhy does this happen? Is art as important as advanced science and technology?'],
  [1948, J(20), 'Samarkand, IDP', 'soft-drinks', STARS],
  [1957, J(22), '', 'noise-pollution', 'More and more universities are replacing face-to-face teaching with online courses.\nDo you think this is a positive or negative development?'],
  [1959, J(23) + '?', '', 'online-stores', 'In some countries, students take a gap year after leaving school and go travelling instead of working.' + AD],
  [1962, J(23), '', 'beachfront', 'Some people think that young people should be free to choose any job they like, while others believe that they should be realistic and choose a job that will be possible for them in the future.' + BOTH],
  [1978, J(26), '', 'bridgetown', 'Large companies use sporting events to promote their products. Some people think that this has a negative impact on sports.' + AD],
  [1982, J(26), 'Fergana', '', 'Young people who commit crimes should be punished in the same way as adults.' + AD],
  [1994, J(30) + '?', '', 'home-smokery', ELDERLY]
];

module.exports = { T1, R };
