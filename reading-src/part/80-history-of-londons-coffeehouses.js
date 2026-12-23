'use strict';
/* The History of London’s Coffeehouses — Reading Passage 1, Questions 1–13. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'history-of-londons-coffeehouses',
  title: 'The History of London’s Coffeehouses',
  passageLabel: 'Passage 1',
  cardTypes: ['True False Not Given', 'Table Completion', 'Notes Completion'],
  images: ['/assets/img/reading-part/history-of-londons-coffeehouses.jpg'],
  text: `
London’s coffeehouses were establishments which primarily served prepared coffee or other hot beverages. They differed from restaurants in that only light snacks were available, rather than meals. Coffeehouses largely served as centres where patrons could meet, talk, write, read, entertain one another, or pass the time, whether individually or in groups.

Coffeehouses are thought to have started in the Ottoman Empire, which governed much of the eastern Mediterranean from its capital of Constantinople – present-day Istanbul. Various legends circulate about coffee being served in a public place in Istanbul in the late 1400s, but documentation is lacking. In 1530 the first coffeehouse in Damascus was opened, and not long after there were many coffeehouses in Cairo. The first two coffeehouses known to have existed in Constantinople were both established about 1555.

In the 16th or 17th century, coffee appeared for the first time in western Europe, to be followed by coffeehouses, which quickly became popular. The first, recorded in 1645, was in Venice, due to its trade with the Ottoman Empire.

England saw its first coffeehouse in 1650. The building, in Oxford, still exists as a trendy cocktail bar. The same city’s Queen’s Lane Coffee House, established in 1654, is also still in existence today. The first coffeehouse in London was opened in 1652, by Pasqua Rosée, the servant of a trader in Turkish goods named Daniel Edwards, who imported the coffee and assisted Rosée in setting up the establishment. Within 25 years, there were more than 3,000 coffeehouses in England. In 1672 Rosée established the first coffeehouse in Paris, and held a city-wide coffee monopoly until the Café Procope opened 14 years later. The Procope became a major meeting place of the philosophers of the French Enlightenment. America had its first coffeehouse in Boston, in 1676, and Austria’s was opened in Vienna in 1685.

The banning of women from coffeehouses was not universal, but does appear to have been common in Europe. In Germany, women frequented them, but in England and France they were banned. In an engraving of a Parisian coffeehouse of around 1700, the gentlemen sit at long communal tables strewn with papers and writing implements. Coffeepots are ranged at an open fire, with a hanging cauldron of boiling water. The only woman present presides, separated in a canopied booth, from which she serves coffee in tall cups.

By the 18th century, coffeehouses were entrenched in London’s cultural landscape, becoming meeting places where business could be carried out, news exchanged and government announcements read. By 1739 there were 551 of these establishments in London; each attracted a particular clientele divided by occupation or attitude, such as lawyers, booksellers and authors, or men of fashion.

Jonathan’s Coffee House saw the listing of stock and commodity prices for the dealers who formed the majority of its patrons, and this activity later evolved into the Stock Exchange. Meanwhile, the use of salesrooms attached to other coffeehouses provided the start for the great auction houses of Sotheby’s and Christie’s. The Jerusalem was established by 1735, and its address was given in various London directories for a number of merchants active in import and export.

Edward Lloyd’s coffeehouse, established in the late 17th century, was perhaps one of the best known in London. Before long, the majority of its clients were sailors and others using or working in shipping. Lloyd’s developed an agreement with the Post Office to pass on news of various ships directly to the customers of the coffeehouse, so that those involved would be the first to know of either disaster or success for their ventures. This eventually became the Lloyd’s List, first published in 1734. By the early 19th century, Lloyd’s was less of a coffeehouse and more of an insurance business.

While some coffeehouses in the 17th and 18th centuries became the offices and meeting rooms of businessmen, others evolved into centres of debate and teaching, the venue for lectures – particularly on scientific subjects.

Many lecturers put on spectacular shows explaining scientific principles and techniques to a non-specialist audience. They frequently used apparatus they had built themselves, which could then be bought or commissioned from them by members of the audience. A particularly popular demonstration used a planetarium to show the movement of the planets around the sun in our solar system.

Coffeehouses were often called Penny Universities because of the cheap education they provided. For an entrance fee of one penny, visitors could read the newspapers, listen to lecturers and engage in discussion on any number of topics.

Coffeehouses declined during the 19th century as other institutions replaced many of their original functions. Businesses now had their own offices, while a whole range of societies developed, catering for every scientific and intellectual interest.
`,
  groups: [
    { type: 'tfng', p: 1, items: [
      { q: 'Most London coffeehouses served meals as well as hot drinks.', a: 'FALSE', ev: 'only light snacks were available, rather than meals', en: 'No meals were served.', uz: 'Faqat yengil gazaklar bo‘lgan, ovqat emas.' },
      { q: 'The main function of London’s coffeehouses was social.', a: 'TRUE', ev: 'Coffeehouses largely served as centres where patrons could meet, talk, write, read, entertain one another', en: '“Largely” = mainly.', uz: 'Asosan odamlar uchrashadigan joy bo‘lgan.' },
      { q: 'There is uncertainty over the date when the world’s first coffeehouse was founded.', a: 'TRUE', ev: 'Various legends circulate about coffee being served in a public place in Istanbul in the late 1400s, but documentation is lacking', en: 'No documents = uncertainty.', uz: 'Hujjat yo‘q, faqat afsonalar bor.' },
      { q: 'The first coffeehouse in England opened in London.', a: 'FALSE', ev: 'England saw its first coffeehouse in 1650. The building, in Oxford', en: 'It was in Oxford.', uz: 'Birinchisi Oksfordda ochilgan.' },
      { q: 'The building in London where Pasqua Rosée opened his coffeehouse still exists.', a: 'NOT GIVEN', ev: 'The first coffeehouse in London was opened in 1652, by Pasqua Rosée', en: 'Only the Oxford buildings are said to exist today.', uz: 'London binosi saqlangani haqida aytilmagan.' },
      { q: 'Many people disagreed with the banning of women from coffeehouses in England and France.', a: 'NOT GIVEN', ev: 'in England and France they were banned', en: 'The ban is mentioned, but not what people thought of it.', uz: 'Odamlarning munosabati aytilmagan.' }
    ] },
    { type: 'table', limit: 2, headers: ['Coffeehouse', 'Main clientele', 'Later development'], rows: [['Jonathan’s', 'dealers', 'led to creation of the {{}}'], ['The Jerusalem', '{{}} from trading companies', ''], ['Edward Lloyd’s', 'At first, men involved in the {{}} business', 'company providing insurance']], p: 1, items: [
      { a: 'Stock Exchange', ev: 'this activity later evolved into the Stock Exchange', en: '“Evolved into” = led to the creation of.', uz: 'Bu faoliyat keyin fond birjasiga aylangan.' },
      { a: 'merchants', ev: 'a number of merchants active in import and export', en: 'Import and export = trade.', uz: 'Import-eksport bilan shug‘ullangan savdogarlar kelgan.' },
      { a: 'shipping', ev: 'the majority of its clients were sailors and others using or working in shipping', en: 'The clients worked in shipping.', uz: 'Mijozlar kemachilik sohasida ishlagan.' }
    ] },
    { type: 'notes', limit: 2, title: 'Coffeehouses and education', lines: ['- lectures generally about {{}} topics', '- lecturers used own {{}} when speaking about a variety of subjects', '- audiences shown how {{}} move', '- coffeehouses known as {{}}'], p: 1, items: [
      { a: 'scientific', ev: 'the venue for lectures – particularly on scientific subjects', en: '“Subjects” = topics.', uz: 'Ma’ruzalar asosan ilmiy mavzularda bo‘lgan.' },
      { a: 'apparatus', ev: 'They frequently used apparatus they had built themselves', en: '“Built themselves” = their own.', uz: 'Ma’ruzachilar o‘zlari yasagan asboblardan foydalangan.' },
      { a: 'planets|the planets', ev: 'used a planetarium to show the movement of the planets around the sun', en: '“Movement” = how they move.', uz: 'Planetariy sayyoralar harakatini ko‘rsatgan.' },
      { a: 'Penny Universities|Penny University', ev: 'Coffeehouses were often called Penny Universities', en: '“Called” = known as.', uz: 'Ularni “bir pennilik universitet” deb atashgan.' }
    ] }
  ],
  /* word (part of speech) | definition | o‘zbekcha   – the example sentence is found in the passage */
  vocab: `
establishment {establishments} (n) | a business or organisation | muassasa
beverage {beverages} (n) | a drink | ichimlik
patron {patrons} (n) | a customer | doimiy mijoz
circulate (v) | to pass from person to person | tarqalmoq
ban {banned} (v) | to forbid officially | taqiqlamoq
engraving (n) | a picture cut into metal and printed | gravyura
entrenched (adj) | firmly established | mustahkam o‘rnashgan
clientele (n) | all the customers of a business | mijozlar
evolve {evolved} (v) | to develop gradually | rivojlanib aylanmoq
venture {ventures} (n) | a risky business project | tavakkalli ish
venue (n) | the place where an event happens | tadbir joyi
spectacular (adj) | very impressive | ajoyib, hayratlanarli
apparatus (n) | the tools for an activity | asbob-uskuna
`
};
