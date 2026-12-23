'use strict';
/* La Bella Principessa: A Question of Authorship — Reading Passage 1, Questions 1–13. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'la-bella-principessa',
  title: 'La Bella Principessa: A Question of Authorship',
  passageLabel: 'Passage 1',
  cardTypes: ['Yes No Not Given', 'Multiple Choice', 'Sentence Completion'],
  text: `
In 2010, a discovery shook the art world. A portrait of a young woman, purchased at a small auction in Switzerland for a modest sum, was identified by some experts as a previously unknown work by Leonardo da Vinci. The painting, known as La Bella Principessa, depicts Bianca Sforza, the illegitimate daughter of Ludovico Sforza, Duke of Milan. If authentic, it would not only expand da Vinci’s already extraordinary oeuvre, but also change our understanding of his work during the late 15th century.

The portrait’s journey into the limelight began when Canadian art collector Peter Silverman acquired it. At first glance, the delicate image seemed like a typical Renaissance portrait. However, certain details — the subtle shading of the sitter’s face, the exquisite treatment of her hair, and the ethereal quality of the gaze — suggested a hand far more skilled than the German artist to whom it had previously been attributed. Suspecting something greater, Silverman enlisted the help of the leading da Vinci expert Martin Kemp.

Kemp, emeritus professor of art history at Oxford University, had spent decades studying Leonardo’s techniques. Upon examining the portrait, he was struck by several features. The sitter’s hairstyle and costume matched Milanese fashion of the 1490s, and the fine lines of the drawing displayed Leonardo’s characteristic sfumato technique — the subtle blending of tones without abrupt edges. Moreover, the use of vellum — a material made from calfskin — was consistent with Leonardo’s known experiments during his Milanese period.

To bolster the claim of authenticity, scientific tests were conducted. Multispectral imaging revealed a series of faint fingerprint marks on the surface of the portrait. These prints, made in the paint layer before it dried, were compared with known fingerprints from Leonardo’s notebooks. Astonishingly, there appeared to be a partial match, suggesting that Leonardo himself might have handled the work. Further analysis of the pigments confirmed that they were consistent with materials available in the late 15th century.

Nevertheless, the attribution remains controversial. Critics argue that the portrait lacks the dynamism and innovation typical of Leonardo’s other works. Carmen Bambach, curator at the Metropolitan Museum of Art, is among those who remain unconvinced. She suggests that, while the portrait is of high quality, it could have been created by one of Leonardo’s pupils or a talented contemporary imitator. Such doubts are not uncommon in the world of Old Master attributions, where connoisseurship and scientific evidence often clash.

Adding to the intrigue is the identity of the sitter. Historical records indicate that Bianca Sforza was married at a young age to Galeazzo Sanseverino, a prominent Milanese courtier. Tragically, she died shortly thereafter at the age of 14, possibly from childbirth complications. The portrait’s subtle melancholy, combined with the youthful features of the sitter, supports the theory that it may have been commissioned to commemorate her short life.

The debate surrounding La Bella Principessa reflects broader challenges in art authentication. As technology advances, tools such as carbon dating, digital microscopy and chemical analysis provide new insights. Yet they rarely offer conclusive answers. In the case of this portrait, scientific findings, historical context and stylistic analysis each tell part of the story, but none can definitively declare Leonardo’s authorship.

For now, La Bella Principessa remains both a tantalising possibility and a symbol of art history’s enduring mysteries. Whether or not it is confirmed as a work by Leonardo, the portrait has captured the imagination of scholars and the public alike. As Martin Kemp once remarked, “Even if we can never be 100 percent certain, the dialogue between art and science has brought us closer than ever before to understanding this beautiful, enigmatic figure.”
`,
  groups: [
    { type: 'ynng', p: 1, items: [
      { q: 'Before 2010, the portrait was thought to be the work of a German artist.', a: 'YES', ev: 'suggested a hand far more skilled than the German artist to whom it had previously been attributed', en: 'It “had previously been attributed” to a German artist.', uz: 'Portret ilgari nemis rassomiga nisbat berilgan edi.' },
      { q: 'Martin Kemp was the first person to suggest that the portrait might be by Leonardo da Vinci.', a: 'NOT GIVEN', ev: 'Suspecting something greater, Silverman enlisted the help of the leading da Vinci expert Martin Kemp', en: 'Silverman suspected “something greater” and called in Kemp, but the text does not say who was the first to name Leonardo.', uz: 'Leonardo nomini birinchi bo‘lib kim aytgani matnda yo‘q.' },
      { q: 'Leonardo da Vinci used vellum frequently while he was working in Milan.', a: 'NOT GIVEN', ev: 'was consistent with Leonardo’s known experiments during his Milanese period', en: 'He experimented with vellum in Milan, but how often he used it is not stated.', uz: 'Milanda vellum bilan tajriba qilgani aytilgan, lekin qanchalik tez-tez ishlatgani aytilmagan.' },
      { q: 'The fingerprint marks on the portrait were an exact match for those in Leonardo’s notebooks.', a: 'NO', ev: 'there appeared to be a partial match', en: 'The match was only “partial”, not exact.', uz: 'Barmoq izlari to‘liq emas, faqat qisman mos kelgan.' },
      { q: 'Historical records establish that Bianca Sforza died of an illness.', a: 'NO', ev: 'she died shortly thereafter at the age of 14, possibly from childbirth complications', en: 'The cause was “possibly” childbirth complications – nothing is established, and no illness is named.', uz: 'U, ehtimol, tug‘ruq asoratidan vafot etgan; kasallik aniqlangan emas.' }
    ] },
    { type: 'mcq', p: 1, items: [
      { q: 'What first made Peter Silverman suspect that the portrait might be by Leonardo da Vinci?', a: 'C', ev: 'the subtle shading of the sitter’s face, the exquisite treatment of her hair', en: 'These details “suggested a hand far more skilled”. The price was modest, so A is wrong.', uz: 'Uni yuzdagi nozik soyalar va boshqa detallarning yuqori sifati shubhalantirgan.', opts: ['The high price it had fetched at auction.', 'A signature discovered on the back of the picture.', 'The exceptional quality of its shading and other details.', 'The sitter’s resemblance to figures in other works by da Vinci.'] },
      { q: 'According to Martin Kemp, which feature of the drawing is characteristic of Leonardo?', a: 'B', ev: 'Leonardo’s characteristic sfumato technique — the subtle blending of tones without abrupt edges', en: 'Sfumato is the “subtle blending of tones”.', uz: 'Leonardoga xos belgi – sfumato, ya’ni ohanglarning mayin qo‘shilishi.', opts: ['The use of bright, contrasting colours.', 'The blending of tones known as sfumato.', 'The precise outlining of the facial features.', 'The unusually heavy application of paint.'] },
      { q: 'Why do some experts doubt that the portrait was painted by Leonardo?', a: 'D', ev: 'the portrait lacks the dynamism and innovation typical of Leonardo’s other works', en: '“Lacks … innovation” = lacks the inventiveness.', uz: 'Tanqidchilar unda Leonardoning boshqa asarlaridagi jo‘shqinlik va yangilik yo‘q deydi.', opts: ['It was executed on paper rather than on wood.', 'The pigments in it were unavailable in the 15th century.', 'The sitter did not belong to the Sforza family.', 'It lacks the inventiveness found in his other works.'] },
      { q: 'What does the passage suggest about the portrait’s connection with Bianca Sforza?', a: 'A', ev: 'it may have been commissioned to commemorate her short life', en: '“Commemorate” = a memorial. It is only a theory, so “certainly” in B is wrong.', uz: 'Portret uning qisqa umri xotirasiga buyurtma qilingan bo‘lishi mumkin.', opts: ['It may have been produced as a memorial to her.', 'It was certainly painted after she had died.', 'It was ordered by the man she married.', 'It was deliberately concealed for several centuries.'] }
    ] },
    { type: 'sentence', limit: 2, p: 1, items: [
      { q: 'The portrait was bought for a modest sum at a small auction in ____.', a: 'Switzerland', ev: 'purchased at a small auction in Switzerland for a modest sum', en: '“Purchased” = bought.', uz: 'Portret Shveytsariyadagi kichik auksionda sotib olingan.' },
      { q: 'Imaging showed fingerprint marks that had been made in the ____ before it had dried.', a: 'paint layer', ev: 'made in the paint layer before it dried', en: 'The prints were made in the paint layer.', uz: 'Izlar bo‘yoq qatlami qurimasidan oldin qolgan.' },
      { q: 'Carmen Bambach believes the picture may be the work of one of Leonardo’s ____ or of a contemporary imitator.', a: 'pupils', ev: 'it could have been created by one of Leonardo’s pupils or a talented contemporary imitator', en: 'She names “pupils” first, then an imitator.', uz: 'Bambach fikricha, uni Leonardoning shogirdlaridan biri chizgan bo‘lishi mumkin.' },
      { q: 'The dispute over the picture reflects wider difficulties in the field of art ____.', a: 'authentication', ev: 'reflects broader challenges in art authentication', en: '“Broader challenges” = wider difficulties.', uz: 'Bahs san’at asarining haqiqiyligini aniqlashdagi kengroq muammolarni ko‘rsatadi.' }
    ] }
  ],
  /* word (part of speech) | definition | o‘zbekcha   – the example sentence is found in the passage */
  vocab: `
authorship (n) | the fact of being the person who created a work | mualliflik
illegitimate (adj) | born to parents who are not married | nikohsiz tug‘ilgan
limelight (n) | the centre of public attention | e’tibor markazi
exquisite (adj) | extremely beautiful and delicate | nafis, juda go‘zal
attribute {attributed} (v) | to say that somebody made something | nisbat bermoq
enlist (v) | to get somebody’s help | yordamga chaqirmoq
bolster (v) | to make stronger | mustahkamlamoq
pigment (n) | a substance that gives colour | bo‘yoq moddasi
commission {commissioned} (v) | to order a work of art | buyurtma qilmoq
commemorate (v) | to remember and honour | xotirlamoq
conclusive (adj) | proving something without doubt | uzil-kesil, qat’iy
tantalising (adj) | exciting but hard to get or prove | qiziqtirib qo‘yuvchi
`
};
