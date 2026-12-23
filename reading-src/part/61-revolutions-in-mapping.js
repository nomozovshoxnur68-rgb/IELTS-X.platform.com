/* Revolutions in Mapping — Reading Passage 2, Questions 14–26 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'revolutions-in-mapping',
  title: 'Revolutions in Mapping',
  passageLabel: 'Passage 2',
  cardTypes: ['Multiple Choice', 'Matching Features', 'Summary Completion'],
  images: ['/assets/img/reading-part/revolutions-in-mapping.jpg'],
  passage: `
A Today, the mapmaker's vision is no longer confined to what the human eye can see. The perspective of mapmaking has shifted from the crow's nest of the sailing vessel, mountain top and airplane to new orbital heights. Radar, which bounces microwave radio signals off a given surface to create images of its contours and textures, can penetrate jungle foliage and has produced the first maps of the mountains of the planet Venus. And a combination of sonar and radar produces charts of the seafloor, putting much of Earth on the map for the first time. 'Suddenly it's a whole different world for us,' says Joel Morrison, chief of geography at the U.S. Bureau of the Census. 'Our future as mapmakers – even ten years from now – is uncertain.'

B The world's largest collection of maps resides in the basement of the Library of Congress in Washington, D.C. The collection, consisting of up to 4.6 million map sheets and 63,000 atlases, includes magnificent bound collections of elaborate maps – the pride of the golden age of Dutch cartography. In the reading room scholars, wearing thin cotton gloves to protect the fragile sheets, examine ancient maps with magnifying glasses. Across the room people sit at their computer screens, studying the latest maps. With their prodigious memories, computers are able to store data about people, places and environments – the stuff of maps – and almost instantly information is displayed on the screen in the desired geographic context, and at the click of a button, a print-out of the map appears.

C Measuring the spherical Earth ranks as the first major milestone in scientific cartography. This was first achieved by the Greek astronomer Eratosthenes, a scholar at the famous Alexandrian Library in Egypt in the third century BC. He calculated the Earth's circumference as 25,200 miles, which was remarkably accurate. The longitudinal circumference is known today to be 24,860 miles.

D Building on the ideas of his predecessors, the astronomer and geographer Ptolemy, working in the second century AD, spelled out a system for organising maps according to grids of latitude and longitude. Today, parallels of latitude are often spaced at intervals of 10 to 20 degrees and meridians at 15 degrees, and this is the basis for the width of modern time zones. Another legacy of Ptolemy's is his advice to cartographers to create maps to scale. Distance on today's maps is expressed as a fraction or ratio of the real distance. But mapmakers in Ptolemy's time lacked the geographic knowledge to live up to Ptolemy's scientific principles. Even now, when surveyors achieve accuracies down to inches and satellites can plot potential missile targets within feet, maps are not true pictures of reality.

E However, just as the compass improved navigation and created demand for useful charts, so the invention of the printing press in the 15th century put maps in the hands of more people, and took their production away from monks, who had tended to illustrate theology rather than geography. Ocean-going ships launched an age of discovery, enlarging both what could and needed to be mapped, and awakened an intellectual spirit and desire for knowledge of the world.

F Inspired by the rediscovered Ptolemy, whose writing had been preserved by Arabs after the sacking of the Alexandrian Library in AD 931, mapmakers in the 15th century gradually replaced theology with knowledge of faraway places, as reported by travelling merchants like Marco Polo.

G Gerhardus Mercator, the foremost mapmaker of the 16th century, developed a technique of arranging meridians and parallels in such a way that navigators could draw straight lines between two points and steer a constant compass course between them. This distortion formula, introduced on his world map of 1569, created the 'Greenland problem'. Even on some standard maps to this day, Greenland looks as large as South America – one of the many problems when one tries to portray a round world on a flat sheet of paper. But the Mercator projection was so practical that it is still popular with sailors.

H Scientific mapping of the land came into its own with the achievements of the Cassini family – father, son, grandson and great-grandson. In the late 17th century, the Italian-born founder, Jean-Dominique, invented a complex method of determining longitude based on observations of Jupiter's moons. Using this technique, surveyors were able to produce an accurate map of France. The family continued to map the French countryside and his great-grandson finally published their famous Cassini map in 1793 during the French Revolution. While it may have lacked the artistic appeal of earlier maps, it was the model of a social and geographic map showing roads, rivers, canals, towns, abbeys, vineyards, lakes and even windmills. With this achievement, France became the first country to be completely mapped by scientific methods.

I Mapmaking has come a long way since those days. Today's surveyors rarely go into the field without being linked to navigation satellites. Their handheld receivers are the most familiar of the new mapping technologies, and the satellite system, developed and still operated by the US Defense Department, is increasingly used by surveyors. Even ordinary hikers, sailors and explorers can tap into it for data telling them where they are. Simplified civilian versions of the receivers are available for a few hundred dollars. They are also the heart of electronic map displays available in some cars. Cartography is pressing on to cosmic frontiers, but its objective is, and always has been, to communicate a sense of 'here' in relation to 'there', however far away 'there' may be.
`,
  groups: [
    { type: 'mcq',
      group: 'Choose the correct letter, A, B, C or D. Write the correct letter in boxes 14–18 on your answer sheet.',
      items: [
        { q: 'According to the first paragraph, mapmakers in the 21st century', a: 'A', opts: ['A. combine techniques to chart unknown territory.', 'B. still rely on being able to see what they map.', 'C. are now able to visit the darkest jungle.', 'D. need input from experts in other fields.'],
          ev: 'a combination of sonar and radar produces charts of the seafloor, putting much of Earth on the map for the first time', en: 'Paragraph A: "a combination of sonar and radar produces charts of the seafloor, putting much of Earth on the map for the first time". B is wrong: the vision "is no longer confined to what the human eye can see".' },
        { q: 'The Library of Congress offers an opportunity to', a: 'D', opts: ['A. borrow from their collection of Dutch maps.', 'B. learn how to restore ancient and fragile maps.', 'C. enjoy the atmosphere of the reading room.', 'D. create individual computer maps to order.'],
          ev: 'information is displayed on the screen in the desired geographic context', en: 'Paragraph B: the computers show data "in the desired geographic context", and at the click of a button "a print-out of the map appears".' },
        { q: 'Ptolemy alerted his contemporaries to the importance of', a: 'B', opts: ['A. measuring the circumference of the world.', 'B. organising maps to reflect accurate ratios of distance.', 'C. working out the distance between parallels of latitude.', 'D. accuracy and precision in mapping.'],
          ev: 'his advice to cartographers to create maps to scale', en: 'Paragraph D: his "advice to cartographers to create maps to scale", where distance is "a fraction or ratio of the real distance".' },
        { q: 'The invention of the printing press', a: 'C', opts: ['A. revitalised interest in scientific knowledge.', 'B. enabled maps to be produced more cheaply.', 'C. changed the approach to mapmaking.', 'D. ensured that the work of Ptolemy was continued.'],
          ev: 'took their production away from monks, who had tended to illustrate theology rather than geography', en: 'Paragraph E: printing took map production "away from monks, who had tended to illustrate theology rather than geography" – the approach changed. Cost (B) is not mentioned.' },
        { q: 'The writer concludes by stating that', a: 'C', opts: ['A. mapmaking has become too specialised.', 'B. cartographers work in very harsh conditions.', 'C. the fundamental aims of mapmaking remain unchanged.', 'D. the possibilities of satellite mapping are infinite.'],
          ev: "its objective is, and always has been, to communicate a sense of 'here' in relation to 'there'", en: 'Paragraph I: "its objective is, and always has been, to communicate a sense of \'here\' in relation to \'there\'".' }
      ] },
    { type: 'matching', title: 'List of Mapmakers',
      group: 'Look at the following list of achievements and the list of mapmakers below. Match each achievement with the correct mapmaker, A, B, C or D. Write the correct letter in boxes 19–21 on your answer sheet.',
      options: ['A. Mercator', 'B. Ptolemy', 'C. Cassini family', 'D. Eratosthenes'],
      items: [
        { q: 'came very close to accurately measuring the distance round the Earth', a: 'D', ev: "He calculated the Earth's circumference as 25,200 miles, which was remarkably accurate",
          en: 'Paragraph C: Eratosthenes "calculated the Earth\'s circumference as 25,200 miles, which was remarkably accurate".' },
        { q: 'produced maps showing man-made landmarks', a: 'C', ev: 'showing roads, rivers, canals, towns, abbeys, vineyards, lakes and even windmills',
          en: 'Paragraph H: the Cassini map showed "roads, rivers, canals, towns, abbeys, vineyards, lakes and even windmills".' },
        { q: 'laid the foundation for our modern time zones', a: 'B', ev: 'this is the basis for the width of modern time zones',
          en: 'Paragraph D: Ptolemy\'s grids of latitude and longitude are "the basis for the width of modern time zones".' }
      ] },
    { type: 'completion', title: 'Summary',
      group: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 22–26 on your answer sheet.',
      items: [
        { q: 'Ancient maps allow us to see how we have come to make sense of the world. They also reflect the attitudes and knowledge of the day. The first great step in mapmaking took place in ____ in the 3rd century BC.', a: 'Egypt', ev: 'a scholar at the famous Alexandrian Library in Egypt in the third century BC',
          en: 'Paragraph C: "the first major milestone" was achieved by Eratosthenes "at the famous Alexandrian Library in Egypt in the third century BC".' },
        { q: 'Work continued in this tradition until the 2nd century AD but was then abandoned for over a thousand years, during which time maps were the responsibility of ____ rather than scientists.', a: 'monks', ev: 'took their production away from monks',
          en: 'Paragraph E: the printing press "took their production away from monks", so before that monks made the maps.' },
        { q: 'Fortunately, however, the writings of ____ had been kept, and interest in scientific mapmaking was revived as scholars sought to produce maps, inspired by the accounts of travellers.', a: 'Ptolemy', ev: 'the rediscovered Ptolemy, whose writing had been preserved by Arabs',
          en: 'Paragraph F: "the rediscovered Ptolemy, whose writing had been preserved by Arabs" – "preserved" = "kept".' },
        { q: 'These days, ____ are vital to the creation of maps and radar has allowed cartographers to map areas beyond our immediate world.', a: 'satellites|navigation satellites', ev: "Today's surveyors rarely go into the field without being linked to navigation satellites",
          en: 'Paragraph I: "Today\'s surveyors rarely go into the field without being linked to navigation satellites."' },
        { q: 'In addition, this high-tech equipment is not only used to map faraway places, but cheaper versions have also been developed for use in ____ .', a: 'cars|some cars', ev: 'electronic map displays available in some cars',
          en: 'Paragraph I: "Simplified civilian versions" are "the heart of electronic map displays available in some cars".' }
      ] }
  ]
};
