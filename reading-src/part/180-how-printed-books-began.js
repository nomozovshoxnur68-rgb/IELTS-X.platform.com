'use strict';
/* How Printed Books Began — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'how-printed-books-began',
  title: 'How Printed Books Began',
  subtitle: 'The revolutionary invention of movable type',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Flow-chart Completion', 'Sentence Completion'],
  text: `
Before the 15th century, books in Europe were written by hand, typically by scribes working in monasteries. This process was extremely slow and labor-intensive. The value of books lay in their rarity and the effort required to produce them. Although accuracy was desirable, the emphasis often rested on the preservation of religious and scholarly content rather than on perfect reproduction.

Printing itself was not entirely new. Woodblock printing had been practiced in China centuries earlier, especially for religious texts and bureaucratic documents. However, these methods were limited by the need to carve entire pages, which made editing nearly impossible. But in Europe, it was two Roman businessmen who first recognized the potential profits of book production. They envisioned how certain texts could produce many identical copies of text and spread information quickly. Their ideas laid the groundwork for what would become a printing revolution.

Johannes Gutenberg, in the 1440s, developed a mechanical system that used metal types for each letter. These types could be arranged and rearranged to form any text. He inserted them into a square frame which held the layout firmly in place. Ink was applied to the letters, and then the sheet of paper was pressed onto the inked surface using a mechanical printing press. This new method significantly increased the speed and consistency of book production.

Some scholars argue that Gutenberg may have drawn inspiration from earlier technologies outside of Europe, though there is no definitive evidence linking his invention to Eastern innovations. Nevertheless, the practical outcome was transformative. Once pages were printed, they went through a checking process called “proof” to identify and fix any errors. After that, the sheets were folded to form bundles of pages. These were arranged in order, sewn, and bound. Some copies were then hand-decorated through a process known as illuminating, and the covers were completed through skilled binding work.

One early printer produced an edition so affordable that even poor people could purchase it. Despite this, a later account incorrectly claimed that only the wealthy could afford it. This kind of misinformation sometimes causes confusion about the accessibility of early printed works. Interestingly, this myth persisted for decades and even influenced how certain historians interpreted the spread of literacy.

As printing technology spread, types could be adjusted to change fonts or correct alignment issues. There was no need to carve new blocks each time a design was altered, which provided a remarkable degree of flexibility. In many towns, libraries were built next to a local monastery, which made it easier for printers to access texts, references, and educated people for editing or proofreading. While some argued that these locations were chosen for spiritual reasons, most evidence suggests practicality played the larger role.

The rise of printing created a demand for specialized skills. Workers needed to be trained in areas like illuminating and binding, as these roles were essential for producing finished books. Apprenticeships were common, and many young men pursued careers in the growing book trade. Ultimately, this led to the formation of the modern book industry, which reshaped education and knowledge-sharing across the world.

It’s worth noting that not all printed materials were books. Pamphlets, religious tracts, and even flyers became common as printing shops diversified. These shorter formats allowed for quicker circulation of ideas and proved especially useful during periods of political upheaval. However, such materials are not the focus of this passage, which centers on the origins of full-length printed books.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Printed books in the 15th century were full of mistakes.', a: 'FALSE', ev: 'they went through a checking process called “proof” to identify and fix any errors', en: 'FALSE. Paragraph 4: “they went through a checking process called \'proof\' to identify and fix any errors”. Errors were found and corrected, so the books were not full of mistakes.', uz: 'FALSE. 4-xatbosh: Sahifalar “proof” bosqichida tekshirilib, xatolar tuzatilgan.' },
        { q: 'Two businessmen from Rome realised the potential profit in book production.', a: 'TRUE', ev: 'two Roman businessmen who first recognized the potential profits of book production', en: 'TRUE. Paragraph 2: “two Roman businessmen who first recognized the potential profits of book production”. “Recognized” = realised.', uz: 'TRUE. 2-xatbosh: Kitob chiqarishdan foyda olish mumkinligini ikki rimlik tadbirkor tushungan.' },
        { q: 'Gutenberg developed a printing system that used metal letters.', a: 'TRUE', ev: 'developed a mechanical system that used metal types for each letter', en: 'TRUE. Paragraph 3: “developed a mechanical system that used metal types for each letter”. “Metal types” are metal letters.', uz: 'TRUE. 3-xatbosh: Gutenberg har bir harf uchun metall qoliplardan foydalangan.' },
        { q: 'A certain printer produced a book that only wealthy people could afford.', a: 'FALSE', ev: 'One early printer produced an edition so affordable that even poor people could purchase it', en: 'FALSE. Paragraph 5: “One early printer produced an edition so affordable that even poor people could purchase it”. The claim about the wealthy is called incorrect in the text.', uz: 'FALSE. 5-xatbosh: Kitob shunchalik arzon bo‘lganki, hatto kambag‘allar ham sotib ola olgan.' }
      ] },
    { type: 'flowchart', p: 1, title: 'Steps in Gutenberg’s Printing Process', limit: 3, boxes: ['Letters were arranged inside a {{}}', 'Text went through a {{}} stage for error checking', 'A {{}} was used to transfer ink onto the surface', 'Text was printed onto a {{}}', 'Printed sheets were {{}} into book sections', '{{}} were adjusted to change fonts and alignment'],
      items: [
        { a: 'square frame|frame', ev: 'He inserted them into a square frame which held the layout firmly in place', en: 'square frame. Paragraph 3: “He inserted them into a square frame which held the layout firmly in place”. “Them” refers to the metal letters.', uz: 'square frame. 3-xatbosh: Harflar kvadrat ramka (square frame) ichiga joylangan.' },
        { a: 'proof', ev: 'they went through a checking process called “proof”', en: 'proof. Paragraph 4: “they went through a checking process called \'proof\'”. This is the stage where errors are found.', uz: 'proof. 4-xatbosh: Xatolarni tekshirish bosqichi “proof” deb atalgan.' },
        { a: 'mechanical printing press|printing press', ev: 'the sheet of paper was pressed onto the inked surface using a mechanical printing press', en: 'mechanical printing press. Paragraph 3: “the sheet of paper was pressed onto the inked surface using a mechanical printing press”. The press moved the ink to the paper.', uz: 'mechanical printing press. 3-xatbosh: Siyoh qog‘ozga mexanik bosma dastgoh yordamida o‘tkazilgan.' },
        { a: 'sheet of paper|paper', ev: 'the sheet of paper was pressed onto the inked surface', en: 'sheet of paper. Paragraph 3: “the sheet of paper was pressed onto the inked surface”. The text was printed on paper.', uz: 'sheet of paper. 3-xatbosh: Matn qog‘oz varag‘iga bosilgan.' },
        { a: 'folded', ev: 'the sheets were folded to form bundles of pages', en: 'folded. Paragraph 4: “the sheets were folded to form bundles of pages”. “Bundles of pages” = book sections.', uz: 'folded. 4-xatbosh: Varaqlar buklanib (folded), bo‘limlar hosil qilingan.' },
        { a: 'types', ev: 'types could be adjusted to change fonts or correct alignment issues', en: 'types. Paragraph 6: “types could be adjusted to change fonts or correct alignment issues”. The metal types could be moved and changed.', uz: 'types. 6-xatbosh: Shrift va joylashuvni o‘zgartirish uchun harf qoliplari (types) moslashtirilgan.' }
      ] },
    { type: 'sentence', p: 1, limit: 3,
      items: [
        { q: 'The library was built next to a local ____', a: 'monastery', ev: 'libraries were built next to a local monastery', en: 'monastery. Paragraph 6: “libraries were built next to a local monastery”. This helped printers to find texts and educated people.', uz: 'monastery. 6-xatbosh: Kutubxonalar monastir (monastery) yonida qurilgan.' },
        { q: 'Two required production skills were ____', a: 'illuminating and binding', ev: 'Workers needed to be trained in areas like illuminating and binding', en: 'illuminating and binding. Paragraph 7: “Workers needed to be trained in areas like illuminating and binding”. Both skills were essential for finished books.', uz: 'illuminating and binding. 7-xatbosh: Ishchilar bezash (illuminating) va muqovalashni (binding) o‘rganishi kerak bo‘lgan.' },
        { q: 'The printing process eventually led to the rise of the ____', a: 'book industry', ev: 'this led to the formation of the modern book industry', en: 'book industry. Paragraph 7: “this led to the formation of the modern book industry”. “Formation” = rise.', uz: 'book industry. 7-xatbosh: Natijada zamonaviy kitob sanoati (book industry) paydo bo‘lgan.' }
      ] }
  ],
  vocab: `
scribe {scribes} (n) | a person who copied books by hand | kotib, xattot
labor-intensive (adj) | needing a lot of work | ko‘p mehnat talab qiladigan
rarity (n) | the quality of being uncommon | noyoblik
bureaucratic (adj) | connected with official paperwork | idoraviy
envision {envisioned} (v) | to imagine what may happen | tasavvur qilmoq
groundwork (n) | work that prepares for something later | poydevor, zamin
consistency (n) | always being the same quality | izchillik, bir xillik
definitive (adj) | final and certain | uzil-kesil
persist {persisted} (v) | to continue to exist | saqlanib qolmoq
literacy (n) | the ability to read and write | savodxonlik
alignment (n) | arrangement in a straight line | to‘g‘ri joylashuv
apprenticeship {apprenticeships} (n) | a period of learning a job by working | shogirdlik
upheaval (n) | a big change causing problems | to‘ntarish
`
};
