'use strict';
/* The Contradictions of Tourism — Reading Passage 3, 14 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-contradictions-of-tourism',
  title: 'The Contradictions of Tourism',
  passageLabel: 'Passage 3',
  plan: 'ultra',
  cardTypes: ['Summary Completion', 'Multiple Choice', 'True False Not Given'],
  text: `
Tourism may bring benefits to a society but its effects are not always straightforward. International tourism presents itself as straightforward, passive and benign, yet it is complex, interesting and important, full of contradictions and depths. It has enormous growth potential; almost every country desires an expansion in this sector. Yet whether and how to grow is not nearly as straightforward as one might hope.

Tourism can provide the ideal export for developing countries, which can capitalize on their unique cultures and natural environments. However, to do this they need to have features such as airports, hotels, sanitation facilities, roads and medical facilities. A government can build these itself, using revenue from local taxes or getting finance from foreign lenders. Alternatively, the government may attract foreign investment, allowing others to pay for the building, thus relieving itself of providing capital but forgoing profits. Tourism is, however, a risky investment. It can gradually decline as a resort becomes seen as outdated, or it can be destroyed overnight by a single hurricane, or a political emergency. Even when successful, countries and localities are faced with a dilemma: keep it within limits, or extend its benefits but also deepen dependence on a single, fickle industry.

By definition, tourists travel to see and knowingly to encounter the different, the original, the authentic. In this increasingly global world, what they want is regional and unique. But only through artifice can the tourist demand for authenticity be met. An event such as a festival or ceremony needs to be brought to their attention and its importance and unique nature elaborated to them. Natural sites, too, need to be presented if they are to be regarded as noteworthy; gates, permits, and notices are required to set them apart from the mundane. Complicated framing and staging allows tourists to recognize, by sight, ‘the actual thing’.

Tourism places a premium on the parts of a culture that are visible, such as handicrafts and costume, and disregards those that are not, like the rules governing seating on a bus, attitudes to the elderly, or appropriate ways of addressing family members; in this way, tourism favors what can be commodified. Yet commodities can be produced most efficiently using industrial machinery to take advantage of economies of scale, an option closed to village artisans. This alienates the producers from what is being produced, and means the product no longer has any personal meaning to them.

In addition, cultural idiosyncrasies and natural spectacles change over time. Tourists can’t be attracted, however, to an unstable and ambiguous culture, or to a natural site that is in the process of transforming itself. As a consequence, efforts are made to fix and standardize: folk dances, tortilla-making, peace pipes, bird habitats and the course of the Amazon have all been bound and defined. Had they not been fixed, however, they would not be accessible.

Tourism also promotes an external orientation. Like other exports, the ‘tourism experience’ is produced by local people, and consumed by foreigners. To obtain loans and ultimately create revenue, a government (of whatever size) has to please outside investors and potential travelers. In these ways, tourism can result in a political system becoming more authoritarian and giving less consideration to the needs of individuals within the country.

In recent years, with increased awareness of some of these dangers, the phenomenon of ecotourism has developed. This has been seen as a way to prevent and reverse the environmental degradation resulting from tourism as well as from general human activity. Ecotourists distance themselves from mainstream hotel tourists, and also from adventure tourists like those who have, for example, left rubbish at the base of Mount Everest in Nepal. They want to do things like sleep in tents on platforms in tropical rainforests, swim among the fish on coral reefs, or walk over a tree canopy on a net bridge. They value the ecosystem as it is and are willing to pay for its preservation. In this way, they create an incentive for local people to refrain from using natural resources for short-term gain.

However, what is fortunate for the birds is not always so fortunate for the local people. In order to be environmentally sustainable, ecotourists have to be few in number. The economies of scale that allow tourism to be profitable cannot operate in a small bush camp. Camping doesn’t generate much revenue. Ecotourism proves that tourism does not have to be in conflict with environmental preservation. Unfortunately, it also proves that the realm in which the environment and the economy can be mutually supporting is tiny.

Furthermore, Westerners’ interest in biodiversity often means that the tourist wants to listen to a parrot, not a local elder, and that dollars bypass beggars on their way to support trees. Thus ecotourists’ environmental awareness can stand in contrast to their indifference to the local human community. Tourism always contains a message: this is what we value, this is what we don’t.
`,
  groups: [
    { type: 'wordbank', p: 3, title: 'Tourism – an ideal export?', bank: ['accommodation', 'investment', 'feedback', 'perceptions', 'profit', 'expansion', 'loans', 'industry', 'infrastructure', 'labour'], prose: 'A developing country needs money to build things like roads, which provide the necessary {{}} for tourism. The country can use taxes from residents or {{}} from other countries to provide capital. Or, money can be found by using {{}} from abroad, which means the country will not receive any financial gain from what is built. Tourism may be affected by natural disasters, political events and people’s {{}} of how modern the resort is. Even if the development of tourism is successful, a country has to decide whether the industry’s {{}} is desirable.',
      items: [
        { a: 'I', ev: 'airports, hotels, sanitation facilities, roads and medical facilities', en: 'I (infrastructure) — Paragraph 2 lists “airports, hotels, sanitation facilities, roads and medical facilities” — these are the infrastructure tourism needs.', uz: 'I (infrastructure) — 2-paragrafda aeroportlar, mehmonxonalar, sanitariya inshootlari, yo\'llar va tibbiy muassasalar sanaladi — bular infratuzilma.' },
        { a: 'G', ev: 'getting finance from foreign lenders', en: 'G (loans) — “using revenue from local taxes or getting finance from foreign lenders”: money borrowed from foreign lenders is loans.', uz: 'G (loans) — mahalliy soliqlar yoki xorijiy kreditorlardan olingan mablag\' — bu qarz (loans).' },
        { a: 'B', ev: 'the government may attract foreign investment', en: 'B (investment) — “the government may attract foreign investment, allowing others to pay… but forgoing profits” — the country gets no financial gain.', uz: 'B (investment) — hukumat xorijiy investitsiya jalb qilishi mumkin: qurilishni boshqalar to\'laydi, lekin foydadan voz kechiladi.' },
        { a: 'D', ev: 'It can gradually decline as a resort becomes seen as outdated', en: 'D (perceptions) — tourism “can gradually decline as a resort becomes seen as outdated” — it depends on how people see the resort.', uz: 'D (perceptions) — kurort eskirgan deb qaralsa, turizm asta-sekin pasayadi — bu odamlarning qarashiga bog\'liq.' },
        { a: 'F', ev: 'keep it within limits, or extend its benefits', en: 'F (expansion) — the dilemma is to “keep it within limits, or extend its benefits” — whether growth of the industry is desirable.', uz: 'F (expansion) — muammo: turizmni chegarada saqlash yoki kengaytirish, ya\'ni sohaning kengayishi maqsadga muvofiqmi.' }
      ] },
    { type: 'mcq', p: 3,
      items: [
        { q: 'The writer says that for tourists, an authentic experience', opts: [
          'is only possible if official barriers can be removed.',
          'may be missed if people are not clear what they want.',
          'is created in an unnatural manner.',
          'may be destroyed by inappropriate behaviour.'
        ], a: 'C', ev: 'only through artifice can the tourist demand for authenticity be met', en: 'C — Paragraph 3: “only through artifice can the tourist demand for authenticity be met”, with “complicated framing and staging” — created unnaturally.', uz: 'C — 3-paragraf: haqiqiylikka bo\'lgan talab faqat sun\'iy yo\'l bilan — murakkab tayyorgarlik va sahnalashtirish orqali qondiriladi.' },
        { q: 'The writer refers to the rules governing seating on a bus as an example of', opts: [
          'a way in which tourism may change the attitudes of local people.',
          'an unintentional cause of offence to local people by tourists.',
          'the wide variation there may be between different cultures.',
          'an aspect of culture which tourism tends to ignore.'
        ], a: 'D', ev: 'disregards those that are not, like the rules governing seating on a bus', en: 'D — Paragraph 4: tourism values visible culture and “disregards those that are not, like the rules governing seating on a bus” — an ignored aspect of culture.', uz: 'D — 4-paragraf: turizm ko\'rinadigan madaniyatni qadrlab, avtobusda o\'tirish qoidalari kabi ko\'rinmas jihatlarni e\'tibordan chetda qoldiradi.' },
        { q: 'Tourists’ interest in traditionally-made objects may lead to changes in', opts: ['how they are made.', 'their design and function.', 'tourist attitudes towards them.', 'the way they are presented for sale.'], a: 'A', ev: 'commodities can be produced most efficiently using industrial machinery', en: 'A — Paragraph 4: commodities “can be produced most efficiently using industrial machinery… an option closed to village artisans” — the way they are made changes.', uz: 'A — 4-paragraf: mahsulotlar sanoat uskunalarida samaraliroq ishlab chiqariladi — ya\'ni yasash usuli o\'zgaradi.' },
        { q: 'The writer says that in order to promote tourism, features such as folk dances', opts: [
          'may be unintentionally neglected.',
          'have been publicised in undesirable ways.',
          'have been taught to people working in tourist areas.',
          'may be prevented from developing naturally.'
        ], a: 'D', ev: 'efforts are made to fix and standardize: folk dances', en: 'D — Paragraph 5: folk dances and other features “have all been bound and defined”, fixed and standardized, so they cannot change naturally.', uz: 'D — 5-paragraf: xalq raqslari va boshqa jihatlar qat\'iy belgilanadi va standartlashtiriladi — tabiiy rivojlanishiga to\'sqinlik qilinadi.' }
      ] },
    { type: 'tfng', p: 3,
      items: [
        { q: 'Ecotourism can be more profitable than mass tourism because it requires fewer facilities.', a: 'FALSE', ev: 'The economies of scale that allow tourism to be profitable cannot operate in a small bush camp', en: 'FALSE — Paragraph 8 says the opposite: “economies of scale… cannot operate in a small bush camp. Camping doesn’t generate much revenue.”', uz: 'FALSE — 8-paragrafda aksi aytiladi: kichik lagerlarda ko\'lam iqtisodi ishlamaydi va chodirli dam olish katta daromad keltirmaydi.' },
        { q: 'Limiting the number of ecotourists is necessary to protect the environment.', a: 'TRUE', ev: 'In order to be environmentally sustainable, ecotourists have to be few in number', en: 'TRUE — Paragraph 8: “In order to be environmentally sustainable, ecotourists have to be few in number.”', uz: 'TRUE — 8-paragraf: ekologik barqarorlik uchun ekoturistlar soni kam bo\'lishi shart.' },
        { q: 'Some ecotourists prefer interacting with wildlife over engaging with local residents.', a: 'TRUE', ev: 'the tourist wants to listen to a parrot, not a local elder', en: 'TRUE — Paragraph 9: “the tourist wants to listen to a parrot, not a local elder” — wildlife is preferred to local people.', uz: 'TRUE — 9-paragraf: turist mahalliy oqsoqolni emas, to\'tiqushni tinglashni xohlaydi — tabiat mahalliy aholidan ustun qo\'yiladi.' },
        { q: 'Ecotourism always benefits both the local community and the environment equally.', a: 'FALSE', ev: 'what is fortunate for the birds is not always so fortunate for the local people', en: 'FALSE — Paragraph 8: “what is fortunate for the birds is not always so fortunate for the local people” — the benefit is not equal.', uz: 'FALSE — 8-paragraf: qushlar uchun yaxshi bo\'lgan narsa mahalliy aholi uchun har doim ham yaxshi emas — foyda teng emas.' },
        { q: 'Tourism can influence a country’s political priorities.', a: 'TRUE', ev: 'tourism can result in a political system becoming more authoritarian', en: 'TRUE — Paragraph 6: tourism “can result in a political system becoming more authoritarian and giving less consideration to the needs of individuals”.', uz: 'TRUE — 6-paragraf: turizm siyosiy tizimni avtoritarroq qilib, fuqarolar ehtiyojiga kamroq e\'tibor berilishiga olib kelishi mumkin.' }
      ] }
  ]
};
