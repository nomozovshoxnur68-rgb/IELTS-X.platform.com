'use strict';
/* The History of the British Wool Industry — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-history-of-the-british-wool-industry',
  title: 'The History of the British Wool Industry',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
Wool is part of Britain’s history and heritage, more so than any other commodity ever produced in that country. It was made into cloth there in the Bronze Age, which began about 1900 BC. By the time the Romans invaded in 55 BC the Britons had developed a wool industry, and this was encouraged by their new masters. Roman emperors appreciated the fineness of British woollen cloth. Although Saxon invasions in the fifth century nearly destroyed the industry, it is known that in the eighth century Britain was exporting woollen fabrics to continental Europe, and after the arrival of the Norman conquerors in 1066 the industry expanded. By the twelfth century, wool was becoming England’s greatest national asset. Cloth making was widespread, particularly in the large towns of southern and eastern England, nearest to France. But the greatest wealth came from exports of raw wool.

Kings and their ministers welcomed the revenue that resulted from exports and export taxes— and also the power it gave to the king, who could grant or withdraw permits for the wool towns and for the industry. Trade associations, known as ‘guilds’, were founded to guarantee good work by experienced weavers (people who produce cloth from woollen threads), and were powerful for hundreds of years. The peak of cloth production was reached in the thirteenth century. Then the wool trade declined for a long period because of political conflict.

In 1331, King Edward III encouraged master weavers from Flanders (an area of present-day Belgium) to settle in England. These Flemish weavers and their descendants were to play a part in the final development of English cloth. The export trade in raw wool recovered and the first half of the fourteenth century was a time of prosperity for English wool farmers. But it was overshadowed by a long war with France (export taxes on wool were one of the principal means of financing the war) and by bubonic plague (the Black Death), which in 1349 caused devastation: in many villages as much as three-quarters of the population died. This led to an increase of the sheep flocks, for there were not enough people left to cultivate the land for arable crops.

Despite setbacks, raw wool exporting expanded, and so also did manufacturing of wool fabrics. This was becoming both specialised and localised. The area of England known as the West Country had three advantages – extensive sheep pastures, a supply of soft water for washing, scouring and dyeing wool, and water-power to drive machinery. Similarly, the hills of Yorkshire and Lancashire in the north of England had soft water and fast running streams. Water from the latter could be used to drive mills for ‘fulling’, a shrinking process which makes the fabric firmer and its surface more compact.

In East Anglia there was soft water, but no hills or fast-running streams to provide power for fulling mills. Instead, East Anglia used the long, fine wool from its native sheep breeds to produce a cloth which did not require the fulling process. This was the type of cloth which is now called worsted, after the village of Worstead. For four hundred years East Anglia dominated the worsted trade, with skills inherited from the Flemish settlers of 1331.

English cloth quickly achieved an international reputation. From being primarily a raw wool exporter, the country became in the fourteenth and fifteenth centuries a manufacturer and exporter of cloth. At the end of the fifteenth century, it was said that England was largely a nation of sheep farmers and cloth manufacturers. The next two centuries saw continued expansion of the industry despite conflicts at home and abroad. In the sixteenth century, French weavers, persecuted for their Protestant religion, sought refuge in England and took their skills with them. England began to surpass Flanders in woollen manufacture; by the end of the seventeenth century it comprised two-thirds of the value of its exports. Radical changes lay ahead, in the geographical location of the industry, in labour use and in manufacturing processes. By 1770, output of worsted from Yorkshire equalled that of East Anglia, and its cloth manufacturing district began to take shape with the expansion of major towns: Leeds, Bradford, Halifax, Huddersfield, and Wakefield.

The Industrial Revolution of 1750–1850 also brought change. It led the way for new inventions stemming from the Lancashire cotton industry, to mechanize and speed dramatically the processes of spinning and weaving. Manufacturing methods, unchanged since the revival of the trade in the fourteenth century, were now superseded. Mechanization had been opposed in the past and it was again. The widespread unrest of 1812 led to the destruction of equipment by bands of rioters, who feared they would lose employment. But machinery won the day.

Over the course of the nineteenth century, the older industries in areas such as East Anglia, where opposition had been most bitter, permanently declined. They were overtaken by Yorkshire, where machinery was more readily accepted. The younger industry jumped ahead and never lost its lead, supported by abundant supplies of inexpensive coal to generate steam and, later, electrical power. Other specialised types of manufacturing developed in Scotland, famed for its tweeds (a range of coloured woollen cloth with characteristic designs), and in the West Country, which focused on the production of high-quality, woven carpets.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'The process of making cloth from wool was introduced to Britain by the Romans.', a: 'FALSE', ev: 'It was made into cloth there in the Bronze Age, which began about 1900 BC', en: 'FALSE. Paragraph 1: “It was made into cloth there in the Bronze Age, which began about 1900 BC”. The Romans came only in 55 BC.', uz: 'FALSE. 1-xatbosh: Jun mato rimliklardan ancha oldin ham to‘qilgan.' },
        { q: 'In the twelfth century, exporting woollen cloth was less profitable than exporting raw wool.', a: 'TRUE', ev: 'But the greatest wealth came from exports of raw wool', en: 'TRUE. Paragraph 1: “But the greatest wealth came from exports of raw wool”. “Greatest” = raw wool earned more than cloth.', uz: 'TRUE. 1-xatbosh: Eng ko‘p daromad xom jundan kelgan.' },
        { q: 'Rulers had a financial interest in the success of the wool industry.', a: 'TRUE', ev: 'Kings and their ministers welcomed the revenue that resulted from exports and export taxes', en: 'TRUE. Paragraph 2: “Kings and their ministers welcomed the revenue that resulted from exports and export taxes”. “Revenue” = financial interest.', uz: 'TRUE. 2-xatbosh: Qirollar jun savdosidan daromad olgan.' },
        { q: 'An outbreak of bubonic plague led to a sharp fall in sheep numbers.', a: 'FALSE', ev: 'This led to an increase of the sheep flocks, for there were not enough people left to cultivate the land', en: 'FALSE. Paragraph 3: “This led to an increase of the sheep flocks, for there were not enough people left to cultivate the land”. “Increase” is the opposite of a fall.', uz: 'FALSE. 3-xatbosh: Vabodan keyin qo‘ylar soni aksincha ko‘paygan.' },
        { q: 'Worsted cloth was cheaper to produce than other types of woollen fabric.', a: 'NOT GIVEN', ev: 'This was the type of cloth which is now called worsted', en: 'NOT GIVEN. Paragraph 5: “This was the type of cloth which is now called worsted”. Its price is not mentioned.', uz: 'NOT GIVEN. 5-xatbosh: Worsted matoning narxi haqida aytilmagan.' }
      ] },
    { type: 'notes', p: 1, title: 'The British wool industry from the 16th century', limit: 1, lines: ['- 16th century: skilled {{}} emigrated to England', '- end 17th century: majority of English {{}} were wool products', '- 18th century: production of worsted cloth increased in Yorkshire – growth of five key manufacturing {{}}', '- 1750–1850: new machinery was developed – initially for the production of {{}}', '- 1812: protests resulted in the {{}} of machinery', '- 19th century: in Yorkshire mechanisation increased, aided by the availability of cheap {{}}', '## Growth of specialisation', '- Scotland – specialised in {{}}', '- West Country – specialised in {{}}'],
      items: [
        { a: 'weavers', ev: 'French weavers, persecuted for their Protestant religion, sought refuge in England and took their skills with them', en: 'weavers. Paragraph 6: “French weavers, persecuted for their Protestant religion, sought refuge in England and took their skills with them”. “Sought refuge” = emigrated.', uz: 'weavers. 6-xatbosh: Fransuz to‘quvchilari (weavers) Angliyaga ko‘chgan.' },
        { a: 'exports', ev: 'it comprised two-thirds of the value of its exports', en: 'exports. Paragraph 6: “it comprised two-thirds of the value of its exports”. “Two-thirds” = the majority.', uz: 'exports. 6-xatbosh: Eksportning (exports) uchdan ikki qismi jun mahsulotlari bo‘lgan.' },
        { a: 'towns', ev: 'with the expansion of major towns: Leeds, Bradford, Halifax, Huddersfield, and Wakefield', en: 'towns. Paragraph 6: “with the expansion of major towns: Leeds, Bradford, Halifax, Huddersfield, and Wakefield”. Five towns are listed.', uz: 'towns. 6-xatbosh: Beshta shahar (towns) o‘sgan.' },
        { a: 'cotton', ev: 'new inventions stemming from the Lancashire cotton industry', en: 'cotton. Paragraph 7: “new inventions stemming from the Lancashire cotton industry”. “Stemming from” = initially for.', uz: 'cotton. 7-xatbosh: Yangi mashinalar avval paxta (cotton) sanoatida paydo bo‘lgan.' },
        { a: 'destruction', ev: 'The widespread unrest of 1812 led to the destruction of equipment by bands of rioters', en: 'destruction. Paragraph 7: “The widespread unrest of 1812 led to the destruction of equipment by bands of rioters”. “Unrest” = protests; “equipment” = machinery.', uz: 'destruction. 7-xatbosh: Norozilik mashinalarning yo‘q qilinishiga (destruction) olib kelgan.' },
        { a: 'coal', ev: 'supported by abundant supplies of inexpensive coal to generate steam', en: 'coal. Paragraph 8: “supported by abundant supplies of inexpensive coal to generate steam”. “Inexpensive” = cheap.', uz: 'coal. 8-xatbosh: Arzon ko‘mir (coal) yordam bergan.' },
        { a: 'tweeds', ev: 'Other specialised types of manufacturing developed in Scotland, famed for its tweeds', en: 'tweeds. Paragraph 8: “Other specialised types of manufacturing developed in Scotland, famed for its tweeds”. “Famed for” = specialised in.', uz: 'tweeds. 8-xatbosh: Shotlandiya tvid (tweeds) matolari bilan mashhur.' },
        { a: 'carpets', ev: 'which focused on the production of high-quality, woven carpets', en: 'carpets. Paragraph 8: “which focused on the production of high-quality, woven carpets”. “Focused on” = specialised in.', uz: 'carpets. 8-xatbosh: West Country gilamlarga (carpets) ixtisoslashgan.' }
      ] }
  ],
  vocab: `
heritage (n) | the history and traditions of a country | meros
commodity (n) | a product that is bought and sold | tovar
asset (n) | something valuable | boylik
revenue (n) | income | daromad
prosperity (n) | the state of being rich | farovonlik
overshadow {overshadowed} (v) | to make less happy or important | soya solmoq
devastation (n) | great destruction | vayronagarchilik
arable (adj) | used for growing crops | ekin ekiladigan
setback {setbacks} (n) | a problem that delays progress | to‘siq
shrink {shrinking} (v) | to become smaller | kirishmoq
persecute {persecuted} (v) | to treat cruelly because of beliefs | ta’qib qilmoq
refuge (n) | a safe place | boshpana
surpass (v) | to become better than | oshib ketmoq
supersede {superseded} (v) | to replace something older | o‘rnini bosmoq
unrest (n) | angry protests | tartibsizlik
`
};
