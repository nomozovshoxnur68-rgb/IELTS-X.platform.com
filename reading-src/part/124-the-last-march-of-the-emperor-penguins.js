'use strict';
/* The Last March of the Emperor Penguins — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-last-march-of-the-emperor-penguins',
  title: 'The Last March of the Emperor Penguins',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['Matching Features', 'True False Not Given', 'Summary Completion'],
  subtitle: 'What happens to a bird built for -50℃ when Antarctica starts to warm',
  lettered: true,
  text: `
A The emperor penguin is an impossible bird. It breeds in the middle of winter in some of the coldest places on Earth, surviving temperatures as low as -50℃ and hurricane-force winds. In March or April, just as the Antarctic winter begins, the birds waddle across the sea ice to their colonies, where they mate. After the egg is laid, the females head back to sea to feed, leaving the males behind to incubate it. By the time the females return in July or August, when the eggs hatch, the males will have spent almost four months huddling together in the bitter cold without eating, losing half of their body weight. This extraordinary lifestyle has made the emperors famous. They have even been held up as role models by evangelical Christians. But these breathtaking birds will soon have to face the one thing they haven't evolved to cope with: warmth. Fast-forward a few decades, and many colonies will be on the road to extinction. Are we witnessing the last march of the emperor penguins?

B Finding out what's going on with emperor penguins is a huge challenge as almost all of their colonies are exceedingly difficult to get to. In fact, it was only this year that the first global census of the birds was published, based on an automated analysis of satellite images by the British Antarctic Survey. This revealed four previously unknown colonies, bringing the total to 46, and put the number of adults at 600,000, nearly double earlier estimates. That might sound like good news, but it's impossible to say whether the overall number of birds is rising or falling. "It's simply that we now have a better method to find them — remote sensing," says team member Phil Trathan.

C By far the most comprehensive insight into the highs and lows of emperor populations comes from just one colony, which happens to be next to the Dumont d'Urville research station on the Adelie coast of Antarctica. "After a snowstorm, they can see how many eggs have got frozen, and how many chicks have died," says biologist Stephanie Jenouvrier of the Woods Hole Oceanographic Institution in Massachusetts, who studies the birds. This relatively small colony of 2,500 birds featured in the 2005 blockbuster documentary March of the Penguins.

D The Dumont d'Urville emperors have been closely monitored since 1962. During the 1970s and early 80s, the average winter temperature was -14.7℃, compared with a more typical -17.3℃. This "warm spell" reduced the extent of winter sea ice by around 11 per cent and the penguin population by half. "When sea ice decreased, it caused strong mortality of emperor penguins," says Jenouvrier. Why are emperors so sensitive to changes in sea ice? Well, to start with, most never set foot on land. They aren't agile enough to scale the steep rocks and ice precipices that guard most of Antarctica's shoreline. All but two of the 46 colonies are on fast ice — sea ice stuck fast to the shore. So if the sea ice forms late or breaks up early, it won't last for the eight months or so these large birds need to breed and raise chicks.

E "Early break-up of sea ice can cause catastrophic breeding failure," says Trathan. Emperors live around 20 years, so colonies can survive a few bad breeding seasons, but persistent changes can be disastrous. What's more, emperors moult every year in January or February. The birds would freeze to death if they tried to swim during the 30 or so days it takes to grow new feathers, so they must find ice floes to shelter on that are large enough to survive this period. This may be an even more demanding period in the emperors' lives than the winter, because they have little time to fatten themselves up beforehand. "The adults are reliant on stable sea ice for moulting, and for me, that's the greatest concern," says Gerald Kooyman of Scripps Institution of Oceanography, one of the world's leading emperor penguin biologists. "They don't have any options. They have to moult."

F Last, but not least, the source of much of the penguins' energy, directly or indirectly, is krill — and krill also depend on sea ice. Young krill shelter and feed under it. "The sea ice is the basis of the Antarctic ecosystem," says Jenouvrier. For now, there is still plenty of sea ice. In fact, the extent of Antarctic sea ice in winter has increased slightly over the last 30 years. This has been caused by stronger winds blowing sea ice further away from the land, with more ice forming in the open water exposed by this movement. The stronger winds are thought to be a consequence of ozone loss, rather than global warming.

G But unlike the Arctic Ocean, where thick sea ice used to survive from year to year, in Antarctica almost all the sea ice melts every year. That means the extent of winter sea ice changes rapidly in response to any change in conditions. This can be seen around the rapidly warming Antarctic Peninsula, where winter sea ice extent is falling 1 or 2 per cent each year. Here one small emperor colony, on the Dion Islands, has already died out. When it was discovered in 1948 it was home to 300 adults. By 1999, just 40 remained and 10 years later they were all gone. Though no one knows for sure what caused the colony's demise, it coincided with a decline in the duration of winter sea ice. On the peninsula, populations of the other Antarctic native penguins, the Adelie and chinstrap, are also plummeting, probably because of the changing environment and declining krill. Matters haven't been helped by an invasion of non-native gentoo penguins, and other species like the king and macaroni penguins could follow.

H What's happening on the peninsula today could be happening all around Antarctica in the decades to come. "With a doubling of greenhouse gas concentrations over the next century, we estimate that the extent of Antarctic sea ice would decrease by about one third," says John Turner, a climatologist with the British Antarctic Survey. Earlier this year the emperor penguin was added to the IUCN's Red List for species threatened with extinction in the near future — "near" meaning in a century or two. When Jenouvrier's team used the observations at Dumont d'Urville to predict what will happen as the continent warms, they concluded that the colony is likely to decline by 81 per cent by 2100 and be heading towards extinction.

I That is in line with a 2010 study by a team including Jenouvrier and David Ainley of the California-based ecological consultants H. T. Harvey and Associates. It predicted that all emperor colonies north of 70 degrees latitude — about 35 per cent of the total population — would decline or disappear if the world warms by 2℃, although a few colonies south of 73 degrees might grow a little. This might not sound too bad, but both these studies are based on what increasingly appear to be overly optimistic assumptions. If we continue as we are, the global temperature will climb above 2℃ before 2050, on course to a 5 or 6℃ rise by 2100. "If the earth warms by 5 or 6 degrees, I can't see that there's going to be much sea ice left anywhere on Earth," says Ainley. And if the sea ice vanishes, the emperor penguins will vanish too.
`,
  groups: [
    { type: 'matching-features', p: 1, listTitle: 'List of People', nb: true, options: ['Stephanie Jenouvrier', 'Gerald Kooyman', 'Phil Trathan', 'David Ainley', 'John Turner'],
      items: [
        { q: 'Penguin breeding is threatened by sea ice melting in advance.', a: 'C', ev: 'can cause catastrophic breeding failure', en: 'C (Phil Trathan) — Paragraph E: \'"Early break-up of sea ice can cause catastrophic breeding failure," says Trathan.\' Early break-up = melting in advance.', uz: 'C (Fil Treytan) — E paragrafi: \'"Dengiz muzining erta parchalanishi halokatli ko\'payish muvaffaqiyatsizligiga olib kelishi mumkin," deydi Treytan.\'' },
        { q: 'About 30% of sea ice would disappear in the future.', a: 'E', ev: 'would decrease by about one third', en: 'E (John Turner) — Paragraph H: Turner estimates \'the extent of Antarctic sea ice would decrease by about one third\'. One third ≈ 30%.', uz: 'E (Jon Terner) — H paragrafi: Terner \'Antarktida dengiz muzi hajmi taxminan uchdan bir qismga kamayishini\' taxmin qiladi. Uchdan bir ≈ 30%.' },
        { q: 'Penguins need constant sea ice for changing their feathers.', a: 'B', ev: 'reliant on stable sea ice for moulting', en: 'B (Gerald Kooyman) — Paragraph E: \'"The adults are reliant on stable sea ice for moulting, and for me, that\'s the greatest concern," says Gerald Kooyman.\' Moulting = changing feathers.', uz: 'B (Jerald Kuyman) — E paragrafi: \'"Kattalar pat almashtirish uchun barqaror dengiz muziga bog\'liq, men uchun bu eng katta tashvish," deydi Kuyman.\'' },
        { q: 'Dead chicks are easy to count after a storm.', a: 'A', ev: 'how many chicks have died', en: 'A (Stephanie Jenouvrier) — Paragraph C: \'"After a snowstorm, they can see how many eggs have got frozen, and how many chicks have died," says Stephanie Jenouvrier.\'', uz: 'A (Stefani Jenuvye) — C paragrafi: \'"Qor bo\'ronidan keyin ular qancha tuxum muzlaganini va qancha jo\'ja o\'lganini ko\'ra oladi," deydi Jenuvye.\'' },
        { q: 'No sea ice would be left if global temperature increased by a certain amount.', a: 'D', ev: 'I can\'t see that there\'s going to be much sea ice left anywhere on Earth', en: 'D (David Ainley) — Paragraph I: \'"If the earth warms by 5 or 6 degrees, I can\'t see that there\'s going to be much sea ice left anywhere on Earth," says Ainley.\'', uz: 'D (Devid Aynli) — I paragrafi: \'"Agar Yer 5-6 daraja isisa, Yerning hech qayerida ko\'p dengiz muzi qolishini tasavvur qilolmayman," deydi Aynli.\'' },
        { q: 'Sea ice provides the foundation for Antarctic ecology.', a: 'A', ev: 'The sea ice is the basis of the Antarctic ecosystem', en: 'A (Stephanie Jenouvrier) — Paragraph F: \'"The sea ice is the basis of the Antarctic ecosystem," says Jenouvrier.\' Basis = foundation.', uz: 'A (Stefani Jenuvye) — F paragrafi: \'"Dengiz muzi Antarktida ekotizimining asosidir," deydi Jenuvye.\' Basis = asos.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'It is the female emperor penguin that carries more of the incubation duty.', a: 'FALSE', ev: 'leaving the males behind to incubate it', en: 'FALSE — Paragraph A: after the egg is laid \'the females head back to sea to feed, leaving the males behind to incubate it.\' It is the MALE that does the incubating.', uz: 'FALSE — A paragrafi: tuxum qo\'yilgach \'urg\'ochilar ovqatlanish uchun dengizga qaytadi, erkaklarni tuxum bosish uchun qoldirib.\' Tuxumni ERKAK bosadi.' },
        { q: 'Evangelical Christians live a similar lifestyle to penguins.', a: 'NOT GIVEN', ev: 'held up as role models by evangelical Christians', en: 'NOT GIVEN — Paragraph A says the penguins \'have even been held up as role models by evangelical Christians\', but the text never says the Christians live a similar lifestyle.', uz: 'NOT GIVEN — A paragrafida pingvinlar \'evangelist xristianlar tomonidan namuna sifatida ko\'rsatilgani\' aytiladi, lekin ular o\'xshash turmush tarzida yashashi aytilmagan.' },
        { q: 'With advanced satellite photographs, fluctuation in penguin numbers is easily observed.', a: 'FALSE', ev: 'whether the overall number of birds is rising or falling', en: 'FALSE — Paragraph B: after the satellite census, \'it\'s impossible to say whether the overall number of birds is rising or falling.\'', uz: 'FALSE — B paragrafi: sun\'iy yo\'ldosh hisobidan keyin ham \'qushlarning umumiy soni ortayotgani yoki kamayayotganini aytish mumkin emas.\'' },
        { q: 'Strong winds caused by ozone depletion blow away the sea ice.', a: 'TRUE', ev: 'a consequence of ozone loss', en: 'TRUE — Paragraph F: sea ice increased because of \'stronger winds blowing sea ice further away from the land\' and \'the stronger winds are thought to be a consequence of ozone loss.\'', uz: 'TRUE — F paragrafi: muz ko\'paygan, chunki \'kuchliroq shamollar dengiz muzini quruqlikdan uzoqroqqa haydagan\' va \'kuchliroq shamollar ozon yo\'qolishining oqibati deb hisoblanadi.\'' }
      ] },
    { type: 'summary', p: 1, title: 'Why emperor penguins are vulnerable', limit: 1, prose: 'There are several reasons why emperor penguins are vulnerable to changes in sea ice. First of all, they are not {{}} enough to walk on the steep rocks found all over Antarctica, so without sea ice they would not be able to breed. Next, emperors need to {{}} at a certain time of year, and stable ice protects them from being killed by the freezing water. Finally, the emperor penguin\'s food, called {{}}, is also connected to the availability of sea ice.',
      items: [
        { a: 'agile', ev: 'enough to scale the steep rocks', en: 'AGILE — Paragraph D: \'They aren\'t agile enough to scale the steep rocks and ice precipices.\'', uz: 'AGILE — D paragrafi: \'Ular tik qoyalar va muz jarliklariga chiqish uchun yetarlicha chaqqon emas.\'' },
        { a: 'moult|molt', ev: 'every year in January or February', en: 'MOULT — Paragraph E: \'emperors moult every year in January or February. The birds would freeze to death if they tried to swim.\'', uz: 'MOULT — E paragrafi: \'imperator pingvinlari har yili yanvar yoki fevralda pat almashtiradi. Agar suzishga urinsa, muzlab o\'lardi.\'' },
        { a: 'krill', ev: 'is krill — and krill also depend on sea ice', en: 'KRILL — Paragraph F: \'the source of much of the penguins\' energy, directly or indirectly, is krill.\'', uz: 'KRILL — F paragrafi: \'pingvinlar energiyasining katta qismi manbai, bevosita yoki bilvosita, krill.\'' }
      ] }
  ],
  vocab: `
waddle | To walk with short steps, swaying from side to side | gandiraklab yurmoq
colony | A group of animals of one kind living together | koloniya, to'da
incubate | To sit on eggs to keep them warm until they hatch | tuxum bosmoq
huddle | To crowd closely together, especially for warmth | bir-biriga qisilib turmoq
evangelical | Relating to a Protestant Christian movement | evangelistik
breathtaking | Extremely impressive or beautiful | hayratlanarli
extinction | The dying out of a species | yo'q bo'lib ketish
exceedingly | Extremely; to a very great degree | o'ta darajada
census | An official count of a population | aholini ro'yxatga olish
estimate | An approximate calculation of a number | taxmin
comprehensive | Including everything that is needed | keng qamrovli
mortality | The number of deaths in a population | o'lim darajasi
agile | Able to move quickly and easily | chaqqon, epchil
precipice | A very steep rock face or cliff | tik jarlik
catastrophic | Causing sudden and very great damage | halokatli
persistent | Continuing over a long period of time | doimiy, uzluksiz
moult | To shed old feathers, hair or skin and grow new ones | tuk to'kmoq, pat almashtirmoq
floe | A sheet of floating ice | suzuvchi muz
ozone | A gas in the upper atmosphere that blocks harmful rays | ozon
demise | The end or failure of something | yo'q bo'lish, halokat
coincide | To happen at the same time as something else | bir vaqtga to'g'ri kelmoq
plummet | To fall very quickly and suddenly | keskin tushmoq
invasion | The arrival of large numbers of an unwanted species | bosqin, kirib kelish
climatologist | A scientist who studies climate | iqlimshunos
overly | Too much; excessively | haddan tashqari
optimistic | Expecting good things to happen | optimistik
`
};
