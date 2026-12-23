'use strict';
/* Marine Diversity — Reading Passage 3, Questions 27–40. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'marine-diversity',
  title: 'Marine Diversity',
  passageLabel: 'Passage 3',
  cardTypes: ['Matching Information', 'Multiple Choice', 'Summary Completion'],
  images: ['/assets/img/reading-part/marine-diversity.jpg'],
  lettered: true,
  text: `
Everybody knows that global fish stocks are heading for collapse. That is why governments try to limit the amount of fish taken out of the sea. But recent research suggests that the world is going about it in the wrong way - that fish stocks would fare better if effort were made to protect entire ecosystems rather than individual species.

A There is plenty of data to prove the importance of diversity on dry land. Until recently, however, there was little evidence that the same was the case in the oceans, which make up 90% of the biosphere, and on which a billion people rely for their livelihoods. In order to establish whether diversity matters in the sea, as well as on land, 11 marine biologists and three economists have spent the past three years crunching all the numbers they could lay their hands on. These ranged from the current United Nations Food and Agriculture Organization's database, to information hundreds of years old, gleaned from kitchen records and archaeology. The results of their comprehensive analysis have been published in a report in the journal Science.

B According to this report, marine biodiversity matters because it is variety per se that delivers services - such as maintaining water quality and processing nutrients to humans, as well as the goods people reap from the sea. It also ensures these goods and services recover relatively rapidly after an accident or natural disturbance. The report is silent on exactly how biodiversity protects these things - merely showing that it does. Earlier work though has shown some possible mechanisms. One example from a study in Jamaica showed that continually removing algae-grazers from a reef allowed the algae to overwhelm the coral.

C The most recent study which is referred to in the report was led by Dr Boris Worm of Dalhousie University, in Halifax, Canada. Dr Worm divided the available material into four separate sets. He and his team of marine ecologists found the same results from different sets of data, in different types of marine ecosystems and at different scales. In the first set, the team re-examined 32 small-scale experiments in which researchers had altered the variety of sea life and recorded what happened. Overall, each of the six ecosystem processes examined – which included the maintenance of stability and the improvement of water quality – worked better when there were more species than when there were fewer. This is not as obvious as it may seem. Until now, some scientists have thought that many individuals of the same species with certain talents could perform specific tasks better than the same number of individuals from different species. For example, one type of seagrass may process nutrients more effectively than other types, so a bed devoted entirely to the talented seagrass might be expected to conduct the processing better than a mixed area. Dr Worm's research suggests this is not so.

D Secondly, Dr Worm considered a set of data about estuaries, areas where rivers meet the sea. Although marine extinctions are uncovered slowly on a global scale, local disappearances in estuaries are much more readily apparent. In the study, they collected long-term records from the last 2000 years from 12 coastal areas in Europe and North America, including information on the Roman elimination of the Dalmatian pelican from the Wadden Sea and the removal of the Atlantic sturgeon from Chesapeake Bay and Delaware Bay. Analysing this data revealed, for example, that estuaries and coastlines are less able to maintain water quality as the number of species falls. People desert the beaches, coastlines become more liable to flooding and blooms of algae are more likely to gain a footing.

E This theory regarding water quality was tested on a third set of data - records kept by the United Nations from 1950 to 2003 of the fish and invertebrates caught in large expanses of the ocean all around the world. This data makes up 83% of all records of all catches of fish over the past half-century. Dr Worm and his colleagues discovered that the more species an ocean region has, the more robustly it seems to cope with over-exploitation.

F The findings suggest that governments should rethink the way they try to control fisheries. Marine reserves are common in the tropics, but policymakers in temperate countries tend to focus on one species at a time to control numbers of that species caught. They might do better to spend more time thinking about ecosystems and less haggling over fishing quotas. Some governments claim to have already come round to the idea. In America, Britain and Canada, officials are considering how to redraft fisheries policy. Scientists hope that the move will push the inevitable compromise between their proposals and fishermen's aspirations closer to their way.

G Dr Worm's fourth analysis showed that the damage could be reversed. In it, he pooled data from areas where fishing had been banned, either because stocks had collapsed or because the space had been designated as a marine reserve. These included Georges Bank off the east coast of America and Canada, where disastrous overfishing for cod threatened to cause the collapse of stocks. On average, the number of species in the 44 sites increased by 23% after the ban. In the areas around the protected regions fishermen reported catching, on average four times as many fish per trip as previously. The researchers also examined whether the recovery was sufficient to make the protected areas more resilient to storms and changes in temperature, but the results were not statistically significant. Dr Worm concludes that unless urgent measures are taken, commercial fish stocks will collapse completely by 2048. The date may be spuriously precise, but the danger is there.
`,
  groups: [
    { type: 'matching-info', count: 7, p: 3, items: [
      { q: 'mention of the area of the world covered by seas', a: 'A', ev: 'the oceans, which make up 90% of the biosphere', en: 'The size of the oceans is given.', uz: 'Okeanlar biosferaning 90 foizini tashkil qiladi.' },
      { q: 'a recommendation regarding future planning of an industry that is reliant on the sea', a: 'F', ev: 'governments should rethink the way they try to control fisheries', en: '“Should rethink” is the recommendation; the industry is fishing.', uz: 'Hukumatlarga baliqchilikni boshqarishni qayta ko‘rib chiqish tavsiya qilingan.' },
      { q: 'findings that contradict existing beliefs about marine life diversity', a: 'C', ev: 'Dr Worm’s research suggests this is not so', en: 'Some scientists thought one talented species was better.', uz: 'Tadqiqot olimlarning avvalgi fikriga zid chiqqan.' },
      { q: 'a reference to something that has not been stated in the new research', a: 'B', ev: 'The report is silent on exactly how biodiversity protects these things', en: '“Is silent on” = does not state.', uz: 'Hisobotda bioxilma-xillik qanday himoya qilishi aytilmagan.' },
      { q: 'an effect of changes in marine life on human use of seaside areas', a: 'D', ev: 'People desert the beaches, coastlines become more liable to flooding', en: 'People leave the beaches.', uz: 'Turlar kamaysa, odamlar plyajlarni tashlab ketadi.' }
    ] },
    { type: 'mcq-multi', p: 3, items: [
      { q: 'Which THREE of the following statements are true of the research led by Dr Worm?', a: 'B,D,E', ev: ['found the same results from different sets of data', 'worked better when there were more species than when there were fewer', 'they collected long-term records from the last 2000 years'], en: 'B: the same results from different sets. D: more species = better processes. E: records of the last 2000 years are historical data.', uz: 'B – hamma ma’lumotlardan bir xil natija; D – tur ko‘p bo‘lsa, ekologiya yaxshi; E – 2000 yillik tarixiy ma’lumot ishlatilgan.', opts: ['It relied on data produced specifically for the study.', 'It produced consistent results from all sets of data that were analysed.', 'The availability of research personnel limited the areas that could be studied.', 'It found that the greater the number of species, the better it is for the marine ecology.', 'It took into account historical data.', 'It took considerable time for the researchers to obtain fish from all over the globe for the study.', 'Marine reserves were established in the tropics as a result.'] }
    ] },
    { type: 'summary', limit: 1, title: 'The findings of Dr Worm’s research', prose: 'Dr Worm’s research has implications for governments who have the responsibility to manage {{}}. More attention should be paid to {{}} and biodiversity rather than to protecting particular species. In fact any agreement between fishermen and marine scientists is likely to be a {{}}. Worm’s fourth analysis demonstrated that restricting fishing in an area can allow any negative impacts from species loss to be {{}}. But it is not clear whether an area that has been {{}} is then less at risk from climate and weather alterations. If no action is taken, Dr Worm predicts that within 50 years there will be a total {{}} of fish stocks.', p: 3, items: [
      { a: 'fisheries', ev: 'governments should rethink the way they try to control fisheries', en: '“Control” = manage.', uz: 'Hukumatlar baliqchilikni boshqaradi.' },
      { a: 'ecosystems', ev: 'They might do better to spend more time thinking about ecosystems', en: 'Ecosystems, not one species at a time.', uz: 'Alohida tur emas, butun ekotizim haqida o‘ylash kerak.' },
      { a: 'compromise', ev: 'the inevitable compromise between their proposals and fishermen’s aspirations', en: '“Inevitable” = likely to happen.', uz: 'Olimlar va baliqchilar o‘rtasida murosa bo‘ladi.' },
      { a: 'reversed', ev: 'Dr Worm’s fourth analysis showed that the damage could be reversed', en: '“Damage” = negative impacts.', uz: 'To‘rtinchi tahlil zararni ortga qaytarish mumkinligini ko‘rsatgan.' },
      { a: 'protected', ev: 'sufficient to make the protected areas more resilient to storms and changes in temperature', en: 'The results on this “were not statistically significant”.', uz: 'Himoyalangan hududlar ob-havoga chidamliroqmi – aniq emas.' },
      { a: 'collapse', ev: 'commercial fish stocks will collapse completely by 2048', en: '“Completely” = total.', uz: '2048-yilga borib baliq zaxiralari butunlay tugashi mumkin.' }
    ] }
  ],
  /* word (part of speech) | definition | o‘zbekcha   – the example sentence is found in the passage */
  vocab: `
collapse (v) | to fail suddenly and completely | qulamoq, barbod bo‘lmoq
livelihood (n) | the way somebody earns money to live | tirikchilik
glean {gleaned} (v) | to collect information with difficulty | terib yig‘moq
comprehensive (adj) | including everything | har tomonlama to‘liq
disturbance (n) | something that upsets a normal state | buzilish
overwhelm (v) | to be too much for something | bosib ketmoq
maintenance (n) | keeping something in good condition | saqlab turish
estuary {estuaries} (n) | the wide part of a river where it meets the sea | daryo quyilish joyi
invertebrate (n) | an animal without a backbone | umurtqasiz hayvon
over-exploitation (n) | using something too much | haddan ortiq foydalanish
haggle {haggling} (v) | to argue about an amount | savdolashmoq
aspiration (n) | a strong wish | intilish
resilient (adj) | able to recover quickly | chidamli
`
};
