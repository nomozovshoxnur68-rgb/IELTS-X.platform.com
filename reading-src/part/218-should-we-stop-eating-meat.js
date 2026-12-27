'use strict';
/* Should We Stop Eating Meat? — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'should-we-stop-eating-meat',
  title: 'Should We Stop Eating Meat?',
  subtitle: 'What would happen in a world without meat, milk and eggs?',
  passageLabel: 'Passage 2',
  plan: 'ultra',
  cardTypes: ['Matching Information', 'Summary Completion', 'Matching Features'],
  lettered: true,
  text: `
A A call for people to eat less meat to save the planet is growing louder, so if less is good, wouldn't none be better? To find out, let's imagine what would happen if the world eliminated meat, milk and eggs from its diet, then trace the effects. Last year the world consumed 289 million tonnes of meat, 700 million tonnes of milk and 1.2 billion eggs. Environmentally speaking, this came at an enormous cost.

B All agriculture damages the environment. Take for example the felled forests and the common use of irrigation systems. And it may surprise you to know that agriculture creates more greenhouse gases than all methods of transport put together. Livestock farming does the most damage. In part, that is because most livestock eat grain that could be used to feed human populations, and farmers are forced to grow more than we would otherwise need to meet the demand. Altogether, if we switched to a vegan diet, meaning no meat, dairy or eggs, the land currently required for crops would drop by an estimated 21 per cent, about 3.4 million square kilometres, roughly the size of India.

C One environmental impact that would also lessen through a reduction in animal farming would be that of the nitrogen emitted from agricultural processes, which spreads into both waterways and land. According to environmental scientist Allison Leach, if everyone eliminated dairy products and eggs, this kind of pollution would fall by 60%. Livestock production has another serious environmental impact. Global statistics are hard to come by, but in the US at least, livestock account for 55% of erosion, mostly from forests being cut down to make way for grazing land. On top of this, half of all antibiotics manufactured are fed to livestock as part of their normal diet, a practice that is leading to drug-resistant bacteria.

D A meat-free world, then, would be greener in many ways. However, if everyone opted to give up meat there would be significant costs too. For most of human history, livestock grazed on land that wasn't suitable for ploughing, and in doing so they converted inedible grass into edible meat and milk. Even today, a flock of sheep or goats can be the most efficient way to get food from marginal land. In a world in which over a billion people do not have enough to eat, using this land for crop production would contribute to food insecurity.

E In some parts of the world today, livestock like chickens, for instance, can subsist on leftovers and whatever they find. Tara Garnett, who heads the Food Climate Research Network at the University of Surrey, points out the usefulness of these animals. By giving them your leftovers, she says, they deal with your rubbish, and you get meat. Garnett admits, though, that if this kind of approach were generally adopted, it would require a major adjustment in food preferences; people would have to get used to chicken, for example, with less fat.

F Another downside to a meat-free world would be the disappearance of animal by-products. Such a world would have to replace the 11 million tonnes of leather and 2 million tonnes of wool that come annually from livestock farming and which are turned into clothing. Furthermore, even ardent vegetarians acknowledge that dairy products and meat may be a good thing in poorer countries. 'Whilst there's no doubt that considerable reduction of meat consumption would have an environmental benefit, we do have to be careful about saying it would be the best solution if the whole world went vegetarian,' says Annette Pinner, chief executive of the UK Vegetarian Society. For many of the world's poorest rural residents, an animal may represent their only realistic hope for a little extra income, and a little animal protein can make a big difference to a marginal diet.

G What if we decided on a no-meat vegetarian diet, rather than a vegan diet? After all, milk and eggs are very efficient ways of producing animal calories. 'It's difficult to switch to a no-meat-but-milk diet,' says Helmut Haberl, a social ecologist. 'Dairy cows must calve every year to keep producing milk, and only half their offspring will be female. While many vegetarians see moral reasons not to kill and eat the males, there is surely no practical reason to waste so much meat.' Similar arguments apply to chickens kept for eggs.

H So even though a meat-free world sounds good on paper, it is likely that a utopian future will still have some animal products in it. The real questions, then, are how much meat do we want, and how will we produce it? The answers depend on how you approach the questions. The most straightforward approach is to assume that the world will continue to want evermore meat. The United Nations' best guess is that by 2050, the world will need to more than double its production of meat, an increase that would be environmentally disastrous.

I Under this scenario the goal will have to be producing the most meat at the lowest environmental cost. According to Walter Falcon, an agricultural economist, this means fewer free range cattle and sheep in green fields. 'If you're going to keep some livestock systems, I think the ones you'll want to keep are the intensive ones,' he says. Of course this does not take into account animal welfare issues, as intensive farming usually means poor living conditions and the use of growth hormones.
`,
  groups: [
    { type: 'matching-info', p: 1, count: 9,
      items: [
        { q: 'The suggestion that people may need to adapt to a different quality of meat', a: 'E', ev: 'people would have to get used to chicken, for example, with less fat', en: 'E. Paragraph E: “people would have to get used to chicken, for example, with less fat”. “Get used to” = adapt.', uz: 'E. E-xatbosh: Odamlar kamroq yog‘li go‘shtga ko‘nikishi kerak bo‘ladi.' },
        { q: 'A description of the way animals fed in the past', a: 'D', ev: 'For most of human history, livestock grazed on land that wasn\'t suitable for ploughing', en: 'D. Paragraph D: “For most of human history, livestock grazed on land that wasn\'t suitable for ploughing”. This describes the past.', uz: 'D. D-xatbosh: O‘tmishda mollar haydalmaydigan yerlarda o‘tlagan.' },
        { q: 'A prediction in regard to human demand for meat', a: 'H', ev: 'by 2050, the world will need to more than double its production of meat', en: 'H. Paragraph H: “by 2050, the world will need to more than double its production of meat”. It is the UN\'s best guess about the future.', uz: 'H. H-xatbosh: BMT bashorati: 2050-yilga borib go‘sht ishlab chiqarish ikki barobardan oshishi kerak.' },
        { q: 'The potential consequences of a meat-free world for textile industries', a: 'F', ev: 'would have to replace the 11 million tonnes of leather and 2 million tonnes of wool', en: 'F. Paragraph F: “would have to replace the 11 million tonnes of leather and 2 million tonnes of wool”. Leather and wool are made into clothing.', uz: 'F. F-xatbosh: Teri va jun yo‘qolsa, to‘qimachilik zarar ko‘radi.' }
      ] },
    { type: 'summary', p: 1, title: 'How does agriculture damage the environment?', limit: 1, prose: 'Agriculture causes significant harm to the environment in a number of ways, including the frequent use of {{}} in modern farming and the cutting down of trees. It is also responsible for the production of many greenhouse gases, more so than {{}} is. However, it is livestock farming in particular that is most harmful, because cows, chickens and sheep, for example, are given vast quantities of grain which could be consumed by people instead. A meat-free diet would mean that actually less {{}} would be needed. A meat-free diet would also mean less chemical pollution, specifically in the form of {{}}, especially if consumers cut out dairy and egg products as well as meat. In the US, there is clear evidence that considerable {{}} occurs, although there is no information on this from other countries.',
      items: [
        { a: 'irrigation', ev: 'the felled forests and the common use of irrigation systems', en: 'irrigation. Paragraph B: “the felled forests and the common use of irrigation systems”. “Common” = frequent; “felled” = cut down.', uz: 'irrigation. B-xatbosh: Sug‘orish (irrigation) tizimlarining ko‘p ishlatilishi zarar keltiradi.' },
        { a: 'transport', ev: 'agriculture creates more greenhouse gases than all methods of transport put together', en: 'transport. Paragraph B: “agriculture creates more greenhouse gases than all methods of transport put together”. “More than” is the comparison.', uz: 'transport. B-xatbosh: Qishloq xo‘jaligi transportdan (transport) ko‘p gaz chiqaradi.' },
        { a: 'land', ev: 'the land currently required for crops would drop by an estimated 21 per cent', en: 'land. Paragraph B: “the land currently required for crops would drop by an estimated 21 per cent”. “Drop” = less needed.', uz: 'land. B-xatbosh: Kamroq yer (land) kerak bo‘ladi.' },
        { a: 'nitrogen', ev: 'the nitrogen emitted from agricultural processes, which spreads into both waterways and land', en: 'nitrogen. Paragraph C: “the nitrogen emitted from agricultural processes, which spreads into both waterways and land”. It would fall by 60% without dairy and eggs.', uz: 'nitrogen. C-xatbosh: Azot (nitrogen) ifloslanishi kamayadi.' },
        { a: 'erosion', ev: 'in the US at least, livestock account for 55% of erosion', en: 'erosion. Paragraph C: “in the US at least, livestock account for 55% of erosion”. Global statistics are “hard to come by”.', uz: 'erosion. C-xatbosh: AQShda yer yemirilishining (erosion) 55 foizi chorvachilikdan.' }
      ] },
    { type: 'matching-features', p: 1, listTitle: 'List of People', options: ['Allison Leach', 'Tara Garnett', 'Annette Pinner', 'Helmut Haberl', 'Walter Falcon'],
      items: [
        { q: 'It is not possible to say that a vegetarian diet is right for everyone.', a: 'C', ev: 'we do have to be careful about saying it would be the best solution if the whole world went vegetarian', en: 'C. Paragraph F: “we do have to be careful about saying it would be the best solution if the whole world went vegetarian”. Pinner thinks of poorer countries.', uz: 'C. F-xatbosh: Pinner: vegetarianlik hammaga ham to‘g‘ri kelavermaydi.' },
        { q: 'It may be economically preferable to farm animals in limited space.', a: 'E', ev: 'I think the ones you\'ll want to keep are the intensive ones', en: 'E. Paragraph I: “I think the ones you\'ll want to keep are the intensive ones”. Intensive = in limited space.', uz: 'E. I-xatbosh: Falcon: cheklangan joyda boqish iqtisodiy jihatdan ma’qulroq.' },
        { q: 'It does not make sense to give up meat without giving up dairy products too.', a: 'D', ev: 'there is surely no practical reason to waste so much meat', en: 'D. Paragraph G: “there is surely no practical reason to waste so much meat”. Milk cows produce male calves that would be wasted.', uz: 'D. G-xatbosh: Haberl: sut iste’mol qilib, go‘shtdan voz kechish mantiqsiz.' },
        { q: 'Some animals can be fed in a way that allows waste to be recycled.', a: 'B', ev: 'By giving them your leftovers, she says, they deal with your rubbish, and you get meat', en: 'B. Paragraph E: “By giving them your leftovers, she says, they deal with your rubbish, and you get meat”. “Rubbish” = waste.', uz: 'B. E-xatbosh: Garnett: hayvonlarni ovqat qoldig‘i bilan boqish mumkin.' }
      ] }
  ],
  vocab: `
eliminate {eliminated} (v) | to remove completely | butunlay yo‘qotmoq
livestock (n) | farm animals | chorva mollari
vegan (adj) | not using any animal products | vegan
lessen (v) | to become smaller | kamaymoq
emit {emitted} (v) | to send out | chiqarmoq
erosion (n) | the wearing away of soil | yemirilish
graze {grazed} (v) | to eat grass | o‘tlamoq
inedible (adj) | that cannot be eaten | yeb bo‘lmaydigan
marginal (adj) | not good for farming; very small | kam hosil, chekka
subsist (v) | to stay alive on little food | kun kechirmoq
leftovers (n) | food not eaten at a meal | ovqat qoldig‘i
ardent (adj) | very enthusiastic | ashaddiy
offspring (n) | the young of an animal | nasl
disastrous (adj) | very bad | halokatli
free range (adj) | (of animals) allowed to move freely | erkin boqiladigan
`
};
