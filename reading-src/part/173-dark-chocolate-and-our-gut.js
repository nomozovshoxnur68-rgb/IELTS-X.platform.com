'use strict';
/* Dark Chocolate and Our Gut — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'dark-chocolate-and-our-gut',
  title: 'Dark Chocolate and Our Gut',
  subtitle: 'Dark chocolate\'s health-giving benefits',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['Matching Information', 'Matching Features', 'Sentence Completion'],
  lettered: true,
  text: `
A Dark chocolate might be good for our health thanks to the microbes that live in our gut. New research suggests that beneficial bacteria that reside toward the end of our digestive tract ferment both the antioxidants* and the fiber in cocoa. In their deep-gut chemistry these microbes create anti-inflammatory* compounds that have been linked to cardiovascular and other benefits from dark chocolate consumption. Other new research helps explain how some of cocoa's widespread health benefits, such as improving vascular function, may be linked, and good for even the young and the healthy.

B Previous research suggested that cocoa components could be fermented, or chemically changed, to generate beneficial compounds. Daily consumption of dark chocolate or cocoa lowered people's blood pressure, according to a 2012 review of 20 different studies. John Finley, a professor of food sciences at Louisiana State University in the US, and his students took the work a step further to see what else the body might be getting from this common treat – and how. To follow cocoa through its digestive journey, they created a lab-built gut, and discovered that microbes feasted on what was left of the cocoa after its passage through the simulated digestive system. They fermented these compounds, called flavonols, into smaller anti-inflammatory chemicals that could be absorbed into the bloodstream.

C This simulated bodily process seems plausible from both a biological and chemical standpoint, says Telmo Pereira of the Department of Cardiopneumology at the Superior College of Health Technology in Portugal. The next step, of course, will be more testing and looking for this transformation in humans, he notes. As Grace Farhat, a researcher in the Department of Dietetics, Nutrition and Biological Sciences at Queen Margaret University in Edinburgh, points out, we can't be entirely sure that each person's gut will undertake the same fermentation processes. ‘The composition of bacteria will vary in different individuals,’ she says. ‘This will mean certain individuals may derive more benefits than others.’

D These new findings, however, could help explain why dark chocolate improves vascular function and cardiovascular health in general. Other recent research has found that regular, moderate consumption of dark chocolate offers benefits even for the young and healthy. Pereira and colleagues found that healthy young adults who ate eight grams – about one small square – of 70 percent cocoa chocolate each day for a month had ‘an obvious improvement’ in vascular function compared to a control group. Those eating the extra chocolate saw their blood flow increasing, on average, from 14 percent to 23 percent. The findings were published earlier this year and could have substantial implications for health on a broader population scale. ‘If consuming dark chocolate in moderate quantities has the ability to decrease the risk of heart disease, it could have a role to play in reducing medical costs as well,’ Farhat says.

E Of course, ‘chocolate is not a substitute for prescribed medications’, Pereira notes. He suggests cocoa might work best for people who fall in the middle of the bell curve for cardiovascular health. ‘If you have a patient with severely impaired vascular function, you cannot expect benefits from chocolate,’ he says. And likewise, those who are already exceedingly healthy might not see much of a boost from extra cocoa. But both he and Finley suggest that cocoa could help in the effort to prevent heart disease. ‘Dark chocolate could well be a preventative nutritional supplement to consider,’ Pereira says. ‘Or a preventative snack.’

F Not all chocolate is created equal, however. Dark chocolate gets all the good publicity because it has relatively lower added sugar and fats than milk chocolate. ‘The benefits come from cocoa,’ Pereira notes – thus, ‘chocolates with the highest proportion of cocoa are better.’ Even when it comes to pure cocoa, which can be used for a hot beverage or added as a topping, he acknowledges that no one knows the ideal amount. Even the darkest of the dark chocolates ‘must be consumed in moderation to avoid weight gain’, he notes. Finley and his team went straight for the pure, unsweetened cocoa to test its impact on gut microbes. Nevertheless, each type produced slightly different results. The researchers sent three types of cocoa down the lab-rigged digestive path: lightly processed, moderately processed and Dutch-processed. The more mildly treated the cocoa, the more it produced beneficial compounds in these experiments. Farhat also noted that likewise some brands of dark chocolate ‘are low in antioxidants due to the methods of manufacturing’.

G With the high levels of antioxidants, cocoa might also be good for the gut itself. ‘It appears that if you were consuming some cocoas, it would actually stimulate the production of healthier microbes in the colon,’ Finley says. Additionally, the microbes broke down the undigested fiber in the cocoa. ‘The bottom line is that now I put cocoa on my oatmeal,’ Finley says. Although his wife dismisses the non-traditional topping as a bit weird, Finley has science on his side for his breakfast combo: ‘The anti-inflammatory compounds combined with dietary fiber is a synergistic effect – one and one makes three’ in this case, he says. And combining cocoa with additional sources of dietary fiber might boost the effect even more. As Finley suggests, ‘maybe chocolate-covered black beans?’

* antioxidants: substances that prevent harmful chemical reactions

* anti-inflammatory: reducing or preventing a condition in which a part of the body becomes red, swollen and/or painful
`,
  groups: [
    { type: 'matching-info', p: 1, count: 7,
      items: [
        { q: 'a reference to the different kinds of cocoa used to produce chocolate', a: 'F', ev: 'sent three types of cocoa down the lab-rigged digestive path: lightly processed, moderately processed and Dutch-processed', en: 'F. Paragraph F: “sent three types of cocoa down the lab-rigged digestive path: lightly processed, moderately processed and Dutch-processed”. Three kinds of cocoa are named.', uz: 'F. F-xatbosh: Kakaoning uch turi sanab o‘tilgan.' },
        { q: 'an explanation regarding chemicals produced from digesting cocoa which reduce inflammation', a: 'B', ev: 'They fermented these compounds, called flavonols, into smaller anti-inflammatory chemicals', en: 'B. Paragraph B: “They fermented these compounds, called flavonols, into smaller anti-inflammatory chemicals”. The microbes change cocoa into chemicals that reduce inflammation.', uz: 'B. B-xatbosh: Mikroblar kakaoni yallig‘lanishga qarshi moddalarga aylantiradi.' },
        { q: 'a reference to people whose health may not be improved by eating chocolate', a: 'E', ev: 'If you have a patient with severely impaired vascular function, you cannot expect benefits from chocolate', en: 'E. Paragraph E: “If you have a patient with severely impaired vascular function, you cannot expect benefits from chocolate”. Very healthy people may not benefit either.', uz: 'E. E-xatbosh: Qon tomirlari og‘ir shikastlangan yoki juda sog‘lom odamlarga shokolad foyda bermasligi mumkin.' },
        { q: 'an example of an unconventional use of cocoa', a: 'G', ev: 'now I put cocoa on my oatmeal', en: 'G. Paragraph G: “now I put cocoa on my oatmeal”. His wife calls this “non-traditional topping” a bit weird.', uz: 'G. G-xatbosh: Finley kakaoni suli bo‘tqasiga sepadi – bu g‘ayrioddiy usul.' },
        { q: 'a reference to the differences in people\'s digestive processes', a: 'C', ev: 'The composition of bacteria will vary in different individuals', en: 'C. Paragraph C: “The composition of bacteria will vary in different individuals”. Different bacteria mean different digestion.', uz: 'C. C-xatbosh: Har bir odamning ichagidagi bakteriyalar tarkibi har xil.' }
      ] },
    { type: 'matching-features', p: 1, nb: true, listTitle: 'List of People', options: ['John Finley', 'Telmo Pereira', 'Grace Farhat'],
      items: [
        { q: 'Health benefits may be gained by consuming extra fibre together with cocoa.', a: 'A', ev: 'combining cocoa with additional sources of dietary fiber might boost the effect even more', en: 'A. Paragraph G: “combining cocoa with additional sources of dietary fiber might boost the effect even more”. The idea comes from Finley, who speaks throughout paragraph G.', uz: 'A. G-xatbosh: Kakaoni qo‘shimcha kletchatka bilan yeyish foydaliroq degan fikr Finleyga tegishli.' },
        { q: 'Healthcare expenses could be reduced by eating dark chocolate.', a: 'C', ev: 'it could have a role to play in reducing medical costs as well', en: 'C. Paragraph D: “it could have a role to play in reducing medical costs as well”. “Medical costs” = healthcare expenses.', uz: 'C. D-xatbosh: Farhat tibbiy xarajatlar kamayishi mumkinligini aytadi.' },
        { q: 'Chocolate cannot be used to replace drugs.', a: 'B', ev: 'chocolate is not a substitute for prescribed medications', en: 'B. Paragraph E: “chocolate is not a substitute for prescribed medications”. “Substitute” = replacement; the speaker is Pereira.', uz: 'B. E-xatbosh: Pereira shokolad dori o‘rnini bosa olmasligini aytadi.' },
        { q: 'It is unclear exactly how much cocoa is good for health.', a: 'B', ev: 'he acknowledges that no one knows the ideal amount', en: 'B. Paragraph F: “he acknowledges that no one knows the ideal amount”. “He” is Pereira.', uz: 'B. F-xatbosh: Pereira ideal miqdorni hech kim bilmasligini tan oladi.' }
      ] },
    { type: 'sentence', p: 1, limit: 1,
      items: [
        { q: 'Even for young and healthy people, eating dark chocolate regularly and in moderation provides ____', a: 'benefits', ev: 'regular, moderate consumption of dark chocolate offers benefits even for the young and healthy', en: 'benefits. Paragraph D: “regular, moderate consumption of dark chocolate offers benefits even for the young and healthy”. “Provides” = offers.', uz: 'benefits. D-xatbosh: Muntazam va me’yorida iste’mol qilish yosh va sog‘lomlarga ham foyda (benefits) beradi.' },
        { q: 'Dark chocolate is preferred as it is not as sweet and has fewer ____', a: 'fats', ev: 'it has relatively lower added sugar and fats than milk chocolate', en: 'fats. Paragraph F: “it has relatively lower added sugar and fats than milk chocolate”. “Not as sweet” = less sugar; “fewer fats” = lower fats.', uz: 'fats. F-xatbosh: Qora shokoladda shakar va yog‘lar (fats) kamroq.' },
        { q: 'Due to the way they are produced, certain brands of chocolate have only a limited amount of ____ in the cocoa.', a: 'antioxidants', ev: 'are low in antioxidants due to the methods of manufacturing', en: 'antioxidants. Paragraph F: “are low in antioxidants due to the methods of manufacturing”. “Methods of manufacturing” = the way they are produced.', uz: 'antioxidants. F-xatbosh: Ishlab chiqarish usuli tufayli ayrim shokoladlarda antioksidantlar kam.' },
        { q: 'During the digestion process, microbes break down ____ that has been undigested.', a: 'fiber|fibre', ev: 'the microbes broke down the undigested fiber in the cocoa', en: 'fiber. Paragraph G: “the microbes broke down the undigested fiber in the cocoa”. The microbes break down the fibre.', uz: 'fiber. G-xatbosh: Mikroblar hazm bo‘lmagan kletchatkani (fiber) parchalaydi.' }
      ] }
  ],
  vocab: `
reside (v) | to live in a place | yashamoq
ferment {fermented} (v) | to change chemically because of bacteria | achitmoq, bijg‘itmoq
feast on {feasted on} (phr) | to eat a lot of something with pleasure | maza qilib yemoq
simulated (adj) | made to look or act like the real thing | sun’iy, taqlid qilingan
plausible (adj) | reasonable and likely to be true | ishonarli
derive (v) | to get something from a source | olmoq
moderate (adj) | not too much | me’yoriy
implication {implications} (n) | a possible effect or result | oqibat, ahamiyat
impaired (adj) | damaged or not working well | buzilgan, shikastlangan
preventative (adj) | intended to stop something happening | oldini oluvchi
supplement (n) | something taken to add to the diet | qo‘shimcha
synergistic (adj) | stronger when combined | bir-birini kuchaytiruvchi
`
};
