'use strict';
/* Chilli Peppers — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'chilli-peppers',
  title: 'Chilli Peppers',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
For thousands of years, humans have taken painful pleasure from adding chillies (also known as peppers or chilli peppers) to their food. A study published in the British Medical Journal in 2015 indicated that a diet filled with spices—including chillies—was beneficial for health. The study, which was carried out by scientists at the Chinese Academy of Medical Sciences, tracked the health of nearly half a million participants in China for several years.

They found that participants who ate spicy food once or twice a week had a mortality rate 10% lower than those who ate spicy food less than once a week. Risk of death reduced still further for people who ate spicy food six or seven days a week. Chilli peppers were the most commonly used spice among the sample, and those who ate fresh chilli had a lower probability of death from cancer, heart disease, and diabetes.

The health-promoting properties of chillies can be found in capsaicin, which is the odorless, colorless chemical compound that makes chillies hot. Inside a chilli, there are yellow stalks that attach the seeds to its sides, and in many types of chilli, this is the location of capsaicin, but there are several varieties where this is not the case. The heat of a chilli is measured in Scoville heat units, which is the number of times a sample of dissolved dried chilli must be diluted by its own weight in sugar water before it loses its heat.

For a green bell pepper, this is zero. But habanero peppers have a Scoville value of between 100,000 and 350,000. For pure capsaicin, the figure is 16 million. Pure capsaicin can be bought on the internet, though its use as a food additive is banned in the European Union. The use of chilli peppers as weapons dates back to pre-Columbian times (before 1492), when, it is said, Mayans burned rows of them to create a stinging smokescreen to protect themselves from their enemies. The Aztecs also put chilli on their teeth to kill toothache pain, and the use of capsaicin as a pain reliever continues today.

Joshua Tewksbury, a natural historian at the University of Washington, thinks the burning sensation we experience when we come into contact with chillies is an evolutionary trick. "We're not actually being damaged by the capsaicin the way we would be if we were touching a stove, but our brain thinks we are," he says, adding that all mammals experience the same sensation, but that birds do not. "They can eat chillies like popcorn and they don't feel the heat." In this way, Tewksbury suggests, the plant evolved to repel animals that might crush its seeds with their teeth but not ones that would help spread them.

Chillies also fight bacteria. This was of great value before refrigeration, when, particularly in the tropics, people were vulnerable to bacteria that could harm them directly or cause their food to spoil. Chillies kill or inhibit 75% of such bacteria. That may just explain the spice's world-conquering success.

Just two or three years after the explorer Christopher Columbus brought chilli seeds back to Europe from the New World in 1493, Portuguese merchants took the plants to Asia, where they would transform the cuisine.

People in hot countries are said to use more chilli because it makes them generate a lot of sweat, which cools them down. But in 1998, researchers at Cornell University pointed out that the greater use of spices in countries such as India, Thailand, and China was likely linked to the antibacterial function. By studying books filled with recipes from all over the world, the researchers found that spices—including chilli—were more likely to be used close to the equator and were also used more in valleys with high levels of humidity than on high plateaux.

Capsaicin has even been suggested as a potential weight-loss tool. Research conducted by the University of Wyoming on mice that had been fed a high-fat diet found that the substance increased the metabolism of the animals, causing them to burn more energy and preventing weight gain. In another study, researchers at the University of Adelaide found that certain receptors that interact with capsaicin and are located inside the stomach play a role in sensing when you are full. Previous studies on humans seem to back the idea that eating spicy food may curb our appetite. Capsaicin is a natural painkiller. Capsaicin creams and patches are available in chemists to ease pain. But it's only recently that we have come to understand how something that causes pain can ease it too.

Capsaicin binds to the pain receptor TRPV1, which our brains also use to detect changes in temperature—that's why we think chillies are hot. But after being overstimulated, the neurons stop responding, killing the pain. This process involves the release of endorphins, which can give us a "rush" not unlike the feeling we have when we have done some exercise. This may explain why some people believe that hot food is addictive.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'The study done by the Chinese Academy of Medical Sciences looked at eating habits in several countries.', a: 'FALSE', ev: 'tracked the health of nearly half a million participants in China', en: 'FALSE. Paragraph 1: “tracked the health of nearly half a million participants in China”. Only China was studied, not several countries.', uz: 'FALSE. 1-xatbosh: Tadqiqot faqat Xitoydagi ishtirokchilar bo‘yicha o‘tkazilgan.' },
        { q: 'Eating fresh chillies can decrease the likelihood of dying from certain serious illnesses.', a: 'TRUE', ev: 'those who ate fresh chilli had a lower probability of death from cancer, heart disease, and diabetes', en: 'TRUE. Paragraph 2: “those who ate fresh chilli had a lower probability of death from cancer, heart disease, and diabetes”. “Lower probability” = decreased likelihood.', uz: 'TRUE. 2-xatbosh: Yangi achchiq qalampir yeganlarda saraton, yurak kasalligi va diabetdan o‘lish ehtimoli past bo‘lgan.' },
        { q: 'Capsaicin is found in the same place in all chilli varieties.', a: 'FALSE', ev: 'this is the location of capsaicin, but there are several varieties where this is not the case', en: 'FALSE. Paragraph 3: “this is the location of capsaicin, but there are several varieties where this is not the case”. In some varieties it is found in a different place.', uz: 'FALSE. 3-xatbosh: Ayrim navlarda kapsaitsin boshqa joyda bo‘ladi.' },
        { q: 'Habanero peppers are the hottest known peppers.', a: 'NOT GIVEN', ev: 'habanero peppers have a Scoville value of between 100,000 and 350,000', en: 'NOT GIVEN. Paragraph 4: “habanero peppers have a Scoville value of between 100,000 and 350,000”. A value is given, but the text does not say it is the highest of all peppers.', uz: 'NOT GIVEN. 4-xatbosh: Habaneroning ko‘rsatkichi berilgan, lekin u eng achchiq qalampir ekani aytilmagan.' },
        { q: 'Pure capsaicin is licensed for use in food products in the European Union.', a: 'FALSE', ev: 'its use as a food additive is banned in the European Union', en: 'FALSE. Paragraph 4: “its use as a food additive is banned in the European Union”. “Banned” is the opposite of “licensed”.', uz: 'FALSE. 4-xatbosh: Yevropa Ittifoqida sof kapsaitsinni ovqatga qo‘shish taqiqlangan.' },
        { q: 'The Aztecs were the first to use capsaicin as a pain killer.', a: 'NOT GIVEN', ev: 'The Aztecs also put chilli on their teeth to kill toothache pain', en: 'NOT GIVEN. Paragraph 4: “The Aztecs also put chilli on their teeth to kill toothache pain”. They used it, but the text does not say they were the first.', uz: 'NOT GIVEN. 4-xatbosh: Azteklar undan og‘riq qoldirish uchun foydalangan, lekin birinchi bo‘lgani aytilmagan.' },
        { q: 'Birds have different physical responses to eating chillies than mammals.', a: 'TRUE', ev: 'all mammals experience the same sensation, but that birds do not', en: 'TRUE. Paragraph 5: “all mammals experience the same sensation, but that birds do not”. Birds “don\'t feel the heat”, unlike mammals.', uz: 'TRUE. 5-xatbosh: Sutemizuvchilar achchiqni sezadi, qushlar esa sezmaydi.' }
      ] },
    { type: 'notes', p: 1, title: 'The health benefits of chilli', limit: 1, lines: ['## Using chilli to fight bacteria', '- Chilli\'s ability to fight germs was very significant before the invention of {{}}', '- It was thought that chilli was eaten because it causes bodies to produce {{}}, which reduces body heat', '- Books of {{}} from around the world show chilli is more commonly used in certain geographical areas', '- Chilli is most likely to be used in valleys with a lot of humidity', '## Using chilli for weight loss', '- The University of Wyoming found that chilli raised the mice\'s {{}}', '- The University of Adelaide found that receptors in the {{}} react with chilli to indicate when you\'ve had enough to eat', '## Using chilli as pain relief', '- It reacts with the part of our brain that notices a difference in temperature', '- The sensation we have when eating chilli is similar to the one we have after {{}}'],
      items: [
        { a: 'refrigeration', ev: 'This was of great value before refrigeration', en: 'refrigeration. Paragraph 6: “This was of great value before refrigeration”. “Of great value” = very significant.', uz: 'refrigeration. 6-xatbosh: Muzlatkich (refrigeration) paydo bo‘lgunga qadar bu xususiyat juda muhim bo‘lgan.' },
        { a: 'sweat', ev: 'it makes them generate a lot of sweat, which cools them down', en: 'sweat. Paragraph 8: “it makes them generate a lot of sweat, which cools them down”. Sweat reduces body heat.', uz: 'sweat. 8-xatbosh: Achchiq ovqat ko‘p ter (sweat) chiqaradi, bu esa tanani sovitadi.' },
        { a: 'recipes', ev: 'By studying books filled with recipes from all over the world', en: 'recipes. Paragraph 8: “By studying books filled with recipes from all over the world”. Researchers studied recipe books from around the world.', uz: 'recipes. 8-xatbosh: Olimlar butun dunyo retseptlari (recipes) kitoblarini o‘rgangan.' },
        { a: 'metabolism', ev: 'the substance increased the metabolism of the animals', en: 'metabolism. Paragraph 9: “the substance increased the metabolism of the animals”. “Raised” = increased; the animals were mice.', uz: 'metabolism. 9-xatbosh: Kapsaitsin sichqonlarda modda almashinuvini (metabolism) oshirgan.' },
        { a: 'stomach', ev: 'certain receptors that interact with capsaicin and are located inside the stomach play a role in sensing when you are full', en: 'stomach. Paragraph 9: “certain receptors that interact with capsaicin and are located inside the stomach play a role in sensing when you are full”. “Full” = having had enough to eat.', uz: 'stomach. 9-xatbosh: Oshqozondagi (stomach) retseptorlar to‘yganlikni sezishda qatnashadi.' },
        { a: 'exercise', ev: 'can give us a "rush" not unlike the feeling we have when we have done some exercise', en: 'exercise. Paragraph 10: “can give us a \'rush\' not unlike the feeling we have when we have done some exercise”. “Not unlike” = similar to.', uz: 'exercise. 10-xatbosh: Bu hissiyot jismoniy mashqdan (exercise) keyingi holatga o‘xshaydi.' }
      ] }
  ],
  vocab: `
beneficial (adj) | having a good effect | foydali
mortality (n) | the number of deaths | o‘lim darajasi
compound (n) | a substance made of two or more elements | birikma
dilute {diluted} (v) | to make a liquid weaker by adding water | suyultirmoq
additive (n) | something added to food | qo‘shimcha modda
repel (v) | to drive away | haydamoq, qaytarmoq
vulnerable (adj) | easily harmed | himoyasiz, zaif
inhibit (v) | to slow down or prevent | to‘sqinlik qilmoq
humidity (n) | the amount of water in the air | namlik
plateau {plateaux} (n) | a high flat area of land | yassi tog‘lik
curb (v) | to control or limit | jilovlamoq
addictive (adj) | making you unable to stop wanting it | o‘rgatib qo‘yadigan
`
};
