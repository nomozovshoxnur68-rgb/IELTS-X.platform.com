'use strict';
/* The History and Production of Chocolate — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-history-and-production-of-chocolate',
  title: 'The History and Production of Chocolate',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion', 'Flow-chart Completion'],
  text: `
## Early history in Central America

The climate of tropical rain forests combines great quantities of rainfall with high year-round temperatures and humidity. This results in the perfect conditions for the cultivation of the cacao tree plant from whose bean chocolate is derived. This tree has grown in the wild in Central America for about 10,000 years. The Olmec Indians, whose civilization flourished in what is now southern Mexico from 1500 to 300 BC, are believed to have been the first to grow cocoa beans as a domestic crop.

The cacao tree was worshipped from about 600 AD by the Mayan people of Central America and southern Mexico, who believed it to be of divine origin. Cacao, which the early explorers renamed as cocoa, is actually a Mayan word meaning ‘god food’. The Mayans brewed a spicy, bitter-sweet drink by pounding the cocoa beans with maize and chilli peppers and letting the mixture ferment. This drink was reserved for use in traditional ceremonies as well as for drinking by the wealthy and by priests, who also ate a porridge made from the beans.

In about 1200 AD the Aztecs of central Mexico were introduced to cocoa beans and came to highly prize them, but because they lived further north at more arid, higher altitudes not suitable for the cultivation of the cacao tree, they had to acquire the beans through trade or by force. The Aztecs used cocoa beans as currency and taxes were paid in beans to their rulers. In fact, the Aztec royal treasury consisted not of precious metals but of cocoa beans. The Aztecs also enjoyed a beverage made from the beans, and this again featured prominently in rituals and as a luxury available only to the very wealthy. The Aztecs called this drink “xocolatl”. The Spanish explorers found this word almost impossible to pronounce and so corrupted it to “chocolat”, which the English subsequently changed to chocolate.

## Introduction to Europe and North America

Chocolate was brought back to Spain in the early 16th century by Spanish explorers, who at first found the Aztec drink distasteful because of its bitterness. However, they learned to improve its taste by mixing the ground roasted beans with sugar and vanilla. Chocolate factories were established in Spain and by the early 17th century, chocolate powder was being exported to other parts of Europe. The Spanish kept the source of the drink – the beans – a secret for many years, so successfully, in fact, that when English pirates boarded a Spanish ship they thought carried great treasure and only found a load of cocoa beans, they burned the ship in frustration. If only they had known that chocolate at that time was extremely valuable.

Within a few years, the cocoa beverage produced in Spain was sought after throughout Europe. The first chocolate house in England opened in 1657, followed rapidly by many others. These establishments were used as clubs where wealthy people could meet to talk to their friends and to discuss business over a cup of chocolate. The first recorded instance of chocolate being eaten in solid form occurred when a baker in England began adding cocoa powder to cakes in the mid-1600s. Then in 1828, a Dutch chemist, Johannes Van Houten, invented a method of extracting the bitter-tasting cocoa butter from the roasted beans. His aim was to make the cocoa drink smoother and more palatable; however, unknowingly, he paved the way for the chocolate bar that we consume today. In the early 18th century, certain companies owned by prominent English families, including the Frys, Rowntrees and Cadburys, began making chocolate. Many of these chocolate factory owners were noticed for their enlightened treatment of employees, providing not just jobs but facilities such as housing and schools. In fact, the Cadbury company constructed a large purpose-built town near Birmingham. And interestingly, Milton Hershey, founder of perhaps the most famous US chocolate-making company of its day, also established a town in Pennsylvania in 1900.

## The production of chocolate

Producing chocolate is a time-consuming and complicated process. After being harvested and separated from the pods which contain them, the beans are allowed to ferment and then dried either in the sun (which produces the best chocolate) or artificially, using specially designed machines (which creates an inferior chocolate). After that the beans are roasted according to various formulas which affect the flavour of the final product.

The beans are then lightly crushed, the outer layer of shell discarded, and the internal kernel or ‘nib’ retained. At this point, the nibs, which contain high quantities of a fat known as cocoa butter, may be treated to develop their flavour and colour. The nibs are finely ground, and in the grinding process heat is produced which liquefies the product into a substance called ‘the liquor’. This is cooled and allowed to solidify. After this stage, the chocolate is made into any of a multitude of solid forms or is ground into cocoa powder, depending on the ultimate intended use.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'A climate with seasonal variation in temperature is ideal for growing the cacao tree.', a: 'FALSE', ev: 'combines great quantities of rainfall with high year-round temperatures and humidity', en: 'FALSE. Paragraph 1: “combines great quantities of rainfall with high year-round temperatures and humidity”. “Year-round” = the temperature does not change with the seasons.', uz: 'FALSE. 1-xatbosh: Kakao daraxtiga yil bo‘yi bir xil issiq iqlim kerak.' },
        { q: 'It is likely that the Olmec Indians were the first people to cultivate the cacao trees.', a: 'TRUE', ev: 'are believed to have been the first to grow cocoa beans as a domestic crop', en: 'TRUE. Paragraph 1: “are believed to have been the first to grow cocoa beans as a domestic crop”. “Are believed” = it is likely.', uz: 'TRUE. 1-xatbosh: Olmeklar kakaoni birinchi bo‘lib ekkan deb hisoblanadi.' },
        { q: 'The location of the Aztec homeland meant that they had to obtain cocoa beans from elsewhere.', a: 'TRUE', ev: 'because they lived further north at more arid, higher altitudes not suitable for the cultivation of the cacao tree, they had to acquire the beans through trade or by force', en: 'TRUE. Paragraph 3: “because they lived further north at more arid, higher altitudes not suitable for the cultivation of the cacao tree, they had to acquire the beans through trade or by force”. “Trade or force” = from elsewhere.', uz: 'TRUE. 3-xatbosh: Atsteklar yerida kakao o‘smagani uchun uni chetdan olishgan.' },
        { q: 'The Aztec rulers demanded heavy taxes from their subjects.', a: 'NOT GIVEN', ev: 'The Aztecs used cocoa beans as currency and taxes were paid in beans to their rulers', en: 'NOT GIVEN. Paragraph 3: “The Aztecs used cocoa beans as currency and taxes were paid in beans to their rulers”. How heavy the taxes were is not stated.', uz: 'NOT GIVEN. 3-xatbosh: Soliq borligi aytilgan, og‘irligi aytilmagan.' },
        { q: 'Drinks made from cocoa beans were widely consumed by ordinary Aztecs.', a: 'FALSE', ev: 'this again featured prominently in rituals and as a luxury available only to the very wealthy', en: 'FALSE. Paragraph 3: “this again featured prominently in rituals and as a luxury available only to the very wealthy”. “Only the very wealthy” = not ordinary people.', uz: 'FALSE. 3-xatbosh: Ichimlik faqat juda boylarga nasib qilgan.' }
      ] },
    { type: 'notes', p: 1, title: 'The history of chocolate', limit: 1, lines: ['## Introduction to Europe and North America', '- Spanish explorers introduced chocolate drink to Europe in 16th century', '- Ingredients added to reduce {{}}', '- Chocolate houses established in 17th century in England for social, {{}} and other activities', '## Developments in the production of chocolate', '- Englishman who was a {{}} creates first known edible chocolate product in 1600s', '- Dutch scientist invents process leading to creation of the chocolate {{}}', '- Many English producers provide variety of facilities for {{}}', '- Cadbury (in England) and Hershey (in America) each establish a town'], instruction: 'Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.',
      items: [
        { a: 'bitterness', ev: 'at first found the Aztec drink distasteful because of its bitterness', en: 'bitterness. Paragraph 4: “at first found the Aztec drink distasteful because of its bitterness”. Sugar and vanilla improved the taste.', uz: 'bitterness. 4-xatbosh: Achchiqlikni (bitterness) kamaytirish uchun shakar va vanil qo‘shilgan.' },
        { a: 'business', ev: 'where wealthy people could meet to talk to their friends and to discuss business over a cup of chocolate', en: 'business. Paragraph 5: “where wealthy people could meet to talk to their friends and to discuss business over a cup of chocolate”. “Talk to their friends” = social.', uz: 'business. 5-xatbosh: Shokolad uylarida biznes (business) ham muhokama qilingan.' },
        { a: 'baker', ev: 'occurred when a baker in England began adding cocoa powder to cakes in the mid-1600s', en: 'baker. Paragraph 5: “occurred when a baker in England began adding cocoa powder to cakes in the mid-1600s”. “In solid form” = edible.', uz: 'baker. 5-xatbosh: Ilk yeyiladigan shokoladni novvoy (baker) tayyorlagan.' },
        { a: 'bar', ev: 'he paved the way for the chocolate bar that we consume today', en: 'bar. Paragraph 5: “he paved the way for the chocolate bar that we consume today”. “Paved the way” = leading to.', uz: 'bar. 5-xatbosh: Uning usuli shokolad plitkasiga (bar) yo‘l ochgan.' },
        { a: 'employees', ev: 'their enlightened treatment of employees, providing not just jobs but facilities such as housing and schools', en: 'employees. Paragraph 5: “their enlightened treatment of employees, providing not just jobs but facilities such as housing and schools”. The facilities were for the workers.', uz: 'employees. 5-xatbosh: Xodimlar (employees) uchun uy va maktab qurilgan.' }
      ] },
    { type: 'flowchart', p: 1, title: 'The chocolate manufacturing process', limit: 1, boxes: ['After being separated from their pods, cocoa beans are {{}} naturally or mechanically', 'Beans are then {{}} to create distinctive tastes', 'Nibs are separated from the shells', 'Heat generated during the grinding of the nibs produces {{}}', 'Further treatment produces desired final chocolate product'],
      items: [
        { a: 'dried', ev: 'the beans are allowed to ferment and then dried either in the sun (which produces the best chocolate) or artificially, using specially designed machines', en: 'dried. Paragraph 6: “the beans are allowed to ferment and then dried either in the sun (which produces the best chocolate) or artificially, using specially designed machines”. “In the sun” = naturally; “machines” = mechanically.', uz: 'dried. 6-xatbosh: Donlar quyoshda yoki mashinada quritiladi (dried).' },
        { a: 'roasted', ev: 'the beans are roasted according to various formulas which affect the flavour of the final product', en: 'roasted. Paragraph 6: “the beans are roasted according to various formulas which affect the flavour of the final product”. “Flavour” = taste.', uz: 'roasted. 6-xatbosh: Qovurish (roasted) ta’mni belgilaydi.' },
        { a: 'liquor', ev: 'heat is produced which liquefies the product into a substance called ‘the liquor’', en: 'liquor. Paragraph 7: “heat is produced which liquefies the product into a substance called ‘the liquor’”. The heat comes from grinding.', uz: 'liquor. 7-xatbosh: Issiqlikdan “liquor” deb ataluvchi suyuqlik hosil bo‘ladi.' }
      ] }
  ],
  vocab: `
humidity (n) | the amount of water in the air | namlik
derive {derived} (v) | to get from a source | olinmoq
flourish {flourished} (v) | to develop successfully | gullab-yashnamoq
worship {worshipped} (v) | to show respect to a god | sig‘inmoq
divine (adj) | coming from a god | ilohiy
ferment (v) | to change chemically because of yeast or bacteria | achimoq
arid (adj) | very dry | qurg‘oq
currency (n) | the money used in a place | pul birligi
treasury (n) | a place where money is kept | xazina
beverage (n) | a drink | ichimlik
distasteful (adj) | unpleasant | yoqimsiz
palatable (adj) | pleasant to taste | mazali
enlightened (adj) | having modern, fair ideas | ma’rifatli, ilg‘or
discard {discarded} (v) | to throw away | tashlab yubormoq
solidify (v) | to become hard | qotmoq
`
};
