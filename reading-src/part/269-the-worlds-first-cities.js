'use strict';
/* The World’s First Cities — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-worlds-first-cities',
  title: 'The World’s First Cities',
  subtitle: 'The creation of Mesopotamian cities',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
The inhabitants of Mesopotamia – which now forms part of eastern Syria, southeastern Turkey and Iraq – lived for thousands of years on individual farms and in small, isolated communities, working relentlessly just to meet their basic needs. But then, about 6,000 years ago something remarkable happened. The people left the security of their family homes and villages and came together with others to create something far more complex and difficult: the world's first city, called Uruk.

There is not much left now of Uruk, which is about 250 kilometres south of Iraq's capital Baghdad, but enough does remain to show that this initial experiment in urban living was extraordinarily successful. At its height, around 5,000 years ago, Uruk was home to more than 40,000 people. The outlines of the city walls indicate an enclosed area of about 600 hectares.

The archaeological record of Uruk reveals the intensive building and rebuilding which went on for four or five centuries after the city's initial establishment. In that period the people of Uruk built a dozen or so large public buildings. They would carefully level what had stood before, and then build another structure on top, often trying out a different building material or an innovative technique. They seemed to be searching for ways in which architecture could express the revolutionary new social structures that had come into being there.

Soon Uruk was not the only Mesopotamian city. People all across the flat plains of southern Mesopotamia were enjoying many of the benefits of city life. By about 4,500 years ago, 80 per cent of the Mesopotamian population lived in cities over 40 hectares in size, with populations of between 15,000 and 30,000 people. The emergence of these thriving communities, made up mostly of individuals and groups with no blood ties, was unprecedented in human history. Why did these extraordinary advances happen?

## Reasons for the creation of cities in Mesopotamia

Smaller communities in Mesopotamia sometimes decided to come together to make it easier to defend themselves from their enemies. But the underlying reason for the creation of cities can be found in the harshness of this particular environment. The area was a place of extremes, where narrow strips of fertile river valleys were bounded by thousands of kilometres of desert and unproductive wetlands. As the small amount of rainfall in the region was incapable of sustaining anything but very limited agriculture, it was only through sophisticated irrigation that isolated pieces of land were kept fertile. The Tigris and the Euphrates rivers provided water for irrigation, and were also the basis of a communication system that led to the spread of the latest concepts in farming.

In such a region, the only way for humans to prosper was by forming groups that could work together. The threat of famine, which could be caused by a prolonged drought or the sudden change in the course of a river, forced people to look outside their families, and work with their neighbours to create an elaborate system of dams, channels and canals to manage water. These projects needed specific skills and labour from outside the farmer's family, and this established more firmly the patterns of dependence that are at the heart of civilisation.

## Changes in the organisation of farming

The intensive farming that came about in Mesopotamia was more efficient and productive and therefore generated a surplus of food, allowing crops in years of good harvests to be stored as protection against future less successful years. It also allowed more land for the production of a wider range of crops. It created a world where there was a need for traders and for skilled craftsmen: in short, it was the beginning of industry and consumerism. The concept of specialisation emerged within the population with increasing numbers of soldiers, builders, musicians, doctors, fortune tellers, all supported directly or indirectly by agriculture. At the same time, this increased the control that powerful institutions, gradually emerging in the early cities, had over the urban population. Although large numbers of people were freed from the struggle of subsistence farming, they were now totally dependent on the institutions that employed them for their daily sustenance.

## The role of the temples

The earliest and most powerful of these institutions was centred on the religious temple. Ever more temple structures were erected in the form of massive pyramids which had enormous storerooms for the output from the farming estates. Over time, the temples acquired these farms for themselves, and appointed a large number of staff to administer them and to deal with the storage of produce. The temples' greatest advantage was that each citizen was expected to give up some time to work for the temples. This meant that temples could easily store huge amounts of agricultural produce which could be used to buy yet more land. In addition, the revenues generated allowed the temples to serve as primitive kinds of banks making loans to people in difficult economic times.

## The emergence of writing

We know a surprising amount about these times thanks to the development of an important new technology: writing. In Mesopotamia basic records were inscribed in wet clay, unlike the fragile papyrus used in ancient Egypt and Greece. These first writings were largely lists of people and things, simple bookkeeping. But within several hundred years, writing systems had become more advanced, capable of recording concepts as well as lists. The clay tablets used for writing were tough, and the fires that often burnt down the archives where they were stored usually merely baked them for future generations.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Some physical evidence of Uruk still exists in Iraq.', a: 'TRUE', ev: 'There is not much left now of Uruk, which is about 250 kilometres south of Iraq\'s capital Baghdad, but enough does remain', en: 'TRUE. Paragraph 2: “There is not much left now of Uruk, which is about 250 kilometres south of Iraq\'s capital Baghdad, but enough does remain”. “Enough does remain” = some evidence exists.', uz: 'TRUE. 2-xatbosh: Urukdan oz bo‘lsa ham qoldiqlar saqlangan.' },
        { q: 'The people of Uruk lived in large apartment buildings.', a: 'NOT GIVEN', ev: 'the people of Uruk built a dozen or so large public buildings', en: 'NOT GIVEN. Paragraph 3: “the people of Uruk built a dozen or so large public buildings”. Only public buildings are described; people\'s homes are not.', uz: 'NOT GIVEN. 3-xatbosh: Odamlar qanday uylarda yashagani aytilmagan.' },
        { q: 'Builders in Uruk frequently experimented with new construction methods.', a: 'TRUE', ev: 'often trying out a different building material or an innovative technique', en: 'TRUE. Paragraph 3: “often trying out a different building material or an innovative technique”. “Trying out” = experimented.', uz: 'TRUE. 3-xatbosh: Quruvchilar yangi usullarni sinab ko‘rgan.' },
        { q: 'Urban settlements were unusual in Mesopotamia 4,500 years ago.', a: 'FALSE', ev: 'By about 4,500 years ago, 80 per cent of the Mesopotamian population lived in cities', en: 'FALSE. Paragraph 4: “By about 4,500 years ago, 80 per cent of the Mesopotamian population lived in cities”. 80 per cent = it was very common.', uz: 'FALSE. 4-xatbosh: O‘sha paytda aholining 80 foizi shaharda yashagan.' },
        { q: 'The Tigris and the Euphrates rivers were important for the interchange of ideas.', a: 'TRUE', ev: 'were also the basis of a communication system that led to the spread of the latest concepts in farming', en: 'TRUE. Paragraph 5: “were also the basis of a communication system that led to the spread of the latest concepts in farming”. “Spread of concepts” = interchange of ideas.', uz: 'TRUE. 5-xatbosh: Daryolar orqali yangi g‘oyalar tarqalgan.' },
        { q: 'When there were food shortages, farmers relied mainly on the help of their relatives.', a: 'FALSE', ev: 'forced people to look outside their families, and work with their neighbours', en: 'FALSE. Paragraph 6: “forced people to look outside their families, and work with their neighbours”. “Outside their families” = not relatives.', uz: 'FALSE. 6-xatbosh: Odamlar qarindoshga emas, qo‘shnilarga tayangan.' }
      ] },
    { type: 'notes', p: 1, title: 'Early changes in Mesopotamia', limit: 1, lines: ['## Changes in organisation of farming', 'Improved agricultural methods led to:', '- a food {{}} being used as insurance', '- a wider range of crops being grown', '- the development of industry and consumerism', '- increased specialisation amongst workers', '- greater control by institutions', '## Temples', '- were built in the shape of large {{}}', '- had large {{}} where produce was kept', '- many needed {{}} to manage the farms', '- acted as {{}} in hard economic periods', '## The development of writing', '- people wrote on surfaces made of {{}}', '- written records remained undamaged after {{}} in the archives they were kept in'],
      items: [
        { a: 'surplus', ev: 'generated a surplus of food, allowing crops in years of good harvests to be stored as protection against future less successful years', en: 'surplus. Paragraph 7: “generated a surplus of food, allowing crops in years of good harvests to be stored as protection against future less successful years”. “Protection” = insurance.', uz: 'surplus. 7-xatbosh: Ortiqcha (surplus) ovqat yomon yillar uchun saqlangan.' },
        { a: 'pyramids', ev: 'temple structures were erected in the form of massive pyramids', en: 'pyramids. Paragraph 8: “temple structures were erected in the form of massive pyramids”. “Form” = shape; “massive” = large.', uz: 'pyramids. 8-xatbosh: Ibodatxonalar piramida (pyramids) shaklida qurilgan.' },
        { a: 'storerooms', ev: 'which had enormous storerooms for the output from the farming estates', en: 'storerooms. Paragraph 8: “which had enormous storerooms for the output from the farming estates”. “Output” = produce.', uz: 'storerooms. 8-xatbosh: Hosil katta omborlarda (storerooms) saqlangan.' },
        { a: 'staff', ev: 'appointed a large number of staff to administer them', en: 'staff. Paragraph 8: “appointed a large number of staff to administer them”. “Administer” = manage.', uz: 'staff. 8-xatbosh: Yerlarni boshqarish uchun xodimlar (staff) olingan.' },
        { a: 'banks', ev: 'serve as primitive kinds of banks making loans to people in difficult economic times', en: 'banks. Paragraph 8: “serve as primitive kinds of banks making loans to people in difficult economic times”. “Difficult” = hard.', uz: 'banks. 8-xatbosh: Ibodatxonalar bank (banks) vazifasini bajargan.' },
        { a: 'clay', ev: 'In Mesopotamia basic records were inscribed in wet clay', en: 'clay. Paragraph 9: “In Mesopotamia basic records were inscribed in wet clay”. “Inscribed” = wrote.', uz: 'clay. 9-xatbosh: Yozuvlar loyga (clay) bitilgan.' },
        { a: 'fires', ev: 'the fires that often burnt down the archives where they were stored usually merely baked them', en: 'fires. Paragraph 9: “the fires that often burnt down the archives where they were stored usually merely baked them”. “Merely baked” = undamaged.', uz: 'fires. 9-xatbosh: Yong‘inlar (fires) loy taxtachalarga zarar yetkazmagan.' }
      ] }
  ],
  vocab: `
relentlessly (adv) | without stopping | tinimsiz
enclosed (adj) | surrounded by walls | o‘ralgan
innovative (adj) | new and original | yangicha
emergence (n) | the process of appearing | paydo bo‘lish
thriving (adj) | growing and successful | gullab-yashnayotgan
unprecedented (adj) | never having happened before | misli ko‘rilmagan
fertile (adj) | good for growing crops | unumdor
sustain {sustaining} (v) | to support, keep alive | ta’minlab turmoq
irrigation (n) | supplying land with water | sug‘orish
prosper (v) | to be successful | gullab-yashnamoq
famine (n) | a serious lack of food | ocharchilik
elaborate (adj) | complicated and detailed | murakkab
surplus (n) | more than is needed | ortiqcha
subsistence (n) | having just enough to live | kun kechirish
inscribe {inscribed} (v) | to write or cut words on a surface | o‘yib yozmoq
archive {archives} (n) | a place where records are kept | arxiv
`
};
