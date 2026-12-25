'use strict';
/* What Destroyed the Civilisation of Easter Island? — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'easter-island-civilisation',
  title: 'What Destroyed the Civilisation of Easter Island?',
  passageLabel: 'Passage 2',
  plan: 'ultra',
  cardTypes: ['Matching Headings', 'Summary Completion', 'Multiple Choice'],
  subtitle: 'Two rival explanations for the fate of Rapa Nui and its giant stone statues',
  lettered: true,
  text: `
A Easter Island, or Rapa Nui as it is known locally, is home to several hundred ancient human statues – the moai. After this remote Pacific island was settled by the Polynesians, it remained isolated for centuries. All the energy and resources that went into the moai – some of which are ten metres tall and weigh over 7,000 kilos – came from the island itself. Yet when Dutch explorers landed in 1722, they met a Stone Age culture. The moai were carved with stone tools, then transported for many kilometres, without the use of animals or wheels, to massive stone platforms. The identity of the moai builders was in doubt until well into the twentieth century. Thor Heyerdahl, the Norwegian ethnographer and adventurer, thought the statues had been created by pre-Inca peoples from Peru. Bestselling Swiss author Erich von Daniken believed they were built by stranded extraterrestrials. Modern science – linguistic, archaeological and genetic evidence – has definitively proved the moai builders were Polynesians, but not how they moved their creations. Local folklore maintains that the statues walked, while researchers have tended to assume the ancestors dragged the statues somehow, using ropes and logs.

B When the Europeans arrived, Rapa Nui was grassland, with only a few scrawny trees. In the 1970s and 1980s, though, researchers found pollen preserved in lake sediments, which proved the island had been covered in lush palm forests for thousands of years. Only after the Polynesians arrived did those forests disappear. US scientist Jared Diamond believes that the Rapanui people – descendants of Polynesian settlers – wrecked their own environment. They had unfortunately settled on an extremely fragile island – dry, cool, and too remote to be properly fertilised by windblown volcanic ash. When the islanders cleared the forests for firewood and farming, the forests didn't grow back. As trees became scarce and they could no longer construct wooden canoes for fishing, they ate birds. Soil erosion decreased their crop yields. Before Europeans arrived, the Rapanui had descended into civil war and cannibalism, he maintains. The collapse of their isolated civilisation, Diamond writes, is a 'worst-case scenario for what may lie ahead of us in our own future'.

C The moai, he thinks, accelerated the self-destruction. Diamond interprets them as power displays by rival chieftains who, trapped on a remote little island, lacked other ways of asserting their dominance. They competed by building ever bigger figures. Diamond thinks they laid the moai on wooden sledges, hauled over log rails, but that required both a lot of wood and a lot of people. To feed the people, even more land had to be cleared. When the wood was gone and civil war began, the islanders began toppling the moai. By the nineteenth century none were standing.

D Archaeologists Terry Hunt of the University of Hawaii and Carl Lipo of California State University agree that Easter Island lost its lush forests and that it was an 'ecological catastrophe' – but they believe the islanders themselves weren't to blame. And the moai certainly weren't. Archaeological excavations indicate that the Rapanui went to heroic efforts to protect the resources of their wind-lashed, infertile fields. They built thousands of circular stone windbreaks and gardened inside them, and used broken volcanic rocks to keep the soil moist. In short, Hunt and Lipo argue, the prehistoric Rapanui were pioneers of sustainable farming.

E Hunt and Lipo contend that moai-building was an activity that helped keep the peace between islanders. They also believe that moving the moai required few people and no wood, because they were walked upright. On that issue, Hunt and Lipo say, archaeological evidence backs up Rapanui folklore. Recent experiments indicate that as few as 18 people could, with three strong ropes and a bit of practice, easily manoeuvre a 1,000 kg moai replica a few hundred metres. The figures' fat bellies tilted them forward, and a D-shaped base allowed handlers to roll and rock them side to side.

F Moreover, Hunt and Lipo are convinced that the settlers were not wholly responsible for the loss of the island's trees. Archaeological finds of nuts from the extinct Easter Island palm show tiny grooves, made by the teeth of Polynesian rats. The rats arrived along with the settlers, and in just a few years, Hunt and Lipo calculate, they would have overrun the island. They would have prevented the reseeding of the slow-growing palm trees and thereby doomed Rapa Nui's forest, even without the settlers' campaign of deforestation. No doubt the rats ate birds' eggs too. Hunt and Lipo also see no evidence that Rapanui civilisation collapsed when the palm forest did. They think its population grew rapidly and then remained more or less stable until the arrival of the Europeans, who introduced deadly diseases to which islanders had no immunity. Then in the nineteenth century slave traders decimated the population, which shrivelled to 111 people by 1877.

G Hunt and Lipo's vision, therefore, is one of an island populated by peaceful and ingenious moai builders and careful stewards of the land, rather than by reckless destroyers ruining their own environment and society. 'Rather than a case of abject failure, Rapa Nui is an unlikely story of success', they claim. Whichever is the case, there are surely some valuable lessons which the world at large can learn from the story of Rapa Nui.
`,
  groups: [
    { type: 'headings', p: 2, headings: [
        'Evidence of innovative environment management practices',
        'An undisputed answer to a question about the moai',
        'The future of the moai statues',
        'A theory which supports a local belief',
        'The future of Easter Island',
        'Two opposing views about the Rapanui people',
        'Destruction outside the inhabitants\' control',
        'How the statues made a situation worse',
        'Diminishing food resources'
      ],
      items: [
        { para: 'A', a: 'ii', ev: 'has definitively proved the moai builders were Polynesians', en: 'ii — Paragraph A ends by saying modern science \'has definitively proved the moai builders were Polynesians\'. \'Definitively proved\' = an undisputed answer.', uz: 'ii — A paragrafi zamonaviy fan \'moai quruvchilari polineziyaliklar ekanini qat\'iy isbotlagani\' bilan yakunlanadi. \'Qat\'iy isbotlangan\' = bahssiz javob.' },
        { para: 'B', a: 'ix', ev: 'they could no longer construct wooden canoes for fishing, they ate birds', en: 'ix — Paragraph B traces the decline of food: forests cleared, no canoes so no fish, birds eaten, and \'soil erosion decreased their crop yields\'. Food resources shrink step by step.', uz: 'ix — B paragrafida oziq-ovqatning kamayishi kuzatiladi: o\'rmonlar kesilgan, qayiq yo\'q — baliq yo\'q, qushlar yeyilgan va \'tuproq eroziyasi hosildorlikni kamaytirgan\'.' },
        { para: 'C', a: 'viii', ev: 'the self-destruction', en: 'viii — Paragraph C says the moai \'accelerated the self-destruction\': chiefs competed with bigger statues, which needed more wood and more people, so more land was cleared.', uz: 'viii — C paragrafi moai \'o\'z-o\'zini yo\'q qilishni tezlashtirgani\'ni aytadi: boshliqlar kattaroq haykallar bilan raqobatlashgan, bu ko\'proq yog\'och va odam talab qilgan.' },
        { para: 'D', a: 'i', ev: 'the prehistoric Rapanui were', en: 'i — Paragraph D describes the stone windbreaks and broken volcanic rock used to keep soil moist: \'the prehistoric Rapanui were pioneers of sustainable farming\'.', uz: 'i — D paragrafida tosh to\'siqlar va tuproq namligini saqlash uchun vulqon toshlari tasvirlanadi: \'tarixdan oldingi rapanuilar barqaror dehqonchilik kashshoflari edi\'.' },
        { para: 'E', a: 'iv', ev: 'archaeological evidence backs up Rapanui folklore', en: 'iv — Paragraph E: the statues were walked upright, and \'archaeological evidence backs up Rapanui folklore\' — the local belief that the statues walked.', uz: 'iv — E paragrafi: haykallar tik yurgan va \'arxeologik dalillar rapanui folklorini tasdiqlaydi\' — ya\'ni haykallar yurgan degan mahalliy ishonchni.' },
        { para: 'F', a: 'vii', ev: 'They would have prevented the', en: 'vii — Paragraph F blames Polynesian rats: they \'would have prevented the reseeding of the slow-growing palm trees\' even without human deforestation. That is destruction the settlers did not control.', uz: 'vii — F paragrafi polineziya kalamushlarini ayblaydi: ular \'sekin o\'sadigan palma daraxtlarining qayta urug\'lanishiga to\'sqinlik qilgan\' — hatto odamlar kesmasa ham. Bu aholi nazoratidan tashqaridagi halokat.' },
        { para: 'G', a: 'vi', ev: 'rather than by', en: 'vi — Paragraph G contrasts Hunt and Lipo\'s \'peaceful and ingenious\' islanders with the \'reckless destroyers\' of the other view. Two opposing pictures of the same people.', uz: 'vi — G paragrafi Hunt va Liponing \'tinch va topqir\' orolliklarini boshqa qarashdagi \'ehtiyotsiz vayron qiluvchilar\' bilan qiyoslaydi. Bir xalq haqida ikki qarama-qarshi qarash.' }
      ] },
    { type: 'summary', p: 2, title: 'Jared Diamond\'s view', limit: 1, prose: 'Diamond believes that the Polynesian settlers on Rapa Nui destroyed its forests, cutting down its trees for fuel and clearing land for {{}}. Twenty per cent of the island\'s plant species became extinct as a result. When the islanders were no longer able to build the {{}} they needed to go fishing, they began using the island\'s {{}} as a food source. Diamond also claims that the method the islanders used to move the moai required not only a great number of people, but also a great deal of {{}}.',
      items: [
        { a: 'farming', ev: 'When the islanders cleared the forests for firewood and farming', en: 'FARMING — Paragraph B: \'When the islanders cleared the forests for firewood and farming\'. Firewood = fuel, so the second reason is farming.', uz: 'FARMING — B paragrafi: \'Orolliklar o\'rmonlarni o\'tin va dehqonchilik uchun tozalaganda\'. O\'tin = yoqilg\'i, demak ikkinchi sabab — dehqonchilik.' },
        { a: 'canoes', ev: 'could no longer construct wooden canoes', en: 'CANOES — Paragraph B: \'they could no longer construct wooden canoes for fishing\'. The gap needs the plural noun canoes.', uz: 'CANOES — B paragrafi: \'ular endi baliq ovlash uchun yog\'och qayiqlar yasay olmasdi\'. Bo\'sh joyga ko\'plikdagi ot kerak: canoes.' },
        { a: 'birds', ev: 'decreased their crop yields', en: 'BIRDS — Paragraph B: \'As trees became scarce and they could no longer construct wooden canoes for fishing, they ate birds.\'', uz: 'BIRDS — B paragrafi: \'Daraxtlar kamayib, ular baliq ovlash uchun qayiq yasay olmay qolganda, qushlarni yedilar.\'' },
        { a: 'wood', ev: 'but that required both a lot of wood and a lot of people', en: 'WOOD — Paragraph C: Diamond thinks they used sledges hauled over log rails, \'but that required both a lot of wood and a lot of people\'.', uz: 'WOOD — C paragrafi: Diamond ular yog\'och relslar ustida chana ishlatgan deb hisoblaydi, \'lekin bu ko\'p yog\'och va ko\'p odam talab qilgan\'.' }
      ] },
    { type: 'mcq-multi', p: 2,
      items: [
        { q: 'On what TWO points do Hunt and Lipo disagree with Diamond?', opts: [
          'the period when the moai were created',
          'how the moai were transported',
          'the impact of the moai on Rapanui society',
          'how the moai were carved',
          'the origins of the people who made the moai'
        ], a: 'B,C', ev: ['Diamond thinks they laid the moai on wooden', 'moai-building was an activity that helped keep the peace between islanders'], en: 'B and C — B: Diamond says the moai were dragged on sledges over logs (Paragraph C), while Hunt and Lipo say they were walked upright with no wood (Paragraph E). That is a direct disagreement about transport. B and C — C: Diamond sees moai-building as rival chiefs competing and accelerating collapse (Paragraph C); Hunt and Lipo say it \'helped keep the peace between islanders\' (Paragraph E). Opposite views of the moai\'s social impact.', uz: 'B va C — B: Diamond moai yog\'ochlar ustida chanada sudralgan deydi (C paragrafi), Hunt va Lipo esa yog\'ochsiz tik yurgan deydi (E paragrafi). Bu tashish haqidagi to\'g\'ridan-to\'g\'ri kelishmovchilik. B va C — C: Diamond moai qurishni raqib boshliqlarning raqobati va qulashni tezlashtiruvchi deb ko\'radi (C paragrafi); Hunt va Lipo esa u \'orolliklar o\'rtasida tinchlikni saqlashga yordam bergani\'ni aytadi (E paragrafi).' }
      ] }
  ],
  vocab: `
remote | Far away from other places or people | uzoq, chekka
isolated | Separated from other places or people | ajratilgan, yakkalangan
platform | A raised level surface | maydoncha, poydevor
ethnographer | A scientist who studies human cultures | etnograf
stranded | Left somewhere with no way of leaving | qolib ketgan
extraterrestrial | A being from another planet | o'zga sayyoralik
linguistic | Relating to language or the study of language | tilshunoslikka oid
definitively | In a way that settles a question finally | aniq, qat'iy ravishda
folklore | Traditional stories and beliefs of a community | xalq og'zaki ijodi, rivoyat
scrawny | Unattractively thin and weak | ozg'in, nimjon
pollen | Fine powder produced by flowering plants | gulchang
sediment | Material that settles at the bottom of water | cho'kma, loyqa
lush | Growing thickly and healthily | serob, qalin o'sgan
fragile | Easily damaged or destroyed | nozik, mo'rt
fertilise | To add substances to soil to help plants grow | o'g'itlamoq
scarce | Available only in small quantities | kam, tanqis
erosion | The gradual wearing away of soil | eroziya, yemirilish
cannibalism | The practice of eating members of one's own species | odamxo'rlik
accelerate | To make something happen faster | tezlashtirmoq
chieftain | The leader of a tribe or clan | qabila boshlig'i
assert | To state or show something forcefully | namoyish qilmoq, tasdiqlamoq
dominance | Power and influence over others | hukmronlik, ustunlik
sledge | A vehicle on runners used for sliding loads | chana
topple | To make something fall over | ag'darmoq, yiqitmoq
catastrophe | A sudden event causing great damage | falokat, halokat
excavation | The act of digging to find buried remains | qazishma
heroic | Showing extreme courage or effort | qahramonona
infertile | Not able to produce good crops | unumsiz
windbreak | A barrier that gives shelter from the wind | shamoldan to'siq
pioneer | One of the first people to develop something new | kashshof
sustainable | Able to continue without damaging the environment | barqaror
contend | To claim or argue that something is true | da'vo qilmoq
manoeuvre | To move something skilfully into position | harakatlantirmoq, boshqarmoq
replica | An exact copy of something | nusxa
tilt | To move into a sloping position | engashtirmoq
extinct | No longer existing as a species | yo'q bo'lib ketgan
groove | A long narrow cut in a surface | ariqcha, iz
overrun | To spread over an area in large numbers | bosib olmoq, to'ldirib yubormoq
reseed | To produce seeds again so new plants grow | qayta urug' bermoq
doom | To make something certain to fail or be destroyed | halokatga mahkum qilmoq
deforestation | The clearing of forests | o'rmonlarni kesish
immunity | The body's ability to resist a disease | immunitet
decimate | To kill or destroy a large part of a group | qirib tashlamoq
shrivel | To shrink and become much smaller | qisqarib ketmoq
ingenious | Clever and original in solving problems | topqir, zukko
steward | Someone who looks after something carefully | qo'riqchi, boshqaruvchi
reckless | Acting without thinking of the consequences | ehtiyotsiz
abject | Complete and hopeless (of failure) | tamomila, mutlaq (yomon)
`
};
