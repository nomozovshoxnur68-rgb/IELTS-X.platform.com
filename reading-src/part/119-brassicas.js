'use strict';
/* Brassicas — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'brassicas',
  title: 'Brassicas',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Table Completion'],
  text: `
The group of plants known as Brassicas comprises a wide range of common vegetables including cabbages, kale, broccoli, cauliflower, kohlrabi, Brussels sprouts, horseradish, rocket and mustard. Some are so familiar that they have come to be seen as rather boring vegetables. But the Brassicas provide much more than the greens on our plates, and have played their part in plant-breeding, medicine and warfare.

The diversity of Brassicas we see today is the result of selective breeding at different times by different cultures, but they are all ultimately descended from one type of wild cabbage. The ease with which wild cabbage can be adapted by selective breeding was demonstrated in 1860, when researchers at Cirencester Agricultural College in the UK used simple selection experiments to produce broccoli and other cabbage-like species from wild cabbages found on the English coast. Variations in leaf form produced the tightly packed heads of today’s cabbages and also other species with loose heads, while the development through selective breeding of various flower formations resulted in cauliflowers and broccolis.

When the British naturalist Charles Darwin came to investigate crop origins in the mid-nineteenth century, he complained that botanists had generally neglected cultivated varieties. The leafy parts of plants tend to be poorly preserved in archaeological remains, but in the course of the past hundred years or so, developments in areas as diverse as physics, genetics and computing have all contributed data to the search for the origins of Brassicas.

Kales, with their dark green, loose leaves, are the most ancient Brassica species. They were among the first to have been cultivated in the eastern Mediterranean and Asia Minor, where they are thought to have originated. However, early Brassica domestication also appears to have extended into the southern parts of China, to provide the origin of Chinese kale and the multitude of oriental variations. However, kales are not well suited to the continental climates of northern Europe, where headed cabbages, in which the leaves are tightly packed together in the form of a ball, were found to be better at tolerating cold conditions. Headed cabbages were apparently unknown in the ancient world, and since no accurate descriptions have survived, it is difficult to be sure whether or not they were known in the fourteenth and fifteenth centuries. But in 1536, the Frenchman Jean Ruel wrote about a species that was clearly a headed cabbage, and its western migration started soon after, when the French navigator Jacques Cartier introduced it to Canada in 1541. By the mid-seventeenth century, headed cabbage was being cultivated in the English colonies of North America.

Kohlrabi and Brussels sprouts are much more recent cultivated forms. Kohlrabi, which is distinguished from other forms of Brassica by the greater width of its stem, was known in late-fifteenth-century northern Europe, and was first described by the Italian botanist Pierandrea Mattioli. By the end of the sixteenth century, it was being cultivated from the Iberian Peninsula in the west, Libya in the south and across the eastern Mediterranean, but it was not found extensively in England until the late nineteenth century. Broccoli has become extremely popular in recent years; today the Calabrese type, with its large green head, is the type of broccoli most frequently consumed by westerners. Brussels sprouts, where the part of the plant consumed is the large lateral buds on the plant stems, only became widely known during the twentieth century.

Many people are surprised to find that the diverse Brassica genus includes such uncabbage-like members as turnip, horseradish, rocket and mustard. This last is a clue to their common ancestry: it is the chemicals in mustard oils, which were evolved to protect the Brassicas from attack by insects, that give them their distinctive smell and taste.

One last member of this varied genus remains: oilseed rape. A crop in Europe since medieval times, oilseed rape emerged as a twentieth-century global industrial commodity for oil and fodder, and fields of rape, with its bright yellow flowers, are now common in Europe. In the early 1960s, global oilseed rape production was just under 4 million tonnes; by 2012 this had risen to approximately 65 million tonnes. Furthermore, oilseed rape has become important in research being carried out on plant breeding.

Through generations of selection, we have changed almost every part of wild cabbages to meet our varying needs. The fact that cabbage can be developed in this way means that it is likely to remain an important food source as climates change and new means of producing food must be found.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Every kind of Brassica now available has been developed from the same wild cabbage species.', a: 'TRUE', ev: 'they are all ultimately descended from one type of wild cabbage', en: 'TRUE. Paragraph 2: “they are all ultimately descended from one type of wild cabbage”.', uz: 'TRUE. 2 xatbosh: barcha Brassica turlari «oxir-oqibat bitta yovvoyi karam turidan» kelib chiqqan.' },
        { q: 'Today’s cabbages have larger leaves than those grown in the past.', a: 'NOT GIVEN', ev: 'Variations in leaf form produced the tightly packed heads of today’s cabbages', en: 'NOT GIVEN. Paragraph 2: “Variations in leaf form produced the tightly packed heads of today’s cabbages” — leaf size today vs. the past is never compared.', uz: 'NOT GIVEN. 2 xatbosh: barg shakli haqida gap bor, lekin bugungi karam barglari kattaroqmi — aytilmagan.' },
        { q: 'The flower formations of cauliflowers and broccolis were originally produced by selective breeding.', a: 'TRUE', ev: 'the development through selective breeding of various flower formations resulted in cauliflowers and broccolis', en: 'TRUE. Paragraph 2: “the development through selective breeding of various flower formations resulted in cauliflowers and broccolis”.', uz: 'TRUE. 2 xatbosh: turli gul shakllarini «tanlab ko‘paytirish» gulkaram va brokkolini yuzaga keltirgan.' },
        { q: 'Charles Darwin felt that botanists should pay less attention to cultivated plants and more to wild plants.', a: 'FALSE', ev: 'he complained that botanists had generally neglected cultivated varieties', en: 'FALSE. Paragraph 3: “he complained that botanists had generally neglected cultivated varieties” — he wanted more attention on cultivated plants, not less.', uz: 'FALSE. 3 xatbosh: Darvin botaniklar «madaniy navlarni e’tiborsiz qoldirgan»idan shikoyat qilgan — ya’ni ko‘proq e’tibor kerak, kamroq emas.' },
        { q: 'Over the last century, knowledge about the history of Brassicas has come from a number of different sources.', a: 'TRUE', ev: 'developments in areas as diverse as physics, genetics and computing have all contributed data to the search for the origins of Brassicas', en: 'TRUE. Paragraph 3: “developments in areas as diverse as physics, genetics and computing have all contributed data to the search for the origins of Brassicas”.', uz: 'TRUE. 3 xatbosh: fizika, genetika va kompyuter kabi «turli sohalar» ma’lumot bergan.' }
      ] },
    { type: 'table', p: 1, title: 'Different species of Brassica', limit: 1, headers: ['Species of Brassica', 'Description and features', 'History and use'], rows: [
        ['kales', 'have dark green loose leaves', '• one of the earliest species of Brassica to be {{}}\n• originated in the Mediterranean and Asia Minor'],
        [
          'headed cabbages',
          'have tightly packed leaves which are not harmed by cold weather',
          '• there are no correct {{}} of the cabbage from before 1536\n• they were introduced to North America from France in 1541'
        ],
        ['kohlrabi', 'has a thick {{}}', '• originated in northern Europe and spread around the Mediterranean'],
        ['Calabrese broccoli', 'has a large green head', '• has become the most popular variety among {{}}'],
        ['Brussels sprouts', 'consist of the {{}} of the plant', '• only became widely known in the 20th century'],
        ['mustard', 'contains oils which defend it against {{}}', ''],
        [
          'oilseed rape',
          'has bright yellow flowers',
          '• {{}} has recently increased\n• used as a source of oil and to feed animals\n• also used for {{}} on plant breeding'
        ]
      ],
      items: [
        { a: 'cultivated', ev: 'They were among the first to have been cultivated in the eastern Mediterranean and Asia Minor', en: 'cultivated. Paragraph 4: “They were among the first to have been cultivated in the eastern Mediterranean and Asia Minor”.', uz: 'cultivated. 4 xatbosh: kale «birinchi bo‘lib yetishtirilgan» turlardan.' },
        { a: 'descriptions', ev: 'since no accurate descriptions have survived', en: 'descriptions. Paragraph 5: “since no accurate descriptions have survived”.', uz: 'descriptions. 5 xatbosh: «aniq tavsiflar» saqlanib qolmagan.' },
        { a: 'stem', ev: 'which is distinguished from other forms of Brassica by the greater width of its stem', en: 'stem. Paragraph 6: “which is distinguished from other forms of Brassica by the greater width of its stem”.', uz: 'stem. 6 xatbosh: kolrabi «poyasining kengroqligi» bilan ajralib turadi.' },
        { a: 'westerners', ev: 'is the type of broccoli most frequently consumed by westerners', en: 'westerners. Paragraph 6: “is the type of broccoli most frequently consumed by westerners”.', uz: 'westerners. 6 xatbosh: Calabrese — «g‘arbliklar eng ko‘p iste’mol qiladigan» brokkoli turi.' },
        { a: 'buds', ev: 'the part of the plant consumed is the large lateral buds on the plant stems', en: 'buds. Paragraph 6: “the part of the plant consumed is the large lateral buds on the plant stems”.', uz: 'buds. 6 xatbosh: Bryussel karamining yeyiladigan qismi — poyadagi yirik yon «kurtaklar».' },
        { a: 'insects', ev: 'which were evolved to protect the Brassicas from attack by insects', en: 'insects. Paragraph 7: “which were evolved to protect the Brassicas from attack by insects”.', uz: 'insects. 7 xatbosh: xantal yog‘lari Brassicalarni «hasharotlar hujumidan» himoya qiladi.' },
        { a: 'production', ev: 'global oilseed rape production was just under 4 million tonnes; by 2012 this had risen to approximately 65 million tonnes', en: 'production. Paragraph 8: “global oilseed rape production was just under 4 million tonnes; by 2012 this had risen to approximately 65 million tonnes”.', uz: 'production. 8 xatbosh: raps «ishlab chiqarish»i 4 mln tonnadan 65 mln tonnaga oshgan.' },
        { a: 'research', ev: 'oilseed rape has become important in research being carried out on plant breeding', en: 'research. Paragraph 8: “oilseed rape has become important in research being carried out on plant breeding”.', uz: 'research. 8 xatbosh: raps o‘simlik seleksiyasi bo‘yicha «tadqiqotlarda» muhim.' }
      ] }
  ]
};
