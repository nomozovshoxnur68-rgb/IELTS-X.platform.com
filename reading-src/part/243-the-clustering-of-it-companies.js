'use strict';
/* The Clustering of IT Companies — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-clustering-of-it-companies',
  title: 'The Clustering of IT Companies',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['Matching Information', 'Multiple Choice', 'Summary Completion'],
  lettered: true,
  text: `
A Alfred Marshall, one of the fathers of modern economics, was asked why firms in the same industry were often geographically located near each other. Proximity, he replied, created something 'in the air'. He went on to explain, ‘If one man starts a new idea, it is taken up by others and combined with suggestions of their own, and thus it becomes a source of further new ideas.’ Marshall was thinking about traditional 19th-century manufacturing companies, but the same is true of IT companies of the 21st century. Silicon Valley, an area near San Francisco in the USA, is home to many of the industry’s giants, and hopeful founders of young start-up companies still head there.

B Economic theory suggests several main reasons why historically firms from the same industry — for example, steel makers or clothing manufacturers — have ended up in the same place. Some may depend on the availability of natural resources such as coal or being close to a harbour or river for shipping goods. A concentration of firms also creates a pool of specialized workers, and thus benefits both employees and employers: the former are likely to find jobs and the latter are likely to find staff. Yet another reason is that subsidiary trades spring up to supply specialised inputs required by the primary industry. And inevitably, industries cluster together because ideas spill over from one firm to the next.

C But there are also forces that encourage companies to spread out. One is the cost of transporting products to widely dispersed customers. Another is that rents tend to rise when firms cluster together. You might imagine that the dramatic fall in the cost of computing would have pushed firms in the IT industry farther apart. Natural resources do not matter to them as they do to many traditional manufacturing industries, and the ease of online communication should reduce the need for staff to be close together to deal with customers and suppliers or to swap ideas. But none of this seems to count against Silicon Valley, where commercial property prices are high, and against other IT centres like London and New York, which are not only expensive, but also lack California’s high-tech history. There are plenty of other places in Europe where costs are lower, but they currently lack sufficient appeal.

D Although you can find high-tech companies of all shapes and sizes in these IT centres, the smaller ones especially have a fondness for clustering together. As Jed Kolko, an economist for an international property company, explains, the less an industry needs to be near its suppliers or its customers, the more likely it is to locate where the jobs are already, such as Silicon Valley, or in major cities like London or New York. ‘In Russia,’ says one knowledgeable observer of the IT scene, ‘for a university kid studying in the regions, moving to Moscow sounds smart.’

E The area around Silicon Valley now has clusters inside clusters — that is, specific smaller geographic areas where similar IT companies are located. Within the borders of the Valley, makers of semiconductors and network equipment are found mostly around the city of San Jose, while search engine and social network companies are located farther to the north. Even in San Francisco there are divisions with similar companies located in specific city districts.

F Young IT companies need more than a workforce; they also need access to money and expert advice. If a company is located in a cluster with other IT companies, staff can have more face-to-face communication with like-minded people from other companies, which is often more productive than phone calls or emails. Also, there is a better chance of making contact with someone with money and an interest in potentially profitable ideas. Even in industries which are built around virtual relationships, physical contact can be invaluable. The recycling of people is important, too. As people move from company to company in Silicon Valley, and as one company buys or merges with another, a whole network of people who know each other develops, and these people are able to communicate easily with each other, and hire each other.

G In places like Silicon Valley, people are also close to the latest ideas. ‘New ideas become known in that tiny region perhaps years ahead of the rest of the world,’ argues one Valley entrepreneur. ‘You are always building on the idea that came immediately before. If you are trying to build the thing that comes next, being aware of information about innovations that are already out there helps you.’ This sounds very much like the point Marshall was trying to make.

H Will other IT hubs ever catch up with Silicon Valley? Berlin and perhaps some other international cities like Beijing have several things going for them. One is size: they are big and lively and act as magnets for young, creative people in search of opportunities. The other advantage of these cities is that many other types of industries are located there, and hence they offer various skills on which IT companies can draw. To many, this variety may prove invaluable.
`,
  groups: [
    { type: 'matching-info', p: 1, count: 8, nb: true,
      items: [
        { q: 'an example of geographic clustering of IT companies within a city', a: 'E', ev: 'Even in San Francisco there are divisions with similar companies located in specific city districts', en: 'E. Paragraph E: “Even in San Francisco there are divisions with similar companies located in specific city districts”. “City districts” = within a city.', uz: 'E. E-xatbosh: San-Fransisko ichida ham kompaniyalar tumanlar bo‘yicha to‘plangan.' },
        { q: 'an argument that access to the latest thinking allows clustered IT companies to make further progress', a: 'G', ev: 'being aware of information about innovations that are already out there helps you', en: 'G. Paragraph G: “being aware of information about innovations that are already out there helps you”. “Innovations” = the latest thinking.', uz: 'G. G-xatbosh: Eng yangi g‘oyalarni bilish keyingi qadamga yordam beradi.' },
        { q: 'a reference to how employee preferences are considered by companies', a: 'D', ev: 'the less an industry needs to be near its suppliers or its customers, the more likely it is to locate where the jobs are already', en: 'D. Paragraph D: “the less an industry needs to be near its suppliers or its customers, the more likely it is to locate where the jobs are already”. Companies go where workers want to live.', uz: 'D. D-xatbosh: Kompaniyalar xodimlar xohlagan joyni hisobga oladi.' },
        { q: 'a reference to the views of an early economist', a: 'A', ev: 'Alfred Marshall, one of the fathers of modern economics', en: 'A. Paragraph A: “Alfred Marshall, one of the fathers of modern economics”. His views on “proximity” follow.', uz: 'A. A-xatbosh: Ilk iqtisodchilardan Marshallning fikri keltirilgan.' },
        { q: 'a description of the appeal certain large cities may have for IT companies', a: 'H', ev: 'they are big and lively and act as magnets for young, creative people in search of opportunities', en: 'H. Paragraph H: “they are big and lively and act as magnets for young, creative people in search of opportunities”. “Magnets” = appeal.', uz: 'H. H-xatbosh: Katta shaharlarning IT kompaniyalar uchun jozibasi.' },
        { q: 'several examples of why meeting people in person is important', a: 'F', ev: 'staff can have more face-to-face communication with like-minded people from other companies, which is often more productive than phone calls or emails', en: 'F. Paragraph F: “staff can have more face-to-face communication with like-minded people from other companies, which is often more productive than phone calls or emails”. “Face-to-face” = in person.', uz: 'F. F-xatbosh: Yuzma-yuz uchrashuvning bir nechta foydasi aytilgan.' }
      ] },
    { type: 'mcq-multi', p: 1,
      items: [
        { q: 'The list below gives some possible reasons why traditional companies have clustered together. Which TWO of these reasons are mentioned by the writer of the text?', opts: ['To take advantage of a skilled labour market', 'To be near centres of academic excellence', 'To benefit from a favourable climate', 'To take advantage of low property prices', 'To have easy access to water transport'], a: 'A,E', ev: 'being close to a harbour or river for shipping goods. A concentration of firms also creates a pool of specialized workers', en: 'A,E. Paragraph B: “being close to a harbour or river for shipping goods. A concentration of firms also creates a pool of specialized workers”. A: “a pool of specialized workers” = a skilled labour market; E: “a harbour or river for shipping” = water transport.', uz: 'A,E. B-xatbosh: A – malakali ishchilar bozori; E – suv transportiga yaqinlik.' }
      ] },
    { type: 'mcq-multi', p: 1,
      items: [
        { q: 'Which TWO of the following cities does the writer say are attractive to IT workers despite costs there being high?', opts: ['London', 'New York', 'Moscow', 'Berlin', 'Beijing'], a: 'A,B', ev: 'other IT centres like London and New York, which are not only expensive', en: 'A,B. Paragraph C: “other IT centres like London and New York, which are not only expensive”. “Not only expensive” = costs are high.', uz: 'A,B. C-xatbosh: London va Nyu-York qimmat bo‘lsa ham jozibador.' }
      ] },
    { type: 'summary', p: 1, title: 'The prospects for IT hubs', limit: 1, prose: 'Some IT centres like Berlin and Beijing have an advantage of {{}}. They have the ability to attract talent and provide {{}}, as well as jobs, for ambitious young people. The workforce in such international cities also offers a range of {{}} for the companies located there to make use of.',
      items: [
        { a: 'size', ev: 'have several things going for them. One is size', en: 'size. Paragraph H: “have several things going for them. One is size”. “Going for them” = an advantage.', uz: 'size. H-xatbosh: Ularning ustunligi – kattaligi (size).' },
        { a: 'opportunities', ev: 'act as magnets for young, creative people in search of opportunities', en: 'opportunities. Paragraph H: “act as magnets for young, creative people in search of opportunities”. “In search of” shows what the city provides.', uz: 'opportunities. H-xatbosh: Yoshlar imkoniyat (opportunities) izlab keladi.' },
        { a: 'skills', ev: 'they offer various skills on which IT companies can draw', en: 'skills. Paragraph H: “they offer various skills on which IT companies can draw”. “Draw on” = make use of.', uz: 'skills. H-xatbosh: Turli ko‘nikmalar (skills) mavjud.' }
      ] }
  ],
  vocab: `
proximity {Proximity} (n) | the state of being near | yaqinlik
start-up (adj) | (of a company) new, just begun | yangi ochilgan (kompaniya)
subsidiary (adj) | connected but less important | yordamchi
cluster (v) | to come together in a group | to‘planmoq
dispersed (adj) | spread over a wide area | tarqoq
fondness (n) | a liking for something | moyillik
lack (v) | not to have enough of | yetishmaslik
workforce (n) | all the people who work | ishchi kuchi
like-minded (adj) | having similar ideas | hamfikr
profitable (adj) | making money | foydali
merge {merges} (v) | to join and become one | birlashmoq
entrepreneur (n) | a person who starts businesses | tadbirkor
hub {hubs} (n) | the central place of an activity | markaz
invaluable (adj) | extremely useful | bebaho
`
};
