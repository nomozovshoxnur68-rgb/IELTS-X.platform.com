'use strict';
/* New Filter Promises Clean Water for Millions — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'new-filter-promises-clean-water-for-millions',
  title: 'New Filter Promises Clean Water for Millions',
  subtitle: 'A simple invention made from clay, coffee grounds and cow manure',
  passageLabel: 'Passage 2',
  plan: 'ultra',
  cardTypes: ['Flow-chart Completion', 'True False Not Given', 'Multiple Choice'],
  text: `
An ingenious invention is set to bring clean water to developing countries, and while the science may be cutting edge, the materials are extremely down to earth. A handful of clay, yesterday’s coffee grounds and some cow manure are the ingredients that could bring clean, safe drinking water to many developing countries. The simple new technology, developed by Australian National University (ANU) materials scientist and potter Tony Flynn, allows water filters to be made from commonly available materials and fired (or baked) using cow manure as the source of heat, without the need for a kiln (an oven for baking or drying pottery). The filters have been tested and shown to remove common pathogens (disease-producing organisms) including E-coli.

The invention was born out of a project involving the Manatuto community in East Timor. A charity operating there wanted to help set up a small industrial site manufacturing water filters, but initial research found the local clay to be too fine – a problem solved by the addition of organic material. While the problems of producing a working ceramic filter in East Timor were overcome, the solution was kiln-based and particular to that community’s materials and couldn’t be applied elsewhere. Flynn’s technique for manure firing, with no requirement for a kiln, has made this zero technology approach available anywhere it is needed.

Other commercial clay filters do exist, but, even if available, with prices starting at US$5 each, they are often outside the budgets of most people in the developing world. Unlike other water filtering devices, Flynn’s filters are inexpensive and simple to produce. Take a handful of clay, mix it with a handful of organic material such as used tea leaves, coffee grounds or rice hulls, add water in a sufficient quantity to make a stiff mixture and form a cylindrical pot that has one end closed, then dry it in the sun. According to Flynn, used coffee grounds have given the best results to date. The walls of the filter can be measured using the width of an adult finger as the standard. Next, surround the pots with straw, put them in a mound of cow manure, light the straw and then top up the burning manure as required. The filters are finished in 45 to 60 minutes.

The properties of cow manure are vital, as the fuel can reach a temperature of 700 degrees in half an hour, and will be up to 950 degrees after another 20 to 30 minutes. The manure makes a good fuel because it is very high in organic material that burns readily and quickly. The manure has to be dry and is best used exactly as found in the field; there is no need to break it up or process it any further. In contrast, a potter’s kiln is an expensive item and can take up to four or five hours to get up to 800 degrees. It needs expensive scarce fuel, such as gas or wood to heat it, and experience to use it. With no technology, no insulation and nothing other than a pile of cow manure and a match, none of these requirements apply.

It is also helpful that, like clay and organic material, cow manure is freely available across the developing world. A cow is a natural fuel factory. Manure is a mixture of vegetable materials of different sizes, and cow manure as a fuel is the same wherever it is found.

Just as using manure as a fuel for domestic use is not a new idea, the fact that liquid can pass through clay objects is something that potters have always known, and clay’s porous nature is something that, as a former ceramics lecturer in the ANU School of Art, Flynn is well aware of. The difference is that, rather than viewing the porous nature of the material as a problem – after all, not many people want a pot that won’t hold water – his filters capitalize on this property. The filtration process is simple, but effective. The basic principle is that there are passages through the filter that are wide enough for water droplets to pass through, but too narrow for pathogens. Tests with the deadly E-coli bacterium have seen the filters remove 96.4 to 99.8 per cent of the pathogen – well within safe levels. The thickness of the clay container needs to be the same thickness as an adult finger for the process to be effective. If this is the case, using only one filter, a liter of water can be obtained in two hours.

The use of organic material, which burns away leaving cavities after firing, helps produce the structure in which pathogens will become trapped. It overcomes the potential problems of finer clays that may not let water through and also means that cracks are soon halted. And like clay and cow manure, organic material is universally available in the developing communities that need most assistance, as tea, coffee and rice are grown in these areas.

With all the components being widely available, Flynn says there is no reason the technology couldn’t be applied throughout the developing world. He has no plans to exploit his idea financially by registering ownership through a patent. If he did, any commercial copying would legally entitle him to a share in any profits made. Without a patent, there will be no illegality in it being adopted in any community that needs it. ‘Everyone has a right to clean water, and these filters have the potential to enable anyone in the world to drink water safely,’ says Flynn.
`,
  groups: [
    { type: 'flowchart', p: 1, title: 'How to make a water filter', limit: '2n', boxes: ['Make the mixture from organic material (tea, coffee, rice) and a handful of {{}}.', 'Shape into pots and place them in a fire made from {{}}, with {{}} around the pots.', 'Fuel the fire to reach a maximum heat of {{}}.', 'Bake the filters for a period of {{}} to {{}} minutes.'], instruction: 'Complete the flow-chart below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.',
      items: [
        { a: 'clay', ev: 'Take a handful of clay, mix it with a handful of organic material', en: 'clay. Paragraph 3: “Take a handful of clay, mix it with a handful of organic material”. The instructions begin here.', uz: 'clay. 3-xatbosh: Bir hovuch loy (clay) organik modda bilan aralashtiriladi.' },
        { a: 'cow manure|manure', ev: 'put them in a mound of cow manure, light the straw and then top up the burning manure as required', en: 'cow manure. Paragraph 3: “put them in a mound of cow manure, light the straw and then top up the burning manure as required”. The manure is the fuel.', uz: 'cow manure. 3-xatbosh: Olov mol go‘ngidan (cow manure) qilinadi.' },
        { a: 'straw', ev: 'surround the pots with straw', en: 'straw. Paragraph 3: “surround the pots with straw”. “Surround” = put around.', uz: 'straw. 3-xatbosh: Idishlar atrofiga somon (straw) qo‘yiladi.' },
        { a: '950 degrees|950', ev: 'will be up to 950 degrees after another 20 to 30 minutes', en: '950 degrees. Paragraph 4: “will be up to 950 degrees after another 20 to 30 minutes”. “Up to” gives the maximum.', uz: '950 degrees. 4-xatbosh: Eng yuqori harorat – 950 daraja.' },
        { a: '45', ev: 'The filters are finished in 45 to 60 minutes', en: '45. Paragraph 3: “The filters are finished in 45 to 60 minutes”. The first number is 45.', uz: '45. 3-xatbosh: Filtr 45–60 daqiqada tayyor bo‘ladi.' },
        { a: '60', ev: 'The filters are finished in 45 to 60 minutes', en: '60. Paragraph 3: “The filters are finished in 45 to 60 minutes”. The second number is 60.', uz: '60. 3-xatbosh: Filtr 45–60 daqiqada tayyor bo‘ladi.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'The clay in the Manatuto project was initially unsuitable for the project’s purpose.', a: 'TRUE', ev: 'initial research found the local clay to be too fine', en: 'TRUE. Paragraph 2: “initial research found the local clay to be too fine”. “Too fine” = unsuitable.', uz: 'TRUE. 2-xatbosh: Mahalliy loy juda mayin bo‘lgani uchun mos kelmagan.' },
        { q: 'Coffee grounds produce filters that are twice as efficient as those using other organic materials.', a: 'NOT GIVEN', ev: 'used coffee grounds have given the best results to date', en: 'NOT GIVEN. Paragraph 3: “used coffee grounds have given the best results to date”. “Best”, but “twice as efficient” is not stated.', uz: 'NOT GIVEN. 3-xatbosh: Kofe eng yaxshi natija bergan, ammo ikki barobar degan ma’lumot yo‘q.' },
        { q: 'It takes half an hour for a cow-manure fire to reach 950 degrees.', a: 'FALSE', ev: 'can reach a temperature of 700 degrees in half an hour, and will be up to 950 degrees after another 20 to 30 minutes', en: 'FALSE. Paragraph 4: “can reach a temperature of 700 degrees in half an hour, and will be up to 950 degrees after another 20 to 30 minutes”. Half an hour gives only 700 degrees.', uz: 'FALSE. 4-xatbosh: Yarim soatda 700 daraja bo‘ladi, 950 emas.' },
        { q: 'E-coli is the most difficult bacterium to remove from water by filtration.', a: 'NOT GIVEN', ev: 'Tests with the deadly E-coli bacterium have seen the filters remove 96.4 to 99.8 per cent of the pathogen', en: 'NOT GIVEN. Paragraph 6: “Tests with the deadly E-coli bacterium have seen the filters remove 96.4 to 99.8 per cent of the pathogen”. It is not compared with other bacteria.', uz: 'NOT GIVEN. 6-xatbosh: Boshqa bakteriyalar bilan solishtirilmagan.' }
      ] },
    { type: 'mcq', p: 1,
      items: [
        { q: 'The Manatuto project aimed to set up a', opts: ['charitable trust.', 'filtration experiment.', 'water filter factory.', 'community kiln.'], a: 'C', ev: 'wanted to help set up a small industrial site manufacturing water filters', en: 'C. Paragraph 2: “wanted to help set up a small industrial site manufacturing water filters”. An “industrial site” = a factory.', uz: 'C. 2-xatbosh: Loyiha maqsadi – suv filtri ishlab chiqaradigan kichik korxona.' },
        { q: 'To be effective, the Flynn filters must', opts: ['remove all dangerous pathogens.', 'be a particular thickness.', 'filter water as quickly as possible.', 'be made from 100 per cent clay.'], a: 'B', ev: 'The thickness of the clay container needs to be the same thickness as an adult finger for the process to be effective', en: 'B. Paragraph 6: “The thickness of the clay container needs to be the same thickness as an adult finger for the process to be effective”. The thickness is what matters.', uz: 'B. 6-xatbosh: Filtr devori katta odam barmog‘i qalinligida bo‘lishi kerak.' },
        { q: 'Flynn does not intend to patent his filter because he', opts: ['wants it to be freely available.', 'has produced a very simple design.', 'cannot make a profit in poor countries.', 'has already given the idea to a charity.'], a: 'A', ev: 'Without a patent, there will be no illegality in it being adopted in any community that needs it', en: 'A. Paragraph 8: “Without a patent, there will be no illegality in it being adopted in any community that needs it”. He says: “Everyone has a right to clean water”.', uz: 'A. 8-xatbosh: Flynn ixtirosi hammaga bepul bo‘lishini xohlaydi.' }
      ] }
  ],
  vocab: `
ingenious (adj) | very clever | ustalik bilan o‘ylangan
cutting edge (adj) | the most modern | eng ilg‘or
manure (n) | animal waste used on land | go‘ng
kiln (n) | an oven for baking pottery | xumdon
pathogen {pathogens} (n) | something that causes disease | kasallik qo‘zg‘atuvchi
budget {budgets} (n) | the money available to spend | byudjet
cylindrical (adj) | shaped like a tube | silindrsimon
mound (n) | a large pile | uyum
insulation (n) | material that keeps heat in | issiqlik izolyatsiyasi
porous (adj) | having small holes that let liquid through | g‘ovak
capitalize {capitalize on} (v) | to use to your advantage | foydalanib qolmoq
cavity {cavities} (n) | a hole or empty space | bo‘shliq
exploit (v) | to use for profit | foyda uchun ishlatmoq
entitle (v) | to give the right to | huquq bermoq
`
};
