'use strict';
/* The National Parks of America — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-national-parks-of-america',
  title: 'The National Parks of America',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
America’s national parks are one of the country’s most remarkable and influential initiatives. The concept of the national park originated in America, though it was quickly replicated by similar parks in Canada, Finland, New Zealand, Australia and elsewhere. The first American national park was Yellowstone, created in 1872. Yellowstone comprises some 3,500 square miles of wilderness and today attracts more than four million visitors a year. Since 1872, nearly 60 additional national parks have been established in the USA, incorporating almost every type of natural environment, from mountains to deserts, lakes, rivers and coastlines. They are administered by the National Parks Service (NPS), which also manages significant monuments and historic structures such as the Statue of Liberty, the Gettysburg Museum and Ford’s Theatre, where President Lincoln was assassinated.

The creation of the national parks came in response to a growing attachment to the natural world that was developing in American society. In 1832, the painter George Catlin dreamed of creating ‘a nation’s park’ to preserve the grasslands in the state of South Dakota. Catlin failed to see such a park established in his lifetime, but his vision lived on. Four years later the writer Ralph Waldo Emerson published an important essay entitled ‘Nature’ in which he argued that natural landscapes should be protected rather than exploited for agriculture and commerce. The campaigner Frederick Olmsted went further, claiming that every American, not only the wealthy and powerful, had the right to access places of natural beauty. The creation of a public park in the Yosemite Valley was directly the result of his work.

The development of the national parks was a process that continued through the late 19th century and the early 20th century. The establishment of the first park at Yellowstone in 1872 was perhaps the defining moment in this process. The Yellowstone national park not only preserved the headwaters of the Mississippi, Colorado and Snake rivers, but also provided a sanctuary for countless endangered species by imposing a ban on hunting in all its forms. Today such an initiative would be commonplace but in these earliest days of the conservation movement, many Americans still regarded it as their right to shoot or trap wild animals.

Yellowstone was followed by Sequoia (1890), Mount Rainier (1899), Crater Lake (1902) and Wind Cave (1903), among many other parks. But while the creation of additional parks enjoyed wide popular support, there were frequent disagreements about their purpose. For some, the primary goal was the protection of the natural world, while for others the parks were about providing public access to nature. These two goals were at times contradictory and led to a variety of competing voices and factions. In recognition of the difficulties of running these vast wilderness areas, their management was for many years placed in the hands of the military, rather than the federal or state government.

The late 19th century was also a time when railroads were being constructed across America. Increasingly, these ran through even the most remote areas, where many parks were located, making tourism possible in these locations for the very first time. While this was welcomed by many park supporters, others were concerned that visitors should appreciate the parks in particular ways. Nathaniel Langford was instrumental in setting up Yellowstone and saw the park as an ideal opportunity for the education of ordinary citizens in all aspects of the natural world and environmental conservation, which was his number one priority.

In the early 20th century, the first really significant development was the setting up of the NPS in 1916. Now for the first time a single body was charged with administering the network and managing the numerous groups and interests that had a stake in it. Stephen Mather was appointed as the first Superintendent of Parks and under his leadership seven new parks were established, including Grand Canyon, Hawaii and Mount McKinley. However, arguably even more important was Mather’s transformation of the hitherto poorly managed finances of the parks.

The NPS generally saw the primary role of the parks as being environmental protection. For this reason, most human activities were regulated – farming and forestry were certainly not allowed. However, the controversial decision to permit the construction of dams in national parks was made on the basis that the resulting supplies of water and hydroelectric power would be in the public interest. Certainly, visitor numbers were unaffected as park admissions increased every year. Then in the 1930s the number of visitors expanded dramatically, largely because mass-produced automobiles became affordable, allowing ever more city-dwellers to reach the park network. With this, the national parks assumed a pre-eminent position in the social fabric of America, a legacy that continues to the present day.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'America copied the idea of national parks from other countries.', a: 'FALSE', ev: 'The concept of the national park originated in America, though it was quickly replicated by similar parks in Canada, Finland, New Zealand, Australia', en: 'FALSE. Paragraph 1: “The concept of the national park originated in America, though it was quickly replicated by similar parks in Canada, Finland, New Zealand, Australia”. Other countries copied America.', uz: 'FALSE. 1-xatbosh: G‘oya Amerikada paydo bo‘lgan, boshqalar undan olgan.' },
        { q: 'Yellowstone is the most frequently visited national park in the USA.', a: 'NOT GIVEN', ev: 'today attracts more than four million visitors a year', en: 'NOT GIVEN. Paragraph 1: “today attracts more than four million visitors a year”. It is not compared with other parks.', uz: 'NOT GIVEN. 1-xatbosh: Boshqa bog‘lar bilan solishtirilmagan.' },
        { q: 'The NPS is responsible for certain buildings as well as natural landscapes.', a: 'TRUE', ev: 'which also manages significant monuments and historic structures such as the Statue of Liberty', en: 'TRUE. Paragraph 1: “which also manages significant monuments and historic structures such as the Statue of Liberty”. “Structures” = buildings.', uz: 'TRUE. 1-xatbosh: NPS yodgorlik va binolarni ham boshqaradi.' },
        { q: 'Catlin was criticised by some people for proposing ‘a nation’s park’.', a: 'NOT GIVEN', ev: 'dreamed of creating ‘a nation’s park’ to preserve the grasslands', en: 'NOT GIVEN. Paragraph 2: “dreamed of creating ‘a nation’s park’ to preserve the grasslands”. Criticism is not mentioned.', uz: 'NOT GIVEN. 2-xatbosh: Ketlinni tanqid qilishgani aytilmagan.' },
        { q: 'Emerson believed that farms and businesses should be allowed to use land freely.', a: 'FALSE', ev: 'he argued that natural landscapes should be protected rather than exploited for agriculture and commerce', en: 'FALSE. Paragraph 2: “he argued that natural landscapes should be protected rather than exploited for agriculture and commerce”. “Protected rather than exploited” = the opposite view.', uz: 'FALSE. 2-xatbosh: Emerson yerdan dehqonchilik va savdo uchun foydalanishga qarshi bo‘lgan.' },
        { q: 'Olmsted helped establish a park in the Yosemite Valley.', a: 'TRUE', ev: 'The creation of a public park in the Yosemite Valley was directly the result of his work', en: 'TRUE. Paragraph 2: “The creation of a public park in the Yosemite Valley was directly the result of his work”. “Directly the result” = he helped establish it.', uz: 'TRUE. 2-xatbosh: Yosemitidagi bog‘ Olmsted mehnati natijasi.' }
      ] },
    { type: 'notes', p: 1, title: 'Development of the National Parks', limit: 1, lines: ['## Late 19th century', '- in Yellowstone Park, every type of {{}} was prohibited', '- Yellowstone and other parks were administered by the {{}}', '- the development of a railroad system encouraged new kinds of {{}}', '- Langford believed that public {{}} was the most important role of the parks', '## Early 20th century', '- Mather greatly improved the {{}} of the parks', '- the NPS allowed some {{}} to be built in national parks', '- in the 1930s, the popularity of the parks increased with the availability of {{}}'],
      items: [
        { a: 'hunting', ev: 'by imposing a ban on hunting in all its forms', en: 'hunting. Paragraph 3: “by imposing a ban on hunting in all its forms”. “All its forms” = every type; “ban” = prohibited.', uz: 'hunting. 3-xatbosh: Ovning (hunting) barcha turi taqiqlangan.' },
        { a: 'military', ev: 'their management was for many years placed in the hands of the military', en: 'military. Paragraph 4: “their management was for many years placed in the hands of the military”. “Management” = administered.', uz: 'military. 4-xatbosh: Bog‘larni harbiylar (military) boshqargan.' },
        { a: 'tourism', ev: 'making tourism possible in these locations for the very first time', en: 'tourism. Paragraph 5: “making tourism possible in these locations for the very first time”. “First time” = new.', uz: 'tourism. 5-xatbosh: Temir yo‘l turizmga (tourism) yo‘l ochgan.' },
        { a: 'education', ev: 'saw the park as an ideal opportunity for the education of ordinary citizens', en: 'education. Paragraph 5: “saw the park as an ideal opportunity for the education of ordinary citizens”. It was his “number one priority”.', uz: 'education. 5-xatbosh: Langford uchun eng muhimi xalqni o‘qitish (education) edi.' },
        { a: 'finances', ev: 'Mather’s transformation of the hitherto poorly managed finances of the parks', en: 'finances. Paragraph 6: “Mather’s transformation of the hitherto poorly managed finances of the parks”. “Transformation” of something poor = improvement.', uz: 'finances. 6-xatbosh: Mezer bog‘lar moliyasini (finances) tartibga solgan.' },
        { a: 'dams', ev: 'the controversial decision to permit the construction of dams in national parks', en: 'dams. Paragraph 7: “the controversial decision to permit the construction of dams in national parks”. “Permit” = allow.', uz: 'dams. 7-xatbosh: Bog‘larda to‘g‘onlar (dams) qurishga ruxsat berilgan.' },
        { a: 'automobiles', ev: 'largely because mass-produced automobiles became affordable', en: 'automobiles. Paragraph 7: “largely because mass-produced automobiles became affordable”. “Affordable” = available to more people.', uz: 'automobiles. 7-xatbosh: Avtomobillar (automobiles) arzonlashgani uchun tashrif ko‘paygan.' }
      ] }
  ],
  vocab: `
initiative {initiatives} (n) | a new plan to achieve something | tashabbus
replicate {replicated} (v) | to copy | takrorlamoq
comprise {comprises} (v) | to consist of | iborat bo‘lmoq
wilderness (n) | wild land without people | yovvoyi tabiat
exploit {exploited} (v) | to use for profit | foyda uchun ishlatmoq
sanctuary (n) | a safe place | qo‘riqxona, panoh
impose {imposing} (v) | to make a rule start | joriy qilmoq
commonplace (adj) | ordinary | odatiy
contradictory (adj) | opposing each other | qarama-qarshi
faction {factions} (n) | a small group with its own ideas | guruh, fraksiya
instrumental (adj) | important in making something happen | muhim rol o‘ynagan
hitherto (adv) | until then | shu paytgacha
controversial (adj) | causing disagreement | bahsli
affordable (adj) | cheap enough to buy | hamyonbop
legacy (n) | something left from the past | meros
`
};
