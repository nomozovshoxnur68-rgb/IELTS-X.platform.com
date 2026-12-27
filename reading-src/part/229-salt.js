'use strict';
/* Salt — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'salt',
  title: 'Salt',
  subtitle: 'Where it comes from and how it is produced',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion', 'Flow-chart Completion'],
  text: `
Salt is the common name for the substance sodium chloride (NaCl), which occurs in the form of transparent cubic crystals. Although salt is most familiar as a food supplement, less than 5% of the salt produced worldwide is used for that purpose. About 70% is utilized by the chemical industry, mostly as a source of chlorine. Salt is also used for countless other purposes, such as removing snow and ice from roads, softening water, preserving food, and stabilizing soils for construction.

The earliest humans obtained their salt from natural salt concentrations, as well as from meat. Those people who lived near the ocean may have also obtained it by chewing seaweed or from the natural evaporation of small pools of seawater. Meat became a more important source of salt as hunting was developed, as did milk when sheep, goats, horses, camels, reindeer, and cattle were domesticated. Even today, certain peoples such as the Bedouin of the Middle Eastern deserts and the Maasai of East Africa use no other forms of salt.

As agriculture developed, leading to a diet consisting mostly of plants, it became necessary to devise ways of obtaining salt in greater amounts. The earliest method of salt production employed by mankind was the evaporation of seawater using the heat of the sun. This method was particularly suited to hot, arid regions near the ocean or near salty lakes, and is still used in those areas. Solar evaporation was soon followed by the quarrying of exposed masses of rock salt, which quickly developed into the mining of underground deposits of salt. Two thousand years ago, the Chinese began using wells to reach underground pools of salt water, some of which were more than one kilometer deep.

In areas where the climate did not allow solar evaporation, salt water was poured on burning wood or heated rocks to boil it. The salt left behind was then scraped off. During the time of the Roman Empire, shallow lead pans were used to boil salt water over open fires to extract the salt. Later, in the Middle Ages, these were replaced with iron pans which were heated with coal. In the 1860s, a procedure known as the Michigan process was invented, in which salt water was heated by steam running through pipes immersed in the water. This process is still used to produce certain types of salt.

Specifications for salt vary widely according to the intended use. Salt intended for human consumption must be much purer than salt used for melting snow and ice on roads, but salt used for certain scientific purposes may need to be even purer.

Nowadays, salt is collected from two sources: rock salt and brine. Rock salt is simply crystallized salt, also known as halite. It is the result of the evaporation of ancient oceans millions of years ago. Underground salt deposits are usually discovered by prospectors searching for water or oil. When salt is detected, a diamond-tipped, hollow drill is used to take several regularly spaced core samples throughout the area. These are analyzed to determine if salt mining would be profitable. If the site is thought to be suitable, vertical tunnels are sunk into the center of the salt deposit. Then a machine resembling a gigantic chain saw is used to cut a long horizontal slot through the salt, in a procedure known as undercutting. A series of holes are then drilled into the salt with an electric drill, and the holes are filled with explosives such as dynamite. Cutting and blasting are repeated in a pattern that leaves salt pillars standing to support the roof of the mining area. This is known as the room-and-pillar method and is also used in coal mines. Once blasted, chunks of the rock salt are transported to an underground crushing area where smaller pieces are collected via a metal grill and larger pieces are crushed in a rotating cylinder. Finally, redundant matter is extracted from the rock salt, in what is known as picking.

Brine is water containing a high concentration of salt. The most obvious source of brine is the ocean, but it can also be obtained from salty lakes such as the Dead Sea and from underground pools of salt water. Most brine is processed by a multi-effect vacuum evaporator. This device consists of three or more closed metal cylinders.

Brine is first treated to remove chemical compounds. It then fills the bottom of the cylinders. The brine in the first cylinder passes through tubes heated by steam. The brine boils and its steam enters the next cylinder. In each cylinder, the condensation of steam causes the pressure inside to drop. A material called slurry forms at the bottom of the cylinders and goes into a tank. The slurry is then filtered to remove excess brine, dried and passed through screens to sort the salt particles according to how large they are.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'The chemical industry makes use of the majority of salt produced globally.', a: 'TRUE', ev: 'About 70% is utilized by the chemical industry', en: 'TRUE. Paragraph 1: “About 70% is utilized by the chemical industry”. 70% = the majority.', uz: 'TRUE. 1-xatbosh: Tuzning 70 foizini kimyo sanoati ishlatadi.' },
        { q: 'In ancient times, people were only able to get salt from a single source.', a: 'FALSE', ev: 'obtained their salt from natural salt concentrations, as well as from meat', en: 'FALSE. Paragraph 2: “obtained their salt from natural salt concentrations, as well as from meat”. There were several sources.', uz: 'FALSE. 2-xatbosh: Tuz manbalari bir nechta bo‘lgan: tabiiy tuz, go‘sht, dengiz o‘ti.' },
        { q: 'Salt production through quarrying rock salt was common before the solar evaporation method of producing salt.', a: 'FALSE', ev: 'Solar evaporation was soon followed by the quarrying of exposed masses of rock salt', en: 'FALSE. Paragraph 3: “Solar evaporation was soon followed by the quarrying of exposed masses of rock salt”. Evaporation came first.', uz: 'FALSE. 3-xatbosh: Avval quyoshda bug‘latish, keyin qazib olish boshlangan.' },
        { q: 'Two thousand years ago, the Chinese were quick to develop the equipment needed to mine underground.', a: 'NOT GIVEN', ev: 'Two thousand years ago, the Chinese began using wells to reach underground pools of salt water', en: 'NOT GIVEN. Paragraph 3: “Two thousand years ago, the Chinese began using wells to reach underground pools of salt water”. How fast they made the equipment is not stated.', uz: 'NOT GIVEN. 3-xatbosh: Uskunani qanchalik tez yaratgani aytilmagan.' },
        { q: 'At the time of the Roman Empire, salt was removed from salt water by heating the water in a type of pan.', a: 'TRUE', ev: 'shallow lead pans were used to boil salt water over open fires to extract the salt', en: 'TRUE. Paragraph 4: “shallow lead pans were used to boil salt water over open fires to extract the salt”. “Extract” = remove.', uz: 'TRUE. 4-xatbosh: Rim davrida sho‘r suv qo‘rg‘oshin tovalarda qaynatilgan.' }
      ] },
    { type: 'notes', p: 1, title: 'The production of rock salt', limit: 1, lines: ['- samples of the salt are collected with the aid of a drill', '- the salt is analysed to see if mining should go ahead', '- vertical tunnels are sunk into the middle of the salt deposit', '- during a process called {{}} a machine is used to break into the salt', '- explosives are placed in the holes in the salt', '- after blasting, {{}} of salt are left behind to hold the roof up', '- in an underground crushing area, small pieces of rock salt are gathered using a {{}}', '- the process of {{}} removes any unwanted material from the rock salt'],
      items: [
        { a: 'undercutting', ev: 'a machine resembling a gigantic chain saw is used to cut a long horizontal slot through the salt, in a procedure known as undercutting', en: 'undercutting. Paragraph 6: “a machine resembling a gigantic chain saw is used to cut a long horizontal slot through the salt, in a procedure known as undercutting”. “Known as” = called.', uz: 'undercutting. 6-xatbosh: Bu jarayon “undercutting” deb ataladi.' },
        { a: 'pillars', ev: 'Cutting and blasting are repeated in a pattern that leaves salt pillars standing to support the roof', en: 'pillars. Paragraph 6: “Cutting and blasting are repeated in a pattern that leaves salt pillars standing to support the roof”. “Support” = hold up.', uz: 'pillars. 6-xatbosh: Tomni ushlab turish uchun tuz ustunlari (pillars) qoldiriladi.' },
        { a: 'grill', ev: 'smaller pieces are collected via a metal grill', en: 'grill. Paragraph 6: “smaller pieces are collected via a metal grill”. “Via” = using.', uz: 'grill. 6-xatbosh: Mayda bo‘laklar panjara (grill) orqali yig‘iladi.' },
        { a: 'picking', ev: 'redundant matter is extracted from the rock salt, in what is known as picking', en: 'picking. Paragraph 6: “redundant matter is extracted from the rock salt, in what is known as picking”. “Redundant” = unwanted.', uz: 'picking. 6-xatbosh: Keraksiz moddalar “picking” jarayonida ajratiladi.' }
      ] },
    { type: 'flowchart', p: 1, title: 'Obtaining salt from brine: the multi-effect vacuum evaporator', limit: 1, boxes: ['Cylinders made of {{}} are filled with brine', '{{}} heats the tubes in the first cylinder', 'The brine boils', 'The {{}} in the cylinders falls due to condensation', 'Slurry collects in the cylinders and passes to a tank', '{{}} are used to separate salt particles by size'],
      items: [
        { a: 'metal', ev: 'This device consists of three or more closed metal cylinders', en: 'metal. Paragraph 7: “This device consists of three or more closed metal cylinders”. The cylinders are metal.', uz: 'metal. 7-xatbosh: Silindrlar metalldan (metal) yasalgan.' },
        { a: 'steam', ev: 'The brine in the first cylinder passes through tubes heated by steam', en: 'steam. Paragraph 8: “The brine in the first cylinder passes through tubes heated by steam”. Steam gives the heat.', uz: 'steam. 8-xatbosh: Naychalarni bug‘ (steam) qizdiradi.' },
        { a: 'pressure', ev: 'the condensation of steam causes the pressure inside to drop', en: 'pressure. Paragraph 8: “the condensation of steam causes the pressure inside to drop”. “Drop” = fall.', uz: 'pressure. 8-xatbosh: Kondensatsiya tufayli bosim (pressure) tushadi.' },
        { a: 'Screens', ev: 'passed through screens to sort the salt particles according to how large they are', en: 'Screens. Paragraph 8: “passed through screens to sort the salt particles according to how large they are”. “How large” = size.', uz: 'Screens. 8-xatbosh: Elaklar (screens) tuzni kattaligiga qarab ajratadi.' }
      ] }
  ],
  vocab: `
transparent (adj) | that you can see through | shaffof
utilize {utilized} (v) | to use | foydalanmoq
evaporation (n) | changing from liquid to gas | bug‘lanish
domesticate {domesticated} (v) | to tame animals for farming | xonakilashtirmoq
devise (v) | to invent a method | o‘ylab topmoq
arid (adj) | very dry | qurg‘oqchil
quarry {quarrying} (v) | to dig stone from the ground | kondan qazib olmoq
scrape off {scraped off} (phr v) | to remove from a surface | qirib olmoq
immerse {immersed} (v) | to put into a liquid | botirmoq
prospector {prospectors} (n) | a person who looks for oil or gold | qidiruvchi
redundant (adj) | not needed | ortiqcha
brine (n) | very salty water | namakob
condensation (n) | changing from gas to liquid | kondensatsiya
particle {particles} (n) | a very small piece | zarracha
`
};
