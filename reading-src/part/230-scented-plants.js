'use strict';
/* Scented Plants — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'scented-plants',
  title: 'Scented Plants',
  subtitle: 'Why plants smell and how their scents can be used',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['Matching Information', 'Multiple Choice', 'True False Not Given'],
  lettered: true,
  text: `
A Many plants emit a smell. This may come from the flower of the plant, from the leaves, stem, or even, in some cases, from the root. What humans may perceive as a fragrant perfume is actually a tool used by plants to entice pollinators, discourage bacteria or fend off predators. Fragrances consist of small organic particles with high vapor pressures, so that a scent compound evaporates easily if exposed to the air; chemicals which evaporate in this way are described as 'volatile compounds'.

B Although we generally think of plant odors as pleasant, many volatile compounds in plants are toxic when eaten. These compounds are used by plants to protect themselves from bacterial attack. Humans have recognized and taken advantage of these plant-derived antibacterials since antiquity, when they were used to slow the spoilage of food. For example, the spice clove could be used in baked goods and prepared meats to slow the growth of mould and bacteria because a small amount was not dangerous to humans. Before the development of modern food preservation techniques, European civilization was heavily dependent on cloves and other tropical spices to ensure a long-lasting supply of food. However, the long distance from Europe to South-east Asia made these spices extremely expensive and was part of the motivation behind the search for a shorter route to Asia which resulted in the discovery of the Americas.

C Although volatile compounds in plants probably originally evolved to repel herbivorous (plant-eating) animals of all kinds, they now perform a remarkable range of functions. An important one common to many plants is to attract animals which will spread that plant's pollen. Insects are the most common animals to interact with plants in this way, and most insects detect volatile compounds through the extremely sensitive antennae on their heads. Some antennae can detect an airborne volatile compound at concentrations of just a few parts per billion.

D Other plants emit volatile compounds which function as toxins against invading insects, and still others emit such compounds when they have been injured, in order to deter insects from laying eggs on them and thus injuring them further. Volatile compounds released by plants in response to herbivore egg laying, for example, can attract parasites of the eggs, thereby preventing them from hatching. In this way the plant can avoid the attack of the hungry young herbivores that would have emerged from the eggs.

E Volatile compounds in plants can also be used as a kind of currency in some very indirect defensive systems. In the rainforest tree Leonardoxa africana, for example, ants of the species Petalomyrmex phylax are attracted to young leaves because they emit high levels of the volatile compound methyl salicylate, a substance that ants need to use as an antiseptic in their nests; coincidentally, the ants attack any herbivorous insects that they encounter. It appears that methyl salicylate both attracts ants and rewards them for performing their valuable role in deterring herbivores. The web of interactions among plants and animals can become so complicated that it is difficult to detect what the outcome of the release of volatile compounds is. But it is clear that the system can have a defensive purpose, as many experiments have shown that the deactivation of a plant's volatile emission system makes it more vulnerable to herbivores.

F Floral scent has a strong impact on the economic success of many agricultural crops that rely on insect pollinators, including fruit trees such as the bee-pollinated cherry, apple, apricot and peach, as well as vegetables and tropical plants such as the papaya. A decrease in fragrance emission, due to crossbreeding for fruit size or other characteristics, reduces the ability of plants to attract pollinators and may result in considerable losses for growers. This problem has been made worse in the United States by recent epidemics that have infected and killed many honeybees, the major insect pollinator.

G Some plant breeders have tried to solve this pollination problem by spraying scent compounds on orchard trees to enhance honeybee foraging, but this approach was costly, and in the end proved to be inefficient. One of the reasons for its ineffectiveness was that general spraying of the crop could not tell insects exactly where the blossoms were. Clearly, a more refined strategy is needed; genetic manipulation of scents, for example, would allow growers to regulate the types of insect pollinators and the frequency of their visits.

H Such manipulation of scent will also benefit people who grow flowers commercially. Cut flowers and potted plants play an important aesthetic part in human life. Unfortunately, traditional breeding has produced varieties with improved vase life, color and shape, while perfume has been sacrificed. The loss of scent among ornamental flowers, which have a worldwide annual value of more than US$30 billion, makes them important targets for the genetic manipulation of flower fragrance. Some preliminary experiments have already been carried out, but for technical reasons the scent was present in every part of the plant, rather than being localized in the flower, and the level of intensity of fragrance was below the threshold of detection for the human nose. The next generation of experiments, already in progress, will include more sophisticated schemes that target the expression of scent specifically to flowers or other organs, such as special glands that can store antibacterial or herbivore-repellent compounds.
`,
  groups: [
    { type: 'matching-info', p: 1, count: 8,
      items: [
        { q: 'a list of food plants which need insects to make them productive', a: 'F', ev: 'including fruit trees such as the bee-pollinated cherry, apple, apricot and peach, as well as vegetables and tropical plants such as the papaya', en: 'F. Paragraph F: “including fruit trees such as the bee-pollinated cherry, apple, apricot and peach, as well as vegetables and tropical plants such as the papaya”. These crops “rely on insect pollinators”.', uz: 'F. F-xatbosh: Hasharotlar changlatadigan mevali ekinlar ro‘yxati berilgan.' },
        { q: 'an explanation of why a genetic experiment may assist plant reproduction', a: 'G', ev: 'genetic manipulation of scents, for example, would allow growers to regulate the types of insect pollinators and the frequency of their visits', en: 'G. Paragraph G: “genetic manipulation of scents, for example, would allow growers to regulate the types of insect pollinators and the frequency of their visits”. Better pollination means better reproduction.', uz: 'G. G-xatbosh: Gen o‘zgartirish changlanishni qanday yaxshilashi tushuntirilgan.' },
        { q: 'a description of current research with advantages for the flower industry', a: 'H', ev: 'The next generation of experiments, already in progress, will include more sophisticated schemes', en: 'H. Paragraph H: “The next generation of experiments, already in progress, will include more sophisticated schemes”. “Already in progress” = current.', uz: 'H. H-xatbosh: Gulchilik uchun foydali hozirgi tajribalar tasvirlangan.' },
        { q: 'an explanation of how insects perceive volatile compounds in plants', a: 'C', ev: 'most insects detect volatile compounds through the extremely sensitive antennae on their heads', en: 'C. Paragraph C: “most insects detect volatile compounds through the extremely sensitive antennae on their heads”. “Detect” = perceive.', uz: 'C. C-xatbosh: Hasharotlar hidni mo‘ylovlari orqali sezadi.' }
      ] },
    { type: 'mcq', p: 1,
      items: [
        { q: 'According to the passage, spices were used in the past to', opts: ['Make food smell more attractive.', 'Improve the taste of food.', 'Keep insects away from food.', 'Prevent the decay of food.'], a: 'D', ev: 'they were used to slow the spoilage of food', en: 'D. Paragraph B: “they were used to slow the spoilage of food”. “Spoilage” = decay.', uz: 'D. B-xatbosh: Ziravorlar ovqat buzilishini sekinlashtirgan.' },
        { q: 'The Leonardoxa africana tree protects itself by', opts: ['Attracting an enemy of herbivorous insects.', 'Chemically destroying the eggs of parasites.', 'Attracting and poisoning herbivorous insects.', 'Emitting a scent that repels plant-eating insects.'], a: 'A', ev: 'the ants attack any herbivorous insects that they encounter', en: 'A. Paragraph E: “the ants attack any herbivorous insects that they encounter”. The tree attracts the ants, the enemy of herbivores.', uz: 'A. E-xatbosh: Daraxt o‘simlikxo‘r hasharotlarning dushmani – chumolilarni jalb qiladi.' },
        { q: 'Which of the following statements about methyl salicylate is NOT true according to the passage?', opts: ['It helps a rainforest tree to avoid being eaten.', 'It helps ants to protect their nests.', 'It helps herbivorous insects to find food.', 'It helps a rainforest tree to attract ants.'], a: 'C', ev: 'both attracts ants and rewards them for performing their valuable role in deterring herbivores', en: 'C. Paragraph E: “both attracts ants and rewards them for performing their valuable role in deterring herbivores”. It keeps herbivorous insects away; it does not help them.', uz: 'C. E-xatbosh: Bu modda o‘simlikxo‘r hasharotlarga yordam bermaydi, aksincha, ularni haydashga xizmat qiladi.' },
        { q: 'Which factor has made the problems of US fruit growers more serious?', opts: ['Bees found an alternative source of food.', 'Fruit was decreasing in quality.', 'Chemicals were killing too many bees.', 'Bees have had their numbers reduced by disease.'], a: 'D', ev: 'This problem has been made worse in the United States by recent epidemics that have infected and killed many honeybees', en: 'D. Paragraph F: “This problem has been made worse in the United States by recent epidemics that have infected and killed many honeybees”. “Epidemics” = disease.', uz: 'D. F-xatbosh: Kasallik asalarilar sonini kamaytirgan.' },
        { q: 'Experiments in genetically manipulating the fragrance of ornamental flowers have', opts: ['Failed to produce a strong enough scent.', 'Made the flowers more attractive to insects.', 'Cost US$ 30 billion.'], a: 'A', ev: 'the level of intensity of fragrance was below the threshold of detection for the human nose', en: 'A. Paragraph H: “the level of intensity of fragrance was below the threshold of detection for the human nose”. People could not smell it, so it was too weak.', uz: 'A. H-xatbosh: Hid juda kuchsiz chiqqan, odam sezmagan.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'The theory that plants defend themselves with smells is untested.', a: 'FALSE', ev: 'many experiments have shown that the deactivation of a plant\'s volatile emission system makes it more vulnerable to herbivores', en: 'FALSE. Paragraph E: “many experiments have shown that the deactivation of a plant\'s volatile emission system makes it more vulnerable to herbivores”. The theory has been tested many times.', uz: 'FALSE. E-xatbosh: Nazariya ko‘p tajribalarda sinalgan.' },
        { q: 'The smell from fruit-tree flowers is important to farmers.', a: 'TRUE', ev: 'Floral scent has a strong impact on the economic success of many agricultural crops', en: 'TRUE. Paragraph F: “Floral scent has a strong impact on the economic success of many agricultural crops”. Economic success matters to farmers.', uz: 'TRUE. F-xatbosh: Gul hidi hosil va daromadga kuchli ta’sir qiladi.' },
        { q: 'The population of honeybees in Europe has declined.', a: 'NOT GIVEN', ev: 'This problem has been made worse in the United States by recent epidemics', en: 'NOT GIVEN. Paragraph F: “This problem has been made worse in the United States by recent epidemics”. Only the United States is mentioned.', uz: 'NOT GIVEN. F-xatbosh: Faqat AQSh haqida aytilgan, Yevropa haqida emas.' },
        { q: 'Applying perfume to orchard trees is accepted as a good method of increasing pollination.', a: 'FALSE', ev: 'this approach was costly, and in the end proved to be inefficient', en: 'FALSE. Paragraph G: “this approach was costly, and in the end proved to be inefficient”. It is not a good method.', uz: 'FALSE. G-xatbosh: Bu usul qimmat va samarasiz bo‘lib chiqqan.' }
      ] }
  ],
  vocab: `
emit (v) | to send out | chiqarmoq
entice (v) | to attract | jalb qilmoq
fend off (phr v) | to defend yourself from | haydamoq, qaytarmoq
volatile (adj) | changing easily into gas | uchuvchan
toxic (adj) | poisonous | zaharli
repel (v) | to drive away | haydamoq
herbivorous (adj) | eating only plants | o‘simlikxo‘r
deter (v) | to make someone not want to do something | qaytarmoq, to‘xtatmoq
coincidentally (adv) | happening by chance | tasodifan
vulnerable (adj) | easily harmed | himoyasiz
forage {foraging} (v) | to search for food | ozuqa qidirmoq
aesthetic (adj) | connected with beauty | estetik
ornamental (adj) | used for decoration | manzarali
threshold (n) | the level at which something begins | chegara
`
};
