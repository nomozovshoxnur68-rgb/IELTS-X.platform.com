/* How Deserts Are Formed — Reading Passage 2, Questions 14–26 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'how-deserts-are-formed',
  title: 'How Deserts Are Formed',
  passageLabel: 'Passage 2',
  cardTypes: ['Matching Information', 'True False Not Given'],
  images: ['/assets/img/reading-part/how-deserts-are-formed.jpg'],
  passage: `
A A desert refers to a barren section of land, mainly in arid and semi-arid areas, where there is almost no precipitation, and the environment is hostile for any creature to inhabit. Deserts have been classified in a number of ways, generally combining total precipitation, how many days the rainfall occurs, temperature, humidity, and sometimes additional factors. In some places, deserts have clear boundaries marked by rivers, mountains or other landforms, while in other places, there are no clear-cut borders between desert and other landscape features.

B In arid areas where there is not any covering of vegetation protecting the land, sand and dust storms will frequently take place. This phenomenon often occurs along the desert margins instead of within the deserts, where there are already no finer materials left. When a steady wind starts to blow, fine particles on the open ground will begin vibrating. As the wind picks up, some of the particles are lifted into the air. When they fall onto the ground, they hit other particles which will then be jerked into the air in their turn, initiating a chain reaction.

C There has been a tremendous deal of publicity on how severe desertification can be, but the academic circle has never agreed on the causes of desertification. A common misunderstanding is that a shortage of precipitation causes the desertification – even the land in some barren areas will soon recover after the rain falls. In fact, more often than not, human activities are responsible for desertification. It might be true that the explosion in world population, especially in developing countries, is the primary cause of soil degradation and desertification. Since the population has become denser, the cultivation of crops has gone into progressively drier areas. It's especially possible for these regions to go through periods of severe drought, which explains why crop failures are common. The raising of most crops requires the natural vegetation cover to be removed first; when crop failures occur, extensive tracts of land are devoid of a plant cover and thus susceptible to wind and water erosion. All through the 1990s, dryland areas went through a population growth of 18.5 per cent, mostly in severely impoverished developing countries.

D Livestock farming in semi-arid areas accelerates the erosion of soil and becomes one of the reasons for advancing desertification. In such areas where the vegetation is dominated by grasses, the breeding of livestock is a major economic activity. Grasses are necessary for anchoring barren topsoil in a dryland area. When a specific field is used to graze an excessive herd, it will experience a loss in vegetation coverage, and the soil will be trampled as well as be pulverised, leaving the topsoil exposed to destructive erosion elements such as winds and unexpected thunderstorms. For centuries, nomads have grazed their flocks and herds to any place where pasture can be found, and oases have offered chances for a more settled way of living. For some nomads, wherever they move to, the desert follows.

E Trees are of great importance when it comes to maintaining topsoil and slowing down the wind speed. In many Asian countries, firewood is the chief fuel used for cooking and heating, which has caused uncontrolled clear-cutting of forests in dryland ecosystems. When too many trees are cut down, windstorms and dust storms tend to occur.

F What's worse, even political conflicts and wars can also contribute to desertification. To escape from the invading enemies, the refugees will move altogether into some of the most vulnerable ecosystems on the planet. They bring along their cultivation traditions, which might not be the right kind of practice for their new settlement.

G In the 20th century, one of the states of America had a large section of farmland that had turned into desert. Since then, actions have been enforced so that such a phenomenon of desertification will not happen again. To avoid the recurrence of desertification, people shall find other livelihoods which do not rely on traditional land uses, are not as demanding on local land and natural resource, but can still generate viable income. Such livelihoods include but are not limited to dryland aquaculture for the raising of fish, crustaceans and industrial compounds derived from microalgae, greenhouse agriculture, and activities that are related to tourism. Another way to prevent the recurrence of desertification is bringing about economic prospects in the city centres of drylands and places outside drylands. Changing the general economic and institutional structures that generate new chances for people to support themselves would alleviate the current pressures accompanying the desertification processes.

H In today's society, new technologies are serving as a method to resolve the problems brought by desertification. Satellites have been utilised to investigate the influence that people and livestock have on our planet Earth. Nevertheless, it doesn't mean that alternative technologies are not needed to help with the problems and process of desertification.
`,
  groups: [
    { type: 'matching',
      group: 'Reading Passage 2 has eight paragraphs, A–H. Which paragraph contains the following information? Write the correct letter, A–H, in boxes 14–20 on your answer sheet. NB You may use any letter more than once.',
      options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
      items: [
        { q: 'a reference to the irregular movement of particles', a: 'B', ev: 'fine particles on the open ground will begin vibrating',
          en: 'Paragraph B: particles "begin vibrating", are lifted, fall and hit others, "initiating a chain reaction".' },
        { q: 'mention of a productive land turning into a desert in the 20th century', a: 'G', ev: 'one of the states of America had a large section of farmland that had turned into desert',
          en: 'Paragraph G: "In the 20th century, one of the states of America had a large section of farmland that had turned into desert."' },
        { q: 'types of deserts', a: 'A', ev: 'Deserts have been classified in a number of ways',
          en: 'Paragraph A: "Deserts have been classified in a number of ways", by precipitation, temperature, humidity and so on.' },
        { q: 'mention of technical methods used to tackle the problems of deserts', a: 'H', ev: 'new technologies are serving as a method to resolve the problems brought by desertification',
          en: 'Paragraph H: "new technologies are serving as a method to resolve the problems", for example satellites.' },
        { q: 'the influence of migration on desertification', a: 'D', ev: 'For some nomads, wherever they move to, the desert follows',
          en: 'Paragraph D: nomads move their herds from place to place and "wherever they move to, the desert follows".' },
        { q: 'lack of agreement among the scientists about the causes of desertification', a: 'C', ev: 'the academic circle has never agreed on the causes of desertification',
          en: 'Paragraph C: "the academic circle has never agreed on the causes of desertification".' },
        { q: 'a description of the fatal effects of farming practice', a: 'C', ev: 'when crop failures occur, extensive tracts of land are devoid of a plant cover and thus susceptible to wind and water erosion',
          en: 'Paragraph C: growing crops means removing natural vegetation, and after crop failures the land is "susceptible to wind and water erosion".' }
      ] },
    { type: 'tfng',
      group: 'Do the following statements agree with the information given in Reading Passage 2? In boxes 21–26 on your answer sheet, write',
      items: [
        { q: 'It is difficult to ascertain where the deserts end in some areas.', a: 'TRUE', ev: 'there are no clear-cut borders between desert and other landscape features',
          en: 'Paragraph A: in some places "there are no clear-cut borders between desert and other landscape features".' },
        { q: 'Media is uninterested in the problems of desertification.', a: 'FALSE', ev: 'There has been a tremendous deal of publicity on how severe desertification can be',
          en: 'Paragraph C: there has been "a tremendous deal of publicity" on the problem.' },
        { q: 'The most common cause of desertification is the lack of rainfall.', a: 'FALSE', ev: 'A common misunderstanding is that a shortage of precipitation causes the desertification',
          en: 'Paragraph C calls this "a common misunderstanding"; "more often than not, human activities are responsible".' },
        { q: 'Farming animals in semi-arid areas will increase soil erosion.', a: 'TRUE', ev: 'Livestock farming in semi-arid areas accelerates the erosion of soil',
          en: 'Paragraph D: "Livestock farming in semi-arid areas accelerates the erosion of soil".' },
        { q: 'People in Asian countries no longer use firewood as the chief fuel.', a: 'FALSE', ev: 'In many Asian countries, firewood is the chief fuel used for cooking and heating',
          en: 'Paragraph E says the opposite: "In many Asian countries, firewood is the chief fuel used for cooking and heating."' },
        { q: 'Technology studying the relationship of people, livestock and desertification has not yet been invented.', a: 'FALSE', ev: 'Satellites have been utilised to investigate the influence that people and livestock have on our planet Earth',
          en: 'Paragraph H: satellites are already "utilised to investigate the influence that people and livestock have on our planet Earth".' }
      ] }
  ]
};
