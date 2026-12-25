'use strict';
/* Book Review: Architecture in the United States by Dell Upton — Reading Passage 3, 14 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'architecture-in-the-united-states',
  title: 'Book Review: Architecture in the United States by Dell Upton',
  passageLabel: 'Passage 3',
  plan: 'max',
  cardTypes: ['Summary Completion', 'Yes No Not Given', 'Multiple Choice'],
  lettered: true,
  text: `
A As its title suggests, Architecture in the United States is an ambitious work, and there are few scholars as qualified to undertake such a project as Dell Upton, a distinguished scholar of American architectural history who, having a background in American studies, is as knowledgeable in vernacular architecture as high style. The book is structured into five themes: Community, Nature, Technology, Money, and Art. The usefulness of this technique becomes apparent as one progresses through the book and realizes that Upton discusses not only houses and farm and commercial buildings but also landscape architecture, gardens, bridges, public sculpture, and whole cities. His thematic structure is also well coordinated with his intention to examine architecture not primarily as a form of art but as an integral part of social and economic history.

B The first chapter, ‘An American Icon,’ is devoted to the house. Upton’s discussion of this elemental unit of architecture and its importance to the primary social structure of the family is an effective introduction to the broad topic of architecture in relationship to society. While much of the chapter focuses on examples of elite houses, in particular Thomas Jefferson’s Monticello, Upton incorporates much essential information about folk houses into his interpretations. This chapter, like the succeeding four, follows a loose chronological orientation in its analysis of several examples of homes from the seventeenth to twentieth centuries, while integrating discussion of form and style with social and economic processes.

C The subsequent chapters expand the scope. ‘Community’ explores how architectural forms – from New England meeting houses to suburban subdivisions – reflect and shape social organization and collective identity. ‘Nature’ examines the complex relationship between the built environment and the natural world, tracing attitudes from colonial land use to the modern environmental movement. ‘Technology’ details how innovations in materials and construction methods, from balloon framing to steel skeletons, enabled new architectural possibilities and reflected broader industrial changes. ‘Money’ analyzes architecture as a product of economic forces, discussing everything from slave-built plantations to speculative real estate development and corporate skyscrapers.

D Upton’s great strength is his ability to weave together diverse elements into a coherent narrative. He avoids the traditional, style-centric survey that often prioritizes famous architects and landmark buildings. Instead, he presents a more democratic view of the American built environment, giving equal weight to the ordinary and the extraordinary. A farmhouse, a highway, a shopping mall, and a national monument are all treated as significant texts that reveal cultural values, power dynamics, and historical change. This approach makes the book particularly valuable for students and general readers seeking to understand how the spaces Americans have created and inhabited tell the story of the nation itself.

E Some critics might argue that the thematic organization sacrifices a clear linear timeline, making it occasionally challenging to trace precise historical developments. However, Upton’s method ultimately provides a richer, more interconnected understanding of architectural history. Architecture in the United States succeeds not as a mere catalog of buildings, but as a compelling analysis of how architecture functions within American life. It is an essential volume for anyone interested in the intersection of design, history, and culture.
`,
  groups: [
    { type: 'summary', p: 3, title: 'Book Review: Architecture in the United States', limit: 2, prose: 'Dell Upton’s book is ambitious and structured around five {{}}: Community, Nature, Technology, Money, and Art. His approach examines architecture as part of {{}} and economic history, rather than just as art. The first chapter focuses on the {{}} as a key architectural and social unit, using examples from elite to {{}} houses. Upton’s strength is weaving diverse elements into a coherent narrative, offering a {{}} view of the American built environment that values both ordinary and extraordinary structures.',
      items: [
        { a: 'themes', ev: 'The book is structured into five themes: Community, Nature, Technology, Money, and Art', en: 'themes. Section A: “The book is structured into five themes: Community, Nature, Technology, Money, and Art”. The five names that follow the gap are quoted straight from that sentence, so the missing word is themes.', uz: 'themes. A bo’limi: «Kitob beshta mavzu atrofida tuzilgan: Community, Nature, Technology, Money va Art». Bo’shliqdan keyin kelgan beshta nom o’sha gapdan olingan.' },
        { a: 'social', ev: 'as an integral part of social and economic history', en: 'social. Section A: Upton examines architecture “not primarily as a form of art but as an integral part of social and economic history”. The summary already supplies and economic history, so only social goes in the gap.', uz: 'social. A bo’limi: Upton me’morchilikni «san’at sifatida emas, balki ijtimoiy va iqtisodiy tarixning ajralmas qismi sifatida» o’rganadi. Xulosada «and economic history» bor, demak faqat social kerak.' },
        { a: 'house|the house', ev: 'is devoted to the house', en: 'house. Section B: “The first chapter, ‘An American Icon,’ is devoted to the house”, which Upton calls “this elemental unit of architecture”.', uz: 'house. B bo’limi: «Birinchi bob … uyga bag’ishlangan» — u buni me’morchilikning asosiy birligi deb ataydi.' },
        { a: 'folk|folk houses', ev: 'Upton incorporates much essential information about folk houses into his interpretations', en: 'folk. Section B: much of the chapter is on elite houses, but “Upton incorporates much essential information about folk houses into his interpretations” — elite at one end, folk at the other.', uz: 'folk. B bo’limi: bobning katta qismi elita uylari haqida, lekin «Upton xalq uylari haqidagi muhim ma’lumotlarni ham kiritadi».' },
        { a: 'democratic', ev: 'he presents a more democratic view of the American built environment', en: 'democratic. Section D: “he presents a more democratic view of the American built environment, giving equal weight to the ordinary and the extraordinary”.', uz: 'democratic. D bo’limi: «u Amerika qurilgan muhitiga demokratikroq qarashni taqdim etadi».' }
      ] },
    { type: 'ynng', p: 3,
      items: [
        { q: 'Dell Upton has a professional background solely in architectural design.', a: 'NO', ev: 'having a background in American studies, is as knowledgeable in vernacular architecture as high style', en: 'NO. Section A says the opposite: Upton has “a background in American studies” and is “as knowledgeable in vernacular architecture as high style”. Solely in architectural design contradicts that.', uz: 'NO. A bo’limi aksini aytadi: Uptonning «American studies bo’yicha ma’lumoti bor» va u «xalq me’morchiligini ham yuksak uslubni ham biladi».' },
        { q: 'The book discusses a wide variety of structures beyond just buildings.', a: 'YES', ev: 'Upton discusses not only houses and farm and commercial buildings but also landscape architecture, gardens, bridges, public sculpture, and whole cities', en: 'YES. Section A: “Upton discusses not only houses and farm and commercial buildings but also landscape architecture, gardens, bridges, public sculpture, and whole cities” — well beyond buildings.', uz: 'YES. A bo’limi: Upton «uylar, ferma va tijorat binolaridan tashqari landshaft me’morchiligi, bog’lar, ko’priklar, haykallar va butun shaharlarni» muhokama qiladi.' },
        { q: 'The chapter ‘An American Icon’ only analyzes houses from the 20th century.', a: 'NO', ev: 'follows a loose chronological orientation in its analysis of several examples of homes from the seventeenth to twentieth centuries', en: 'NO. Section B: the chapter analyses homes “from the seventeenth to twentieth centuries”, so only the 20th century is contradicted.', uz: 'NO. B bo’limi: bob uylarni «XVII asrdan XX asrgacha» tahlil qiladi, demak «faqat XX asr» noto’g’ri.' },
        { q: 'Some critics believe the book’s thematic structure makes the historical timeline less clear.', a: 'YES', ev: 'the thematic organization sacrifices a clear linear timeline', en: 'YES. Section E opens with exactly that objection: “Some critics might argue that the thematic organization sacrifices a clear linear timeline”.', uz: 'YES. E bo’limi aynan shu e’tiroz bilan boshlanadi: «ba’zi tanqidchilar mavzuviy tuzilish aniq chiziqli vaqt chizig’ini yo’qotadi deb aytishi mumkin».' }
      ] },
    { type: 'mcq', p: 3,
      items: [
        { q: 'What is the main purpose of the book’s thematic structure, according to the reviewer?', opts: [
          'to list famous architects in chronological order',
          'to examine architecture’s role in social and economic history',
          'to focus only on high-style, artistic buildings',
          'to provide a technical manual on construction'
        ], a: 'B', ev: 'His thematic structure is also well coordinated with his intention', en: 'B. Section A: “His thematic structure is also well coordinated with his intention to examine architecture not primarily as a form of art but as an integral part of social and economic history”. A and C are what the book avoids; D is never mentioned.', uz: 'B. A bo’limi: mavzuviy tuzilish uning «me’morchilikni ijtimoiy va iqtisodiy tarixning qismi sifatida o’rganish» niyatiga mos keladi.' },
        { q: 'The reviewer states that Upton’s discussion of Thomas Jefferson’s Monticello is an example of', opts: ['a folk house.', 'an elite house.', 'a commercial building.', 'a work of landscape architecture.'], a: 'B', ev: 'While much of the chapter focuses on examples of elite houses, in particular Thomas Jefferson’s Monticello', en: 'B. Section B: “While much of the chapter focuses on examples of elite houses, in particular Thomas Jefferson’s Monticello” — Monticello is the example of an elite house, and folk houses are the contrast, not this one.', uz: 'B. B bo’limi: «bobning katta qismi elita uylariga, xususan Jeffersonning Montichellosiga qaratilgan».' },
        { q: 'According to the review, what does Upton treat as ‘significant texts’?', opts: [
          'only national monuments and famous buildings',
          'all aspects of the American built environment, from farmhouses to highways',
          'exclusively buildings designed by renowned architects',
          'written documents about architectural theory'
        ], a: 'B', ev: 'are all treated as significant texts that reveal cultural values, power dynamics, and historical change', en: 'B. Section D: “A farmhouse, a highway, a shopping mall, and a national monument are all treated as significant texts” — the whole built environment, ordinary and extraordinary alike.', uz: 'B. D bo’limi: «Ferma uyi, avtomagistral, savdo markazi va milliy yodgorlik — barchasi muhim matn sifatida qaraladi».' },
        { q: 'What potential weakness of the book’s structure does the reviewer acknowledge?', opts: [
          'It is too expensive for general readers.',
          'It overlooks the importance of technology.',
          'It may obscure a clear chronological progression.',
          'It ignores economic factors completely.'
        ], a: 'C', ev: 'making it occasionally challenging to trace precise historical developments', en: 'C. Section E: the thematic order can make it “occasionally challenging to trace precise historical developments” — the chronology is obscured. Price, technology and economics are not raised as faults.', uz: 'C. E bo’limi: mavzuviy tartib «aniq tarixiy rivojlanishni kuzatishni qiyinlashtiradi».' },
        { q: 'Who would find this book particularly valuable, according to the final paragraph?', opts: [
          'only professional architects',
          'critics of American culture',
          'students and general readers interested in architecture’s cultural role',
          'people looking for a simple timeline of architectural styles'
        ], a: 'C', ev: 'This approach makes the book particularly valuable for students and general readers', en: 'C. Section D: “This approach makes the book particularly valuable for students and general readers seeking to understand how the spaces Americans have created and inhabited tell the story of the nation itself”.', uz: 'C. D bo’limi: kitob «talabalar va oddiy o’quvchilar uchun ayniqsa qimmatli».' }
      ] }
  ]
};
