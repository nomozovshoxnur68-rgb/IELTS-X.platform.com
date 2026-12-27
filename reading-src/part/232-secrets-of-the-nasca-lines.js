'use strict';
/* Secrets of the Nasca Lines — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'secrets-of-the-nasca-lines',
  title: 'Secrets of the Nasca Lines',
  subtitle: 'New research sheds light on the mysterious desert drawings of Peru',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
In South America, high in the Nasca desert of Peru, there are hundreds of ancient lines drawn on the ground. Some of these drawings, or geoglyphs as they are known, measure hundreds of meters across, and depict animals, birds and geometric designs. At one time or another, the Nasca lines have been explained as roads, irrigation plans, images to be appreciated from primitive hot air balloons, and even — most bizarrely — landing strips for alien spacecraft.

In the 1940s, a German-born teacher named Maria Reiche made the first formal surveys of the Nasca geoglyphs. Although her own preferred theory — that the lines represented features of an astronomical calendar — has been largely discredited, Reiche played a critically important role in conserving the geoglyphs for a half-century. Then in 1997, the Nasca-Palpa Project, a Peruvian-German research collaboration, was launched. Directed by Peruvian Johny Isla, and Markus Reindel of the German Archaeological Institute, the project has mounted a systematic study of the ancient people of the region, starting with where and how the ancient Nasca people lived, why they disappeared, and what was the meaning of the strange designs they left behind. Isla and Reindel believe that the story begins, and ends, with water.

The coastal region of southern Peru and northern Chile is one of the driest places on Earth. In the small, protected area where the Nasca culture arose, ten rivers descend westwards from the Andes mountains, most of them dry at least part of the year. Despite these difficult conditions, the Nasca flourished for eight centuries. Around 200 BC, the Nasca people emerged out of a previous culture known as the Paracas, settling along the valleys and cultivating crops such as cotton, beans, lucuma fruit, and a short eared form of corn. Renowned for their distinctive pottery, they invented a new technique of mixing natural mineral pigments in a thin wash of clay so that colors could be baked into it.

The Nasca settlements moved east or west as local annual patterns of rainfall alternated. Early Nasca engineers may have also designed a more practical approach to coping with the water shortage. An ingenious system of wells, tapping into the sloping water table as it falls from the Andean foothills, allowed settlements to bring subterranean water to the surface. Perhaps due to the adversity they faced, the Nasca people seem to have led a remarkably green life. They appear to have had a complex sense of water conservation since the underground water system could minimize evaporation. The layers of vegetative matter in the walls of buildings and terraces suggest that they even recycled their rubbish to use it as a building substance.

And the geoglyphs? Who first created them? The parched desert and hillsides made an inviting canvas: by merely clearing away a layer of stones cluttering the ground and exposing the paler sand below, the Nasca gave birth to markings that have lasted for centuries in the dry climate. But the story does not begin there. On a hillside south of the town of Palpa are drawings of three stylized human figures that date back at least 2,400 years — to the era of the earlier Paracas civilization. Recent examinations of the line drawings of the area indicate that they were not produced at one time, in one place, to achieve one goal. Many have been superimposed on older ones, with erasures and overwriting, making their interpretation increasingly more complicated.

Almost all of the iconic animal figures, such as the spider and the hummingbird, were single-line drawings. This means a person could step into them at one point and exit at another without ever crossing a line, suggesting that at some point in early Nasca times, the lines evolved from simple images to pathways for processions in ceremonies. Later, potentially as a response to population growth, more people may have participated in these rituals, and the geoglyphs took on open, geometrical forms and shapes, with some trapezoid shapes stretching longer than 700 meters. “Our idea,” Reindel says, “is that they were no longer meant as images to be seen, but became stages to be walked upon, to be used for religious ceremonies.”

Those ancient ways of worship have left their traces in the ground itself. In the four years following 2003, German geophysicists measured the Earth’s magnetic field on a trapezoid near Yunama, a village close to Palpa, and on other lines nearby. Slight changes in the magnetic signal indicated that human activity compacted the sand, especially around the piles of stones located at the ends of many of the drawings.

Archaeologists have long suspected that these stone piles were altars for ceremonies. In 2000, their ideas were eventually confirmed. As Reindel dug his way through one pile near Yunama, he uncovered relics that evidently represented ritualistic offerings, along with fragments of a large seashell of the genus Spondylus, distinctive for its creamy, coral-like hues and spiky outside. The Spondylus shell was a very important religious symbol for agricultural fertility and is connected in certain activities, as prayer for relief from drought. And it’s clear, Reindel says, “In this area, water was the key issue.” Ultimately, all those offerings and prayers were ignored. By the 6th century AD, the desert grew larger, and the Nasca civilization collapsed, leaving its ancient secrets carved in its dryness.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'There have been several theories on the purpose of the Nasca geoglyphs.', a: 'TRUE', ev: 'the Nasca lines have been explained as roads, irrigation plans, images to be appreciated from primitive hot air balloons, and even', en: 'TRUE. Paragraph 1: “the Nasca lines have been explained as roads, irrigation plans, images to be appreciated from primitive hot air balloons, and even”. Several explanations are listed.', uz: 'TRUE. 1-xatbosh: Chiziqlar haqida bir nechta nazariya bo‘lgan.' },
        { q: 'Today, most people still agree with Maria Reiche on the geoglyphs.', a: 'FALSE', ev: 'her own preferred theory — that the lines represented features of an astronomical calendar — has been largely discredited', en: 'FALSE. Paragraph 2: “her own preferred theory — that the lines represented features of an astronomical calendar — has been largely discredited”. “Discredited” = no longer believed.', uz: 'FALSE. 2-xatbosh: Reyxening nazariyasi hozir rad etilgan.' },
        { q: 'The Nasca-Palpa Project is the most thorough survey of the geoglyphs carried out so far.', a: 'NOT GIVEN', ev: 'the project has mounted a systematic study of the ancient people of the region', en: 'NOT GIVEN. Paragraph 2: “the project has mounted a systematic study of the ancient people of the region”. It is not compared with other surveys.', uz: 'NOT GIVEN. 2-xatbosh: Eng to‘liq tadqiqot ekani aytilmagan.' },
        { q: 'The Nasca were the first people to produce geoglyphs in the desert of Peru.', a: 'FALSE', ev: 'date back at least 2,400 years — to the era of the earlier Paracas civilization', en: 'FALSE. Paragraph 5: “date back at least 2,400 years — to the era of the earlier Paracas civilization”. The Paracas came before the Nasca.', uz: 'FALSE. 5-xatbosh: Birinchi rasmlarni Naskadan oldingi Parakas xalqi chizgan.' },
        { q: 'The shapes of the geoglyphs had been constant throughout the Nasca period.', a: 'FALSE', ev: 'the lines evolved from simple images to pathways for processions in ceremonies', en: 'FALSE. Paragraph 6: “the lines evolved from simple images to pathways for processions in ceremonies”. They changed; they were not constant.', uz: 'FALSE. 6-xatbosh: Shakllar vaqt o‘tishi bilan o‘zgargan.' },
        { q: 'Scientific analysis backs the idea that some geoglyphs were made for walking.', a: 'TRUE', ev: 'Slight changes in the magnetic signal indicated that human activity compacted the sand', en: 'TRUE. Paragraph 7: “Slight changes in the magnetic signal indicated that human activity compacted the sand”. People walking pressed the sand down.', uz: 'TRUE. 7-xatbosh: Magnit o‘lchovlar odamlar chiziqlar ustida yurganini ko‘rsatgan.' },
        { q: 'The Spondylus shell indicates a link between the geoglyphs and the essentiality of water.', a: 'TRUE', ev: 'is connected in certain activities, as prayer for relief from drought', en: 'TRUE. Paragraph 8: “is connected in certain activities, as prayer for relief from drought”. “In this area, water was the key issue.”', uz: 'TRUE. 8-xatbosh: Chig‘anoq qurg‘oqchilikdan qutulish duosi bilan bog‘liq.' }
      ] },
    { type: 'notes', p: 1, title: 'The Nasca people', limit: 1, lines: ['- grew from a previous culture known as the Paracas', '- lived in settlements in the valleys in close vicinity to the Andes mountains', '- grew food crops and cotton', '- created {{}} with multiple colors by using a wash of clay and pigments', '- moved their settlements following changes in annual {{}}', '- built a network of {{}} to gain access to underground water', '- had a ‘green lifestyle’, for example, used {{}} as construction materials', '- made drawings on the ground by removing {{}} to reveal lighter colored {{}} below'],
      items: [
        { a: 'pottery', ev: 'Renowned for their distinctive pottery, they invented a new technique of mixing natural mineral pigments in a thin wash of clay', en: 'pottery. Paragraph 3: “Renowned for their distinctive pottery, they invented a new technique of mixing natural mineral pigments in a thin wash of clay”. The pigments gave the pots their colours.', uz: 'pottery. 3-xatbosh: Ular rang-barang kulolchilik buyumlari (pottery) yasagan.' },
        { a: 'rainfall', ev: 'The Nasca settlements moved east or west as local annual patterns of rainfall alternated', en: 'rainfall. Paragraph 4: “The Nasca settlements moved east or west as local annual patterns of rainfall alternated”. “Alternated” = changed.', uz: 'rainfall. 4-xatbosh: Yog‘ingarchilik (rainfall) o‘zgarishiga qarab ko‘chib yurishgan.' },
        { a: 'wells', ev: 'An ingenious system of wells, tapping into the sloping water table', en: 'wells. Paragraph 4: “An ingenious system of wells, tapping into the sloping water table”. “System” = network.', uz: 'wells. 4-xatbosh: Yer osti suviga quduqlar (wells) orqali yetishgan.' },
        { a: 'rubbish', ev: 'they even recycled their rubbish to use it as a building substance', en: 'rubbish. Paragraph 4: “they even recycled their rubbish to use it as a building substance”. “Building substance” = construction material.', uz: 'rubbish. 4-xatbosh: Chiqindidan (rubbish) qurilish materiali sifatida foydalanishgan.' },
        { a: 'stones', ev: 'by merely clearing away a layer of stones cluttering the ground', en: 'stones. Paragraph 5: “by merely clearing away a layer of stones cluttering the ground”. “Clearing away” = removing.', uz: 'stones. 5-xatbosh: Yer ustidagi toshlar (stones) olib tashlangan.' },
        { a: 'sand', ev: 'exposing the paler sand below', en: 'sand. Paragraph 5: “exposing the paler sand below”. “Paler” = lighter colored.', uz: 'sand. 5-xatbosh: Ostidagi och rangli qum (sand) ko‘ringan.' }
      ] }
  ],
  vocab: `
depict (v) | to show in a picture | tasvirlamoq
bizarrely (adv) | in a very strange way | g‘alati tarzda
discredit {discredited} (v) | to make people stop believing something | obro‘sizlantirmoq
renowned {Renowned} (adj) | famous | mashhur
alternate {alternated} (v) | to change by turns | almashinmoq
ingenious (adj) | very clever | ustalik bilan o‘ylangan
adversity (n) | a difficult situation | qiyinchilik
parched (adj) | very dry | qaqragan
clutter {cluttering} (v) | to cover in an untidy way | tartibsiz to‘ldirmoq
superimpose {superimposed} (v) | to put on top of something | ustiga qo‘ymoq
procession {processions} (n) | a line of people walking in a ceremony | tantanali yurish
compact {compacted} (v) | to press together firmly | zichlamoq
altar {altars} (n) | a table for religious ceremonies | mehrob, qurbongoh
relic {relics} (n) | an old object from the past | yodgorlik
fertility (n) | the ability to produce good crops | unumdorlik
`
};
