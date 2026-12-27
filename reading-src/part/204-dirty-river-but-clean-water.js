'use strict';
/* Dirty River But Clean Water — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'dirty-river-but-clean-water',
  title: 'Dirty River But Clean Water',
  subtitle: 'Why some rivers need their floods back',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Flow-chart Completion'],
  lettered: true,
  text: `
Floods can occur in rivers when the flow rate exceeds the capacity of the river channel, particularly at bends or meanders in the waterway. Floods often cause damage to homes and businesses if they are in the natural flood plains of rivers. While riverine flood damage can be eliminated by moving away from rivers and other bodies of water, people have traditionally lived and worked by rivers because the land is usually flat and fertile and because rivers provide easy travel and access to commerce and industry.

A Fire and flood are two of humanity's worst nightmares. People have, therefore, always sought to control them. Forest fires are snuffed out quickly. The flow of rivers is regulated by weirs and dams. At least, that is how it used to be. But foresters have learned that forests need fires to clear out the brash and even to get seeds to germinate. And a similar revelation is now dawning on hydrologists. Rivers – and the ecosystems they support – need floods. That is why a man-made torrent has been surging down the Grand Canyon. By Thursday March 6th it was running at full throttle, which was expected to be sustained for 60 hours.

B Floods once raged through the canyon every year. Spring snow from as far away as Wyoming would melt and swell the Colorado river to a flow that averaged around 1,500 cubic metres (50,000 cubic feet) a second. Every eight years or so, that figure rose to almost 3,000 cubic metres. These floods infused the river with sediment, carved its beaches and built its sandbars.

C However, in the four decades since the building of the Glen Canyon dam, just upstream of the Grand Canyon, the only sediment that it has collected has come from tiny, undammed tributaries. Even that has not been much use as those tributaries are not powerful enough to distribute the sediment in an ecologically valuable way.

D This lack of flooding has harmed local wildlife. The humpback chub, for example, thrived in the rust-red waters of the Colorado. Recently, though, its population has crashed. At first sight, it looked as if the reason was that the chub were being eaten by trout introduced for sport fishing in the mid-20th century. But trout and chub co-existed until the Glen Canyon dam was built, so something else is going on. Steve Gloss, of the United States' Geological Survey (USGS), reckons that the chub's decline is the result of their losing their most valuable natural defense, the Colorado's rusty sediment. The chub were well adapted to the poor visibility created by the thick, red water which gave the river its name, and depended on it to hide from predators. Without the cloudy water the chub became vulnerable.

E And the chub are not alone. In the years since the Glen Canyon dam was built, several species have vanished altogether. These include the Colorado pike-minnow, the razorback sucker and the round-tail chub. Meanwhile, aliens including fathead minnows, channel catfish and common carp, which would have been hard put to survive in the savage waters of the undammed canyon, have moved in.

F So flooding is the obvious answer. Unfortunately, it is easier said than done. Floods were sent down the Grand Canyon in 1996 and 2004 and the results were mixed. In 1996 the flood was allowed to go on too long. To start with, all seemed well. The floodwaters built up sandbanks and infused the river with sediment. Eventually, however, the continued flow washed most of the sediment out of the canyon. This problem was avoided in 2004, but unfortunately, on that occasion, the volume of sand available behind the dam was too low to rebuild the sandbanks. This time, the USGS is convinced that things will be better. The amount of sediment available is three times greater than it was in 2004. So if a flood is going to do some good, this is the time to unleash one.

G Even so, it may turn out to be an empty gesture. At less than 1,200 cubic metres a second, this flood is smaller than even an average spring flood, let alone one of the mightier deluges of the past. Those glorious inundations moved massive quantities of sediment through the Grand Canyon, wiping the slate dirty, and making a muddy mess of silt and muck that would make modern river rafters cringe.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Damage caused by fire is worse than that caused by flood.', a: 'NOT GIVEN', ev: 'Fire and flood are two of humanity\'s worst nightmares', en: 'NOT GIVEN. Paragraph A: “Fire and flood are two of humanity\'s worst nightmares”. The two are not compared.', uz: 'NOT GIVEN. A-xatbosh: Yong‘in va suv toshqini zarari solishtirilmagan.' },
        { q: 'The flood peaks at almost 1,500 cubic metres every eight years.', a: 'FALSE', ev: 'Every eight years or so, that figure rose to almost 3,000 cubic metres', en: 'FALSE. Paragraph B: “Every eight years or so, that figure rose to almost 3,000 cubic metres”. 1,500 was the yearly average, not the eight-year peak.', uz: 'FALSE. B-xatbosh: Har sakkiz yilda 1500 emas, deyarli 3000 kub metrga yetgan.' },
        { q: 'The contribution of sediments delivered by tributaries has little impact.', a: 'TRUE', ev: 'Even that has not been much use as those tributaries are not powerful enough to distribute the sediment', en: 'TRUE. Paragraph C: “Even that has not been much use as those tributaries are not powerful enough to distribute the sediment”. “Not much use” = little impact.', uz: 'TRUE. C-xatbosh: Irmoqlar kuchsiz, shuning uchun ular keltirgan cho‘kindi deyarli foyda bermaydi.' },
        { q: 'The decreasing number of chubs is always caused by the introduction of trout since the mid-20th century.', a: 'FALSE', ev: 'But trout and chub co-existed until the Glen Canyon dam was built, so something else is going on', en: 'FALSE. Paragraph D: “But trout and chub co-existed until the Glen Canyon dam was built, so something else is going on”. The real reason is the loss of the rusty sediment.', uz: 'FALSE. D-xatbosh: Kamayishning sababi gulmohi (trout) emas, balki loyqa suvning yo‘qolishi.' },
        { q: 'It seemed that the artificial flood in 1996 had achieved success partly at the very beginning.', a: 'TRUE', ev: 'To start with, all seemed well', en: 'TRUE. Paragraph F: “To start with, all seemed well”. “To start with” = at the very beginning.', uz: 'TRUE. F-xatbosh: 1996-yilgi toshqin boshida muvaffaqiyatli ko‘ringan.' },
        { q: 'In fact, the yield of artificial flood water is smaller than an average natural flood at present.', a: 'TRUE', ev: 'At less than 1,200 cubic metres a second, this flood is smaller than even an average spring flood', en: 'TRUE. Paragraph G: “At less than 1,200 cubic metres a second, this flood is smaller than even an average spring flood”. The man-made flood is smaller than a natural one.', uz: 'TRUE. G-xatbosh: Sun’iy toshqin oddiy bahorgi toshqindan ham kichik.' },
        { q: 'Mighty floods drove fast-moving flows with clean and high-quality water.', a: 'NOT GIVEN', ev: 'Those glorious inundations moved massive quantities of sediment through the Grand Canyon', en: 'NOT GIVEN. Paragraph G: “Those glorious inundations moved massive quantities of sediment through the Grand Canyon”. The quality of the water is not discussed.', uz: 'NOT GIVEN. G-xatbosh: Suvning tozaligi yoki sifati haqida aytilmagan.' }
      ] },
    { type: 'flowchart', p: 1, title: 'The eco-impact of the Canyon Dam', limit: 2, boxes: ['Floods are people’s nightmare. In the past, floods raged through the canyon every year. The snow from as far away as Wyoming would melt in the season of {{}} and cause a peak flow in the Colorado river.', 'In the four decades after the Glen Canyon dam was built, the only {{}} it could gather came from tiny, undammed tributaries.', 'The humpback chub population fell. Why?', 'Several species disappeared, including the Colorado pike-minnow, the {{}} and the round-tail chub. Meanwhile, others moved in, such as fathead minnows, channel catfish and {{}}.', 'The chub had depended on the poor {{}} in the thick red water to hide from predators.', 'In 2004 the volume of {{}} available behind the dam was too low to rebuild the sandbanks.'],
      items: [
        { a: 'spring', ev: 'Spring snow from as far away as Wyoming would melt', en: 'spring. Paragraph B: “Spring snow from as far away as Wyoming would melt”. The snow melted in spring.', uz: 'spring. B-xatbosh: Qor bahorda (spring) erigan.' },
        { a: 'sediment', ev: 'the only sediment that it has collected has come from tiny, undammed tributaries', en: 'sediment. Paragraph C: “the only sediment that it has collected has come from tiny, undammed tributaries”. “Collected” = gathered.', uz: 'sediment. C-xatbosh: To‘g‘on faqat kichik irmoqlardan cho‘kindi (sediment) yig‘gan.' },
        { a: 'razorback sucker', ev: 'These include the Colorado pike-minnow, the razorback sucker and the round-tail chub', en: 'razorback sucker. Paragraph E: “These include the Colorado pike-minnow, the razorback sucker and the round-tail chub”. The missing name is in the middle of the list.', uz: 'razorback sucker. E-xatbosh: Yo‘qolgan turlar ro‘yxatidagi ikkinchi nom.' },
        { a: 'common carp', ev: 'aliens including fathead minnows, channel catfish and common carp', en: 'common carp. Paragraph E: “aliens including fathead minnows, channel catfish and common carp”. “Aliens” are species from outside.', uz: 'common carp. E-xatbosh: Yangi kelgan turlardan oxirgisi – common carp.' },
        { a: 'visibility', ev: 'The chub were well adapted to the poor visibility created by the thick, red water', en: 'visibility. Paragraph D: “The chub were well adapted to the poor visibility created by the thick, red water”. The cloudy water hid the chub from predators.', uz: 'visibility. D-xatbosh: Loyqa suvdagi past ko‘rinish (visibility) baliqni yirtqichlardan yashirgan.' },
        { a: 'sand', ev: 'the volume of sand available behind the dam was too low to rebuild the sandbanks', en: 'sand. Paragraph F: “the volume of sand available behind the dam was too low to rebuild the sandbanks”. This was the problem in 2004.', uz: 'sand. F-xatbosh: 2004-yilda to‘g‘on ortidagi qum (sand) yetarli bo‘lmagan.' }
      ] }
  ],
  vocab: `
capacity (n) | the amount that something can hold | sig‘im
fertile (adj) | good for growing plants | unumdor
snuff out {snuffed out} (phr v) | to put out a fire | o‘chirmoq
germinate (v) | to start growing from a seed | unib chiqmoq
revelation (n) | a surprising new fact | kutilmagan kashfiyot
torrent (n) | a large amount of fast water | sel, kuchli oqim
sediment (n) | sand and mud carried by water | cho‘kindi
tributary {tributaries} (n) | a small river that flows into a larger one | irmoq
thrive {thrived} (v) | to grow or develop well | gullab-yashnamoq
predator {predators} (n) | an animal that eats other animals | yirtqich
vulnerable (adj) | easily harmed | himoyasiz
vanish {vanished} (v) | to disappear | yo‘q bo‘lmoq
unleash (v) | to release something powerful | qo‘yib yubormoq
deluge {deluges} (n) | a very large flood | katta toshqin
`
};
