'use strict';
/* Food Advertising on Children — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'food-advertising-on-children',
  title: 'Food Advertising on Children',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['Matching Headings', 'Yes No Not Given'],
  lettered: true,
  text: `
This review was commissioned by the Food Standards Agency to examine the current research evidence on food promotion to children.

A Children's food promotion is dominated by television advertising, and the great majority of this promotes the so-called 'Big Four' of pre-sugared breakfast cereals, soft drinks, confectionery and savoury snacks. In the last ten years advertising for fast food outlets has rapidly increased. There is some evidence that the dominance of television has recently begun to wane. The importance of strong, global branding reinforces a need for multi-faceted communications combining television with merchandising, 'tie-ins' and point of sale activity. The advertised diet contrasts sharply with that recommended by public health advisors, and themes of fun and fantasy or taste, rather than health and nutrition, are used to promote it to children. Meanwhile, the recommended diet gets little promotional support.

B There is plenty of evidence that children notice and enjoy food promotion. However, establishing whether this actually influences them is a complex problem. The review tackled it by looking at studies that had examined possible effects on what children know about food, their food preferences, their actual food behaviour (both buying and eating), and their health outcomes (eg. Obesity or cholesterol levels). The majority of studies examined food advertising, but a few examined other forms of food promotion. In terms of nutritional knowledge, food advertising seems to have little influence on children's general perceptions of what constitutes a healthy diet, but, in certain contexts, it does have an effect on more specific types of nutritional knowledge. For example, seeing soft drink and cereal adverts reduced primary aged children's ability to determine correctly whether or not certain products contained real fruit.

C The review also found evidence that food promotion influences children's food preferences and purchase behaviour. A study of primary school children, for instance, found that exposure to advertising influenced which foods they claimed to like; and another showed that labelling and signage on a vending machine had an effect on what was bought by secondary school pupils. A number of studies have also shown that food advertising can influence what children eat. One, for example, showed that advertising influenced a primary class's choice of daily snack at playtime.

D The next step, of trying to establish whether or not a link exists between food promotion and diet or obesity, is extremely difficult as it requires research to be done in real-world settings. A number of studies have attempted this by using the amount of television viewing as a proxy for exposure to television advertising. They have established a clear link between television viewing and diet, obesity, and cholesterol levels. It is impossible to say, however, whether this effect is caused by the advertising, the sedentary nature of television viewing or snacking that might take place whilst viewing. One study resolved this problem by taking a detailed diary of children's viewing habits. This showed that the more food adverts they saw, the more snacks and calories they consumed.

E Thus the literature does suggest food promotion is influencing children's diet in a number of ways. This does not amount to proof; as noted above with this kind of research, incontrovertible proof simply isn't attainable. Nor do all studies point to this conclusion; several have not found an effect. In addition, very few studies have attempted to measure how strong these effects are relative to other factors influencing children's food choices. Nonetheless, many studies have found clear effects and they have used sophisticated methodologies that make it possible to determine that i) these effects are not just due to chance; ii) they are independent of other factors that influence diets, such as parents' eating habits or attitudes; and iii) they occur at a brand and category level.

F Furthermore, two factors suggest that these findings actually downplay the effect that food promotion has on children. First, the literature focuses principally on television advertising; the cumulative effect of this combined with other forms of promotion and marketing is likely to be significantly greater. Second, the studies have looked at the direct effects of individual children, and understate indirect influences. For example, promotion for fast food outlets may not only influence the child but also encourage parents to take them for meals and reinforce the idea that this is normal and desirable behaviour.

G This does not amount to proof of an effect, but in our view does provide sufficient evidence to conclude that an effect exists. The debate should now shift to what action is needed, and specifically to how the power of commercial marketing can be used to bring about improvements in young people's eating.
`,
  groups: [
    { type: 'headings', p: 1, headings: ['General points of agreements and disagreements of researchers', 'How much children really know about food', 'Need to take action', 'Advertising effects of the “Big Four”', 'Connection of advertising and children’s weight problems', 'Evidence that advertising affects what children buy to eat', 'How parents influence children’s eating habits', 'Advertising’s focus on unhealthy options', 'Children often buy what they want', 'Underestimating the effects advertising has on children'],
      items: [
        { para: 'A', a: 'viii', ev: 'The advertised diet contrasts sharply with that recommended by public health advisors', en: 'viii. Paragraph A: “The advertised diet contrasts sharply with that recommended by public health advisors”. The ‘Big Four’ and fast food are unhealthy.', uz: 'viii. A-xatbosh: Reklama asosan foydasiz ovqatlarga qaratilgan.' },
        { para: 'B', a: 'ii', ev: 'food advertising seems to have little influence on children\'s general perceptions of what constitutes a healthy diet', en: 'ii. Paragraph B: “food advertising seems to have little influence on children\'s general perceptions of what constitutes a healthy diet”. The paragraph is about nutritional knowledge.', uz: 'ii. B-xatbosh: Bolalarning ovqatlanish haqidagi bilimi muhokama qilingan.' },
        { para: 'C', a: 'vi', ev: 'food promotion influences children\'s food preferences and purchase behaviour', en: 'vi. Paragraph C: “food promotion influences children\'s food preferences and purchase behaviour”. “Purchase” = what children buy.', uz: 'vi. C-xatbosh: Reklama bolalar nima sotib olishi va yeyishiga ta’sir qilishi isbotlangan.' },
        { para: 'D', a: 'v', ev: 'They have established a clear link between television viewing and diet, obesity, and cholesterol levels', en: 'v. Paragraph D: “They have established a clear link between television viewing and diet, obesity, and cholesterol levels”. “Obesity” = weight problems.', uz: 'v. D-xatbosh: Televizor (reklama) va semizlik o‘rtasidagi bog‘liqlik haqida.' },
        { para: 'E', a: 'i', ev: 'Nor do all studies point to this conclusion; several have not found an effect', en: 'i. Paragraph E: “Nor do all studies point to this conclusion; several have not found an effect”. Many studies agree, some do not.', uz: 'i. E-xatbosh: Tadqiqotchilar qaysi jihatda kelishadi, qaysida kelishmaydi – shu haqda.' },
        { para: 'F', a: 'x', ev: 'these findings actually downplay the effect that food promotion has on children', en: 'x. Paragraph F: “these findings actually downplay the effect that food promotion has on children”. “Downplay” = underestimate.', uz: 'x. F-xatbosh: Natijalar reklamaning haqiqiy ta’sirini kamaytirib ko‘rsatadi.' },
        { para: 'G', a: 'iii', ev: 'The debate should now shift to what action is needed', en: 'iii. Paragraph G: “The debate should now shift to what action is needed”. The writers want something done.', uz: 'iii. G-xatbosh: Endi chora ko‘rish kerakligi aytilgan.' }
      ] },
    { type: 'ynng', p: 1,
      items: [
        { q: 'There is little difference between the healthy diet recommended by advisors and the diet promoted in food advertisements.', a: 'NO', ev: 'The advertised diet contrasts sharply with that recommended by public health advisors', en: 'NO. Paragraph A: “The advertised diet contrasts sharply with that recommended by public health advisors”. “Contrasts sharply” = there is a big difference.', uz: 'NO. A-xatbosh: Farq katta, kichik emas.' },
        { q: 'TV advertising has successfully taught children nutritional knowledge about vitamins and others.', a: 'NO', ev: 'food advertising seems to have little influence on children\'s general perceptions of what constitutes a healthy diet', en: 'NO. Paragraph B: “food advertising seems to have little influence on children\'s general perceptions of what constitutes a healthy diet”. Some adverts even reduced children\'s knowledge.', uz: 'NO. B-xatbosh: Reklama bilim bermagan, ba’zan hatto kamaytirgan.' },
        { q: 'It is hard to decide which aspect accompanied by TV viewing has caused weight problems or other detrimental effects on children.', a: 'YES', ev: 'It is impossible to say, however, whether this effect is caused by the advertising, the sedentary nature of television viewing or snacking', en: 'YES. Paragraph D: “It is impossible to say, however, whether this effect is caused by the advertising, the sedentary nature of television viewing or snacking”. “Impossible to say” = hard to decide.', uz: 'YES. D-xatbosh: Vazn muammosiga aynan nima sabab ekanini aniqlash qiyin.' },
        { q: 'The preference of food for children is affected by their age and gender.', a: 'NOT GIVEN', ev: 'the literature does suggest food promotion is influencing children\'s diet in a number of ways', en: 'NOT GIVEN. Paragraph E: “the literature does suggest food promotion is influencing children\'s diet in a number of ways”. Age and gender are not mentioned as factors.', uz: 'NOT GIVEN. E-xatbosh: Yosh va jinsning ta’siri haqida gap yo‘q.' },
        { q: 'The investigation primarily for food promotion in TV advertising tends to be partial and incomplete.', a: 'YES', ev: 'the literature focuses principally on television advertising', en: 'YES. Paragraph F: “the literature focuses principally on television advertising”. Other forms of promotion and indirect influences are left out.', uz: 'YES. F-xatbosh: Tadqiqotlar asosan TV reklamasini o‘rgangan, shuning uchun to‘liq emas.' },
        { q: 'Wealthy parents tend to buy more “sensible food” for their children.', a: 'NOT GIVEN', ev: 'such as parents\' eating habits or attitudes', en: 'NOT GIVEN. Paragraph E: “such as parents\' eating habits or attitudes”. Nothing is said about how rich the parents are.', uz: 'NOT GIVEN. E-xatbosh: Ota-onalarning boyligi haqida ma’lumot yo‘q.' }
      ] }
  ],
  vocab: `
commission {commissioned} (v) | to ask officially for a piece of work | buyurtma bermoq
confectionery (n) | sweets and chocolate | qandolat mahsulotlari
wane (v) | to become weaker | susaymoq
reinforce {reinforces} (v) | to make stronger | kuchaytirmoq
constitute {constitutes} (v) | to form or make up | tashkil etmoq
exposure (n) | the state of seeing or experiencing something | duch kelish, ta’sirida bo‘lish
proxy (n) | something used in place of another | o‘rnini bosuvchi ko‘rsatkich
sedentary (adj) | with a lot of sitting and little movement | kam harakatli
incontrovertible (adj) | that cannot be doubted | inkor etib bo‘lmaydigan
attainable (adj) | that can be reached | erishsa bo‘ladigan
downplay (v) | to make seem less important | kamsitib ko‘rsatmoq
cumulative (adj) | increasing by adding together | to‘planib boruvchi
`
};
