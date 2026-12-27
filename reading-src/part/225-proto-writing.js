'use strict';
/* Proto-writing — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'proto-writing',
  title: 'Proto-writing',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['Matching Features', 'True False Not Given'],
  text: `
'Complete writing' has been defined as a system of communication consisting of marks on a durable or electronic surface, relating to articulate speech. Before writing existed, humankind made use of a wealth of graphic symbols and mnemonics (memory tools) in order to store information. All of these systems possessed at least some of the characteristics of writing, but none possessed them all. Together, they are known as 'proto-writing'; pictographs are one example, as are knot records, notched sticks or bones, and coloured pebbles.

## Pictography

Perhaps deriving from systems such as notched sticks, pictorial messages were being recorded tens of thousands of years ago. Rock art, for example, constitutes a collection of universal representations: human-like figures, plants, animals, the sun, stars, and many geometric designs. For the most part, these were graphic representations of the most common phenomena of the physical world, and can be regarded as stored information. This form of art is found in caves in Africa and Australia, and in many other areas. In recent years, the pictography of Native Americans has attracted a great deal of attention. Their pictographs are usually simple marks engraved or painted on walls and rocks, but a few instances involve quite complicated messages, listing, for example, the names of warriors by painting distinctive features: Red Crow, or Hunting Hawk. In nineteenth-century America, tribes such as the Cheyenne even sent pictographic letters to each other: a picture of a man in a canoe with a deer, followed by a picture of a man on foot pointing at a curved symbol and a man in snowshoes pointing at a sled meant, 'I'm crossing the lake to hunt deer, turning off before the next lake, and won't be back until spring.' However, messages which could be conveyed in this way were limited. The Ashanti people of Africa decorate their houses with pictures recalling proverbs - a crocodile with a mudfish in its jaws can mean, "If the mudfish gets anything, it will go to the " crocodile in the end! This sentence writing, however, only prompts the minds of those who have already learnt the proverbs, and so is not an effective means of general communication.

## Knot Records

One of the most ancient methods of storing information is the knot record. Such records could be simple knots in a single strand, or complicated series of colour-coded knots on strings attached to higher-order strings. The Incas of ancient Peru used a knot record, the quipu, to achieve what writing achieved in similar contexts in other societies. They used several different types of knots to record their empire's trade transactions and the payment of taxes. Each knot held a specific decimal value (no knot in a certain place meant 'zero'). For example, one knot above two knots above a group of seven knots recorded the number '127'. Thus, there were specific cord places for the concepts 'hundreds', 'tens' and 'ones'. A special class of clerks who had been taught to read quipu oversaw and managed this highly complicated and efficient system. Although not as complicated as those of the Inca, similar prehistoric quipu can be found from Alaska to Chile. They are the indigenous record-keeping system of the Pacific Rim. In a number of Pacific Islands, knots were tied in woven coconut fibre or material from other plants. Knot records are more versatile than other methods such as cutting notches in sticks or bones. Not only do they allow greater complexity, but they can also be easily 'erased' or 'rewritten' by untying and retying.

## Notches

Slashes cut in soft stone, wood or bone also represent 'idea transmission'. Two pieces of elaborately notched ochre discovered in South Africa's famous Blombos Cave represent very early evidence of symbolic thinking, and other early artifacts such as the Ishango Bone from Zaire indicate similar markings made over a period of time. The marks on some of these artifacts seem to correspond with lunar cycles. Among more recent preliterate peoples, notches also served to record information: the genealogical boards of the pre-European Maori of New Zealand bore notches, each one representing the name of an ancestor. These were simple memory aids, which did not relate in any way to speech.

## Other Mnemonics

Many further tools have aided memory and a few have even been related to spoken language. Probably dating from the early Stone Age, string figures or 'cat's cradles' - designs woven on the hand with a loop of string - have been known in almost all preliterate societies. They have been used to encode histories, songs, chants and more; they related to the spoken language, but could not pass information over time or distance. Indexical symbols - five objects representing five sheep, for example - have been used by many cultures for thousands of years. The Yoruba people of Africa use pebbles as indexical symbols. To arrange a courtship, for example, a Yoruba man leaves six pebbles for a woman to find; in Yoruba, efe or 'six' also means 'attracted". If the woman is interested, she leaves eight pebbles as an answer; the Yoruba word eyo, or 'eight' also means 'agreed'. However, these pebbles could not provide a durable record.

## Conclusion

There is a great deal of controversy about the exact circumstances of the invention of complete writing. However, given the widespread nature of man's desire to record information, and the variety of these proto-writing systems, the invention of complete writing seems, in retrospect, to have been inevitable.
`,
  groups: [
    { type: 'matching-features', p: 1, nb: true, listTitle: 'Types of proto-writing', options: ['pictographic records', 'knot records', 'notch records', 'other mnemonics'], instruction: 'Classify the following information as relating to the types of proto-writing below. Write the correct letter, A, B, C or D.',
      items: [
        { q: 'an expression of romantic interest', a: 'D', ev: 'To arrange a courtship, for example, a Yoruba man leaves six pebbles for a woman to find', en: 'D. Paragraph 5: “To arrange a courtship, for example, a Yoruba man leaves six pebbles for a woman to find”. “Courtship” = romantic interest.', uz: 'D. 5-xatbosh: Yigit qizga olti tosh qoldirib, sevgisini bildirgan.' },
        { q: 'a basic form of calendar', a: 'C', ev: 'The marks on some of these artifacts seem to correspond with lunar cycles', en: 'C. Paragraph 4: “The marks on some of these artifacts seem to correspond with lunar cycles”. Lunar cycles measure time, like a calendar.', uz: 'C. 4-xatbosh: Kertiklar oy davrlariga mos keladi – oddiy taqvim.' },
        { q: 'the writing of correspondence', a: 'A', ev: 'tribes such as the Cheyenne even sent pictographic letters to each other', en: 'A. Paragraph 2: “tribes such as the Cheyenne even sent pictographic letters to each other”. “Letters” = correspondence.', uz: 'A. 2-xatbosh: Cheyenne qabilasi rasmli xatlar yuborgan.' },
        { q: 'music', a: 'D', ev: 'They have been used to encode histories, songs, chants and more', en: 'D. Paragraph 5: “They have been used to encode histories, songs, chants and more”. Songs and chants are music.', uz: 'D. 5-xatbosh: Ip shakllari qo‘shiqlarni yodda saqlashga xizmat qilgan.' },
        { q: 'images of aspects of nature', a: 'A', ev: 'human-like figures, plants, animals, the sun, stars, and many geometric designs', en: 'A. Paragraph 2: “human-like figures, plants, animals, the sun, stars, and many geometric designs”. Plants, animals and the sun are parts of nature.', uz: 'A. 2-xatbosh: Qoya rasmlarida tabiat manzaralari chizilgan.' },
        { q: 'the recording of family relationships', a: 'C', ev: 'genealogical boards of the pre-European Maori of New Zealand bore notches, each one representing the name of an ancestor', en: 'C. Paragraph 4: “genealogical boards of the pre-European Maori of New Zealand bore notches, each one representing the name of an ancestor”. “Genealogical” = of family history.', uz: 'C. 4-xatbosh: Har bir kertik ajdod nomini bildirgan.' },
        { q: 'a group of trained workers', a: 'B', ev: 'A special class of clerks who had been taught to read quipu', en: 'B. Paragraph 3: “A special class of clerks who had been taught to read quipu”. “Taught” = trained.', uz: 'B. 3-xatbosh: Quipu o‘qishni o‘rgangan maxsus xodimlar bo‘lgan.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'Native American pictography is now studied by experts from other disciplines.', a: 'NOT GIVEN', ev: 'the pictography of Native Americans has attracted a great deal of attention', en: 'NOT GIVEN. Paragraph 2: “the pictography of Native Americans has attracted a great deal of attention”. Who studies it is not stated.', uz: 'NOT GIVEN. 2-xatbosh: Boshqa soha mutaxassislari o‘rganayotgani aytilmagan.' },
        { q: 'Ashanti pictography can be easily understood by outsiders.', a: 'FALSE', ev: 'only prompts the minds of those who have already learnt the proverbs', en: 'FALSE. Paragraph 2: “only prompts the minds of those who have already learnt the proverbs”. Outsiders do not know the proverbs.', uz: 'FALSE. 2-xatbosh: Rasmni faqat maqolni oldindan bilganlar tushunadi.' },
        { q: 'Incan quipu were used as a tool in buying and selling.', a: 'TRUE', ev: 'to record their empire\'s trade transactions and the payment of taxes', en: 'TRUE. Paragraph 3: “to record their empire\'s trade transactions and the payment of taxes”. Trade transactions are buying and selling.', uz: 'TRUE. 3-xatbosh: Quipu savdo bitimlarini yozib borish uchun ishlatilgan.' },
        { q: 'Incan quipu were more complex than knot records from other areas.', a: 'TRUE', ev: 'Although not as complicated as those of the Inca, similar prehistoric quipu can be found from Alaska to Chile', en: 'TRUE. Paragraph 3: “Although not as complicated as those of the Inca, similar prehistoric quipu can be found from Alaska to Chile”. The Inca quipu were the most complicated.', uz: 'TRUE. 3-xatbosh: Inka quipulari boshqalarnikidan murakkabroq bo‘lgan.' },
        { q: 'Yoruba pebbles were useful for messages that needed to be kept.', a: 'FALSE', ev: 'these pebbles could not provide a durable record', en: 'FALSE. Paragraph 5: “these pebbles could not provide a durable record”. “Durable” = that can be kept.', uz: 'FALSE. 5-xatbosh: Toshlar uzoq saqlanadigan yozuv bo‘la olmagan.' },
        { q: 'Experts disagree on when and how \'complete writing\' began.', a: 'TRUE', ev: 'There is a great deal of controversy about the exact circumstances of the invention of complete writing', en: 'TRUE. Paragraph 6: “There is a great deal of controversy about the exact circumstances of the invention of complete writing”. “Controversy” = disagreement.', uz: 'TRUE. 6-xatbosh: Yozuv qanday paydo bo‘lgani bo‘yicha bahslar bor.' }
      ] }
  ],
  vocab: `
durable (adj) | that lasts a long time | uzoq saqlanadigan
articulate (adj) | (of speech) clear | ravon, aniq
pebble {pebbles} (n) | a small smooth stone | mayda tosh
constitute {constitutes} (v) | to form | tashkil etmoq
engrave {engraved} (v) | to cut into a surface | o‘yib yozmoq
convey {conveyed} (v) | to communicate | yetkazmoq
proverb {proverbs} (n) | a short well-known saying | maqol
strand (n) | a single piece of thread | ip tolasi
oversee {oversaw} (v) | to manage and control | nazorat qilmoq
indigenous (adj) | native to a place | mahalliy, tub
versatile (adj) | having many uses | ko‘p qirrali
slash {Slashes} (n) | a long cut | kesik
courtship (n) | the time when two people form a romantic relationship | sovchilik, ko‘ngil izhori
inevitable (adj) | that cannot be avoided | muqarrar
`
};
