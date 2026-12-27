'use strict';
/* An Important Language Development — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'an-important-language-development',
  title: 'An Important Language Development',
  subtitle: 'Cuneiform, the world\'s first known system of handwriting',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
Cuneiform, the world's first known system of handwriting, originated some 6,000 years ago in Sumer in what is now southern Iraq. It was most often inscribed on palmsized, rectangular clay tablets measuring several centimetres across, although occasionally, larger tablets or cylinders were used. Clay was an excellent medium for writing. Other surfaces which have been employed - for example, parchment, papyrus and paper - are not long-lasting and are easily destroyed by fire and water. But clay has proved to be resistant to those particular kinds of damage.

The word 'cuneiform' actually refers to the marks or signs inscribed in the clay. The original cuneiform signs consisted of a series of lines - triangular, vertical, diagonal and horizontal. Sumerian writers would impress these lines into the wet clay with a stylus - a long, thin, pointed instrument which looked somewhat like a pen. Oddly, the signs were often almost too small to see with the naked eye. Cuneiform signs were used for the writing of at least a dozen languages. This is similar to how the Latin alphabet is used today for writing English, French, Spanish and German for example.

Before the development of cuneiform, tokens were used by the Sumerians to record certain information. For example, they might take small stones and use them as tokens or representations of something else, like a goat. A number of tokens, then, might mean a herd of goats. These tokens might then be placed in a cloth container and provided to a buyer as a receipt for a transaction, perhaps five tokens for five animals. It was not that different from what we do today when we buy some bread and the clerk gives us back a piece of paper with numbers on it to confirm the exchange.

By the 4th millennium BCE, the Sumerians had adapted this system to a form of writing. They began putting tokens in a container resembling an envelope, and now made of clay instead of cloth. They then stamped the outside to indicate the number and type of tokens inside. A person could then 'read' what was stamped on the container and know what was inside.

Gradually, Sumerians developed symbols for words. When first developed, each symbol looked like the concrete thing it represented. For example, an image which resembled the drawing of a sheep meant just that. Then another level of abstraction was introduced when symbols were developed for intangible ideas such as 'female' or 'hot' or 'God'. Cuneiform, in other words, evolved from a way used primarily to track and store information into a way to represent the world symbolically. Over the centuries, the marks became ever more abstract, finally evolving into signs that looked nothing like what they referred to, just as the letters 'h-o-u-s-e' have no visual connection to the place we live in. At this last stage in the evolution of cuneiform, the signs took the form of triangles, which became common cuneiform signs.

As the marks became more abstract, the system became more efficient because there were fewer marks a 'reader' needed to learn. But cuneiform also became more complex because society itself was becoming more complex, so there were more ideas and concepts that needed to be expressed. However, most linguists and historians agree cuneiform developed primarily as a tool for accounting. Of the cuneiform tablets that have been discovered, excavated and translated, about 75 percent contain this type of practical information, rather than artistic or imaginative work.

Cuneiform writing was used for thousands of years, but it eventually ceased to be used in everyday life. In fact, it died out and remained unintelligible for almost 2,000 years. In the late 19th century, a British army officer, Henry Rawlinson, discovered cuneiform inscriptions which had been carved in the surface of rocks in the Behistun mountains in what is present-day Iran. Rawlinson made impressions of the marks on large pieces of paper, as he balanced dangerously on the surrounding rocks.

Rawlinson took his copies home to Britain and studied them for years to determine what each line stood for, and what each group of symbols meant. He found that in the writing on those particular rocks every word was repeated three times in three languages: Old Persian, Elamite and Babylonian. Since the meanings in these languages were already known to linguists, he could thus translate the cuneiform. Eventually, he fully decoded the cuneiform marks and he discovered that they described the life of Darius, a king of the Persian Empire in the 5th century BCE.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Cuneiform tablets were produced in different shapes and sizes.', a: 'TRUE', ev: 'It was most often inscribed on palmsized, rectangular clay tablets measuring several centimetres across, although occasionally, larger tablets or cylinders were used', en: 'TRUE. Paragraph 1: “It was most often inscribed on palmsized, rectangular clay tablets measuring several centimetres across, although occasionally, larger tablets or cylinders were used”. Different sizes and shapes are named.', uz: 'TRUE. 1-xatbosh: To‘rtburchak, kattaroq va silindr shaklidagilari ham bo‘lgan.' },
        { q: 'When Sumerian writers marked on the clay tablets, the tablets were dry.', a: 'FALSE', ev: 'Sumerian writers would impress these lines into the wet clay', en: 'FALSE. Paragraph 2: “Sumerian writers would impress these lines into the wet clay”. The clay was wet, not dry.', uz: 'FALSE. 2-xatbosh: Loy ho‘l bo‘lgan, quruq emas.' },
        { q: 'Cuneiform was often difficult to read because of its size.', a: 'TRUE', ev: 'the signs were often almost too small to see with the naked eye', en: 'TRUE. Paragraph 2: “the signs were often almost too small to see with the naked eye”. “Too small” explains the difficulty.', uz: 'TRUE. 2-xatbosh: Belgilar juda mayda bo‘lgani uchun o‘qish qiyin bo‘lgan.' },
        { q: 'A number of languages adopted cuneiform.', a: 'TRUE', ev: 'Cuneiform signs were used for the writing of at least a dozen languages', en: 'TRUE. Paragraph 2: “Cuneiform signs were used for the writing of at least a dozen languages”. A dozen = twelve.', uz: 'TRUE. 2-xatbosh: Kamida o‘n ikki til mixxatdan foydalangan.' },
        { q: 'Cuneiform signs can be found in some modern alphabets.', a: 'NOT GIVEN', ev: 'This is similar to how the Latin alphabet is used today', en: 'NOT GIVEN. Paragraph 2: “This is similar to how the Latin alphabet is used today”. Only the use is compared; no signs are said to survive.', uz: 'NOT GIVEN. 2-xatbosh: Zamonaviy alifbolarda mixxat belgilari borligi aytilmagan.' }
      ] },
    { type: 'notes', p: 1, title: 'The development and translation of cuneiform', limit: 1, lines: ['## Before cuneiform', '- tokens, for example, {{}} were often used', '- the first tokens were kept in containers made of {{}}', '- tokens were used as a {{}} to give when selling something', '## By the 4th millennium BCE', '- tokens were put in a container that looked like a clay {{}}', '## Complex, abstract symbols developed', '- at first, signs looked like what they indicated, e.g. {{}}', '- eventually, cuneiform signs shaped like {{}} were developed', '- according to experts, cuneiform was mainly used for {{}}', '## 19th-century translation', '- Rawlinson copied inscriptions onto {{}}'],
      items: [
        { a: 'stones', ev: 'they might take small stones and use them as tokens', en: 'stones. Paragraph 3: “they might take small stones and use them as tokens”. “For example” introduces stones.', uz: 'stones. 3-xatbosh: Belgi (token) sifatida mayda toshlar (stones) ishlatilgan.' },
        { a: 'cloth', ev: 'These tokens might then be placed in a cloth container', en: 'cloth. Paragraph 3: “These tokens might then be placed in a cloth container”. The container was made of cloth.', uz: 'cloth. 3-xatbosh: Idish matodan (cloth) qilingan.' },
        { a: 'receipt', ev: 'provided to a buyer as a receipt for a transaction', en: 'receipt. Paragraph 3: “provided to a buyer as a receipt for a transaction”. A transaction = selling something.', uz: 'receipt. 3-xatbosh: Savdoda xaridorga kvitansiya (receipt) sifatida berilgan.' },
        { a: 'envelope', ev: 'putting tokens in a container resembling an envelope, and now made of clay', en: 'envelope. Paragraph 4: “putting tokens in a container resembling an envelope, and now made of clay”. “Resembling” = looked like.', uz: 'envelope. 4-xatbosh: Loy idish konvertga (envelope) o‘xshagan.' },
        { a: 'sheep', ev: 'an image which resembled the drawing of a sheep meant just that', en: 'sheep. Paragraph 5: “an image which resembled the drawing of a sheep meant just that”. The sign looked like the thing.', uz: 'sheep. 5-xatbosh: Dastlab qo‘y (sheep) belgisi qo‘yga o‘xshagan.' },
        { a: 'triangles', ev: 'the signs took the form of triangles, which became common cuneiform signs', en: 'triangles. Paragraph 5: “the signs took the form of triangles, which became common cuneiform signs”. “Took the form of” = shaped like.', uz: 'triangles. 5-xatbosh: Oxirida belgilar uchburchak (triangles) shaklini olgan.' },
        { a: 'accounting', ev: 'most linguists and historians agree cuneiform developed primarily as a tool for accounting', en: 'accounting. Paragraph 6: “most linguists and historians agree cuneiform developed primarily as a tool for accounting”. “Primarily” = mainly.', uz: 'accounting. 6-xatbosh: Olimlar fikricha, asosan hisob-kitob (accounting) uchun ishlatilgan.' },
        { a: 'paper', ev: 'Rawlinson made impressions of the marks on large pieces of paper', en: 'paper. Paragraph 7: “Rawlinson made impressions of the marks on large pieces of paper”. “Made impressions” = copied.', uz: 'paper. 7-xatbosh: Rawlinson yozuvlarni qog‘ozga (paper) ko‘chirgan.' }
      ] }
  ],
  vocab: `
inscribe {inscribed} (v) | to write or cut words on a surface | o‘yib yozmoq
medium (n) | a material used for a purpose | vosita
resistant (adj) | not harmed by something | chidamli
stylus (n) | a pointed writing tool | uchli yozuv quroli
naked eye (n) | the eye without any instrument | oddiy ko‘z
token {tokens} (n) | an object that stands for something else | ramziy buyum
transaction (n) | an act of buying or selling | bitim, savdo
abstraction (n) | an idea not connected with real objects | mavhumlik
intangible (adj) | that cannot be touched | nomoddiy
excavate {excavated} (v) | to dig out of the ground | qazib olmoq
cease {ceased} (v) | to stop | to‘xtamoq
unintelligible (adj) | impossible to understand | tushunarsiz
decode {decoded} (v) | to find the meaning of a code | mazmunini ochmoq
`
};
