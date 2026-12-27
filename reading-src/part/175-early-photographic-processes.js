'use strict';
/* Early Photographic Processes — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'early-photographic-processes',
  title: 'Early Photographic Processes',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['Table Completion', 'True False Not Given'],
  text: `
The decades following photography’s experimental beginnings in the 1820s and the public availability of a practical photographic process from 1839 were characterized by the introduction of a wide number of photographic processes. The following are a few of the most significant.

Announced in Paris in 1839, the daguerreotype was the first publicly available photographic process. The daguerreotype image was created on a silvered metal plate exposed to iodine fumes, forming a light-sensitive surface of silver iodide. Development was achieved by exposing the plate to fumes of heated mercury and then fixing the image in a salt solution. The daguerreotype produced remarkably sharp pictures, but unlike competing processes, each daguerreotype was unique. This proved to be its major drawback, compared to other processes from which unlimited copies could be made.

One of the oldest and longest surviving photographic processes, the cyanotype or blueprint, was invented by Sir John Herschel in 1840, using a mixture of ferric ammonium citrate and potassium ferricyanide to produce a light-sensitive paper. As a relatively simple process to prepare and manipulate – it required no development or fixing other than washing – it was popular among amateurs throughout the nineteenth century and has also been widely used by engineers and architects for reproducing technical drawings (blueprints).

William Henry Fox Talbot’s calotype process, the first practical negative-positive photographic process, was patented by him in 1841. A sheet of good quality paper was first treated with light-sensitive silver compounds before exposure in the camera. This produced an image in reverse, known as a negative, which was then developed in gallo-nitrate of silver and fixed. This concept of photography, allowing the production of an unlimited number of prints from a single image, has formed the basis of photographic practice until recently, when it started being challenged by digital imagery. The calotype negative was the subject of many refinements in the 1840s and 50s, and it was common practice for photographers to apply heated wax in order to increase printing transparency and lessen the visibility of the paper fibres.

Frederick Scott Archer’s wet collodion process, announced in 1851, became the standard photographic process for both amateurs and professionals from the mid-1850s until the early 1880s. The process proved immediately popular, and within a decade had superseded both the daguerreotype and the calotype processes. To prepare the negative for exposure, a sheet of glass was coated with a solution of iodised collodion (a syrupy liquid composed of soluble gun-cotton, ether and alcohol) and then made light-sensitive by immersion in a bath of silver nitrate. Known as a wet process because the glass negative required sensitising, exposing and processing while the chemicals were still damp, it required significant skill to manipulate, but produced a negative of unsurpassed sharpness and a broad tonal range.

The albumen print, announced by the French photographer and publisher Louis-Désiré Blanquart-Évrard in 1850, was the most widespread print medium in use between the mid-1850s and the 1890s. While the printing process was chemically similar to an earlier process which was called the ‘salted paper process’, the albumen print was generally distinguishable by the glossy sheen imparted by a preliminary sizing of the paper with albumen (egg white) and salt. After the albumen coating had been applied, the paper was made light sensitive by the addition of silver nitrate, and printed in contact with the negative. The fixed print could then be toned to create a wide variety of colours, ranging from purple-black to a rich chocolate brown. Although it continued to be used well into the twentieth century, its popularity declined after the mid-1890s, in favour of a variety of manufactured papers.

The fact that all silver-based photographic images tended to fade was a source of concern from the earliest days of photography, and considerable research was carried out in attempts to produce permanent images. Perhaps the most successful of these was the carbon process. First patented by A. L. Poitevin in 1855, the process utilised the fact that gelatin mixed with an alkaline bichromate becomes insoluble when exposed to light. When printing from a negative, those parts of the image representing shadow tones were hardened by the exposure to light, while light areas, protected from exposure, remained unhardened and could be subsequently washed away. Carbon and other pigments could be used as colouring agents to obtain an almost unlimited range of tones in the final image. Because the process does not employ compounds derived from silver, the resulting image is less likely to fade and was widely used in book illustration in the 1870s and 1880s.
`,
  groups: [
    { type: 'table', p: 1, limit: 1, headers: ['Process', 'Advantage', 'Disadvantage'], rows: [['daguerreotype', 'images were very {{}}', 'each image was {{}}'], ['cyanotype', 'was comparatively {{}} to use', ''], ['calotype', 'first process which created an image called a {{}} from which unlimited copies could be made', ''], ['wet collodion process', 'produced high-quality images', 'needed considerable {{}} to use'], ['albumen print', 'produced glossy images in a range of {{}}', ''], ['carbon process', 'produced permanent images because it did not use any products based on {{}}', '']],
      items: [
        { a: 'sharp', ev: 'The daguerreotype produced remarkably sharp pictures', en: 'sharp. Paragraph 2: “The daguerreotype produced remarkably sharp pictures”. “Remarkably” = very.', uz: 'sharp. 2-xatbosh: Dagerrotip juda aniq (sharp) suratlar bergan.' },
        { a: 'unique', ev: 'each daguerreotype was unique. This proved to be its major drawback', en: 'unique. Paragraph 2: “each daguerreotype was unique. This proved to be its major drawback”. “Drawback” = disadvantage.', uz: 'unique. 2-xatbosh: Har bir surat yagona (unique) bo‘lgan, nusxa ko‘paytirib bo‘lmagan.' },
        { a: 'simple', ev: 'As a relatively simple process to prepare and manipulate', en: 'simple. Paragraph 3: “As a relatively simple process to prepare and manipulate”. “Relatively” = comparatively.', uz: 'simple. 3-xatbosh: Sianotip nisbatan sodda (simple) usul bo‘lgan.' },
        { a: 'negative', ev: 'This produced an image in reverse, known as a negative', en: 'negative. Paragraph 4: “This produced an image in reverse, known as a negative”. “Known as” = called.', uz: 'negative. 4-xatbosh: Teskari tasvir negativ deb atalgan.' },
        { a: 'skill', ev: 'it required significant skill to manipulate', en: 'skill. Paragraph 5: “it required significant skill to manipulate”. “Significant” = considerable; “required” = needed.', uz: 'skill. 5-xatbosh: Bu usul katta mahorat (skill) talab qilgan.' },
        { a: 'colours', ev: 'toned to create a wide variety of colours', en: 'colours. Paragraph 6: “toned to create a wide variety of colours”. “Wide variety” = range.', uz: 'colours. 6-xatbosh: Albumin suratlarini turli ranglarda (colours) chiqarish mumkin bo‘lgan.' },
        { a: 'silver', ev: 'the process does not employ compounds derived from silver', en: 'silver. Paragraph 7: “the process does not employ compounds derived from silver”. “Derived from” = based on.', uz: 'silver. 7-xatbosh: Karbon usulida kumush (silver) birikmalari ishlatilmagan.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'The cyanotype has proved helpful in professional fields outside that of photography.', a: 'TRUE', ev: 'widely used by engineers and architects for reproducing technical drawings', en: 'TRUE. Paragraph 3: “widely used by engineers and architects for reproducing technical drawings”. Engineering and architecture are professions outside photography.', uz: 'TRUE. 3-xatbosh: Muhandis va me’morlar undan chizmalarni ko‘paytirishda foydalangan.' },
        { q: 'The calotype process was modified and improved upon a number of times in the years following its invention.', a: 'TRUE', ev: 'The calotype negative was the subject of many refinements in the 1840s and 50s', en: 'TRUE. Paragraph 4: “The calotype negative was the subject of many refinements in the 1840s and 50s”. “Refinements” = improvements; the process was patented in 1841.', uz: 'TRUE. 4-xatbosh: 1841-yildan keyin kalotip ko‘p marta takomillashtirilgan.' },
        { q: 'The wet collodion process took many years to achieve success.', a: 'FALSE', ev: 'The process proved immediately popular', en: 'FALSE. Paragraph 5: “The process proved immediately popular”. “Immediately” is the opposite of “many years”.', uz: 'FALSE. 5-xatbosh: Bu usul darhol mashhur bo‘lgan.' },
        { q: 'From the mid-1850s to the 1890s, more photographers used the albumen print process than any other print medium', a: 'TRUE', ev: 'was the most widespread print medium in use between the mid-1850s and the 1890s', en: 'TRUE. Paragraph 6: “was the most widespread print medium in use between the mid-1850s and the 1890s”. “Most widespread” = used more than any other.', uz: 'TRUE. 6-xatbosh: 1850-yillar o‘rtasidan 1890-yillargacha eng keng tarqalgan bosma usuli bo‘lgan.' },
        { q: 'The inventor of the carbon process solved a long-standing problem by taking advantage of a particular feature of gelatin.', a: 'TRUE', ev: 'the process utilised the fact that gelatin mixed with an alkaline bichromate becomes insoluble when exposed to light', en: 'TRUE. Paragraph 7: “the process utilised the fact that gelatin mixed with an alkaline bichromate becomes insoluble when exposed to light”. The long-standing problem was that silver-based images faded.', uz: 'TRUE. 7-xatbosh: Jelatinning xususiyati tufayli suratlarning xiralashish muammosi hal qilingan.' },
        { q: 'The carbon process greatly increased the sales of illustrated books during the 1870s and 1890s.', a: 'NOT GIVEN', ev: 'was widely used in book illustration in the 1870s and 1880s', en: 'NOT GIVEN. Paragraph 7: “was widely used in book illustration in the 1870s and 1880s”. The text mentions its use, not book sales.', uz: 'NOT GIVEN. 7-xatbosh: Kitob bezashda ishlatilgani aytilgan, sotuv oshgani haqida gap yo‘q.' }
      ] }
  ],
  vocab: `
expose {exposed} (v) | to leave something open to light or air | (nurga) tutmoq
fumes (n) | strong-smelling gas or smoke | bug‘, tutun
drawback (n) | a disadvantage | kamchilik
refinement {refinements} (n) | a small improvement | takomillashtirish
transparency (n) | the quality of being see-through | shaffoflik
supersede {superseded} (v) | to replace something older | o‘rnini egallamoq
immersion (n) | putting something completely into a liquid | suyuqlikka botirish
glossy (adj) | smooth and shiny | yaltiroq
preliminary (adj) | happening before the main part | dastlabki
insoluble (adj) | that does not dissolve in liquid | erimaydigan
pigment {pigments} (n) | a substance that gives colour | bo‘yoq moddasi
`
};
