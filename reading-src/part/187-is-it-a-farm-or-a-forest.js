'use strict';
/* Is It a Farm or a Forest? — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'is-it-a-farm-or-a-forest',
  title: 'Is It a Farm or a Forest?',
  subtitle: 'Caroline Morrow Brown sees the future of farming through the trees',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Matching Features'],
  text: `
Szechuan pepper, an ingredient favoured by fashionable chefs, and hurling sticks, those essential adjuncts to the Irish national game, seem an unlikely cure for the ills of British agriculture. However, according to experts, these are the sorts of products farmers must consider if they are to survive.

They are just two examples of the many high-value items that can be produced by those bold enough to adopt a farming method known as 'agroforestry', where trees, livestock and crops are all raised on the same piece of land.

The environmental benefits of these ecologically rich systems are indisputable, not least because trees are efficient natural sponges that soak up greenhouse gases. But until recently their economic viability has been in doubt. However, the results of long-term trials by the British government and independent scientists around the country have exceeded expectations. Predictions that the shade cast by the trees would dramatically cut output have proved unfounded; indeed, in many cases, yields have substantially increased.

Trials in Northern Ireland, where sheep are grazed on pasture planted with avenues of ash trees, have proved particularly fruitful. Other experiments, such as raising poultry and growing vegetables in orchards, have doubled profits and reduced pest problems.

Jim McAdam, of the Northern Ireland Agricultural Service, says: 'Production levels decline slightly after 10 years, but this can be counteracted by pruning. There are distinct animal welfare benefits. The sheep seek out the shelter of the trees and they love eating ash leaves. In autumn, they clear the fields of leaves like animated vacuum cleaners.'

The timber, too, has turned out to be unexpectedly valuable. 'The price of ash for firewood is about £10 per tonne,' says McAdam. 'But you can increase that three-fold if you use it to make hurling sticks - as the players keep on smashing them, there is a big demand.'

Even without this novel add-on benefit, the trials have proved so successful that at least ten farmers in the region are trying the approach for themselves. McAdam says: 'Farmers are desperately looking for more flexible land-use methods and also for systems with environmental benefits, and agroforestry fits the bill.'

However, take-up in other parts of the country is much lower because, unlike Northern Ireland, grants to cover the relatively high set-up costs are unavailable.

Only a few visionary pioneers have had the means and the nerve to take the plunge. Bill Acroyd planted 11 acres of his 140-acre organic farm in Berkshire, England, with a mixture of wild cherry, walnut, oak and ash at a cost of about £10,000 in 1993. He grows barley and wheat between the timber, but intends to alternate crops with livestock now the trees are large enough. Acroyd, 66, says that he won't see a return on the timber from most of his 2,400 trees in his lifetime - cherries take about 50 years to mature, walnuts and oaks up to 200 - but for him the short-term return is not the point.

'Working on this part of the farm is by far the most pleasurable and fascinating. The important thing was to do something long-term to improve the environment and the landscape.'

Even if payback was not Acroyd's initial motivation, there have been unexpected benefits. 'People think agroforestry will reduce yields, but I strongly suspect mine have increased because the trees act as a windbreak. Also, we have had far fewer problems with insect pests.' In fact, his only worry is what might happen after he has gone. 'After all,' he says, 'someone could come along and say, "That was a silly idea!" and cut them all down.'

Acroyd's fears are echoed by Martin Crawford, director of the Agroforestry Research Trust, who has conducted a campaign to promote agroforestry in the UK. He says that the lack of enthusiasm for these systems has more to do with attitudes than practicalities. 'Most farmers in this country hate trees. They don't think of them as food,' says Crawford. 'It's a long-term problem that farming and forestry are seen as separate, and change is desperately needed. New Zealand has been practising agroforestry successfully for 40 years, and it is a traditional way of farming in parts of eastern Europe. But suggest it here and they think you are talking from another planet.'

Crawford's frustration is understandable considering his achievement at the Agroforestry Research Trust, where he has developed a fine example of a forest garden, the branch of agroforestry most suited to the amateur enthusiast. Foods and wood products are grown in a multi-layered design that imitates the highly productive ecosystem of the woodland margin. Fruit and nut trees are underplanted with soft fruit and coppiced woods and the ground planted with vegetables and herbs. Managed in this way, a plot no bigger than a typical garden can sustain up to 90 productive species, not to mention a rich wildlife habitat.

The UK imports about 90 per cent of its timber, an unsatisfactory situation environmentally and economically. But according to Crawford, hardwoods such as the rot-resistant chestnut (soon to be in demand when arsenic-based preservatives are banned), black locust (similar to oak and the most widely used hardwood in the world), and alder (frequently used in furniture) could and should be produced at home.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Agriculture in the UK is experiencing difficulties.', a: 'TRUE', ev: 'seem an unlikely cure for the ills of British agriculture', en: 'TRUE. Paragraph 1: “seem an unlikely cure for the ills of British agriculture”. “Ills” = problems.', uz: 'TRUE. 1-xatbosh: Britaniya qishloq xo‘jaligi muammolarga duch kelgan.' },
        { q: 'The economic benefits of agroforestry are still doubtful.', a: 'FALSE', ev: 'the results of long-term trials by the British government and independent scientists around the country have exceeded expectations', en: 'FALSE. Paragraph 3: “the results of long-term trials by the British government and independent scientists around the country have exceeded expectations”. It was in doubt “until recently”, but not now.', uz: 'FALSE. 3-xatbosh: Ilgari shubha bo‘lgan, ammo sinovlar natijasi kutilganidan yaxshi chiqqan.' },
        { q: 'Shade from trees is a major disadvantage in agroforestry.', a: 'FALSE', ev: 'Predictions that the shade cast by the trees would dramatically cut output have proved unfounded', en: 'FALSE. Paragraph 3: “Predictions that the shade cast by the trees would dramatically cut output have proved unfounded”. “Unfounded” = not true.', uz: 'FALSE. 3-xatbosh: Soya hosilni kamaytiradi degan taxmin tasdiqlanmagan.' },
        { q: 'Production from crops grown in agroforestry is generally higher than was predicted.', a: 'TRUE', ev: 'in many cases, yields have substantially increased', en: 'TRUE. Paragraph 3: “in many cases, yields have substantially increased”. It was predicted that output would fall, but it rose.', uz: 'TRUE. 3-xatbosh: Hosil kamayadi deb kutilgan, aslida ko‘p hollarda oshgan.' },
        { q: 'Agroforestry has been taken up in areas where animals need more food.', a: 'NOT GIVEN', ev: 'The sheep seek out the shelter of the trees and they love eating ash leaves', en: 'NOT GIVEN. Paragraph 5: “The sheep seek out the shelter of the trees and they love eating ash leaves”. Animals benefit, but no area with a lack of animal food is mentioned.', uz: 'NOT GIVEN. 5-xatbosh: Hayvonlarga foydasi aytilgan, ammo ozuqa yetishmaydigan hududlar haqida gap yo‘q.' },
        { q: 'Agroforestry is used more in Northern Ireland than the rest of the UK because financial help is given to farmers.', a: 'TRUE', ev: 'unlike Northern Ireland, grants to cover the relatively high set-up costs are unavailable', en: 'TRUE. Paragraph 8: “unlike Northern Ireland, grants to cover the relatively high set-up costs are unavailable”. Grants are financial help, given only in Northern Ireland.', uz: 'TRUE. 8-xatbosh: Shimoliy Irlandiyada dehqonlarga grant beriladi, boshqa joylarda yo‘q.' },
        { q: 'Agroforestry is widespread in New Zealand because of the climate.', a: 'NOT GIVEN', ev: 'New Zealand has been practising agroforestry successfully for 40 years', en: 'NOT GIVEN. Paragraph 12: “New Zealand has been practising agroforestry successfully for 40 years”. The climate is not given as a reason.', uz: 'NOT GIVEN. 12-xatbosh: Yangi Zelandiyadagi tajriba aytilgan, iqlim sababi haqida ma’lumot yo‘q.' },
        { q: 'Agroforestry is unlikely to become popular in the UK in the immediate future.', a: 'TRUE', ev: 'the lack of enthusiasm for these systems has more to do with attitudes than practicalities', en: 'TRUE. Paragraph 12: “the lack of enthusiasm for these systems has more to do with attitudes than practicalities”. Crawford says that change is “desperately needed” but most farmers hate trees.', uz: 'TRUE. 12-xatbosh: Ko‘pchilik dehqonlar bu usulga qiziqmaydi, shuning uchun tez ommalashmaydi.' },
        { q: 'Agroforestry is suitable only for large farms.', a: 'FALSE', ev: 'a plot no bigger than a typical garden can sustain up to 90 productive species', en: 'FALSE. Paragraph 13: “a plot no bigger than a typical garden can sustain up to 90 productive species”. A forest garden works on a very small piece of land.', uz: 'FALSE. 13-xatbosh: Oddiy bog‘dek kichik yerda ham 90 turgacha o‘simlik o‘stirish mumkin.' }
      ] },
    { type: 'matching-features', p: 1, nb: true, listTitle: 'List of people', options: ['Jim McAdam', 'Bill Acroyd', 'Martin Crawford'],
      items: [
        { q: 'In some areas the demand for certain products can boost the income from tree growing.', a: 'A', ev: 'you can increase that three-fold if you use it to make hurling sticks', en: 'A. Paragraph 6: “you can increase that three-fold if you use it to make hurling sticks”. McAdam says that there is “a big demand” for them.', uz: 'A. 6-xatbosh: McAdam: ash daraxtidan hurling tayoqchalari yasalsa, daromad uch barobar oshadi.' },
        { q: 'Certain types of trees ought to be grown in the UK.', a: 'C', ev: 'could and should be produced at home', en: 'C. Paragraph 14: “could and should be produced at home”. Crawford means chestnut, black locust and alder.', uz: 'C. 14-xatbosh: Crawford ayrim daraxt turlari Britaniyaning o‘zida yetishtirilishi kerak deydi.' },
        { q: 'Preserving the environment is more important than getting immediate profits from farming.', a: 'B', ev: 'The important thing was to do something long-term to improve the environment and the landscape', en: 'B. Paragraph 10: “The important thing was to do something long-term to improve the environment and the landscape”. For Acroyd “the short-term return is not the point”.', uz: 'B. 10-xatbosh: Acroyd uchun tez foyda emas, atrof-muhit muhimroq.' },
        { q: 'Agroforestry is the perfect answer to many farmers\' problems.', a: 'A', ev: 'Farmers are desperately looking for more flexible land-use methods and also for systems with environmental benefits, and agroforestry fits the bill', en: 'A. Paragraph 7: “Farmers are desperately looking for more flexible land-use methods and also for systems with environmental benefits, and agroforestry fits the bill”. “Fits the bill” = is exactly what is needed.', uz: 'A. 7-xatbosh: McAdam agroo‘rmonchilik dehqonlarga aynan kerakli yechim deydi.' }
      ] }
  ],
  vocab: `
adjunct {adjuncts} (n) | something added to a larger thing | qo‘shimcha
livestock (n) | farm animals | chorva mollari
indisputable (adj) | that cannot be denied | shubhasiz
unfounded (adj) | not based on facts | asossiz
graze {grazed} (v) | to eat grass in a field | o‘tlamoq
poultry (n) | chickens and other farm birds | parranda
counteract {counteracted} (v) | to reduce the effect of something | ta’sirini kamaytirmoq
pruning (n) | cutting off parts of a tree | butash
timber (n) | wood used for building | yog‘och
take the plunge (phr) | to decide to do something risky | tavakkal qilmoq
imitate {imitates} (v) | to copy | taqlid qilmoq
sustain (v) | to keep alive or going | ushlab turmoq
`
};
