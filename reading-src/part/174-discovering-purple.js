'use strict';
/* Discovering Purple — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'discovering-purple',
  title: 'Discovering Purple',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['Notes Completion', 'True False Not Given'],
  text: `
For thousands of years, dyes used to colour textiles and other materials were made from only natural sources. Historically, coloured dyes were made from the roots and leaves of plants, and from certain animals. Among the most precious of the animal-based dyes was the purple colour extracted from snails. This dye was very difficult to obtain and was therefore outrageously expensive. What was more, colours from natural dyes tended to be quite dull, and they faded when exposed to sunlight. But all this changed in 1856, when a London teenager made an important discovery.

William Perkin was born on March 12, 1838, in London, England. His father was a builder, and the family lived in fairly prosperous circumstances in an otherwise rather disreputable neighbourhood in the city’s East End. As a boy, Perkin’s curiosity prompted early interests in the arts, sciences, photography, and engineering. But then one day, when he was exploring his late grandfather’s home, he happened to come across a run-down, yet functional, laboratory, and this solidified his passion for chemistry. As a student at the City of London School, Perkin became immersed in the study of chemistry.

His teacher, Thomas Hall, encouraged him to attend a series of lectures given by eminent scientist Michael Faraday at the Royal Institution. Those speeches fired the young chemist’s enthusiasm further, and he became determined to attend the Royal College of Chemistry. Perkin’s father hoped to convince his bright young son to follow in his older brother’s footsteps into the more respectable field of architecture, so he tried to prevent this at first. But pressure from Hall and the wishes of his son won out, and Perkin entered the Royal College of Chemistry in 1853, at the age of 15. At the time of Perkin’s enrolment, the college was headed by noted German chemist August Wilhelm Hofmann. Perkin’s scientific gifts soon caught Hofmann’s attention, and within two years, he became Hofmann’s youngest assistant. Not long after that, Perkin made the discovery that would make him both famous and wealthy.

In 1856, the only viable medical treatment for the deadly disease malaria was quinine, derived from the bark of the cinchona tree native to South America. Demand for this drug was surpassing the available supply. Thus, when Hofmann made some passing comments about the desirability of a synthetic substitute for quinine, it is unsurprising that his star pupil was moved to take up the challenge.

During his spring school holidays that year, Perkin spent his time at home attempting to manufacture the drug from aniline, a by-product from the manufacture of the gas that lit London’s streets. Despite his best efforts, however, he did not end up with quinine. Instead, he produced a mysterious dark sludge. Luckily, Perkin’s scientific training and nature prompted him to investigate the substance further. Incorporating potassium dichromate and alcohol into the aniline at various stages of the experimental process, he finally happened upon a deep purple solution. Perkin quickly grasped that his purple solution could be used to colour fabric, thus making it the world’s first synthetic dye.

Perkin asked advice of Scottish dye works owner Robert Pullar, who convinced him that manufacturing the dye would be well worth it if the colour remained fast and the cost was not prohibitive. Thus reassured, he decided to pursue his commercial plans. Over the fierce objections of his mentor Hofmann, Perkin left college to give birth to the modern chemical industry. He was still only eighteen years old.

With the help of his father and brother, Perkin set up a factory on a site near the Grand Union Canal in Greenford Green, not far from London. Utilising the cheap and almost unlimited supply of aniline available in the city, it began producing the world’s first synthetic dye in 1857. Perkin originally called his dye ‘Tyrian Purple’ or ‘aniline purple’, but then decided to call it ‘mauve’, after the French word for the mallow plant used to make the colour violet. This was the name he fixed on in 1859, and is the name still in use to this day.

The company received an unexpected commercial boost from the Empress Eugenie of France when she decided the new colour flattered her, and it soon became the must-have shade for all the fashionable ladies of France. Not to be outdone, England’s Queen Victoria also appeared in public wearing a gown of the same hue, thus making it all the rage in England as well. The dye was bold and fast, and the public wanted more. So Perkin went back to the drawing board, and between 1859 and 1864 he developed several more synthetic dye colours.

It is important to note that Perkin’s synthetic dye discoveries had effects far beyond the merely decorative. The dyes also became vital to medical research in many ways. For instance, they were used to stain previously invisible microbes and bacteria, allowing researchers to identify such bacilli as tuberculosis, cholera, and anthrax.
`,
  groups: [
    { type: 'notes', p: 1, title: 'The first synthetic dye', limit: 1, lines: ['## Early dyes', '- made from plants, or animals, e.g. {{}}', '- purple dye was hard to obtain and extremely {{}}', '## William Perkin', '- found an old {{}} in grandfather’s house and decided to study chemistry', '- 1856: was trying to find a way to make the drug called {{}}', '- created a purple solution from aniline, a by-product of the {{}} industry', '- 1857: began manufacturing dye in his {{}} near London', '- 1859: called his dye {{}}'],
      items: [
        { a: 'snails', ev: 'the purple colour extracted from snails', en: 'snails. Paragraph 1: “the purple colour extracted from snails”. Snails are the example of an animal source.', uz: 'snails. 1-xatbosh: Binafsha rang shilliqqurtlardan (snails) olingan.' },
        { a: 'expensive', ev: 'very difficult to obtain and was therefore outrageously expensive', en: 'expensive. Paragraph 1: “very difficult to obtain and was therefore outrageously expensive”. “Outrageously” = extremely.', uz: 'expensive. 1-xatbosh: Bu bo‘yoq juda qimmat (expensive) bo‘lgan.' },
        { a: 'laboratory', ev: 'he happened to come across a run-down, yet functional, laboratory', en: 'laboratory. Paragraph 2: “he happened to come across a run-down, yet functional, laboratory”. “Run-down” = old and in bad condition.', uz: 'laboratory. 2-xatbosh: U bobosining uyida eski laboratoriya topib olgan.' },
        { a: 'quinine', ev: ['the only viable medical treatment for the deadly disease malaria was quinine', 'attempting to manufacture the drug from aniline'], en: 'quinine. Paragraph 4: “the only viable medical treatment for the deadly disease malaria was quinine” … “attempting to manufacture the drug from aniline”. The drug he wanted to make was quinine.', uz: 'quinine. 4-xatbosh: U bezgakka qarshi xinin (quinine) dorisini yaratmoqchi bo‘lgan.' },
        { a: 'gas', ev: 'a by-product from the manufacture of the gas that lit London’s streets', en: 'gas. Paragraph 5: “a by-product from the manufacture of the gas that lit London’s streets”. Aniline was left over when gas was made.', uz: 'gas. 5-xatbosh: Anilin ko‘cha chiroqlari uchun gaz ishlab chiqarishning qo‘shimcha mahsuloti edi.' },
        { a: 'factory', ev: 'Perkin set up a factory on a site near the Grand Union Canal in Greenford Green, not far from London', en: 'factory. Paragraph 7: “Perkin set up a factory on a site near the Grand Union Canal in Greenford Green, not far from London”. Production began there in 1857.', uz: 'factory. 7-xatbosh: U London yaqinida fabrika (factory) ochgan.' },
        { a: 'mauve', ev: 'then decided to call it ‘mauve’', en: 'mauve. Paragraph 7: “then decided to call it ‘mauve’”. He fixed on this name in 1859.', uz: 'mauve. 7-xatbosh: 1859-yilda bo‘yoqqa “mauve” nomini bergan.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'Hofmann noticed that Perkin had a talent for chemistry.', a: 'TRUE', ev: 'Perkin’s scientific gifts soon caught Hofmann’s attention', en: 'TRUE. Paragraph 3: “Perkin’s scientific gifts soon caught Hofmann’s attention”. “Gifts” = talent; “caught attention” = was noticed.', uz: 'TRUE. 3-xatbosh: Hofmann uning ilmiy iste’dodini tezda payqagan.' },
        { q: 'Hofmann asked Perkin to do some experiments at home during the holidays.', a: 'NOT GIVEN', ev: 'when Hofmann made some passing comments about the desirability of a synthetic substitute for quinine', en: 'NOT GIVEN. Paragraph 4: “when Hofmann made some passing comments about the desirability of a synthetic substitute for quinine”. Hofmann only made a comment; the text does not say that he asked Perkin to work at home.', uz: 'NOT GIVEN. 4-xatbosh: Hofmann shunchaki fikr bildirgan, uyda tajriba qilishni so‘ragani aytilmagan.' },
        { q: 'Perkin faced challenges obtaining the raw material needed to produce his dye.', a: 'FALSE', ev: 'Utilising the cheap and almost unlimited supply of aniline available in the city', en: 'FALSE. Paragraph 7: “Utilising the cheap and almost unlimited supply of aniline available in the city”. The raw material was cheap and easy to get.', uz: 'FALSE. 7-xatbosh: Xomashyo – anilin – arzon va deyarli cheksiz bo‘lgan, qiyinchilik bo‘lmagan.' },
        { q: 'Perkin personally sent his new colour directly to the Empress Eugenie.', a: 'NOT GIVEN', ev: 'an unexpected commercial boost from the Empress Eugenie of France when she decided the new colour flattered her', en: 'NOT GIVEN. Paragraph 8: “an unexpected commercial boost from the Empress Eugenie of France when she decided the new colour flattered her”. It is not explained how the colour reached the Empress.', uz: 'NOT GIVEN. 8-xatbosh: Imperatritsa rangni yoqtirgani aytilgan, lekin uni Perkin o‘zi yuborgani haqida ma’lumot yo‘q.' },
        { q: 'The popularity of Perkin’s product at home and abroad led to demand for additional colours.', a: 'TRUE', ev: 'the public wanted more. So Perkin went back to the drawing board', en: 'TRUE. Paragraph 8: “the public wanted more. So Perkin went back to the drawing board”. It was popular in France and England, so he made more colours.', uz: 'TRUE. 8-xatbosh: Fransiya va Angliyada mashhur bo‘lgach, odamlar yangi ranglar istagan.' },
        { q: 'Perkin’s dyes enabled scientists to see certain microbes and bacteria for the first time.', a: 'TRUE', ev: 'they were used to stain previously invisible microbes and bacteria', en: 'TRUE. Paragraph 9: “they were used to stain previously invisible microbes and bacteria”. “Previously invisible” = could not be seen before.', uz: 'TRUE. 9-xatbosh: Bo‘yoqlar ilgari ko‘rinmagan mikrob va bakteriyalarni ko‘rish imkonini bergan.' }
      ] }
  ],
  vocab: `
dye {dyes} (n) | a substance used to change the colour of something | bo‘yoq
outrageously (adv) | in a shocking or extreme way | haddan tashqari
fade {faded} (v) | to lose colour | rangi o‘chmoq
prosperous (adj) | rich and successful | farovon
disreputable (adj) | not respected | obro‘siz
eminent (adj) | famous and respected | taniqli
surpass {surpassing} (v) | to be greater than | oshib ketmoq
synthetic (adj) | made by a chemical process, not natural | sun’iy
prompt {prompted} (v) | to cause somebody to do something | undamoq
prohibitive (adj) | too high to be afforded | haddan ziyod qimmat
flatter {flattered} (v) | to make somebody look attractive | yarashmoq
hue (n) | a colour or shade | rang, tus
`
};
