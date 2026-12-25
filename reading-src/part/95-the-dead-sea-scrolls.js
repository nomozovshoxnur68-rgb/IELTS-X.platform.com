'use strict';
/* The Dead Sea Scrolls — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-dead-sea-scrolls',
  title: 'The Dead Sea Scrolls',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['Notes Completion', 'True False Not Given'],
  subtitle: 'How a thrown stone led to one of the greatest archaeological discoveries ever made',
  text: `
In late 1946 or early 1947, three Bedouin teenagers were tending their goats and sheep near the ancient settlement of Qumran, located on the northwest shore of the Dead Sea in what is now known as the West Bank. One of these young shepherds tossed a rock into an opening on the side of a cliff and was surprised to hear a shattering sound. He and his companions later entered the cave and stumbled across a collection of large clay jars, seven of which contained scrolls with writing on them. The teenagers took the seven scrolls to a nearby town where they were sold for a small sum to a local antiquities dealer. Word of the find spread, and Bedouins and archaeologists eventually unearthed tens of thousands of additional scroll fragments from 10 nearby caves; together they make up between 800 and 900 manuscripts. It soon became clear that this was one of the greatest archaeological discoveries ever made.

The origin of the Dead Sea Scrolls, which were written around 2,000 years ago between 150 BCE and 70 CE, is still the subject of scholarly debate even today. According to the prevailing theory, they are the work of a population that inhabited the area until Roman troops destroyed the settlement around 70 CE. The area was known as Judea at that time, and the people are thought to have belonged to a group called the Essenes, a devout Jewish sect.

The majority of the texts on the Dead Sea Scrolls are in Hebrew, with some fragments written in an ancient version of its alphabet thought to have fallen out of use in the fifth century BCE. But there are other languages as well. Some scrolls are in Aramaic, the language spoken by many inhabitants of the region from the sixth century BCE to the siege of Jerusalem in 70 CE. In addition, several texts feature translations of the Hebrew Bible into Greek.

The Dead Sea Scrolls include fragments from every book of the Old Testament of the Bible except for the Book of Esther. The only entire book of the Hebrew Bible preserved among the manuscripts from Qumran is Isaiah; this copy, dated to the first century BCE, is considered the earliest biblical manuscript still in existence. Along with biblical texts, the scrolls include documents about sectarian regulations and religious writings that do not appear in the Old Testament.

The writing on the Dead Sea Scrolls is mostly in black or occasionally red ink, and the scrolls themselves are nearly all made of either parchment (animal skin) or an early form of paper called 'papyrus'. The only exception is the scroll numbered 3Q15, which was created out of a combination of copper and tin. Known as the Copper Scroll, this curious document features letters chiselled onto metal — perhaps, as some have theorized, to better withstand the passage of time. One of the most intriguing manuscripts from Qumran, this is a sort of ancient treasure map that lists dozens of gold and silver caches. Using an unconventional vocabulary and odd spelling, it describes 64 underground hiding places that supposedly contain riches buried for safekeeping. None of these hoards have been recovered, possibly because the Romans pillaged Judea during the first century CE. According to various hypotheses, the treasure belonged to local people, or was rescued from the Second Temple before its destruction or never existed to begin with.

Some of the Dead Sea Scrolls have been on interesting journeys. In 1948, a Syrian Orthodox archbishop known as Mar Samuel acquired four of the original seven scrolls from a Jerusalem shoemaker and part-time antiquity dealer, paying less than $100 for them. He then travelled to the United States and unsuccessfully offered them to a number of universities, including Yale. Finally, in 1954, he placed an advertisement in the business newspaper The Wall Street Journal — under the category 'Miscellaneous Items for Sale' — that read: 'Biblical Manuscripts dating back to at least 200 B.C. are for sale. This would be an ideal gift to an educational or religious institution by an individual or group.' Fortunately, Israeli archaeologist and statesman Yigael Yadin negotiated their purchase and brought the scrolls back to Jerusalem, where they remain to this day.

In 2017, researchers from the University of Haifa restored and deciphered one of the last untranslated scrolls. The university's Eshbal Ratson and Jonathan Ben-Dov spent one year reassembling the 60 fragments that make up the scroll. Deciphered from a band of coded text on parchment, the find provides insight into the community of people who wrote it and the 364-day calendar they would have used. The scroll names celebrations that indicate shifts in seasons and details two yearly religious events known from another Dead Sea Scroll. Only one more known scroll remains untranslated.
`,
  groups: [
    { type: 'notes', p: 1, title: 'The discovery of the Dead Sea Scrolls', limit: 1, lines: [
        '- one teenager threw a {{}} into a cliff opening and heard a noise of breaking',
        '- the teenagers went into the {{}} and found a number of large containers',
        '- the containers were made of {{}}',
        '- the scrolls are thought to have been written by a group of people known as the {{}}',
        '- they are written mainly in the {{}} language'
      ],
      items: [
        { a: 'rock', ev: 'tossed a rock into an opening on the side of a cliff', en: 'ROCK — Paragraph 1: \'One of these young shepherds tossed a rock into an opening on the side of a cliff and was surprised to hear a shattering sound.\'', uz: 'ROCK — 1-paragraf: \'Yosh cho\'ponlardan biri qoya yon tomonidagi teshikka tosh otdi va sinish ovozini eshitib hayron bo\'ldi.\'' },
        { a: 'cave', ev: 'He and his companions later entered the cave', en: 'CAVE — Paragraph 1: \'He and his companions later entered the cave and stumbled across a collection of large clay jars.\'', uz: 'CAVE — 1-paragraf: \'U va sheriklari keyinroq g\'orga kirishdi va katta sopol ko\'zalar to\'plamiga duch kelishdi.\'' },
        { a: 'clay', ev: 'a collection of large clay jars', en: 'CLAY — Paragraph 1: the jars were \'large clay jars\'. The gap needs the material only: clay.', uz: 'CLAY — 1-paragraf: ko\'zalar \'katta sopol ko\'zalar\' edi. Bo\'sh joyga faqat material kerak: clay.' },
        { a: 'Essenes', ev: 'belonged to a group called the Essenes', en: 'ESSENES — Paragraph 2: \'the people are thought to have belonged to a group called the Essenes, a devout Jewish sect.\'', uz: 'ESSENES — 2-paragraf: \'bu odamlar essenlar deb atalgan guruhga, dindor yahudiy mazhabiga mansub deb hisoblanadi.\'' },
        { a: 'Hebrew', ev: 'The majority of the texts on the Dead Sea Scrolls are in Hebrew', en: 'HEBREW — Paragraph 3: \'The majority of the texts on the Dead Sea Scrolls are in Hebrew.\' Majority = mainly.', uz: 'HEBREW — 3-paragraf: \'O\'lik dengiz o\'ramlaridagi matnlarning ko\'pchiligi ibroniy tilida.\' Ko\'pchilik = asosan.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'The Bedouin teenagers who found the scrolls were disappointed by how little money they received for them.', a: 'NOT GIVEN', ev: 'they were sold for a small sum to a local', en: 'NOT GIVEN — Paragraph 1 says the scrolls \'were sold for a small sum\', but the writer never says how the teenagers FELT about the price.', uz: 'NOT GIVEN — 1-paragrafda o\'ramlar \'arzon narxga sotilgani\' aytiladi, lekin o\'smirlar narxdan qanday HIS QILGANI haqida hech narsa yozilmagan.' },
        { q: 'There is agreement among academics about the origin of the Dead Sea Scrolls.', a: 'FALSE', ev: 'is still the subject of', en: 'FALSE — Paragraph 2: the origin \'is still the subject of scholarly debate even today\'. Ongoing debate is the opposite of agreement.', uz: 'FALSE — 2-paragraf: kelib chiqishi \'bugungi kunda ham ilmiy bahs mavzusi bo\'lib qolmoqda\'. Davom etayotgan bahs kelishuvga zid.' },
        { q: 'Most of the books of the Bible written on the scrolls are incomplete.', a: 'TRUE', ev: 'The only entire book of the Hebrew Bible', en: 'TRUE — Paragraph 4: the scrolls include \'fragments from every book\' and \'the only entire book... is Isaiah\'. So all the rest are incomplete.', uz: 'TRUE — 4-paragraf: o\'ramlarda \'har bir kitobdan parchalar\' bor va \'yagona to\'liq kitob — Ishayo\'. Demak qolganlari to\'liq emas.' },
        { q: 'The information on the Copper Scroll is written in an unusual way.', a: 'TRUE', ev: 'vocabulary and odd spelling', en: 'TRUE — Paragraph 5: the Copper Scroll uses \'an unconventional vocabulary and odd spelling\'. Unconventional and odd = unusual.', uz: 'TRUE — 5-paragraf: Mis o\'rami \'g\'ayrioddiy lug\'at va g\'alati imlodan\' foydalanadi. G\'ayrioddiy va g\'alati = odatiy emas.' },
        { q: 'Mar Samuel was given some of the scrolls as a gift.', a: 'FALSE', ev: 'paying less than $100 for them', en: 'FALSE — Paragraph 6: Mar Samuel \'acquired four of the original seven scrolls from a Jerusalem shoemaker... paying less than $100 for them.\' He bought them; they were not a gift.', uz: 'FALSE — 6-paragraf: Mar Samuel \'yettita asl o\'ramdan to\'rttasini Quddusdagi etikdo\'zdan 100 dollardan kam pulga sotib olgan.\' U sotib olgan, sovg\'a emas.' },
        { q: 'In the early 1950s, a number of educational establishments in the US were keen to buy scrolls from Mar Samuel.', a: 'FALSE', ev: 'unsuccessfully offered them to a number of universities, including Yale', en: 'FALSE — Paragraph 6: he \'unsuccessfully offered them to a number of universities, including Yale\'. Unsuccessfully = they were not keen to buy.', uz: 'FALSE — 6-paragraf: u \'ularni Yel kabi bir qancha universitetlarga muvaffaqiyatsiz taklif qilgan\'. Muvaffaqiyatsiz = ular sotib olishni xohlamagan.' },
        { q: 'The scroll that was pieced together in 2017 contains information about annual occasions in the Qumran area 2,000 years ago.', a: 'TRUE', ev: 'names celebrations that indicate shifts in seasons', en: 'TRUE — Paragraph 7: the 2017 scroll \'names celebrations that indicate shifts in seasons and details two yearly religious events\'. Yearly events = annual occasions.', uz: 'TRUE — 7-paragraf: 2017 yildagi o\'ram \'fasllar almashinuvini bildiruvchi bayramlarni nomlaydi va ikkita yillik diniy tadbirni bayon qiladi\'. Yillik tadbirlar = har yilgi marosimlar.' },
        { q: 'Academics at the University of Haifa are currently researching how to decipher the final scroll.', a: 'NOT GIVEN', ev: 'Only one more known scroll remains untranslated', en: 'NOT GIVEN — Paragraph 7 says only that \'one more known scroll remains untranslated\'. It does not say whether Haifa academics are currently working on it.', uz: 'NOT GIVEN — 7-paragrafda faqat \'yana bitta ma\'lum o\'ram tarjima qilinmagan qolgani\' aytiladi. Xayfa olimlari ayni paytda u ustida ishlayotgani aytilmagan.' }
      ] }
  ],
  vocab: `
Bedouin | A member of a nomadic Arab people of the desert | badaviy (ko'chmanchi arab)
shepherd | A person who looks after sheep | cho'pon
shattering | Breaking suddenly into many pieces | sinish, chil-parchin bo'lish
scroll | A roll of parchment or paper with writing on it | o'ram qo'lyozma
antiquities | Objects from ancient times | qadimiy buyumlar
unearth | To find something buried in the ground | qazib topmoq
fragment | A small broken piece of something | parcha, bo'lak
manuscript | A handwritten book or document | qo'lyozma
scholarly | Relating to serious academic study | ilmiy
prevailing | Most common or widely accepted at a time | hukmron, keng tarqalgan
inhabit | To live in a particular place | yashamoq
devout | Deeply religious | dindor, taqvodor
sect | A religious group with beliefs differing from the main body | mazhab, oqim
siege | The surrounding of a city by an army to force surrender | qamal
preserve | To keep something in its original condition | saqlab qolmoq
biblical | Relating to the Bible | Bibliyaga oid
sectarian | Relating to a particular religious group | mazhabga oid
parchment | Animal skin prepared for writing on | pergament (teri qog'oz)
curious | Strange and unusual | g'alati, qiziq
chisel | To cut into a hard material with a sharp tool | o'ymoq, kesib yozmoq
theorize | To suggest an explanation without proof | nazariya ilgari surmoq
withstand | To survive without being damaged | bardosh bermoq
intriguing | Very interesting because it is mysterious | qiziqarli, sirli
cache | A hidden store of valuable things | yashirin zaxira
unconventional | Not following what is usual or traditional | g'ayrioddiy
hoard | A store of valuable things kept hidden | xazina, to'plam
pillage | To rob a place using violence, especially in war | talon-taroj qilmoq
hypotheses | Suggested explanations that are not yet proved | farazlar
acquire | To obtain or buy something | qo'lga kiritmoq
advertisement | A public notice offering something for sale | e'lon, reklama
negotiate | To discuss something in order to reach an agreement | muzokara olib bormoq
decipher | To work out the meaning of something hard to read | shifrini ochmoq, o'qib olmoq
reassemble | To put the pieces of something back together | qayta yig'moq
coded | Written in a secret system of letters or symbols | shifrlangan
`
};
