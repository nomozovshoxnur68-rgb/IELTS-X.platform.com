'use strict';
/* Feeding the World — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'feeding-the-world',
  title: 'Feeding the World',
  subtitle: 'Feeding the world while nurturing the planet doesn\'t necessarily mean going back to nature.',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['Matching Features', 'Yes No Not Given', 'Summary Completion'],
  text: `
The world's population continues to climb and, despite the rise of high-tech agriculture, 800 million people don't get enough to eat. Admittedly, this is often due to a lack of money, since the world actually produces enough for everyone. However, by 2050, we will have 9 billion mouths to feed, 3 billion more than today.

"Agriculture must become the solution to environmental problems in 50 years. If we don't have systems that make the environment better – not just hold the fort – then we're in trouble," says Kenneth Cassman, an agronomist at the University of Nebraska in America. That view was echoed by the Curry Report, a government panel that surveyed the future of farming in Britain.

Concerned consumers are facing what appears to be an ever-widening ideological divide. In one corner are the techno-optimists, who put their faith in genetically modified crops and improved agrochemicals. In the other are advocates of organic farming, who reject artificial chemicals and embrace back-to-nature techniques. Both sides cite plausible science to back their claims, leaving many people to believe we're faced with a stark choice between two mutually incompatible options.

Not so. If you set ideology aside and simply ask how the world can produce the food it needs with the least environmental cost, a new middle way opens. Like today's organic farming, the intelligent farming of the future should pay much more attention to the health of its soil and the ecosystem it is part of, as well as making shrewd and locally appropriate use of chemical fertilizers and pesticides. The most crucial ingredient in this new style of agriculture is not chemicals but information about what is happening in each field and how to respond.

Organic farming sounds attractive since an approach that rejects synthetic chemicals surely runs no risk of poisoning land and water, and its emphasis on natural ecosystems seems to be good for everyone. Perhaps these easy assumptions explain why sales of organic food across Europe are increasing by at least 50% a year. Going organic sounds idyllic, but it is also naïve and has its own suite of environmental costs, which can be worse than those of conventional farming, especially if it were to become the world norm.

Advocates of organic farming like to point out that fields organically managed can produce yields just as high as fields enhanced with synthetic fertilizers. For example, Bill Liebhardt at the Rodale Institute in Pennsylvania recently compiled the results of such comparisons for corn, wheat, soybeans, and tomatoes in the US and found that the organic fields averaged between 94 and 100 percent of the yields of nearby conventional crops.

But this optimistic picture tells only half the story. Organic farmers can't reach this yield every year if they want to build soil nutrients without synthetic fertilizers. They need to alternate with soil-building crops, and this is the biggest cost of organic farming. Vaclav Smil of the University of Manitoba in Winnipeg estimates that if farmers worldwide gave up the 80 million tonnes of synthetic fertilizer they now use each year, total grain production would fall by at least half. Either farms would have to double the amount of land they cultivate – at catastrophic cost to natural habitats – or billions of people would starve.

In short, the world needs chemical fertilizers, even though farmers in much of the temperate zone produce so much grain that they are hard-pressed to sell it at a profit. But if they were to cut back drastically on their fertilizer use and harvests were to shrink, grain prices would go up, making poor people hungrier. Besides the obvious moral cost of this approach, nothing destroys ecosystems more surely than hungry people who cannot afford to think about tomorrow because they are desperate to feed their children today.

Technologically advanced farmers can now monitor their yields and target their fertilizer to the parts of the field where it will do the most good, which, in turn, increases the yield. Eventually, farmers may incorporate long-term weather forecasts into their planning so they can cut back on fertilizer use when the weather is likely to make harvests poor anyway, says Ron Olson, an agronomist from Florida.

The challenge in moving towards a new, more intelligent farming of the future is as much political as it is technological. We already know how to build better soils, how to keep pests in check, and how to recognize when synthetic chemicals can provide the decisive edge to maximize yields. What's missing is political will. The time has come to step past the tired battle lines drawn up between organics advocates and agribusiness and enter the zone in between, where the real solutions lie.
`,
  groups: [
    { type: 'matching-features', p: 1, listTitle: 'List of People', options: ['Kenneth Cassman', 'Bill Liebhardt', 'Vaclav Smil', 'Ron Olson'],
      items: [
        { q: 'Without the use of synthetic fertilizers, large numbers of people would die of hunger.', a: 'C', ev: 'if farmers worldwide gave up the 80 million tonnes of synthetic fertilizer they now use each year, total grain production would fall by at least half', en: 'C. Paragraph 7: “if farmers worldwide gave up the 80 million tonnes of synthetic fertilizer they now use each year, total grain production would fall by at least half”. Smil adds that otherwise “billions of people would starve”.', uz: 'C. 7-xatbosh: Smil fikricha, sun’iy o‘g‘itsiz don hosili yarmiga kamayadi va milliardlab odam och qoladi.' },
        { q: 'We need agricultural methods that work for the environment.', a: 'A', ev: 'If we don\'t have systems that make the environment better', en: 'A. Paragraph 2: “If we don\'t have systems that make the environment better”. Cassman wants farming that improves the environment.', uz: 'A. 2-xatbosh: Cassman atrof-muhitni yaxshilaydigan dehqonchilik tizimi kerakligini aytadi.' },
        { q: 'In future, the quantity of fertilizer used will be linked to predicted harvests.', a: 'D', ev: 'they can cut back on fertilizer use when the weather is likely to make harvests poor anyway', en: 'D. Paragraph 9: “they can cut back on fertilizer use when the weather is likely to make harvests poor anyway”. Olson links fertilizer use to the expected harvest.', uz: 'D. 9-xatbosh: Olson o‘g‘it miqdori kutilayotgan hosilga qarab belgilanishini aytadi.' },
        { q: 'The output from organic soils is very nearly equal to that from fields treated with chemical fertilizers.', a: 'B', ev: 'the organic fields averaged between 94 and 100 percent of the yields of nearby conventional crops', en: 'B. Paragraph 6: “the organic fields averaged between 94 and 100 percent of the yields of nearby conventional crops”. 94–100% is very nearly equal.', uz: 'B. 6-xatbosh: Organik dalalar hosili oddiy dalalarning 94–100 foizini tashkil qilgan (Liebhardt).' }
      ] },
    { type: 'ynng', p: 1,
      items: [
        { q: 'There are only two real farming options worth considering.', a: 'NO', ev: 'leaving many people to believe we\'re faced with a stark choice between two mutually incompatible options', en: 'NO. Paragraph 3: “leaving many people to believe we\'re faced with a stark choice between two mutually incompatible options”. The writer answers “Not so” and offers a middle way.', uz: 'NO. 3-xatbosh: Muallif “Unday emas” deb, o‘rta yo‘l – uchinchi variant borligini aytadi.' },
        { q: 'Farmers need to act on locally relevant information.', a: 'YES', ev: 'information about what is happening in each field and how to respond', en: 'YES. Paragraph 4: “information about what is happening in each field and how to respond”. Information about each field is locally relevant information.', uz: 'YES. 4-xatbosh: Har bir daladagi holat haqidagi ma’lumot va unga mos harakat eng muhim omil.' },
        { q: 'Chemical fertilizers are expensive to produce.', a: 'NOT GIVEN', ev: 'the world needs chemical fertilizers', en: 'NOT GIVEN. Paragraph 8: “the world needs chemical fertilizers”. Their importance is discussed, but the cost of producing them is not.', uz: 'NOT GIVEN. 8-xatbosh: O‘g‘itlar zarurligi aytilgan, ularni ishlab chiqarish narxi haqida ma’lumot yo‘q.' },
        { q: 'Successful organic farming requires crop rotation.', a: 'YES', ev: 'They need to alternate with soil-building crops', en: 'YES. Paragraph 7: “They need to alternate with soil-building crops”. Alternating crops = crop rotation.', uz: 'YES. 7-xatbosh: Organik dehqonlar ekinlarni almashlab ekishi kerak.' },
        { q: 'Farmers are unable to meet demand for grain in temperate zones.', a: 'NO', ev: 'farmers in much of the temperate zone produce so much grain that they are hard-pressed to sell it at a profit', en: 'NO. Paragraph 8: “farmers in much of the temperate zone produce so much grain that they are hard-pressed to sell it at a profit”. They produce too much, not too little.', uz: 'NO. 8-xatbosh: Mo‘tadil mintaqa dehqonlari donni ortig‘i bilan yetishtiradi, demak talabni qondira oladi.' }
      ] },
    { type: 'summary', p: 1, limit: 2, prose: 'A leading American agronomist is concerned that unless we improve our approach to food production, the world will face serious shortages by the year 2050. A government team which looked ahead at British {{}} came up with a similar prediction. The pro-technology lobby believes in using crops which are {{}} as well as relying heavily on agro-chemicals. On the other hand, {{}} farmers believe passionately in natural techniques. The real problem is, however, that both natural and {{}} fertilizers damage the ecosystem. The move towards a more sensible approach to farming is being hampered by a lack of political will. We need to steer a middle course if we are to solve the world\'s food problems.',
      items: [
        { a: 'farming', ev: 'a government panel that surveyed the future of farming in Britain', en: 'farming. Paragraph 2: “a government panel that surveyed the future of farming in Britain”. “Panel” = team; “surveyed the future” = looked ahead.', uz: 'farming. 2-xatbosh: Hukumat guruhi Britaniyada dehqonchilik (farming) kelajagini o‘rgangan.' },
        { a: 'genetically modified', ev: 'put their faith in genetically modified crops and improved agrochemicals', en: 'genetically modified. Paragraph 3: “put their faith in genetically modified crops and improved agrochemicals”. Techno-optimists are the pro-technology lobby.', uz: 'genetically modified. 3-xatbosh: Texnologiya tarafdorlari geni o‘zgartirilgan (genetically modified) ekinlarga ishonadi.' },
        { a: 'organic', ev: 'advocates of organic farming, who reject artificial chemicals and embrace back-to-nature techniques', en: 'organic. Paragraph 3: “advocates of organic farming, who reject artificial chemicals and embrace back-to-nature techniques”. “Back-to-nature” = natural techniques.', uz: 'organic. 3-xatbosh: Organik (organic) dehqonchilik tarafdorlari tabiiy usullarni yoqlaydi.' },
        { a: 'synthetic', ev: 'an approach that rejects synthetic chemicals', en: 'synthetic. Paragraph 5: “an approach that rejects synthetic chemicals”. The opposite of natural fertilizers is synthetic fertilizers.', uz: 'synthetic. 5-xatbosh: Tabiiy o‘g‘itning aksi – sun’iy (synthetic) o‘g‘it.' }
      ] }
  ],
  vocab: `
echo {echoed} (v) | to repeat or agree with an idea | takrorlamoq, qo‘llab-quvvatlamoq
ideological (adj) | based on a set of beliefs | mafkuraviy
advocate {advocates} (n) | a person who supports an idea | tarafdor
stark (adj) | very clear and unpleasant | keskin
incompatible (adj) | not able to exist together | mos kelmaydigan
shrewd (adj) | clever and showing good judgement | farosatli
idyllic (adj) | peaceful and beautiful, perfect | orombaxsh, benuqson
naïve (adj) | too ready to believe simple ideas | sodda
compile {compiled} (v) | to collect information together | to‘plamoq
starve (v) | to suffer or die from hunger | och qolmoq
drastically (adv) | in an extreme way | keskin
desperate (adj) | in great need, with little hope | noiloj
`
};
