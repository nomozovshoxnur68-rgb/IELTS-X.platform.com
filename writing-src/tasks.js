'use strict';
/*
 * 100 more tasks reported from the real exam in April - June 2026, as cards of the Writing Tasks page (Part tests): 50 Task 1 and
 * 50 Task 2 that no Full test of the site has. They are also the Predictions collection "Writing April–June 2026".
 *   T1  [report number, day, key of the picture (/assets/img/writing/r-<key>.webp, drawn by scripts/writing-figures), type, title, question]
 *   T2  [report number, day, title, question]
 *   a day with "?" at the end = only the day it was posted is known
 * There is no model answer: the reports have none. Never change a report number or a key (the server knows the test by it).
 */
const T1 = [
  [1689, '2026-06-18', 'education-spending', 'Table', 'Spending on education and participation of 18–24-year-olds in five countries, 2002', 'The table below gives information on government expenditure on education and training and the participation rate of 18–24-year-olds in five countries in 2002.'],
  [1680, '2026-06-19', 'sports-interest', 'Bar Chart', 'Interest in particular sports in the UK, 1995–2005', 'The chart below shows the proportion of survey respondents who showed an interest in particular sports in the UK in 1995, 2000 and 2005.'],
  [1675, '2026-06-19', 'tourism-spending', 'Bar Chart', 'Spending on international tourism by people from seven countries', 'The chart below shows the amount of money (in billions of dollars) spent on international tourism by people from seven different countries in 2011 and 2012.'],
  [1672, '2026-06-19', 'australian-exports', 'Line Graph', 'Australian exports to four countries, 1990–2012', 'The graph below shows the percentage of Australian exports to four countries from 1990 to 2012.'],
  [1667, '2026-06-19', 'parston-school', 'Bar Chart', 'High grades at Parston School and the national average', 'The four bar charts below compare the percentage of male and female students who achieved high grades (A and B) in five subjects at Parston School and the national average.'],
  [1662, '2026-06-18', 'life-expectancy', 'Mixed Charts', 'Life expectancy in four countries', 'The chart and table below show life expectancy in 2008 and the increase in life expectancy between 1996 and 2008 in four countries.'],
  [1645, '2026-06-17', 'waste-disposal', 'Bar Chart', 'Waste disposal in one European country, 2005–2008', 'The chart below shows waste disposal in one European country in four years, 2005, 2006, 2007 and 2008.'],
  [1599, '2026-06-09', 'leisure-household', 'Mixed Charts', 'Time spent on leisure and household activities in Britain', 'The table and chart below show the time men and women spent on leisure and household activities in Britain.'],
  [1598, '2026-06-10', 'young-unemployment', 'Bar Chart', 'Unemployment among people aged 15–24 in five European countries', 'The chart below shows the percentage of unemployed people aged between 15 and 24 in five European countries in 2005, compared with the overall percentage of unemployment in those countries.'],
  [1596, '2026-06-12', 'three-crimes', 'Line Graph', 'Three crimes in England and Wales, 1970–2005', 'The graph below shows the number of three different crimes in England and Wales from 1970 to 2005.'],
  [1588, '2026-06-06', 'marriage-ages', 'Bar Chart', 'Ages at which people got married in the UK', 'The charts below show the percentage of males and females who got married at different ages in the UK in 1998 and 2008.'],
  [1581, '2026-06-02', 'prison-population', 'Line Graph', 'Prison population in a European country, 1911–2001', 'The line graphs below show the male and female prison population in a European country between 1911 and 2001.'],
  [1573, '2026-06-01', 'driving-licences', 'Bar Chart', 'Men and women with driving licences in Great Britain', 'The charts below show the percentage of men and women in Great Britain who had a driving licence between 1976 and 2006, and the percentage of those aged 17–20 who had one in 1996 and 2006.'],
  [1563, '2026-05-31', 'hospital-services', 'Table', 'What patients thought of three hospitals', 'The table below shows the percentage of patients at three hospitals who said that four aspects of the service were very good. The position of each hospital is given in brackets.'],
  [1557, '2026-05-29', 'hydroelectric-dam', 'Map', 'An area before and after a hydroelectric dam was built', 'The maps below show the changes in an area after the construction of a hydroelectric power dam.'],
  [1550, '2026-05-25', 'city-spending', 'Line Graph', 'Spending in five categories in one Australian city, 1970–2010', 'The graph below shows the percentage of total spending in five different categories from 1970 to 2010 in one city in Australia.'],
  [1546, '2026-05-23', 'canada-online-shoppers', 'Bar Chart', 'Internet users in Canada who shopped online, 2014 and 2018', 'The chart below shows the percentage of internet users in Canada, by age group, who shopped online in 2014 and 2018.'],
  [1543, '2026-05-25', 'internet-young-canada', 'Bar Chart', 'What young people in Canada used the internet for, 2000', 'The chart below shows what male and female internet users aged 15–24 in Canada used the internet for in 2000.'],
  [1541, '2026-05-23', 'tourists-australia', 'Mixed Charts', 'Tourists to Australia and types of travel, 1995–2005', 'The charts below show the number of tourists to Australia from three countries in 1995 and 2005, and the types of travel they chose between 1995 and 2005.'],
  [1509, '2026-05-18', 'films-tickets', 'Bar Chart', 'Films released and cinema ticket sales', 'The charts below show the percentage of films of four types released in a country and the percentage of ticket sales for them in 1996 and 2000.'],
  [1487, '2026-05-14', 'electricity-sources', 'Pie Chart', 'Sources of electricity in four countries, 2003–2008', 'The pie charts below show the sources of the electricity produced in four countries between 2003 and 2008.'],
  [1479, '2026-05-16', 'uk-applicants', 'Bar Chart', 'Applicants to a UK university, 1999–2003', 'The graph below shows the number of applicants from four different regions to a UK university between 1999 and 2003.'],
  [1461, '2026-05-11', 'foreign-languages', 'Bar Chart', 'Students of modern foreign languages, 1984 and 2007', 'The two bar charts below show the proportion of 14–16-year-old students studying a modern foreign language in an English-speaking country, and the three most popular foreign languages, in 1984 and 2007.'],
  [1448, '2026-05-11', 'women-mps', 'Line Graph', 'Female members of parliament in five European countries', 'The graph below shows the percentage of female members of parliament in five European countries from 2000 to 2012.'],
  [1444, '2026-05-09', 'immigration', 'Line Graph', 'Immigrants to the USA, Canada and Australia, 1991–2001', 'The graph below shows the number of immigrants to three countries from 1991 to 2001.'],
  [1443, '2026-05-11', 'doctors-australia', 'Mixed Charts', 'Doctors in Australia, 1986–2006', 'The table and charts below give information about doctors in Australia between 1986 and 2006.'],
  [1439, '2026-05-10', 'household-goods', 'Bar Chart', 'Households with different goods, 2004 and 2008', 'The chart below shows the percentage of households with different goods in a country in Europe in 2004 and 2008.'],
  [1438, '2026-05-10', 'airline-tickets', 'Bar Chart', 'Ticket prices between Sydney and Melbourne, 2013', 'The charts below give information about the price of tickets on one airline between Sydney and Melbourne, Australia, over a two-week period in 2013.'],
  [1422, '2026-05-09', 'coastal-area', 'Map', 'The development of a coastal area since 1995', 'The maps below show the development of an area between 1995 and the present.'],
  [1420, '2026-05-09', 'law-business', 'Bar Chart', 'Salaries and university fees: law and business', 'The bar charts below give information about the university fees and the average salaries of graduates from three universities in two subjects, law and business.'],
  [1412, '2026-05-05', 'bottled-water', 'Mixed Charts', 'Bottled water consumption around the world', 'The pie chart below shows bottled water consumption in various regions as a percentage of world consumption in 1999, and the bar chart shows the growth of bottled water consumption in 2001.'],
  [1350, '2026-05-04', 'jam-sales', 'Line Graph', 'Sales of five types of jam, 2009–2014', "The graph below gives information about one company's sales of five different types of jam from 2009 to 2014."],
  [1337, '2026-05-03', 'technology-aid', 'Table', "Charities' aid for technology in developing countries", "The table below shows the amount of money given by charities in the US, the EU and other countries to support technology in developing countries from 2006 to 2010."],
  [1335, '2026-05-03', 'graduate-jobs', 'Mixed Charts', 'Jobs and salaries of graduates of an Australian university', 'The graph below shows the percentage of graduates of a university in Australia who got full-time jobs, and the table shows the average salary of maths graduates and all graduates, between 2004 and 2012.'],
  [1329, '2026-04-29', 'aged-65', 'Bar Chart', 'Population aged 65 and over in three countries', 'The bar chart below shows the proportion of the population aged 65 and over in three countries in 1980 and 2000, and a prediction for 2030.'],
  [1321, '2026-04-30', 'us-computers', 'Line Graph', 'Computer ownership in the US, 1997–2012', 'The line graph below gives information about computer ownership in the US from 1997 to 2012.'],
  [1320, '2026-05-01', 'university-courses-2012', 'Bar Chart', 'Students choosing different courses at a university, 2012', 'The chart below shows the number of male and female students choosing different kinds of courses at a university in 2012.'],
  [1311, '2026-04-28', 'theatre-survey', 'Table', 'What club members and the public thought of a theatre', 'The tables below show the answers of two groups of people (club members and the general public) to a questionnaire about three aspects of a theatre.'],
  [1309, '2026-04-28', 'vehicle-time', 'Line Graph', 'Time taken to produce a vehicle, 1998–2002', 'The graph below shows the amount of time taken to produce a vehicle by four car manufacturers in the US between 1998 and 2002.'],
  [1282, '2026-04-18', 'coal-mine', 'Map', 'A coal mining site before and after redevelopment', 'The maps below show a coal mining site before and after redevelopment.'],
  [1277, '2026-04-17', 'tourist-arrivals', 'Table', 'International tourist arrivals in nine countries', 'The table below shows international tourist arrivals (in millions) in nine countries in 2009 and 2010, and the percentage changes.'],
  [1257, '2026-04-16', 'top-tourism', 'Table', 'The top five countries for international tourism', 'The table below shows statistics about the top five countries for international tourism in 2012 and 2013.'],
  [1247, '2026-04-15', 'ashby-occupations', 'Pie Chart', 'Occupations in Ashby and in the UK, 2008', 'The charts below show the percentage of people aged 23–65 in different occupations in one UK town (Ashby) and in the UK as a whole in 2008.'],
  [1236, '2026-04-14', 'railway-tracks', 'Line Graph', 'Railway tracks in four countries, 1980–2010', 'The graph below shows the use of railway tracks by four countries between 1980 and 2010.'],
  [1234, '2026-04-14', 'glasgow-weather', 'Mixed Charts', 'The weather in Glasgow over a year', 'The line graph below shows the average high and low temperatures in Glasgow, Scotland, over the course of a year, while the table gives information about average rainfall and sunshine.'],
  [1227, '2026-04-13', 'sector-hours', 'Pie Chart', 'Weekly working hours of men and women in two sectors', 'The charts below show the weekly working hours of men and women in government institutions and private institutions.'],
  [1221, '2026-04-12', 'bread-prices', 'Line Graph', 'Prices of four types of bread, 2001–2005', 'The chart below shows the price in euros of 800 grams of four types of bread in one European country from 2001 to 2005.'],
  [1217, '2026-04-12', 'town-industries', 'Table', 'Men and women in four industries in one town', 'The table below shows the percentage of men and women employed in four different types of industry in one town in 1990, 2000 and 2010.'],
  [1214, '2026-04-12', 'nz-transport', 'Bar Chart', 'Transport used by tourists in New Zealand, 2004', 'The chart below shows the types of transport used by tourists from five countries within New Zealand in 2004.'],
  [1212, '2026-04-12', 'uk-internet-2013', 'Bar Chart', 'Internet use by men and women in the UK, 2013', 'The chart below shows what men and women in the UK used the internet for in 2013.']
];
const AGREE = '\nTo what extent do you agree or disagree?', BOTH = '\nDiscuss both views and give your own opinion.', PN = '\nIs this a positive or negative development?', AD = '\nDo the advantages of this outweigh the disadvantages?';
const T2 = [
  [1723, '2026-06-21', 'Technology is making life too complex', 'Developments in technology are making life too complex for people, so everyone should choose a simple life without technology.' + AGREE],
  [1716, '2026-06-22?', 'Banning the sale of unhealthy food and drink', "Some people think that shops should not be allowed to sell food or drink that has been scientifically proven to be bad for people's health." + AGREE],
  [1689, '2026-06-18', 'Credit cards', 'Nowadays, it is easy to apply for and be given a credit card. However, some people experience problems when they are not able to pay their debts back.\nIn your opinion, do the advantages of credit cards outweigh the disadvantages?'],
  [1687, '2026-06-18', 'Laws about nutrition and food choice', "Many people think that the government has to make laws about people's nutrition and food choice in order to improve public health, while others believe that it is a matter of personal choice and responsibility." + BOTH],
  [1681, '2026-06-17', 'More free time in the twenty-first century', 'It was predicted that people in the twenty-first century would have more free time than in the past.\nTo what extent has this prediction come true?'],
  [1672, '2026-06-19', 'Pay of doctors and teachers, and of sports stars', 'Professional workers such as doctors, nurses and teachers make a greater contribution to society, and so they should be paid more than sports and entertainment personalities.' + AGREE],
  [1667, '2026-06-19', 'Easier and more affordable travel abroad', 'It has become easier and more affordable for people to travel to other countries.\nDo you think this is a positive or negative development?'],
  [1645, '2026-06-17', 'Economic wealth and satisfaction', 'Some experts believe that when a country is already rich, any additional increase in economic wealth does not make its citizens any more satisfied.' + AGREE],
  [1632, '2026-06-16', 'The social responsibilities of businesses', 'As well as making money, businesses also have social responsibilities.' + AGREE],
  [1623, '2026-06-14', 'Moving away from friends and family for work', 'In many countries today, if people want to find work, they have to move away from their friends and their families.' + AD],
  [1599, '2026-06-09', 'Development and environmental damage', 'Pollution and other environmental damage are caused by countries developing and becoming richer. This problem cannot be avoided.' + AGREE],
  [1598, '2026-06-10', 'The internet as the most important invention', 'There have been many inventions in human history, such as the wheel. Some people think that the most important invention is the internet.' + AGREE],
  [1592, '2026-06-07', 'Young people and outdoor activities', 'Many young people do not spend their holidays and weekends doing outdoor activities, such as hiking and climbing, in natural environments.\nWhy is this the case? How can they be encouraged to go out?'],
  [1588, '2026-06-06', 'Returning historical objects', 'Historical objects and artefacts should be brought back to their country of origin.' + AGREE],
  [1583, '2026-06-05', 'The main purpose of schools', 'Some people think that the main purpose of schools is to turn children into good citizens and workers, rather than to benefit them as individuals.' + AGREE],
  [1564, '2026-05-24', 'Private health care', 'Some people think that good health is a basic human need, so medical services should not be run by profit-making companies.\nDo the advantages of private health care outweigh the disadvantages?'],
  [1563, '2026-05-31', 'Money for school sport and art, or for public events', 'Some people think that the government should spend money on sport and art classes for children in schools, while others think that it should spend money on professional sports events and public art performances.' + BOTH],
  [1562, '2026-05-31', 'Junk food and education', 'Scientists agree that people are damaging their health by eating too much junk food. Some people think that the answer to this problem is to educate people. Others think that education will not work.' + BOTH],
  [1550, '2026-05-25', 'University, or a job straight after school', 'Some people believe that studying at university or college is the best route to a successful career, while others believe that it is better to get a job straight after school.' + BOTH],
  [1548, '2026-05-26', 'Following the customs of a new country', 'When people move to a new country, they should follow its customs and traditions.' + AGREE],
  [1536, '2026-05-20', 'Consumers and advertisements', 'Consumers are faced with increasing numbers of advertisements from competing companies.\nTo what extent do you think consumers are influenced by advertisements? What measures can be taken to protect them?'],
  [1512, '2026-05-18', 'Older and younger leaders', 'Leaders and directors of organisations are normally older people. Some people think that younger leaders would be better.' + AGREE],
  [1511, '2026-05-18', 'Watching live performances on a screen', 'These days, people prefer to watch live performances, such as shows and concerts, on television or online rather than go to the place where the event is held.' + AGREE],
  [1510, '2026-05-18', 'Group activities and activities done alone', 'Group or team activities can teach more important skills for life than activities which are done alone.' + AGREE],
  [1504, '2026-05-18', 'Large public spaces in towns and cities', 'It is important for all towns and cities to have large public spaces, such as squares and parks.' + AGREE],
  [1491, '2026-05-10', 'Family values and school knowledge', "Learning values from parents and family is important for children's success, but the knowledge they gain at school is more important." + AGREE],
  [1479, '2026-05-16', 'Good news in the media', 'The media should include more stories which report good news.' + AGREE],
  [1446, '2026-05-10', 'What museums and art galleries should show', 'Museums and art galleries should concentrate on works that show the history and culture of their own country rather than works from other parts of the world.' + AGREE],
  [1425, '2026-05-09', 'International exchange visits', 'Some educationalists think that international exchange visits benefit teenagers at school.' + AD],
  [1406, '2026-05-08', 'Alternative sources of energy', 'Fossil fuels, such as coal, oil and natural gas, are the main source of energy in many countries. However, some nations are using alternative energy, such as solar power and wind power.' + PN],
  [1382, '2026-04-26', 'Are schools still necessary?', 'In modern society, schools are no longer necessary for children, because there is so much information available on the internet and they can study well at home.' + AGREE],
  [1381, '2026-04-26', 'Research into other planets', 'In the future, it may be necessary for us to live on other planets. For this reason, some people believe that we should spend money now on researching other planets, such as Mars.' + AGREE],
  [1380, '2026-04-26', 'The influence of teachers and parents', "Once children start school, teachers have more influence on their social and intellectual development than their parents." + AGREE],
  [1367, '2026-05-07', 'Studying history', 'Some people think that history has little or nothing to tell us, but others think that studying the past can help us to understand the present better.' + BOTH],
  [1358, '2026-05-06', 'A life without work', 'If people could choose between a life without work and spending most of their time working, they would choose not to work.' + AGREE],
  [1352, '2026-05-02', 'Doing nothing to overcome stress', 'Some psychologists think that the best way to overcome the stress of daily life is to spend a period of time doing absolutely nothing.' + AGREE],
  [1335, '2026-05-03', "Taxpayers' money and health care", "Some people say that taxpayers' money should be spent on health care, while others say that there are other priorities as well." + BOTH],
  [1308, '2026-04-28', 'How companies improve their sales', 'Companies use a variety of methods to improve the sales of their products.\nWhat are those methods? Which is the most effective method?'],
  [1286, '2026-04-18', 'Bicycles instead of cars', 'In many countries, bicycles are becoming more popular than cars for travelling to work.\nWhat are the reasons for this? Do you think it is a positive development?'],
  [1281, '2026-04-17', 'Getting old in the modern world', 'Some people say that in the modern world, getting old is entirely bad. Others, however, say that life for elderly people nowadays is much better than it was in the past.' + BOTH],
  [1276, '2026-04-17', 'Success and luck', 'Whether or not people achieve their aims is mostly a question of luck.' + AGREE],
  [1273, '2026-04-17', 'Restoring old buildings', 'The restoration of old buildings in major cities costs governments a great deal of money. This money should be used for new housing and road development.' + AGREE],
  [1258, '2026-04-16', 'Famous people as role models', 'In many parts of the world, some famous people are considered to be role models, and they are having an increasing influence on the young.' + PN],
  [1252, '2026-04-15', 'Electronic games on portable devices', 'Entertainment such as electronic games on portable devices is harmful for individuals and the society they live in.' + AGREE],
  [1251, '2026-04-16', 'The extinction of animal species', 'It is a natural process for animal species, such as dinosaurs and dodos, to become extinct. There is no reason why people should try to prevent this from happening.' + AGREE],
  [1235, '2026-04-14', 'Newspapers and other media', 'Some people think that newspapers are the best way to learn the news. Others, however, believe that they can learn the news better through other media.' + BOTH],
  [1230, '2026-04-12', 'A ban on advertising', 'Society would benefit from a ban on all forms of advertising, because it serves no useful purpose and can even be damaging.' + AGREE],
  [1228, '2026-04-13', 'Teaching children to recycle', 'Some people think that children should be taught at school to recycle materials and avoid waste. Other people believe that children should be taught this at home.' + BOTH],
  [1223, '2026-04-13', 'Parents who put pressure on their children', 'Nowadays, some parents put a lot of pressure on their children to succeed.\nWhat are the reasons for this? Is this a positive or negative development?'],
  [1207, '2026-04-12', 'The increasing demand for food', 'Demand for food is increasing worldwide.\nWhat are the causes of this? What measures can the international community take to make sure that there is enough food?']
];

