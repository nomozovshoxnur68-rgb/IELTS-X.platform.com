'use strict';
/* The Phoenicians: An Almost Forgotten People — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-phoenicians-an-almost-forgotten-people',
  title: 'The Phoenicians: An Almost Forgotten People',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['Sentence Completion', 'True False Not Given'],
  text: `
The Phoenicians inhabited the region of modern Lebanon and Syria from about 3000 BC. They became the greatest traders of the pre-classical world, and were the first people to establish a large colonial network. Both of these activities were based on seafaring, an ability the Phoenicians developed from the example of their maritime predecessors, the Minoans of Crete.

An Egyptian narrative of about 1080 BC, the Story of Wen-Amen, provides an insight into the scale of their trading activity. One of the characters is Wereket-El, a Phoenician merchant living at Tanis in Egypt’s Nile delta. As many as 50 ships carry out his business, plying back and forth between the Nile and the Phoenician port of Sidon.

The most prosperous period for Phoenicia was the 10th century BC, when the surrounding region was stable. Hiram, the king of the Phoenician city of Tyre, was an ally and business partner of Solomon, King of Israel. For Solomon’s temple in Jerusalem, Hiram provided craftsmen with particular skills that were needed for this major construction project. He also supplied materials – particularly timber, including cedar from the forests of Lebanon. And the two kings went into trade in partnership. They sent out Phoenician vessels on long expeditions (of up to three years for the return trip) to bring back gold, sandalwood, ivory, monkeys and peacocks from Ophir. This is an unidentified place, probably on the east coast of Africa or the west coast of India.

Phoenicia was famous for its luxury goods. The cedar wood was not only exported as top-quality timber for architecture and shipbuilding. It was also carved by the Phoenicians, and the same skill was adapted to even more precious work in ivory. The rare and expensive dye for cloth, Tyrian purple, complemented another famous local product, fine linen. The metalworkers of the region, particularly those working in gold, were famous. Tyre and Sidon were also known for their glass.

These were the main products which the Phoenicians exported. In addition, as traders and middlemen, they took a commission on a much greater range of precious goods that they transported from elsewhere.

The extensive trade of Phoenicia required much book-keeping and correspondence, and it was in the field of writing that the Phoenicians made their most lasting contribution to world history. The scripts in use in the world up to the second millennium BC (in Egypt, Mesopotamia or China) all required the writer to learn a large number of separate characters – each of them expressing either a whole word or an element of its meaning. By contrast, the Phoenicians, in about 1500 BC, developed an entirely new approach to writing. The marks made (with a pointed tool called a stylus, on damp clay) now attempted to capture the sound of a word. This required an alphabet of individual letters.

The trading and seafaring skills of the Phoenicians resulted in a network of colonies, spreading westwards through the Mediterranean. The first was probably Citium, in Cyprus, established in the 9th century BC. But the main expansion came from the 8th century BC onwards, when pressure from Assyria to the east disrupted the patterns of trade on the Phoenician coast.

Trading colonies were developed on the string of islands in the centre of the Mediterranean – Crete, Sicily, Malta, Sardinia, Ibiza – and also on the coast of north Africa. The African colonies clustered in particular around the great promontory which, with Sicily opposite, forms the narrowest channel on the main Mediterranean sea route. This is the site of Carthage. Carthage was the largest of the towns founded by the Phoenicians on the north African coast, and it rapidly assumed a leading position among the neighbouring colonies. The traditional date of its founding is 814 BC, but archaeological evidence suggests that it was probably settled a little over a century later.

The subsequent spread and growth of Phoenician colonies in the western Mediterranean, and even out to the Atlantic coasts of Africa and Spain, was as much the achievement of Carthage as of the original Phoenician trading cities such as Tyre and Sidon. But no doubt links were maintained with the homeland, and new colonists continued to travel west.

From the 8th century BC, many of the coastal cities of Phoenicia came under the control of a succession of imperial powers, each of them defeated and replaced in the region by the next: first the Assyrians, then the Babylonians, Persians and Macedonian Greeks.

In 64 BC, the area of Phoenicia became part of the Roman province of Syria. The Phoenicians as an identifiable people then faded from history, merging into the populations of modern Lebanon and northern Syria.
`,
  groups: [
    { type: 'sentence', p: 1, limit: 1,
      items: [
        { q: 'The Phoenicians’ skill at ____ helped them to trade.', a: 'seafaring', ev: 'Both of these activities were based on seafaring, an ability the Phoenicians developed', en: 'seafaring. Paragraph 1: “Both of these activities were based on seafaring, an ability the Phoenicians developed”. “Ability” = skill; one of the activities was trade.', uz: 'seafaring. 1-xatbosh: Savdo dengizda suzish (seafaring) mahoratiga asoslangan.' },
        { q: 'In an ancient story, a ____ from Phoenicia, who lived in Egypt, owned 50 ships.', a: 'merchant', ev: 'One of the characters is Wereket-El, a Phoenician merchant living at Tanis in Egypt’s Nile delta', en: 'merchant. Paragraph 2: “One of the characters is Wereket-El, a Phoenician merchant living at Tanis in Egypt’s Nile delta”. He had as many as 50 ships.', uz: 'merchant. 2-xatbosh: Misrda yashagan savdogar (merchant) 50 ta kema egasi bo‘lgan.' },
        { q: 'A king of Israel built a ____ using supplies from Phoenicia.', a: 'temple', ev: 'For Solomon’s temple in Jerusalem, Hiram provided craftsmen', en: 'temple. Paragraph 3: “For Solomon’s temple in Jerusalem, Hiram provided craftsmen”. Solomon was the King of Israel.', uz: 'temple. 3-xatbosh: Isroil podshosi ibodatxona (temple) qurgan.' },
        { q: 'Phoenicia supplied Solomon with skilled ____.', a: 'craftsmen', ev: 'Hiram provided craftsmen with particular skills', en: 'craftsmen. Paragraph 3: “Hiram provided craftsmen with particular skills”. “Particular skills” = skilled.', uz: 'craftsmen. 3-xatbosh: Finikiya mohir hunarmandlar (craftsmen) yuborgan.' },
        { q: 'The main material that Phoenicia sent to Israel was ____.', a: 'timber', ev: 'He also supplied materials – particularly timber', en: 'timber. Paragraph 3: “He also supplied materials – particularly timber”. “Particularly” = mainly.', uz: 'timber. 3-xatbosh: Asosiy material yog‘och (timber) bo‘lgan.' },
        { q: 'The kings of Phoenicia and Israel formed a business ____ in order to carry out trade.', a: 'partnership', ev: 'the two kings went into trade in partnership', en: 'partnership. Paragraph 3: “the two kings went into trade in partnership”. They worked as business partners.', uz: 'partnership. 3-xatbosh: Ikki podsho sheriklikda (partnership) savdo qilgan.' },
        { q: 'Phoenicians carved ____, as well as cedar.', a: 'ivory', ev: 'the same skill was adapted to even more precious work in ivory', en: 'ivory. Paragraph 4: “the same skill was adapted to even more precious work in ivory”. They carved cedar and ivory.', uz: 'ivory. 4-xatbosh: Ular fil suyagini (ivory) ham o‘ygan.' },
        { q: 'The Phoenicians also earned a ____ for shipping goods.', a: 'commission', ev: 'they took a commission on a much greater range of precious goods that they transported from elsewhere', en: 'commission. Paragraph 5: “they took a commission on a much greater range of precious goods that they transported from elsewhere”. “Transported” = shipped.', uz: 'commission. 5-xatbosh: Tashilgan mollar uchun vositachilik haqi (commission) olishgan.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'Problems with Assyria led to the establishment of a number of Phoenician colonies.', a: 'TRUE', ev: 'pressure from Assyria to the east disrupted the patterns of trade on the Phoenician coast', en: 'TRUE. Paragraph 7: “pressure from Assyria to the east disrupted the patterns of trade on the Phoenician coast”. The main expansion of colonies came then.', uz: 'TRUE. 7-xatbosh: Assuriya bosimi yangi mustamlakalar paydo bo‘lishiga olib kelgan.' },
        { q: 'Carthage was an enemy town which the Phoenicians won in battle.', a: 'FALSE', ev: 'Carthage was the largest of the towns founded by the Phoenicians', en: 'FALSE. Paragraph 8: “Carthage was the largest of the towns founded by the Phoenicians”. They founded it; they did not win it.', uz: 'FALSE. 8-xatbosh: Karfagenni finikiyaliklarning o‘zi qurgan.' },
        { q: 'Phoenicians reached the Atlantic Ocean.', a: 'TRUE', ev: 'even out to the Atlantic coasts of Africa and Spain', en: 'TRUE. Paragraph 9: “even out to the Atlantic coasts of Africa and Spain”. Their colonies stood on the Atlantic coast.', uz: 'TRUE. 9-xatbosh: Mustamlakalar Atlantika sohilida ham bo‘lgan.' },
        { q: 'Parts of Phoenicia were conquered by a series of empires.', a: 'TRUE', ev: 'came under the control of a succession of imperial powers, each of them defeated and replaced in the region by the next', en: 'TRUE. Paragraph 10: “came under the control of a succession of imperial powers, each of them defeated and replaced in the region by the next”. “Succession” = series.', uz: 'TRUE. 10-xatbosh: Finikiya shaharlari ketma-ket imperiyalar qo‘liga o‘tgan.' },
        { q: 'The Phoenicians welcomed Roman control of the area.', a: 'NOT GIVEN', ev: 'In 64 BC, the area of Phoenicia became part of the Roman province of Syria', en: 'NOT GIVEN. Paragraph 11: “In 64 BC, the area of Phoenicia became part of the Roman province of Syria”. How the people felt is not said.', uz: 'NOT GIVEN. 11-xatbosh: Xalqning Rim boshqaruviga munosabati aytilmagan.' }
      ] }
  ],
  vocab: `
maritime (adj) | connected with the sea | dengizga oid
predecessor {predecessors} (n) | someone who came before | o‘tmishdosh
ply {plying} (v) | to travel regularly on a route | qatnamoq
prosperous (adj) | rich and successful | gullagan, boy
ally (n) | a country or person that supports another | ittifoqchi
vessel {vessels} (n) | a large ship | kema
expedition {expeditions} (n) | an organised journey | ekspeditsiya
complement {complemented} (v) | to go well with | to‘ldirmoq
middleman {middlemen} (n) | a person who buys and sells between others | vositachi
correspondence (n) | writing letters | yozishma
disrupt {disrupted} (v) | to stop from continuing normally | buzmoq
promontory (n) | high land that goes out into the sea | dengizga chiqqan burun
assume {assumed} (v) | to take (a position) | egallamoq
merge {merging} (v) | to join together | qo‘shilib ketmoq
`
};
