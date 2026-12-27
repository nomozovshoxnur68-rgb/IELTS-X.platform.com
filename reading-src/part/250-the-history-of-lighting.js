'use strict';
/* The History of Lighting — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-history-of-lighting',
  title: 'The History of Lighting',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Table Completion'],
  text: `
## Candlelight

We forget how painfully dark the world once was. A candle – a good candle – provides barely a hundredth of the illumination of a single 100 watt light bulb, and yet candles provided most of the world's artificial illumination before the arrival of electricity.

Candles were of two types: tallow and wax. Tallow, made from animal fat, had the great advantage that, as it could be made at home as a by-product of any animal which also supplied food to eat, it was plentiful and cheap. But tallow candles melted extremely quickly and had to be frequently replaced, they burned with an uneven light, and also they smelled very unpleasant. Far superior in all these respects were candles made of beeswax. These gave a steadier light, but they cost about four times as much, and tended to be used only on special occasions.

## Oil lamps

Before the advent of electricity, for those who could afford it, oil lamps were the most efficient option, but the cost was prohibitive for most people, and oil lamps were dirty and needed cleaning daily. Even over the course of an evening, a lamp might lose 40% of its illuminating power as its glass chimney accumulated an increasingly thick layer of black soot.

Until the late 18th century, the quality of oil lighting had remained unchanged for some 3,000 years. But in 1783 a Swiss physicist named Ami Argand invented an oil lamp that increased lighting levels dramatically by ensuring more oxygen reached the flame. The Argand lamp also came with a knob, a novelty that allowed the user to adjust the flame's level of brightness. The best oil light was produced by whale oil, and the best type of whale oil was spermaceti from the head of the sperm whale. However, getting such oil was a difficult and dangerous business and by the 1850s, a gallon (4.55 litres) of whale oil sold for $2.50 - half the average weekly wage.

## Gas lighting

For the well-to-do in many large cities, gas was an additional option from about 1820. Mostly, however, it was used in businesses and for street lighting, and didn't become common in homes until closer to the middle of the century. Gas had many drawbacks. Those who worked in gas-supplied offices or visited gas-lit theatres, for example, often complained of headaches and nausea. To minimise that problem, gas lights were sometimes erected outside windows to light the interior. If installed indoors, they tended to blacken ceilings, discolour fabrics, corrode metal and leave greasy marks on every horizontal surface. Gas also needed some care in use. Most gas-supply companies reduced gas flow through their pipes during the day when demand was low. So anyone lighting a gas jet during the day had to open the tap wide to get a decent light. But later in the day as the companies increased the gas flow, the light could flare dangerously, scorching ceilings or even starting fires, wherever someone had forgotten to turn down the tap.

Gas had one irresistible advantage, however. It was bright – at least compared with anything else the pre-electric world knew. The average room with gas was 20 times brighter than without it. It provided wonderful overall illumination. At home in the evening, people read more and stayed up later. It is no coincidence that the mid-19th century saw a sudden and lasting boom in newspapers, magazines, books and sheet music.

## Electricity

One natural phenomenon known to science by the early 19th century had the promise to eliminate most of the dangers and shortcomings of candles and gas: electricity. Electricity had great potential, but it was hard to devise practical applications for it. Then, in 1846, rather unexpectedly, a man named Frederick Hale Holmes, patented an electric arc light. Holmes' light was made by generating an electric current and forcing it to jump between two carbon rods, the result being a blindingly bright light. Arc lighting, however, was never a huge success because it was expensive and needed constant attention to run smoothly. In the early 1870s, Hermann Sprengel, a German chemist working in London, came up with a device that proved crucial to making electrical household illumination possible. Sprengel found that he could decrease the air in a glass chamber to one-millionth its normal volume. This meant that light inside the chamber could shine for hundreds of hours. All that was needed was to find a suitable material for the 'filament' which would glow inside it. The most determined search was undertaken in 1877 by Thomas Edison, already America's most renowned inventor. After trying out a large number of possibilities from the far corners of the world, Edison finally hit upon a piece of thread which had been carbonised.

This treatment seemed to work successfully and the light would burn for many hours. When Edison's first practical installation came it was lastingly significant. He wired a whole district of New York City and, on the afternoon of 4 September 1882, Edison operated a switch that illuminated 800 electric bulbs in 85 businesses that had signed up to his scheme. By modern standards those first lights were pretty feeble, but to people of the time the electric light appeared miraculous.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Tallow candles provided a steady and pleasant light that lasted for a long time.', a: 'FALSE', ev: 'tallow candles melted extremely quickly and had to be frequently replaced, they burned with an uneven light, and also they smelled very unpleasant', en: 'FALSE. Paragraph 2: “tallow candles melted extremely quickly and had to be frequently replaced, they burned with an uneven light, and also they smelled very unpleasant”. “Uneven”, “unpleasant” and “quickly” are all the opposite.', uz: 'FALSE. 2-xatbosh: Mol yog‘idan qilingan sham tez erigan, notekis yongan va yomon hidlangan.' },
        { q: 'Beeswax candles were more expensive than tallow candles.', a: 'TRUE', ev: 'These gave a steadier light, but they cost about four times as much', en: 'TRUE. Paragraph 2: “These gave a steadier light, but they cost about four times as much”. “Four times as much” = more expensive.', uz: 'TRUE. 2-xatbosh: Asalari mumidan qilingan sham to‘rt baravar qimmat bo‘lgan.' },
        { q: 'The Argand lamp improved the brightness of oil lamps by allowing more air to reach the flame.', a: 'TRUE', ev: 'increased lighting levels dramatically by ensuring more oxygen reached the flame', en: 'TRUE. Paragraph 4: “increased lighting levels dramatically by ensuring more oxygen reached the flame”. Oxygen is in the air.', uz: 'TRUE. 4-xatbosh: Argand chirog‘ida olovga ko‘proq kislorod yetgan.' },
        { q: 'Whale oil was easily obtained and inexpensive in the 1850s.', a: 'FALSE', ev: 'getting such oil was a difficult and dangerous business and by the 1850s, a gallon (4.55 litres) of whale oil sold for $2.50 - half the average weekly wage', en: 'FALSE. Paragraph 4: “getting such oil was a difficult and dangerous business and by the 1850s, a gallon (4.55 litres) of whale oil sold for $2.50 - half the average weekly wage”. “Difficult” and “half the weekly wage” = not easy or cheap.', uz: 'FALSE. 4-xatbosh: Kit yog‘ini olish qiyin, narxi baland bo‘lgan.' },
        { q: 'Gas lighting was first used mainly for public and commercial purposes before becoming common in homes.', a: 'TRUE', ev: 'it was used in businesses and for street lighting, and didn\'t become common in homes until closer to the middle of the century', en: 'TRUE. Paragraph 5: “it was used in businesses and for street lighting, and didn\'t become common in homes until closer to the middle of the century”. Public and commercial use came first.', uz: 'TRUE. 5-xatbosh: Gaz avval ko‘cha va korxonalarda ishlatilgan.' },
        { q: 'Reading and leisure activities at home increased after gas lighting became available.', a: 'TRUE', ev: 'At home in the evening, people read more and stayed up later', en: 'TRUE. Paragraph 6: “At home in the evening, people read more and stayed up later”. The same paragraph gives the reason: gas was bright.', uz: 'TRUE. 6-xatbosh: Gaz chirog‘i tufayli odamlar ko‘proq o‘qigan.' }
      ] },
    { type: 'table', p: 1, title: 'The development of artificial lighting', limit: 1, headers: ['Period', 'Type of lighting', 'Notes'], rows: [['Before 18th century', 'Candles', '• two main types: tallow and {{}}\n• tallow candles were cheap but melted quickly'], ['1783', 'Oil lamp', '• improved by Ami Argand to increase {{}} levels\n• brightest oil came from the sperm {{}}'], ['From about 1820', 'Gas lighting', '• used mainly in businesses and for {{}} lighting\n• could cause headaches and {{}}'], ['19th century', 'Arc light', '• invented by Frederick Hale Holmes using two {{}} rods'], ['1882 onwards', 'Electric light bulb', '• Edison used a carbonised {{}} as the filament and illuminated 800 bulbs in New York City']], instruction: 'Complete the table below. Choose ONE WORD ONLY from the passage for each answer.',
      items: [
        { a: 'wax', ev: 'Candles were of two types: tallow and wax', en: 'wax. Paragraph 2: “Candles were of two types: tallow and wax”. The two types are named.', uz: 'wax. 2-xatbosh: Shamlarning ikkinchi turi – mum (wax).' },
        { a: 'lighting', ev: 'an oil lamp that increased lighting levels dramatically', en: 'lighting. Paragraph 4: “an oil lamp that increased lighting levels dramatically”. “Increased” = to increase.', uz: 'lighting. 4-xatbosh: Yorug‘lik (lighting) darajasi oshgan.' },
        { a: 'whale', ev: 'the best type of whale oil was spermaceti from the head of the sperm whale', en: 'whale. Paragraph 4: “the best type of whale oil was spermaceti from the head of the sperm whale”. “Best oil light” = brightest.', uz: 'whale. 4-xatbosh: Eng yaxshi yog‘ kashalotdan (sperm whale) olingan.' },
        { a: 'street', ev: 'it was used in businesses and for street lighting', en: 'street. Paragraph 5: “it was used in businesses and for street lighting”. “Mostly” = mainly.', uz: 'street. 5-xatbosh: Gaz ko‘cha (street) yoritishda ishlatilgan.' },
        { a: 'nausea', ev: 'often complained of headaches and nausea', en: 'nausea. Paragraph 5: “often complained of headaches and nausea”. The people were in gas-lit places.', uz: 'nausea. 5-xatbosh: Gaz bosh og‘rig‘i va ko‘ngil aynishiga (nausea) sabab bo‘lgan.' },
        { a: 'carbon', ev: 'generating an electric current and forcing it to jump between two carbon rods', en: 'carbon. Paragraph 7: “generating an electric current and forcing it to jump between two carbon rods”. The rods were made of carbon.', uz: 'carbon. 7-xatbosh: Tok ikki uglerod (carbon) sterjen orasidan o‘tgan.' },
        { a: 'thread', ev: 'Edison finally hit upon a piece of thread which had been carbonised', en: 'thread. Paragraph 7: “Edison finally hit upon a piece of thread which had been carbonised”. It was used as the filament.', uz: 'thread. 7-xatbosh: Edison kuydirilgan ip (thread) ishlatgan.' }
      ] }
  ],
  vocab: `
illumination (n) | light | yoritilish
by-product (n) | something produced while making something else | qo‘shimcha mahsulot
superior (adj) | better | afzalroq
advent (n) | the arrival of something important | paydo bo‘lishi
prohibitive (adj) | too expensive for most people | juda qimmat
accumulate {accumulated} (v) | to collect over time | to‘plamoq
soot (n) | black powder from burning | qurum
novelty (n) | something new and unusual | yangilik
well-to-do (adj) | rich | badavlat
drawback {drawbacks} (n) | a disadvantage | kamchilik
nausea (n) | the feeling that you may vomit | ko‘ngil aynishi
corrode (v) | to destroy metal slowly | zanglatmoq
scorch {scorching} (v) | to burn the surface of | kuydirmoq
devise (v) | to invent a way of doing something | o‘ylab topmoq
renowned (adj) | famous | mashhur
feeble (adj) | weak | zaif
`
};