const { type2 } = require('./reports');
const row = (no, day, x) => ({ no, date: day.slice(0, 10), dayKnown: !day.endsWith('?'), ...x });
const TASKS = [...T1.map(([no, day, key, type, title, q]) => row(no, day, { kind: 'task1', key, type, title, q, image: `/assets/img/writing/r-${key}.webp` })),
  ...T2.map(([no, day, title, q]) => row(no, day, { kind: 'task2', key: '', type: type2(q), title, q, image: '' }))]
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.no - a.no || (a.kind < b.kind ? -1 : 1)));   // newest first
TASKS.forEach((t) => { t.pack = 'Real exams, ' + new Date(t.date + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }); });

const at = '2026-12-24T00:00:00.000Z';
const collection = () => ({ id: 'pred-writing-apr-jun-2026', title: 'Writing April–June 2026', skill: 'writing', period: 'April–June 2026', description: '100 Writing tasks reported from real exams between 12 April and 22 June 2026, with the day. None of them is in the later months.',
  plan: 'max', status: 'updating', published: true, createdAt: at, updatedAt: at,
  items: [...TASKS.filter((t) => t.kind === 'task1'), ...TASKS.filter((t) => t.kind === 'task2')].map((t) => ({ id: `rt${t.kind.slice(-1)}-${t.no}`, kind: 'question', title: t.title, part: t.kind === 'task1' ? 'Task 1' : 'Task 2', text: t.q, href: '', image: t.image, hot: false,
    date: t.date, place: '', module: 'academic', format: 'computer', seen: 1, note: t.dayKnown ? '' : 'The exact day was not reported' })) });
module.exports = { TASKS, collections: () => [collection()] };
