'use strict';
/* A Brief History of Tea — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'a-brief-history-of-tea',
  title: 'A Brief History of Tea',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['Matching Headings', 'Matching Features'],
  lettered: true,
  text: `
A The story of tea began in ancient China over 5,000 years ago. According to legend, the Emperor Shen Nung was a skilled ruler, creative scientist and patron of the arts. His far-sighted edicts required, among other things, that all drinking water be boiled as a hygienic precaution. One summer day while visiting a distant region of his realm, he and the court stopped to rest. In accordance with his ruling, the servants began to boil water for the court to drink. Dried leaves from a nearby bush fell into the boiling water, and as the leaves infused the water turned brown. As a scientist, the Emperor was intrigued by the new liquid, drank some, and found it very refreshing. And so, according to legend, tea was created.

B Tea consumption spread throughout Chinese culture, reaching into every aspect of the society: the first definitive book was written on tea – a book clearly reflecting Zen Buddhist philosophy – 1,200 years ago. The first tea seeds were brought to Japan by a returning Buddhist priest, who had seen the value of tea in enhancing meditation in China. As a result, he is known as the ‘Father of Tea’ in Japan. Because of this early association, tea in Japan has always been linked with Zen Buddhism. Tea received the Japanese Emperor’s support almost instantly and spread rapidly from the royal court and monasteries to other sections of society.

C Tea was elevated to an art form in the Japanese tea ceremony, in which supreme importance is given to making tea in the most perfect, most polite, most graceful, most charming manner possible. Such a purity of expression prompted the creation of a particular form of architecture for tea house: duplicating the simplicity of a forest cottage. The cultural/artistic hostesses of Japan, the geishas, began to specialize in the presentation of the tea ceremony. However, as more and more people became involved in the excitement surrounding tea, the purity of the original concept was lost, and for a period the tea ceremony became corrupted, boisterous and highly embellished. Efforts were then made to return to the earlier simplicity, with the result that, in the 15th and 16th centuries, tea was viewed as the ultimate gift. Even warlords paused for tea before battles.

D While tea was at this high level of development in parts of Asia, information concerning the then unknown beverage began to filter back to Europe. Earlier traders had mentioned it, but were unclear as to whether tea should be eaten or drunk. The first European to personally encounter tea and write about it was Portuguese – Portugal, with her technologically advanced navy, had been successful in gaining the first right of trade with China.

E Tea finally arrived in Europe in the 16th century, brought to Holland by the country’s navy, and becoming very fashionable in the Dutch capital, the Hague. This was due in part to tea being very expensive (over $100 per pound), which immediately made it the domain of the wealthy. Slowly, as the amount of tea imported increased, the price fell, and by 1675 it was available in common food shops throughout Holland.

F As the consumption of tea increased dramatically in Dutch society, doctors and university authorities in Holland argued as to its benefits or drawbacks. The public largely ignored the scholarly debate and continued to enjoy their new beverage, though the controversy lasted from 1635 to roughly 1657. Throughout this period, France and Holland led Europe in the use of tea.

G As the craze for all things oriental swept through Europe, tea became part of the way of life. Adding milk to the drink was first mentioned in 1680. Around that time, Dutch inns provided the first restaurant service of tea. Innkeepers would furnish guests with a portable tea set complete with a heating unit. The Dutchman would then prepare tea for himself and his friends outside in the inn garden. Tea remained popular in France for only about fifty years, being replaced by a preference for wine, chocolate, and exotic coffees. Tea was introduced into England in 1660 by King Charles II and his Portuguese queen, who were both confirmed tea drinkers. Tea mania swept across England as it had earlier spread throughout France and Holland. By 1708 tea importation had risen to thirteen times the 1699 level. Tea was drunk by all levels of society.

H The Russian interest in tea began as early as 1618, when the Chinese embassy in Moscow presented several chests of tea to the Emperor, Czar Alexis. Later in the century, a trade treaty between Russia and China allowed caravans to cross back and forth freely between the two countries. Still, the journey was not easy. The average caravan consisted of 200 to 300 camels, and the 18,000-kilometre trip took over 16 months to complete. Eventually, however, tea became – as it still is – one of the most popular drinks in the country.
`,
  groups: [
    { type: 'headings', p: 1, headings: [
        'Not enough tea to meet demand',
        'Religious objections',
        'In – and sometimes out – of fashion',
        'A connection between tea and religion',
        'A luxury item',
        'News of tea reaches another continent',
        'Is tea a good or a bad thing?',
        'A chance discovery',
        'Tea-making as a ritual',
        'Difficulties in importing tea'
      ],
      items: [
        { para: 'A', a: 'viii', ev: 'Dried leaves from a nearby bush fell into the boiling water', en: 'viii – A chance discovery. Nobody set out to make tea: “Dried leaves from a nearby bush fell into the boiling water” while the court was resting, and the Emperor tried the result.', uz: 'viii — choy ataylab yaratilmagan: «yaqindagi butadan quruq barglar qaynayotgan suvga tushib ketdi», imperator esa natijani tatib ko‘rdi.' },
        { para: 'B', a: 'iv', ev: 'tea in Japan has always been linked with Zen Buddhism', en: 'iv – A connection between tea and religion. The first book on tea reflected Zen Buddhist philosophy, a priest carried the seeds to Japan, and “tea in Japan has always been linked with Zen Buddhism”.', uz: 'iv — choy haqidagi birinchi kitob dzen-buddizm falsafasini aks ettirgan, urug‘ni rohib olib kelgan va «Yaponiyada choy doimo dzen-buddizm bilan bog‘liq».' },
        { para: 'C', a: 'ix', ev: 'Tea was elevated to an art form in the Japanese tea ceremony', en: 'ix – Tea-making as a ritual. “Tea was elevated to an art form in the Japanese tea ceremony”, where the manner of making it matters above all.', uz: 'ix — «Yapon choy marosimida choy san’at darajasiga ko‘tarilgan»: bu yerda choyni qanday tayyorlash eng muhim.' },
        { para: 'D', a: 'vi', ev: 'information concerning the then unknown beverage began to filter back to Europe', en: 'vi – News of tea reaches another continent. “information concerning the then unknown beverage began to filter back to Europe” – the news, not the drink, arrives first.', uz: 'vi — «hali noma’lum ichimlik haqidagi ma’lumot Yevropaga yetib bora boshladi» – avval xabar keladi, ichimlik emas.' },
        { para: 'E', a: 'v', ev: 'which immediately made it the domain of the wealthy', en: 'v – A luxury item. Tea cost over $100 per pound, “which immediately made it the domain of the wealthy”.', uz: 'v — choy funtiga 100 dollardan qimmat edi, «bu esa uni darhol boylar ulushiga aylantirdi».' },
        { para: 'F', a: 'vii', ev: 'doctors and university authorities in Holland argued as to its benefits or drawbacks', en: 'vii – Is tea a good or a bad thing? “doctors and university authorities in Holland argued as to its benefits or drawbacks” for more than twenty years.', uz: 'vii — «Gollandiyadagi shifokorlar va universitet rahbarlari uning foydasi yoki zarari haqida bahslashdi» – yigirma yildan ortiq.' },
        { para: 'G', a: 'iii', ev: 'Tea remained popular in France for only about fifty years', en: 'iii – In – and sometimes out – of fashion. Tea became part of the way of life across Europe, but “Tea remained popular in France for only about fifty years” before other drinks replaced it.', uz: 'iii — choy Yevropada turmush tarziga aylandi, biroq «Fransiyada choy atigi ellik yilcha ommabop bo‘lib qoldi», keyin boshqa ichimliklar o‘rnini egalladi.' },
        { para: 'H', a: 'x', ev: 'The average caravan consisted of 200 to 300 camels', en: 'x – Difficulties in importing tea. “The average caravan consisted of 200 to 300 camels, and the 18,000-kilometre trip took over 16 months to complete.”', uz: 'x — «O‘rtacha karvon 200–300 tuyadan iborat bo‘lgan, 18 000 kilometrlik yo‘l esa 16 oydan ko‘proq vaqt olgan».' }
      ] },
    { type: 'matching-features', p: 1, listTitle: 'List of Countries', options: ['China', 'Japan', 'Portugal', 'Holland', 'France', 'England', 'Russia'],
      items: [
        { q: 'Claims that tea might be harmful failed to affect its popularity.', a: 'D', ev: 'The public largely ignored the scholarly debate', en: 'D – Holland. Dutch doctors and academics argued about tea, but “The public largely ignored the scholarly debate and continued to enjoy their new beverage”.', uz: 'D — Gollandiya: olimlar bahslashgan, ammo «jamoatchilik bu ilmiy bahsni deyarli e’tiborsiz qoldirdi» va choy ichishda davom etdi.' },
        { q: 'Tea lost favour to other drinks.', a: 'E', ev: 'being replaced by a preference for wine, chocolate, and exotic coffees', en: 'E – France. Tea lasted about fifty years there, “being replaced by a preference for wine, chocolate, and exotic coffees”.', uz: 'E — Fransiya: choy u yerda ellik yilcha ushlandi, keyin «vino, shokolad va ekzotik qahvalarga bo‘lgan moyillik o‘rnini egalladi».' },
        { q: 'Special buildings were constructed in which to drink tea.', a: 'B', ev: 'the creation of a particular form of architecture for tea house', en: 'B – Japan. The tea ceremony prompted “the creation of a particular form of architecture for tea house” – buildings put up for drinking tea.', uz: 'B — Yaponiya: choy marosimi «choyxona uchun alohida me’morchilik shaklini yaratishga» turtki bergan.' },
        { q: 'Animals were involved in importing tea.', a: 'G', ev: 'the 18,000-kilometre trip took over 16 months to complete', en: 'G – Russia. Tea reached Russia by camel caravan: “the 18,000-kilometre trip took over 16 months to complete”.', uz: 'G — Rossiya: choy tuya karvonlarida olib kelingan, «18 000 kilometrlik yo‘l 16 oydan ko‘proq davom etgan».' },
        { q: 'A ruler’s specialist knowledge led to an interest in tea.', a: 'A', ev: 'the Emperor Shen Nung was a skilled ruler, creative scientist and patron of the arts', en: 'A – China. “the Emperor Shen Nung was a skilled ruler, creative scientist and patron of the arts” – and it was “as a scientist” that he was intrigued enough to taste the new liquid.', uz: 'A — Xitoy: «imperator Shen Nung mohir hukmdor, ijodkor olim va san’at homiysi edi»; aynan olim sifatida u yangi suyuqlikka qiziqib, uni tatib ko‘rdi.' }
      ] }
  ]
};
