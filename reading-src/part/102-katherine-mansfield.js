'use strict';
/* Katherine Mansfield — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'katherine-mansfield',
  title: 'Katherine Mansfield',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  lettered: true,
  text: `
A Katherine Mansfield Beauchamp Murry was born in 1888, into a prominent family in Wellington, New Zealand. She became one of New Zealand's best-known writers, using the pen name of Katherine Mansfield. The daughter of a banker, and born into a middle-class family, she was also a first cousin of Countess Elizabeth von Arnim, a distinguished novelist in her time. Mansfield had two older sisters and a younger brother. Her father, Harold Beauchamp, went on to become the chairman of the Bank of New Zealand. In 1893, the Mansfield family moved to Karori, a suburb of Wellington, where Mansfield would spend the happiest years of her childhood; she later used her memories of this time as an inspiration for her Prelude story.

B Her first published stories appeared in the High School Reporter and the Wellington Girls' High School magazine in 1898 and 1899. In 1902, she developed strong feelings for a musician who played the cello, Arnold Trowell, although her feelings were not, for the most part, returned. Mansfield herself was an accomplished cellist, having received lessons from Trowell's father. Mansfield wrote in her journals of feeling isolated to some extent in New Zealand, and, in general terms of her interest in the Maori people (New Zealand's native people), who were often portrayed in a sympathetic light in her later stories, such as How Pearl Button Was Kidnapped.

C She moved to London in 1903, where she attended Queen's College, along with her two sisters. Mansfield recommenced playing the cello, an occupation that she believed, during her time at Queen's, she would take up professionally. She also began contributing to the college newspaper, with such a dedication to it that she eventually became its editor. She was particularly interested in the works of the French writers of this period and in the 19th-century British writer, Oscar Wilde, and she was appreciated amongst fellow students at Queen's for her lively and charismatic approach to life and work. She met fellow writer Ida Baker, a South African, at the college, and the pair became lifelong friends. Mansfield did not actively support the suffragette movement in the UK. Women in New Zealand had gained the right to vote in 1893.

D Mansfield first began journeying into the other parts of Europe in the period 1903-1906, mainly to Belgium and Germany. After finishing her schooling in England, she returned to her New Zealand home in 1906, only then beginning to write short stories in a serious way. She had several works published in Australia in a magazine called Native Companion, which was her first paid writing work, and by this time she had her mind set on becoming a professional writer. It was also the first occasion on which she used the pseudonym "K. Mansfield".

E Mansfield rapidly grew discontented with the provincial New Zealand lifestyle, and with her family. Two years later she headed again to London. Her father sent her an annual subsidy of £100 for the rest of her life. In later years, she would express both admiration and disdain for New Zealand in her journals.

F In 1911, Mansfield met John Middleton Murry, the Oxford scholar and editor of the literary magazine Rhythm. They were later to marry in 1918. Mansfield became a co-editor of Rhythm, which was subsequently called The Blue Review, in which more of her works were published. She and Murry lived in various houses in England and briefly in Paris. The Blue Review failed to gain enough readers and was no longer published. Their attempt to set up as writers in Paris was cut short by Murry's bankruptcy, which resulted from the failure of this and other journals. Life back in England meant frequently changed addresses and very limited funds.

G Between 1915 and 1918, Mansfield moved between England and Bandol, France. She and Murry developed close contact with other well-known writers of the time such as D.H. Lawrence, Bertrand Russell and Aldous Huxley. By October 1918 Mansfield had become seriously ill; she had been diagnosed with tuberculosis and was advised to enter a sanatorium. She could no longer spend winters in London. In the autumn of 1918 she was so ill that she decided to go to Ospedale in Italy. It was the publication of Bliss and Other Stories in 1920 that was to solidify Mansfield's reputation as a writer.

H Mansfield also spent time in Menton, France, as the tenant of her father's cousin at "The Villa Isola Bella". There she wrote eight stories including Miss Brill and The Daughters of the Late Colonel, the latter of which she pronounced to be "...the only story that satisfies me to any extent". Mansfield produced a great deal of work in the final years of her life, and much of her prose and poetry remained unpublished at her death in 1923. After her death, her husband, Murry, took on the task of editing and publishing her works. His efforts resulted in two additional volumes of short stories, The Doves' Nest and Something Childish, published in 1923 and 1924 respectively, the publication of her Poems as well as a collection of critical writings (Novels and Novelists) and a number of editions of Mansfield's previously unpublished letters and journals.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'The name Katherine Mansfield, that appears on the writer\'s book, was exactly the same as her original name.', a: 'FALSE', ev: 'She became one of New Zealand\'s best-known writers, using the pen name of Katherine Mansfield', en: 'FALSE. Paragraph A: she was born Katherine Mansfield Beauchamp Murry and wrote “using the pen name of Katherine Mansfield”, so the name on her books was not exactly her original name.', uz: 'FALSE — A xatboshi: uning asl ismi Katherine Mansfield Beauchamp Murry bo‘lgan, «Katherine Mansfield» esa taxallus (pen name) edi; demak ismlar bir xil emas.' },
        { q: 'Mansfield won a prize for a story she wrote for the High School Reporter.', a: 'NOT GIVEN', ev: 'Her first published stories appeared in the High School Reporter', en: 'NOT GIVEN. Paragraph B says her first stories “appeared in the High School Reporter”, but nothing is said about winning a prize.', uz: 'NOT GIVEN — B xatboshida uning ilk hikoyalari «High School Reporter»da chop etilgani aytiladi, ammo mukofot yutgani haqida hech narsa yo‘q.' },
        { q: 'How Pearl Button Was Kidnapped portrayed Maori people in a favorable way.', a: 'TRUE', ev: 'were often portrayed in a sympathetic light in her later stories, such as How Pearl Button Was Kidnapped', en: 'TRUE. Paragraph B: the Maori people “were often portrayed in a sympathetic light in her later stories, such as How Pearl Button Was Kidnapped”.', uz: 'TRUE — B xatboshi: maorilar uning keyingi hikoyalarida, masalan «How Pearl Button Was Kidnapped»da, «hamdardlik bilan» (sympathetic light) tasvirlangan.' },
        { q: 'When Mansfield was at Queen\'s College, she planned to be a professional writer.', a: 'FALSE', ev: 'an occupation that she believed, during her time at Queen\'s, she would take up professionally', en: 'FALSE. Paragraph C: at Queen’s she took up the cello again, “an occupation that she believed, during her time at Queen’s, she would take up professionally”; she only set her mind on being a professional writer later, back in New Zealand (Paragraph D).', uz: 'FALSE — C xatboshi: Queen’s kollejida u violonchelni professional kasb qilmoqchi bo‘lgan; professional yozuvchi bo‘lish fikri esa keyinroq, Yangi Zelandiyada paydo bo‘lgan (D xatboshi).' },
        { q: 'Mansfield was unpopular with the other students at Queen\'s College.', a: 'FALSE', ev: 'she was appreciated amongst fellow students at Queen\'s for her lively and charismatic approach to life and work', en: 'FALSE. Paragraph C: “she was appreciated amongst fellow students at Queen’s for her lively and charismatic approach to life and work”, so she was popular, not unpopular.', uz: 'FALSE — C xatboshi: kursdoshlari uni «jonli va jozibali» yondashuvi uchun qadrlagan; ya’ni u mashhur bo‘lgan, aksincha emas.' },
        { q: 'In London, Mansfield showed little interest in politics.', a: 'TRUE', ev: 'Mansfield did not actively support the suffragette movement in the UK', en: 'TRUE. Paragraph C: “Mansfield did not actively support the suffragette movement in the UK” – the political campaign for women’s votes.', uz: 'TRUE — C xatboshi: Mansfield Buyuk Britaniyadagi suffrajistlar (ayollar saylov huquqi) harakatini «faol qo‘llab-quvvatlamagan», ya’ni siyosatga qiziqishi kam bo‘lgan.' }
      ] },
    { type: 'notes', p: 1, title: 'Katherine Mansfield’s adult years', limit: '1n', lines: [
        '- {{}}: moved from England back to New Zealand',
        '- first paid writing work was in a publication based in {{}}',
        '- her {{}} and the New Zealand way of life made her feel dissatisfied',
        '## 1908',
        '- returned to London',
        '## 1911 – 1919',
        '- Met John Middleton Murry in 1911',
        '- {{}} prevented Mansfield and Murry from staying together in Paris',
        '- spent time with distinguished {{}}',
        '- from 1916, tuberculosis restricted the time she spent in London',
        '## 1920',
        '- her {{}} was consolidated when Bliss and Other Stories was published',
        '- wrote several stories at “Villa Isola Bella”',
        '## 1923 – 1924',
        '- Mansfield’s {{}} published more of her works after her death'
      ],
      items: [
        { a: '1906', ev: 'she returned to her New Zealand home in 1906', en: '1906. Paragraph D: “After finishing her schooling in England, she returned to her New Zealand home in 1906”.', uz: '1906 — D xatboshi: Angliyada o‘qishni tugatgach, u «1906-yilda» Yangi Zelandiyadagi uyiga qaytgan.' },
        { a: 'Australia', ev: 'She had several works published in Australia in a magazine called Native Companion, which was her first paid writing work', en: 'Australia. Paragraph D: “She had several works published in Australia in a magazine called Native Companion, which was her first paid writing work”.', uz: 'Australia — D xatboshi: uning birinchi haq to‘lanadigan ishi Avstraliyadagi «Native Companion» jurnalida chop etilgan.' },
        { a: 'family', ev: 'Mansfield rapidly grew discontented with the provincial New Zealand lifestyle, and with her family', en: 'family. Paragraph E: “Mansfield rapidly grew discontented with the provincial New Zealand lifestyle, and with her family”.', uz: 'family — E xatboshi: Mansfield tez orada provinsial Yangi Zelandiya hayotidan «va oilasidan» norozi bo‘lib qolgan.' },
        { a: 'bankruptcy', ev: 'Their attempt to set up as writers in Paris was cut short by Murry\'s bankruptcy', en: 'bankruptcy. Paragraph F: “Their attempt to set up as writers in Paris was cut short by Murry’s bankruptcy”.', uz: 'bankruptcy — F xatboshi: ularning Parijda yozuvchi sifatida o‘rnashish urinishi Murrining «bankrotligi» tufayli to‘xtab qolgan.' },
        { a: 'writers', ev: 'She and Murry developed close contact with other well-known writers of the time', en: 'writers. Paragraph G: “She and Murry developed close contact with other well-known writers of the time such as D.H. Lawrence, Bertrand Russell and Aldous Huxley”.', uz: 'writers — G xatboshi: u va Murri o‘sha davrning boshqa «taniqli yozuvchilari» bilan yaqin aloqada bo‘lgan.' },
        { a: 'reputation', ev: 'It was the publication of Bliss and Other Stories in 1920 that was to solidify Mansfield\'s reputation as a writer', en: 'reputation. Paragraph G: “It was the publication of Bliss and Other Stories in 1920 that was to solidify Mansfield’s reputation as a writer”.', uz: 'reputation — G xatboshi: 1920-yilda «Bliss and Other Stories»ning nashr etilishi Mansfildning yozuvchi sifatidagi «obro‘sini» mustahkamlagan.' },
        { a: 'husband', ev: 'After her death, her husband, Murry, took on the task of editing and publishing her works', en: 'husband. Paragraph H: “After her death, her husband, Murry, took on the task of editing and publishing her works”, producing two more volumes in 1923 and 1924.', uz: 'husband — H xatboshi: vafotidan so‘ng uning «eri» Murri asarlarini tahrirlash va nashr etish ishini o‘z zimmasiga olgan.' }
      ] }
  ]
};
