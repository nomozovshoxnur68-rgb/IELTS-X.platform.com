'use strict';
/* Deserts and Desert Life — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'deserts-and-desert-life',
  title: 'Deserts and Desert Life',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Notes Completion', 'Summary Completion'],
  subtitle: 'How animals, plants and people survive the world’s driest places',
  text: `
Among the desert’s most famous survivors are camels, sometimes called the “ships of the desert.” They possess a unique set of anatomical features that make them perfectly suited to sand and drought. Their broad feet are equipped with thick pads of skin stretched between the toes, which keep them from sinking into loose dunes. Their nostrils are designed to close almost completely, shielding their lungs from swirling storms of dust and sand. On their backs rise distinctive humps, storing fat that can later be metabolised into water and energy. Unlike human beings, camels rarely perspire, an absence of sweat helping conserve precious body fluid.

Another master of desert adaptation is the fennec fox, whose oversized ears not only provide acute hearing but also dissipate heat. Many desert plants, like cacti, have evolved to store water in thick stems and reduce leaf surface area to minimise evaporation. Some species, such as the creosote bush, secrete chemicals into the soil to inhibit the growth of competing plants nearby – a phenomenon known as allelopathy.

Human cultures have also adapted ingeniously to arid environments. Nomadic groups like the Bedouins have historically moved with seasonal water and grazing sources, using camels for transport, milk and wool. Traditional architecture in desert regions often features thick mud-brick walls that insulate against extreme temperatures, and wind towers that capture and funnel cool breezes into living spaces. In modern times, technology has enabled large-scale settlement and agriculture in deserts through irrigation, desalination and solar energy harnessing, though such projects raise questions about long-term sustainability.

Despite their harsh conditions, deserts are ecologically rich and sensitive. They host specially adapted flora and fauna, many of which are endangered by climate change, overgrazing and urban expansion. Conservation efforts now focus on protecting desert biodiversity while supporting the livelihoods of indigenous peoples. As climate patterns shift, understanding desert ecosystems and the survival strategies of their inhabitants becomes ever more critical for our planet’s future.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Camels are sometimes referred to as the ships of the desert.', a: 'TRUE', ev: 'sometimes called the', en: 'TRUE — Paragraph 1: camels are “sometimes called the ‘ships of the desert’”.', uz: 'TRUE — 1-paragraf: tuyalarni ba\'zan “cho\'l kemalari” deb atashadi.' },
        { q: 'Camels sink easily into loose dunes because their feet are narrow.', a: 'FALSE', ev: 'which keep them from sinking into loose dunes', en: 'FALSE — Their feet are broad, with thick pads “which keep them from sinking into loose dunes” — the opposite of the statement.', uz: 'FALSE — Ularning oyoqlari keng va yostiqchali bo\'lgani uchun qumga botmaydi — bayonot aksincha.' },
        { q: 'Fennec foxes use their large ears to help release heat.', a: 'TRUE', ev: 'not only provide acute hearing but also dissipate heat', en: 'TRUE — Paragraph 2: the fennec fox’s oversized ears “not only provide acute hearing but also dissipate heat”.', uz: 'TRUE — 2-paragraf: fenek tulkisining katta quloqlari eshitishdan tashqari issiqlikni chiqaradi.' },
        { q: 'Desalination is cheaper than irrigation in most desert regions.', a: 'NOT GIVEN', ev: 'through irrigation, desalination and solar energy harnessing', en: 'NOT GIVEN — Irrigation and desalination are both mentioned as technologies, but their costs are never compared.', uz: 'NOT GIVEN — Sug\'orish va tuzsizlantirish tilga olinadi, lekin ularning narxi taqqoslanmagan.' },
        { q: 'Desert biodiversity is threatened by climate change, overgrazing and urban expansion.', a: 'TRUE', ev: 'endangered by climate change, overgrazing and urban expansion', en: 'TRUE — Paragraph 4: desert flora and fauna are “endangered by climate change, overgrazing and urban expansion”.', uz: 'TRUE — 4-paragraf: cho\'l o\'simlik va hayvonlari iqlim o\'zgarishi, haddan ortiq boqish va shaharlar kengayishi tufayli xavf ostida.' }
      ] },
    { type: 'notes', p: 1, title: 'Camel adaptations', limit: 1, lines: [
        '- Wide feet contain tough {{}} between the toes.',
        '- Specially adapted {{}} can be tightly closed against dust.',
        '- {{}} on their backs store food in the form of fat.',
        '- Survival is aided by the absence of {{}}.'
      ],
      items: [
        { a: 'pads', ev: 'thick pads of skin stretched between the toes', en: 'pads — Paragraph 1: “broad feet are equipped with thick pads of skin stretched between the toes”.', uz: 'pads — 1-paragraf: keng oyoqlarda barmoqlar orasida qalin teri yostiqchalari bor.' },
        { a: 'nostrils', ev: 'Their nostrils are designed to close almost completely', en: 'nostrils — Paragraph 1: “Their nostrils are designed to close almost completely.”', uz: 'nostrils — 1-paragraf: burun teshiklari deyarli butunlay yopiladi.' },
        { a: 'humps', ev: 'On their backs rise distinctive humps', en: 'humps — Paragraph 1: “On their backs rise distinctive humps, storing fat.”', uz: 'humps — 1-paragraf: yag\'rinlarida yog\' saqlaydigan o\'rkachlar bor.' },
        { a: 'sweat', ev: 'an absence of sweat helping conserve precious body fluid', en: 'sweat — Paragraph 1: “an absence of sweat helping conserve precious body fluid”.', uz: 'sweat — 1-paragraf: ter chiqmasligi tanadagi suvni tejashga yordam beradi.' }
      ] },
    { type: 'summary', p: 1, title: 'Other desert survivors', limit: 2, prose: 'Besides camels, other desert species have evolved special traits. The {{}} fox uses its large ears for cooling. Many plants store water in thick {{}}. Some plants release chemicals to prevent competition, a process called {{}}. Human adaptations include nomadic lifestyles, traditional architecture with {{}} walls, and modern technologies like irrigation and solar energy.',
      items: [
        { a: 'fennec', ev: 'Another master of desert adaptation is the fennec fox', en: 'fennec — Paragraph 2: “the fennec fox, whose oversized ears… dissipate heat”.', uz: 'fennec — 2-paragraf: fenek tulkisining katta quloqlari issiqlikni tarqatadi.' },
        { a: 'stems', ev: 'store water in thick stems', en: 'stems — Paragraph 2: desert plants “store water in thick stems”.', uz: 'stems — 2-paragraf: cho\'l o\'simliklari suvni qalin poyalarida saqlaydi.' },
        { a: 'allelopathy', ev: 'a phenomenon known as allelopathy', en: 'allelopathy — Paragraph 2: chemicals that inhibit competing plants are “a phenomenon known as allelopathy”.', uz: 'allelopathy — 2-paragraf: raqobatchi o\'simliklarni bostiruvchi kimyoviy moddalar allelopatiya deb ataladi.' },
        { a: 'mud-brick|mud brick', ev: 'thick mud-brick walls that insulate against extreme temperatures', en: 'mud-brick — Paragraph 3: desert architecture “often features thick mud-brick walls that insulate against extreme temperatures”.', uz: 'mud-brick — 3-paragraf: cho\'l me\'morchiligida haroratdan himoya qiluvchi qalin loy g\'ishtli devorlar bo\'ladi.' }
      ] }
  ]
};
