'use strict';
/* Fishbourne Roman Palace — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'fishbourne-roman-palace',
  title: 'Fishbourne Roman Palace',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
Fishbourne Roman Palace is in the village of Fishbourne in West Sussex, England. This large palace was built in the 1st century AD, around thirty years after the Roman conquest of Britain, on the site of Roman army grain stores which had been established after the invasion, in the reign of the Roman Emperor Claudius in 43 AD. The rectangular palace was built around formal gardens, the northern half of which have been reconstructed. There were extensive alterations in the 2nd and 3rd centuries AD, with many of the original black and white mosaic floors being overlaid with more sophisticated coloured ones, including a perfectly preserved mosaic of a dolphin in the north wing. More alterations were in progress when the palace burnt down in around 270AD, after which it was abandoned.

Local people had long believed that a Roman palace once existed in the area. However, it was not until 1960 that the archaeologist Barry Cunliffe, of Oxford University, first systematically excavated the site, after workmen had accidentally uncovered a wall while they were laying a water main. The Roman villa excavated by Cunliffe's team was so grand that it became known as Fishbourne Roman Palace, and a museum was erected to preserve some of the remains. This is administered by the Sussex Archaeological Society.

In its day, the completed palace would have comprised four large wings with colonnaded fronts. The north and east wings consisted of suites of private rooms built around courtyards, with a monumental entrance in the middle of the east wing. In the north-east corner there was an assembly hall. The west wing contained state rooms, a large ceremonial reception room, and a gallery. The south wing contained the owner's private apartments. The palace included as many as 50 mosaic floors, under-floor central heating and a bathhouse. In size, Fishbourne Palace would have been approximately equivalent to some of the great Roman palaces of Italy, and was by far the largest known Roman residence north of the European Alps, at about 500 feet (150m) square. A team of volunteers and professional archaeologists are involved in an ongoing archaeological excavation on the site of nearby, possibly military, buildings.

The first buildings to be erected on the site were constructed in the early part of the conquest in 43 AD. Later, two timber buildings were constructed, one with clay and mortar floors and plaster walls, which appears to have been a house of some comfort. These buildings were demolished in the 60s AD and replaced by a substantial stone house, which included colonnades, and a bath suite. It has been suggested that the palace itself, incorporating the previous house in its south-east corner, was constructed around 73-75 AD. However, Dr Miles Russell, of Bournemouth University, reinterpreted the ground plan and the collection of objects found and has suggested that, given the extremely close parallels with the imperial palace of Domitian in Rome, its construction may more plausibly date to after 92 AD.

With regard to who lived in Fishbourne Palace, there are a number of theories; for example, one proposed by Professor Cunliffe is that, in its early phase, the palace was the residence of Tiberius Claudius Cogidubnus, a local chieftain who supported the Romans, and who may have been installed as king of a number of territories following the first stage of the conquest. Cogidubnus is known from a reference to his loyalty in Agricola, a work by the Roman writer Tacitus, and from an inscription commemorating a temple dedicated to the gods Neptune and Minerva found in the nearby city of Chichester. Another theory is that it was built for Sallustius Lucullus, a Roman governor of Britain of the late 1st century, who may have been the son of the British prince Adminius. Two inscriptions recording the presence of Lucullus have been found in Chichester, and if the redating by Miles Russell is correct and the palace was designed for Lucullus, then it may have only been in use for a few years, as the Roman historian Suetonius records that Lucullus was executed by the Emperor Domitian in or shortly after 93 AD.

Additional theories suggest that either Verica, a British king of the Roman Empire in the years preceding the Claudian invasion, was owner of the palace, or Tiberius Claudius Catuarus, following the recent discovery of a gold ring belonging to him. The palace outlasted the original owner, whoever he was, and was extensively re-planned early in the 2nd century AD, and subdivided into a series of lesser apartments. Further redevelopment was begun in the late 3rd century AD, but these alterations were incomplete when the north wing was destroyed in a fire in around 270 AD. The damage was too great to repair, and the palace was abandoned and later dismantled.

A modern museum had been built by the Sussex Archaeological Society, incorporating most of the visible remains, including one wing of the palace. The gardens have been re-planted using authentic plants from the Roman period.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Fishbourne Palace was the first structure to be built on its site.', a: 'FALSE', ev: 'on the site of Roman army grain stores which had been established after the invasion', en: 'FALSE. Paragraph 1: “on the site of Roman army grain stores which had been established after the invasion”.', uz: 'FALSE. Paragraph 1: saroy Rim armiyasining don omborlari «o‘rnida» qurilgan — demak, birinchi emas.' },
        { q: 'Fishbourne Palace was renovated more than once.', a: 'TRUE', ev: 'There were extensive alterations in the 2nd and 3rd centuries AD', en: 'TRUE. Paragraph 1: “There were extensive alterations in the 2nd and 3rd centuries AD”.', uz: 'TRUE. Paragraph 1: 2- va 3-asrlarda «katta o‘zgarishlar» qilingan — bir martadan ko‘p.' },
        { q: 'Fishbourne Palace was large in comparison with Roman palaces in Italy.', a: 'TRUE', ev: 'Fishbourne Palace would have been approximately equivalent to some of the great Roman palaces of Italy', en: 'TRUE. Paragraph 3: “Fishbourne Palace would have been approximately equivalent to some of the great Roman palaces of Italy”.', uz: 'TRUE. Paragraph 3: o‘lchami Italiyadagi buyuk saroylarga «teng» bo‘lgan.' },
        { q: 'Research is continuing in the area close to Fishbourne Palace.', a: 'TRUE', ev: 'are involved in an ongoing archaeological excavation on the site of nearby, possibly military, buildings', en: 'TRUE. Paragraph 3: “are involved in an ongoing archaeological excavation on the site of nearby, possibly military, buildings”.', uz: 'TRUE. Paragraph 3: yaqin atrofda «davom etayotgan» qazishmalar bor.' },
        { q: 'Researchers agree on the identity of the person for whom Fishbourne Palace was constructed.', a: 'FALSE', ev: 'With regard to who lived in Fishbourne Palace, there are a number of theories', en: 'FALSE. Paragraph 5: “With regard to who lived in Fishbourne Palace, there are a number of theories”.', uz: 'FALSE. Paragraph 5: kim yashagani haqida «bir nechta nazariya» bor — kelishuv yo‘q.' },
        { q: 'Fishbourne Palace was burnt down by local people.', a: 'NOT GIVEN', ev: 'the north wing was destroyed in a fire in around 270 AD', en: 'NOT GIVEN. Paragraph 6: “the north wing was destroyed in a fire in around 270 AD” — the cause of the fire is not given.', uz: 'NOT GIVEN. Paragraph 6: yong‘in bo‘lgani aytiladi, ammo uni «mahalliy aholi» qilgani aytilmagan.' }
      ] },
    { type: 'notes', p: 1, title: 'Fishbourne Roman Palace', limit: '2n', lines: [
        '## Construction',
        '- The first buildings on the site contained food for the {{}}',
        '- The palace building surrounded {{}}',
        '- In the 2nd and 3rd centuries colour was added to the {{}} of the palace',
        '## Discovery',
        '- The first part of the palace to be found was part of a {{}}',
        '## Possible residents',
        '- Sallustius Lucullus – he may have lived there until approximately {{}} AD',
        '- Catuarus – his {{}} was found there',
        '## Today',
        '- A {{}} has been built on the site to help protect it'
      ],
      items: [
        { a: 'Roman army', ev: 'on the site of Roman army grain stores', en: 'Roman army. Paragraph 1: “on the site of Roman army grain stores”.', uz: 'Roman army. Paragraph 1: birinchi binolar «Rim armiyasi» uchun don omborlari edi.' },
        { a: 'gardens|formal gardens', ev: 'The rectangular palace was built around formal gardens', en: 'gardens. Paragraph 1: “The rectangular palace was built around formal gardens”.', uz: 'gardens. Paragraph 1: saroy «bog‘lar» atrofida qurilgan.' },
        { a: 'floors|mosaic floors', ev: 'many of the original black and white mosaic floors being overlaid with more sophisticated coloured ones', en: 'floors. Paragraph 1: “many of the original black and white mosaic floors being overlaid with more sophisticated coloured ones”.', uz: 'floors. Paragraph 1: oq-qora mozaik «pollar» rangli pollar bilan qoplangan.' },
        { a: 'wall', ev: 'after workmen had accidentally uncovered a wall while they were laying a water main', en: 'wall. Paragraph 2: “after workmen had accidentally uncovered a wall while they were laying a water main”.', uz: 'wall. Paragraph 2: ishchilar tasodifan «devor»ni topib olishgan.' },
        { a: '93', ev: 'Lucullus was executed by the Emperor Domitian in or shortly after 93 AD', en: '93. Paragraph 5: “Lucullus was executed by the Emperor Domitian in or shortly after 93 AD”.', uz: '93. Paragraph 5: Lucullus milodiy «93»-yilda yoki undan keyin qatl etilgan.' },
        { a: 'gold ring', ev: 'following the recent discovery of a gold ring belonging to him', en: 'gold ring. Paragraph 6: “following the recent discovery of a gold ring belonging to him”.', uz: 'gold ring. Paragraph 6: Catuarus’ga tegishli «oltin uzuk» topilgan.' },
        { a: 'museum|modern museum', ev: 'A modern museum had been built by the Sussex Archaeological Society, incorporating most of the visible remains', en: 'museum. Paragraph 7: “A modern museum had been built by the Sussex Archaeological Society, incorporating most of the visible remains”.', uz: 'museum. Paragraph 7: qoldiqlarni saqlash uchun zamonaviy «muzey» qurilgan.' }
      ] }
  ]
};
