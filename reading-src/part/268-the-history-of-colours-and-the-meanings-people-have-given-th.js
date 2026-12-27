'use strict';
/* The History of Colours and the Meanings People Have Given Them — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-history-of-colours-and-the-meanings-people-have-given-th',
  title: 'The History of Colours and the Meanings People Have Given Them',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
The use of colours has a long history in human development. Prehistoric paintings in caves were found to contain yellow and red earth, white chalk, and a black made from the soot of burned animal fat. Over time, new colours were invented, using a wide range of materials and processes; for example, Chinese yellow was made from the resin of the gamboge tree, and saffron yellow in India from a flower, the Crocus sativus. Archaeological evidence tells us that these societies did not co-operate in the production of these yellows. In Europe in the Middle Ages (470–1500 AD), red was made from kermes insects, but when the Spanish explorers returned from the Americas in the 15th century, they brought not only gold, silver, and new foodstuffs, but also a new shade of red. What was different about this new shade was that it was the result of a process involving a species of beetle.

Such colours were expensive. In ancient times, more than 10,000 murex shellfish had to be crushed to make a single gram of purple. As a result, purple became the colour of kings and emperors in ancient Persia and Rome, and was also worn by priests on ceremonial occasions. In Europe, during the Renaissance (1300–1600 AD), patrons would state in contracts that painters were required to use expensive pigments to add value to the works they commissioned. For instance, they might ask that the artist use gold paint or ultramarine, which was made from the semi-precious gem called lapis lazuli. This had to be imported from ‘beyond the sea’, which is what ‘ultramarine’ means in Latin.

In the early 1800s, chemists began to develop synthetic paints, often from metals such as cobalt (cobalt blue), zinc (zinc white), etc. Without these new colours, Impressionism and other aspects of modern art development would not have been possible. By the mid-1800s, another development was the use of portable tubes to contain the paint and keep it fresh. Today, still more pigments are being invented, many of synthetic organic origin, adding new colours, greater transparency for mixing or glazing, greater lightfastness, and so on. Colour printing techniques, colour film, and video also continue to improve, and modern software is, of course, the newest colour resource. Photo editing software makes the colour manipulation of photographic images widely available. Word processing software allows colour to be added to documents, which were once just black and white. The number of colours companies can produce has risen from 16 shades of grey to millions of colours – more than anyone could possibly need.

There are many different meanings that people have given to colours. This is a process that has gone on for much of human history and has not yet come to an end. Green being associated with environmental protection is a good example of this. In Europe, the colour black has been used to express a variety of meanings, for example, formality and elegance, among many others. However, black is not the only colour that represents death. In China and some other Asian countries, the colour of sickness and death is white, whereas it is red which is traditionally used for weddings. The same colour represents danger in many European countries. There is always a reason why a given colour becomes associated with certain feelings or ideas, but that does not mean the association is universal.

Throughout history, specific colours have been used in specific social contexts, and these uses have been established and controlled. A clear example of this can be seen in the products developed and marketed for children.

Many contemporary children’s toys are made of brightly coloured plastic, and these sell well. Books for very young children also tend to feature bright primary colours (red, yellow, and blue) because young children find these appealing. The reason for this attraction was explained by colour psychologists. Jonas Cohn, for instance, writing in the 1890s, said that preference for strong, pure colours is a basic human instinct, and therefore this preference is strongly present in children. Educators, designers, and manufacturers adopted Cohn’s idea as part of developing a new culture of childhood with its own dress code, its own literature – and its own colour schemes. Lately, ideas have altered, and children are introduced to adult culture much earlier. Consequently, bright reds, yellows, and blues have to some degree been replaced by mixed colours such as pinks, mauves, and oranges.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'The shade of red brought back by 15th-century explorers was more popular with the public than the red made from kermes insects.', a: 'NOT GIVEN', ev: 'but also a new shade of red', en: 'NOT GIVEN. Paragraph 1: “but also a new shade of red”. The popularity of the two reds is not compared.', uz: 'NOT GIVEN. 1-xatbosh: Qaysi qizil rang mashhurroq bo‘lgani aytilmagan.' },
        { q: 'During the Renaissance, some European artists were obliged to use low-cost materials.', a: 'FALSE', ev: 'patrons would state in contracts that painters were required to use expensive pigments', en: 'FALSE. Paragraph 2: “patrons would state in contracts that painters were required to use expensive pigments”. “Expensive” is the opposite of low-cost.', uz: 'FALSE. 2-xatbosh: Rassomlardan qimmat bo‘yoq talab qilingan.' },
        { q: 'The colours invented by chemists in the 1800s led to major new art movements.', a: 'TRUE', ev: 'Without these new colours, Impressionism and other aspects of modern art development would not have been possible', en: 'TRUE. Paragraph 3: “Without these new colours, Impressionism and other aspects of modern art development would not have been possible”. Impressionism is a major art movement.', uz: 'TRUE. 3-xatbosh: Yangi bo‘yoqlar impressionizmga yo‘l ochgan.' },
        { q: 'People today continue to give new meanings to colours.', a: 'TRUE', ev: 'This is a process that has gone on for much of human history and has not yet come to an end', en: 'TRUE. Paragraph 4: “This is a process that has gone on for much of human history and has not yet come to an end”. “Not yet come to an end” = it continues today.', uz: 'TRUE. 4-xatbosh: Ranglarga yangi ma’no berish hozir ham davom etmoqda.' },
        { q: 'In Europe, there are an equal number of positive meanings of black as there are negative ones.', a: 'NOT GIVEN', ev: 'the colour black has been used to express a variety of meanings', en: 'NOT GIVEN. Paragraph 4: “the colour black has been used to express a variety of meanings”. The number of positive and negative meanings is not given.', uz: 'NOT GIVEN. 4-xatbosh: Ijobiy va salbiy ma’nolar soni aytilmagan.' },
        { q: 'Jonas Cohn believed children naturally like dark colours.', a: 'FALSE', ev: 'said that preference for strong, pure colours is a basic human instinct', en: 'FALSE. Paragraph 6: “said that preference for strong, pure colours is a basic human instinct”. “Strong, pure” is not dark.', uz: 'FALSE. 6-xatbosh: Kon bolalar yorqin ranglarni yoqtiradi degan.' }
      ] },
    { type: 'notes', p: 1, title: 'Making and using colours', limit: 1, lines: ['## Making paints', '- The earliest paints discovered in {{}} were made from animal products, chalk or different soils.', '- In the Middle Ages, red was made from either kermes insects or a kind of {{}}.', '- Purple was made from shellfish, was expensive, and was used mostly by rulers and {{}}.', '- In the Renaissance, ultramarine was made out of a type of {{}}.', '- In the 1800s, chemists started to make colours by using different {{}}.', '- In the mid-1800s, colours were put into {{}}, which made them easy to transport.', '## Colours and different countries', '- Red is worn at {{}} in some countries but is also used to warn people of danger.'],
      items: [
        { a: 'caves', ev: 'Prehistoric paintings in caves were found to contain yellow and red earth, white chalk, and a black made from the soot of burned animal fat', en: 'caves. Paragraph 1: “Prehistoric paintings in caves were found to contain yellow and red earth, white chalk, and a black made from the soot of burned animal fat”. “Prehistoric” = earliest; “earth” = soils.', uz: 'caves. 1-xatbosh: Eng qadimgi bo‘yoqlar g‘orlarda (caves) topilgan.' },
        { a: 'beetle', ev: 'it was the result of a process involving a species of beetle', en: 'beetle. Paragraph 1: “it was the result of a process involving a species of beetle”. “Species” = kind.', uz: 'beetle. 1-xatbosh: Yangi qizil rang qo‘ng‘izdan (beetle) olingan.' },
        { a: 'priests', ev: 'purple became the colour of kings and emperors in ancient Persia and Rome, and was also worn by priests on ceremonial occasions', en: 'priests. Paragraph 2: “purple became the colour of kings and emperors in ancient Persia and Rome, and was also worn by priests on ceremonial occasions”. “Kings and emperors” = rulers.', uz: 'priests. 2-xatbosh: Binafsha rangni ruhoniylar (priests) ham kiygan.' },
        { a: 'gem', ev: 'ultramarine, which was made from the semi-precious gem called lapis lazuli', en: 'gem. Paragraph 2: “ultramarine, which was made from the semi-precious gem called lapis lazuli”. “Called lapis lazuli” = a type of gem.', uz: 'gem. 2-xatbosh: Ultramarin yarim qimmatbaho toshdan (gem) qilingan.' },
        { a: 'metals', ev: 'began to develop synthetic paints, often from metals such as cobalt (cobalt blue), zinc (zinc white)', en: 'metals. Paragraph 3: “began to develop synthetic paints, often from metals such as cobalt (cobalt blue), zinc (zinc white)”. Cobalt and zinc are different metals.', uz: 'metals. 3-xatbosh: Kimyogarlar metallardan (metals) foydalangan.' },
        { a: 'tubes', ev: 'another development was the use of portable tubes to contain the paint and keep it fresh', en: 'tubes. Paragraph 3: “another development was the use of portable tubes to contain the paint and keep it fresh”. “Portable” = easy to transport.', uz: 'tubes. 3-xatbosh: Bo‘yoq naychalarga (tubes) solingan.' },
        { a: 'weddings', ev: 'it is red which is traditionally used for weddings', en: 'weddings. Paragraph 4: “it is red which is traditionally used for weddings”. “The same colour represents danger in many European countries.”', uz: 'weddings. 4-xatbosh: Qizil rang to‘ylarda (weddings) kiyiladi.' }
      ] }
  ],
  vocab: `
prehistoric {Prehistoric} (adj) | before written history | tarixdan oldingi
resin (n) | a sticky substance from trees | smola
crush {crushed} (v) | to press until broken | ezmoq
ceremonial (adj) | used for formal events | tantanali
patron {patrons} (n) | a person who pays an artist | homiy
pigment {pigments} (n) | a substance that gives colour | pigment, bo‘yoq
commission {commissioned} (v) | to order a piece of work | buyurtma bermoq
synthetic (adj) | made by chemical processes | sun’iy
portable (adj) | easy to carry | ko‘chma
transparency (n) | the quality of being see-through | shaffoflik
manipulation (n) | changing something with skill | o‘zgartirish, ishlov
elegance (n) | the quality of being stylish | nafislik
universal (adj) | true for everyone everywhere | umumiy
contemporary (adj) | belonging to the present time | zamonaviy
instinct (n) | a natural way of behaving | instinkt
`
};
