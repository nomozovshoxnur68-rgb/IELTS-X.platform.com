'use strict';
/* The Burgess Shale Fossils — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-burgess-shale-fossils',
  title: 'The Burgess Shale Fossils',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  subtitle: 'A fauna that vanished with a whimper, not a bang',
  text: `
Some discoveries are so unusual it takes decades and sometimes even centuries to understand their full significance. One such discovery is the fossil bed known as the Burgess Shale. It was discovered in the Canadian Rockies over a century ago and was popularised in 1989 in a book, Wonderful Life, by Stephen Jay Gould, an American palaeontologist.

The Burgess Shale fossils were created at a time when the future Canadian land mass was situated near the Earth's equator. The creatures were preserved when an entire marine ecosystem was buried in mud that eventually hardened and became exposed hundreds of millions of years later in an outcrop of the Rocky Mountains. American palaeontologist Charles Walcott, following reports of fabulous fossil finds by construction workers on Canadian railways who were digging in the mountains in the late 19th century, is said to have tripped over a block of shale in 1909 that revealed the area's remarkable supply of specimens. It has long been believed that the curious fauna that lived there vanished in a series of extinctions because the fossil record ends abruptly, but that no longer appears to be the case.

The Burgess Shale began to form soon after a period of time known as the Cambrian explosion, when most major groups of complex animals arose over a surprisingly short period. Before 560m years ago, most living things were either individual cells or simple colonies of cells. Then, and for reasons that remain a mystery, life massively diversified and became ever more complex as the rate of evolution increased. An unusual feature of the Burgess Shale is that it is one of the earliest fossil beds to contain impressions of the soft body parts alongside the remains of bones and shells, which is highly unusual.

Although the fossil bed was discovered on a mountain, these animals originally existed below an ocean, the bed of which was later pushed up to create the Rockies. Nobody knows exactly why they were so well preserved. One possibility is that the creatures were buried quickly and in conditions that were hostile to the bacteria that cause decomposition of soft body parts.

Those that first worked on the Burgess Shale, unearthing 65,000 specimens over a 14-year period up to 1924, assumed that the fossils came from extinct members of groups of animals in existence today. This turned out to be misleading because many of the creatures are so unusual that they are still difficult to classify.

One such example is Opabinia, a creature that grew to about 8cm (3 inches), had five eyes, a body that was a series of lobes, a tail in the shape of a fan and that ate using a long proboscis. The proboscis had a set of grasping claws on the end, with which it grabbed food and stuffed it into its mouth. Nectocaris, meanwhile, could be mistaken for a leech, with fins and tentacles. Weirdest of all was Hallucigenia, described by palaeontologist Simon Conway Morris when he re-examined Walcott's specimens in 1979. With its multiplicity of spines and tentacles, little about Hallucigenia made sense. Like an abstract painting, its orientation is a mystery at first, making it difficult to work out which way up it went, which hole food went into, and which hole food came out of.

Palaeontologists had long thought that many of the Burgess Shale animals were examples of experiments in evolution — entirely new forms of life that did not survive or lead to other groups or species. Hallucigenia, ironically, turned out to be the exception that proved the rule. It is now thought to be an ancestor of the modern group of arthropods, which includes everything from flies and butterflies to centipedes and crabs.

Now another misconception has been quashed. Writing in Nature, Peter Van Roy of Yale University and his colleagues suggest that the sudden absence of such crazy soft-bodied fossils does not indicate a mass extinction, but merely an end to the unusual local circumstances that caused the creatures to be preserved. In an area of the Atlas Mountains of Morocco, Van Roy's team of researchers have found another diverse (and sometimes bizarre) assemblage of soft-bodied organisms from a period after the Burgess Shale was formed. One discovery includes something that may be a stalked barnacle. This suggests that the evolution of such complex life went on uninterrupted. For its part, the Burgess Shale continues to produce an astonishing array of indefinable creatures faster than palaeontologists can examine them. The world still has plenty to learn about this wonderful life.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'The Burgess Shale became widely known to the public because of Gould\'s book.', a: 'TRUE', ev: 'in 1989 in a book', en: 'TRUE — Paragraph 1: the Burgess Shale \'was popularised in 1989 in a book, Wonderful Life, by Stephen Jay Gould\'. Popularised = became widely known to the public.', uz: 'TRUE — 1-paragraf: Berjess Sleyts \'1989 yilda Stiven Jey Guldning Wonderful Life kitobi orqali ommalashgan\'. Popularised = keng omma orasida tanildi.' },
        { q: 'Charles Walcott had to get permission from the Canadian authorities to gain access to the fossil site.', a: 'NOT GIVEN', ev: 'is said to have tripped over a block of', en: 'NOT GIVEN — Paragraph 2 explains how Walcott heard about the site and tripped over a block of shale, but says nothing about permission from any authorities.', uz: 'NOT GIVEN — 2-paragrafda Uolkot joy haqida qanday eshitgani va slanets bo\'lagiga qoqilgani aytiladi, lekin hech qanday ruxsat haqida yozilmagan.' },
        { q: 'The Burgess Shale contains impressions of both soft and hard body parts.', a: 'TRUE', ev: 'of the soft body parts alongside the remains of bones and shells', en: 'TRUE — Paragraph 3: it is \'one of the earliest fossil beds to contain impressions of the soft body parts alongside the remains of bones and shells\'. Bones and shells = hard parts.', uz: 'TRUE — 3-paragraf: bu \'yumshoq tana qismlarining izlarini suyak va chig\'anoq qoldiqlari bilan birga saqlagan eng qadimgi qazilma qatlamlaridan biri\'. Suyak va chig\'anoq = qattiq qismlar.' },
        { q: 'The Burgess Shale creatures originally lived on land.', a: 'FALSE', ev: 'these animals originally existed below an ocean', en: 'FALSE — Paragraph 4: \'these animals originally existed below an ocean, the bed of which was later pushed up to create the Rockies.\' They were sea creatures, not land animals.', uz: 'FALSE — 4-paragraf: \'bu hayvonlar dastlab okean ostida yashagan, uning tubi keyinchalik ko\'tarilib Skalistiy tog\'larini hosil qilgan.\' Ular dengiz jonzotlari, quruqlik hayvonlari emas.' },
        { q: 'Researchers now believe that Hallucigenia is unrelated to any modern creature.', a: 'FALSE', ev: 'It is now thought to be an', en: 'FALSE — Paragraph 7: Hallucigenia \'is now thought to be an ancestor of the modern group of arthropods\'. That is a direct link to modern creatures.', uz: 'FALSE — 7-paragraf: Hallucigenia \'hozir zamonaviy bo\'g\'imoyoqlilar guruhining ajdodi deb hisoblanadi\'. Bu zamonaviy jonzotlar bilan bevosita bog\'liqlik.' }
      ] },
    { type: 'notes', p: 1, title: 'Studying the Burgess Shale', limit: '2n', lines: [
        '- the Burgess Shale began to form soon after a period called the {{}}',
        '- Walcott heard about the fossil finds from workers who were building a {{}}',
        '- Simon Conway Morris re-examined Walcott\'s specimens in {{}}',
        '- finds in Morocco suggest that the {{}} of complex life continued without a break'
      ],
      items: [
        { a: 'Cambrian explosion|cambrian explosion', ev: 'soon after a period of time known as the Cambrian explosion', en: 'CAMBRIAN EXPLOSION — Paragraph 3: \'The Burgess Shale began to form soon after a period of time known as the Cambrian explosion.\'', uz: 'CAMBRIAN EXPLOSION — 3-paragraf: \'Berjess Sleyts Kembriy portlashi deb nomlanuvchi davrdan ko\'p o\'tmay shakllana boshlagan.\'' },
        { a: 'railway|railways', ev: 'fossil finds by construction workers on Canadian railways', en: 'RAILWAY — Paragraph 2: Walcott followed \'reports of fabulous fossil finds by construction workers on Canadian railways\'.', uz: 'RAILWAY — 2-paragraf: Uolkot \'Kanada temir yo\'llaridagi qurilish ishchilarining ajoyib qazilma topilmalari haqidagi xabarlariga\' ergashgan.' },
        { a: '1979', ev: 'when he re-examined Walcott\'s specimens in 1979', en: '1979 — Paragraph 6: Hallucigenia was \'described by palaeontologist Simon Conway Morris when he re-examined Walcott\'s specimens in 1979.\'', uz: '1979 — 6-paragraf: Hallucigenia\'ni \'paleontolog Saymon Konvey Morris 1979 yilda Uolkot namunalarini qayta ko\'rib chiqqanda tasvirlagan.\'' },
        { a: 'evolution', ev: 'went on', en: 'EVOLUTION — Paragraph 8: the Morocco finds \'suggest that the evolution of such complex life went on uninterrupted\'.', uz: 'EVOLUTION — 8-paragraf: Marokashdagi topilmalar \'bunday murakkab hayotning evolyutsiyasi uzluksiz davom etganini ko\'rsatadi\'.' }
      ] },
    { type: 'notes', p: 1, title: 'Three unusual Burgess Shale creatures', limit: 1, lines: [
        '- Opabinia — its tail had the shape of a {{}}',
        '- Opabinia — the claws on its proboscis were used to grab {{}}',
        '- Nectocaris — it could be mistaken for a {{}}',
        '- Hallucigenia — it is now thought to be an ancestor of the {{}}'
      ],
      items: [
        { a: 'fan', ev: 'a tail in the shape of a fan', en: 'FAN — Paragraph 6: Opabinia had \'a tail in the shape of a fan\'.', uz: 'FAN — 6-paragraf: Opabinia\'ning \'yelpig\'ich shaklidagi dumi\' bor edi.' },
        { a: 'food', ev: 'with which it grabbed food and stuffed it into its mouth', en: 'FOOD — Paragraph 6: \'The proboscis had a set of grasping claws on the end, with which it grabbed food.\'', uz: 'FOOD — 6-paragraf: \'Xartumning uchida ushlovchi tirnoqlar to\'plami bor edi, ular bilan u ovqatni ushlab olardi.\'' },
        { a: 'leech', ev: 'could be mistaken for a', en: 'LEECH — Paragraph 6: \'Nectocaris, meanwhile, could be mistaken for a leech, with fins and tentacles.\'', uz: 'LEECH — 6-paragraf: \'Nectocaris esa suzgichlari va paypaslagichlari bilan zulukka o\'xshab ketishi mumkin edi.\'' },
        { a: 'arthropods|arthropod', ev: 'of the modern group of', en: 'ARTHROPODS — Paragraph 7: Hallucigenia \'is now thought to be an ancestor of the modern group of arthropods\'.', uz: 'ARTHROPODS — 7-paragraf: Hallucigenia \'hozir zamonaviy bo\'g\'imoyoqlilar guruhining ajdodi deb hisoblanadi\'.' }
      ] }
  ],
  vocab: `
significance | The importance or meaning of something | ahamiyat
popularise | To make something known and liked by many people | ommalashtirmoq
palaeontologist | A scientist who studies fossils | paleontolog
ecosystem | All the living things in an area and their environment | ekotizim
outcrop | Rock that sticks out above the surface of the ground | yer yuzasiga chiqqan jinslar
fabulous | Extremely good or impressive | ajoyib, hayratlanarli
shale | A soft rock that splits easily into thin layers | slanets (qatlamli tosh)
specimen | An example of something used for study | namuna
curious | Strange and unusual | g'alati
fauna | The animals of a particular region or period | hayvonot dunyosi
extinction | The dying out of a species | qirilib ketish
abruptly | Suddenly and unexpectedly | to'satdan
colony | A group of organisms living together | koloniya, to'plam
diversify | To become more varied in type | xilma-xillashmoq
impression | A mark left on a surface by pressing | iz, tamg'a
hostile | Unfavourable; not allowing something to survive | noqulay, dushmanona
decomposition | The process of decaying | chirish, parchalanish
unearth | To dig something out of the ground | qazib topmoq
misleading | Giving the wrong idea or impression | chalg'ituvchi
classify | To put into groups according to type | tasniflamoq
lobe | A rounded projecting part of a body | bo'lak, cho'zinchoq qism
proboscis | A long flexible nose or feeding tube of an animal | xartum, cho'zinchoq og'iz
leech | A worm that attaches itself to animals and sucks blood | zuluk
tentacle | A long flexible limb of some animals | paypaslagich
multiplicity | A large number or variety of something | ko'plik
spine | A sharp pointed part on an animal or plant | tikan, ninacha
orientation | The direction in which something is positioned | yo'nalish, joylashuv
ironically | In a way that is the opposite of what was expected | kinoya bilan, ajablanarlisi
ancestor | An earlier form from which later ones developed | ajdod
arthropod | Animals with jointed legs, such as insects and crabs | bo'g'imoyoqlilar
misconception | A belief that is wrong | noto'g'ri tasavvur
quash | To reject or put an end to something | bekor qilmoq, rad etmoq
bizarre | Very strange or unusual | g'ayrioddiy, ajib
assemblage | A collection of things gathered together | to'plam
barnacle | A small shellfish that attaches itself to rocks and ships | dengiz shilliqqurti (qobiqli)
uninterrupted | Continuing without a break | uzluksiz
indefinable | Impossible to describe or classify exactly | ta'riflab bo'lmaydigan
`
};
