'use strict';
/* Travelling Plants — Reading Passage 3, 14 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'travelling-plants',
  title: 'Travelling Plants',
  passageLabel: 'Passage 3',
  plan: 'ultra',
  cardTypes: ['Sentence Endings', 'Sentence Completion', 'Multiple Choice'],
  text: `
Plants need to produce more individuals of their own kind, and these normally grow best from their parent. So plants need to travel, and they do so in a variety of ways.

In an English woodland, the blackberry puts out exploratory stems, which curve upwards, waving slowly as though searching. If they touch another plant, they begin to advance directly and purposefully. To us, their motion is invisible, but for a plant it’s an extraordinary rate – around five centimetres a day. When a stem makes contact with the ground, it puts down small rootlets, and starts to extract nutriment.

The silverweed is equally effective, putting out travelling stems that advance horizontally, creeping at low level through the mat of rootlets and dead vegetation formed by other plants.

In meadows, fescue grass is notable for annexing land from other less robust and aggressive species. The genetic fingerprints of its leaves and stems taken two hundred metres apart have proved, in some instances, to be identical. This must mean that one particularly vigorous plant has increased its territory year after year until now, after perhaps a century, it has become the largest plant in the entire meadow.

The bird-cage plant grows among sand dunes, in the deserts of the American west, and puts down long roots to search for water. But if the sand blows away, the plant’s roots may shrivel up, the plant dies, and the stems form a hollow sphere. With no roots to anchor it, the wind blows it across the sand for several kilometres. Eventually it rolls into a sheltered site, allowing the seeds inside to germinate.

A few plants don’t need external assistance to distribute their seeds. The Mediterranean squirting cucumber fills with a slimy juice as it ripens. Eventually the juice shifts so violently that the cucumber bursts off its stalk and shoots five or six metres through the air, leaving a trail of slime and seeds behind it.

One of the most dramatic detonating seed-containers belongs to a Brazilian tree known as monkey’s dinner-bell. The side of the seed pod facing the sun dries out, causing an explosion which can hurl the seeds over twelve metres. The bang is enough to convince nervous strangers in the forest that they’re under attack.

It’s particularly important for trees that their seeds move far enough away to gain adequate light and nutriment. This is helped by the height of the tree, and in some cases by fitting their seeds with wings. Sycamore seeds, for instance, have a single wing, sprouting from one side. This makes the seed spin, and even in a light breeze, these tiny spinning helicopters can land far from their parent.

Instead of using wind or water as carriers, many plants use animals. The South African grapple plant, a low-growing creeper, relies on its seeds being trodden on. Its seed capsules have arms ending in hooks that are so sharp and strong, and point in so many directions, that when the foot of an elephant or rhino descends on one, the capsule becomes attached, and is carried by the animal. Other plants reward their carriers instead of hurting them. Many plants that grow in the heathland of South Africa provide their seeds with an edible covering which ants find particularly attractive. These collect the seeds and carry them down to their underground nests, where they eat the covering, leaving the seeds themselves in an ideal position to germinate.

Fruit seeds are completely enclosed with such a generous edible reward that the animal-carrier is encouraged to swallow both together. While the plant is constructing the seeds, the flesh of the unripe fruit is sour, and animals learn not to eat it. But once the seeds are fully developed, the sap becomes sweet, and the fruit signals the fact that the seeds are now ready for transport by changing colour. Animals understand the signals well. They now eat the fruit, and carry the seed away inside their stomachs, to be ejected at a distance. Not all seeds have to pass through the entire digestive tract to be transported, though. The quetzal, a Central American bird, feeds on the wild avocado, swallowing it whole. It eventually regurgitates the stone, which then has a chance to take root and produce a new plant.

Passage through an animal’s gut is essential for some seeds, however. When the acacia of East Africa produces its seed-bearing pods, beetles fly in, lay eggs, and as the grubs hatch, they feed on the acacia seeds. The seeds can only grow if an elephant, or other animal, eats the pod, as its digestive juices kill the eggs. Eventually the seeds return to the outside world in the animal’s droppings, and can germinate.

While the seeds of pine trees are developing, they’re protected inside cones. When the seeds are ripe, one bird, the nut-cracker, is particularly skilful at picking them out. Those it can’t eat immediately it buries, providing the seed with ideal growing conditions. But two out of every three seeds that the bird buries, it never finds again, so the tree uses a strategy of sacrificing a few of its seeds and relying on the poor memory of the courier who takes and conceals them.

So in one way or another, many seeds reach destinations where they can start their lives away from the environmental dominance of their parents.
`,
  groups: [
    { type: 'endings', p: 1, endings: ['can dominate its surroundings with a single plant.', 'explodes as a result of internal pressure.', 'has seeds which have a feature that increases the distance they travel.', 'colonises a new spot when it can no longer survive in another.', 'moves along close to the ground.', 'moves at a speed that is unusual for a plant.', 'produces a loud noise when it distributes its seeds.'],
      items: [
        { q: 'The blackberry', a: 'F', ev: 'for a plant it’s an extraordinary rate – around five centimetres a day', en: 'F. Paragraph 2: “for a plant it’s an extraordinary rate – around five centimetres a day”. “Extraordinary rate” = unusual speed.', uz: 'F. 2-xatbosh: Maymunjon o‘simlik uchun juda tez harakatlanadi.' },
        { q: 'The silverweed', a: 'E', ev: 'putting out travelling stems that advance horizontally, creeping at low level', en: 'E. Paragraph 3: “putting out travelling stems that advance horizontally, creeping at low level”. “Low level” = close to the ground.', uz: 'E. 3-xatbosh: G‘ozpanja yer bag‘irlab tarqaladi.' },
        { q: 'Fescue grass', a: 'A', ev: 'one particularly vigorous plant has increased its territory year after year until now, after perhaps a century, it has become the largest plant in the entire meadow', en: 'A. Paragraph 4: “one particularly vigorous plant has increased its territory year after year until now, after perhaps a century, it has become the largest plant in the entire meadow”. “One plant” = a single plant.', uz: 'A. 4-xatbosh: Bitta o‘simlik butun o‘tloqni egallashi mumkin.' },
        { q: 'The bird-cage plant', a: 'D', ev: 'With no roots to anchor it, the wind blows it across the sand for several kilometres. Eventually it rolls into a sheltered site, allowing the seeds inside to germinate', en: 'D. Paragraph 5: “With no roots to anchor it, the wind blows it across the sand for several kilometres. Eventually it rolls into a sheltered site, allowing the seeds inside to germinate”. The old plant dies and the seeds grow somewhere else.', uz: 'D. 5-xatbosh: O‘simlik qurib, shamol uni yangi joyga olib boradi.' },
        { q: 'The Mediterranean squirting cucumber', a: 'B', ev: 'Eventually the juice shifts so violently that the cucumber bursts off its stalk', en: 'B. Paragraph 6: “Eventually the juice shifts so violently that the cucumber bursts off its stalk”. The juice inside makes the pressure.', uz: 'B. 6-xatbosh: Ichidagi suyuqlik bosimidan bodring otilib ketadi.' },
        { q: 'Monkey’s dinner-bell', a: 'G', ev: 'The bang is enough to convince nervous strangers in the forest that they’re under attack', en: 'G. Paragraph 7: “The bang is enough to convince nervous strangers in the forest that they’re under attack”. “Bang” = a loud noise.', uz: 'G. 7-xatbosh: Urug‘ sochilganda qattiq ovoz chiqadi.' },
        { q: 'The sycamore', a: 'C', ev: 'have a single wing, sprouting from one side. This makes the seed spin', en: 'C. Paragraph 8: “have a single wing, sprouting from one side. This makes the seed spin”. The wing is the feature; the seeds “land far from their parent”.', uz: 'C. 8-xatbosh: Qanoti urug‘ni uzoqqa olib ketadi.' }
      ] },
    { type: 'sentence', p: 1, limit: 1, instruction: 'Complete the sentences below. Choose ONE WORD ONLY from the passage for each answer.',
      items: [
        { q: 'South African heathland plants have seeds covered with a substance that appeals to ____.', a: 'ants', ev: 'provide their seeds with an edible covering which ants find particularly attractive', en: 'ants. Paragraph 9: “provide their seeds with an edible covering which ants find particularly attractive”. “Attractive” = appeals to.', uz: 'ants. 9-xatbosh: Urug‘ qobig‘i chumolilarga (ants) yoqadi.' },
        { q: 'The seeds of South African heathland plants are carried into ____ in the earth.', a: 'nests', ev: 'carry them down to their underground nests', en: 'nests. Paragraph 9: “carry them down to their underground nests”. “Underground” = in the earth.', uz: 'nests. 9-xatbosh: Urug‘lar yer osti uyalariga (nests) olib boriladi.' },
        { q: 'Animals don’t like to eat ____ that is unripe because of the taste.', a: 'fruit', ev: 'the flesh of the unripe fruit is sour, and animals learn not to eat it', en: 'fruit. Paragraph 10: “the flesh of the unripe fruit is sour, and animals learn not to eat it”. “Sour” = the taste.', uz: 'fruit. 10-xatbosh: Pishmagan meva (fruit) nordon bo‘ladi.' },
        { q: 'The quetzal ejects the ____ of the wild avocado through its mouth.', a: 'stone', ev: 'It eventually regurgitates the stone, which then has a chance to take root', en: 'stone. Paragraph 10: “It eventually regurgitates the stone, which then has a chance to take root”. “Regurgitates” = ejects through the mouth.', uz: 'stone. 10-xatbosh: Qush danakni (stone) qayta chiqaradi.' },
        { q: 'Pine seeds are contained in their ____ until they are mature.', a: 'cones', ev: 'While the seeds of pine trees are developing, they’re protected inside cones', en: 'cones. Paragraph 12: “While the seeds of pine trees are developing, they’re protected inside cones”. “Developing” = not yet mature.', uz: 'cones. 12-xatbosh: Qarag‘ay urug‘i g‘uddalar (cones) ichida turadi.' },
        { q: 'The pine tree benefits because the nut-cracker bird has a bad ____.', a: 'memory', ev: 'relying on the poor memory of the courier who takes and conceals them', en: 'memory. Paragraph 12: “relying on the poor memory of the courier who takes and conceals them”. “Poor” = bad.', uz: 'memory. 12-xatbosh: Qushning xotirasi (memory) yomonligi daraxtga foyda.' }
      ] },
    { type: 'mcq', p: 1,
      items: [
        { q: 'Which of the following best summarises Reading Passage 3?', opts: ['The movement of plants provides benefits for animals and other creatures.', 'Plants can move much faster than is generally realised.', 'The methods by which plants move are adapted to their surroundings.', 'Animals play a significant role in the movement of plants.'], a: 'C', ev: 'in one way or another, many seeds reach destinations where they can start their lives away from the environmental dominance of their parents', en: 'C. Paragraph 13: “in one way or another, many seeds reach destinations where they can start their lives away from the environmental dominance of their parents”. Each paragraph shows a different method for a different place.', uz: 'C. 13-xatbosh: Har bir o‘simlik o‘z muhitiga mos usulda tarqaladi.' }
      ] }
  ],
  vocab: `
exploratory (adj) | done in order to find out | izlanuvchi
nutriment (n) | food needed for growth | oziq modda
annex {annexing} (v) | to take control of land | bosib olmoq
robust (adj) | strong and healthy | baquvvat
vigorous (adj) | strong and full of energy | kuchli
shrivel {shrivel up} (v) | to become dry and wrinkled | qurib burishmoq
germinate (v) | to start growing | unib chiqmoq
detonate {detonating} (v) | to explode | portlamoq
hurl (v) | to throw with force | uloqtirmoq
sprout {sprouting} (v) | to grow out of something | o‘sib chiqmoq
edible (adj) | that can be eaten | yeyish mumkin bo‘lgan
eject {ejected} (v) | to push out | chiqarib tashlamoq
regurgitate {regurgitates} (v) | to bring food back up into the mouth | qayt qilmoq
conceal {conceals} (v) | to hide | yashirmoq
dominance (n) | power over others | hukmronlik
`
};
