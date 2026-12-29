/* The Rainmaker — Reading Passage 3, Questions 27–40 (from the IELTS Reading 2024 recent-exams PDF, version 2 "The Rainmaker Design").
   The diagram answers follow the picture: 35 points at the condenser, 36 at the drops of water. Format: reading-src/part/index.js */
module.exports = {
  key: 'the-rainmaker',
  title: 'The Rainmaker',
  passageLabel: 'Passage 3',
  cardTypes: ['Yes No Not Given', 'Diagram Labelling', 'Summary Completion'],
  cover: '/assets/img/reading-part/seawater-greenhouse-diagram.svg',
  passage: `
A Sometimes ideas just pop up out of the blue. Or in Charlie Paton's case, out of the rain. 'I was in a bus in Morocco traveling through the desert,' he remembers. 'It had been raining and the bus was full of hot, wet people. The windows steamed up and I went to sleep with a towel against the glass. When I woke, the thing was soaking wet. I had to wring it out. And it set me thinking. Why was it so wet?'

B The answer, of course, was condensation. Back home in London, a physicist friend, Philip Davies, explained that the glass, chilled by the rain outside, had cooled the hot humid air inside the bus below its dew point, causing droplets of water to form on the inside of the window. Intrigued, Paton – a lighting engineer by profession – started rigging up his own equipment. 'I made my own solar stills. It occurred to me that you might be able to produce water in this way in the desert, simply by cooling the air. I wondered whether you could make enough to irrigate fields and grow crops.'

C Today, a decade on, his dream has taken shape as a giant greenhouse on a desert island off Abu Dhabi in the Persian Gulf – the first commercially viable version of his 'seawater greenhouse'. Local scientists, working with Paton, are watering the desert and growing vegetables in what is basically a giant dew-making machine that produces fresh water and cool air from sun and seawater. In awarding Paton first prize in a design competition two years ago, Marco Goldschmied, president of the Royal Institute of British Architects, called it 'a truly original idea which has the potential to impact on the lives of millions of people living in coastal water-starved areas around the world'.

D The seawater greenhouse as developed by Paton has three main parts. They both air-condition the greenhouse and provide water for irrigation. The front of the greenhouse faces into the prevailing wind so that hot dry air blows in through a front wall. The wall is made of perforated cardboard kept moist by a constant trickle of seawater pumped up from the ocean. The purpose is to cool and moisten the incoming desert air. The cool moist air allows the plants to grow faster. And, crucially, because much less water evaporates from the leaves, the plants need much less moisture to grow than if they were being irrigated in the hot dry desert air outside the greenhouse.

E The air-conditioning of the interior of the greenhouse is completed by the second feature: the roof. It has two layers: an outer layer of clear polyethylene and an inner coated layer that reflects infrared radiation. This combination ensures that visible light can stream through to the plants, maximizing the rate of plant growth through photosynthesis, but at the same time heat from the infrared radiation is trapped in the space between the layers, and kept away from the plants. This helps keep the air around the plants cool.

F At the back of the greenhouse sits the third element. This is the main water production unit. Here, the air hits a second moist cardboard wall that increases its humidity as it reaches the condenser, which finally collects from the hot humid air the moisture for irrigating the plants. The condenser is a metal surface kept cool by still more seawater. It is the equivalent of the window on Paton's Moroccan bus. Drops of pure distilled water form on the condenser and flow into a tank for irrigating the crops.

G The Abu Dhabi greenhouse more or less runs itself. Sensors switch everything on when the sun rises and alter flows of air and seawater through the day in response to changes in temperature, humidity, and sunlight. On windless days, fans ensure a constant flow of air through the greenhouse. 'Once it is tuned to the local environment, you don't need anyone there for it to work,' says Paton. 'We can run the entire operation off one 13-amp plug, and in the future we could make it entirely independent of the grid, powered from a few solar panels.'

H Critics point out that construction costs of around $4 a square foot are quite high. By illustration, however, Paton presents that it can cool as efficiently as a 500-kilowatt air conditioner while using less than 3 kilowatts of electricity. Thus the plants need only an eighth of the volume of water used by those grown conventionally. And so the effective cost of the desalinated water in the greenhouse is only a quarter that of water from a standard desalinator, which is good economics. Besides, it really suggests an environmentally-friendly way of providing air conditioning on a scale large enough to cool large greenhouses where crops can be grown despite the high outside temperatures.
`,
  groups: [
    { type: 'ynng',
      group: 'Do the following statements agree with the claims of the writer in Reading Passage 3? In boxes 27–31 on your answer sheet, write',
      items: [
        { q: 'The idea just came to Charlie Paton by accident.', a: 'YES',
          ev: "Sometimes ideas just pop up out of the blue. Or in Charlie Paton's case, out of the rain",
          en: 'Paragraph A: ideas "pop up out of the blue" – Paton got his idea by chance from a wet towel on a bus.' },
        { q: 'The bus was well ventilated.', a: 'NO',
          ev: 'The windows steamed up',
          en: 'The bus "was full of hot, wet people" and "the windows steamed up" – the air was not being changed, so it was not well ventilated.' },
        { q: 'After waking up, Paton found his towel was wet.', a: 'YES',
          ev: 'When I woke, the thing was soaking wet',
          en: '"When I woke, the thing was soaking wet. I had to wring it out."' },
        { q: 'The fan in the bus did not work well.', a: 'NOT GIVEN',
          en: 'No fan in the bus is mentioned (the fans in the passage belong to the greenhouse).' },
        { q: 'Paton immediately operated his own business in the Persian Gulf after talking with Philip Davies.', a: 'NO',
          ev: 'Today, a decade on, his dream has taken shape as a giant greenhouse',
          en: 'After talking to Davies he first made his own solar stills; the greenhouse in the Persian Gulf came "a decade on" – not immediately.' }
      ] },
    { type: 'diagram', title: '',
      diagram: { img: '/assets/img/reading-part/seawater-greenhouse-diagram.svg', alt: 'Cross-section of the seawater greenhouse', iw: 771, ih: 261, pad: [30, 2, 26, 2], labels: [
        { x: 2, y: 90, w: 24, t: '____', line: [7, 89.5, 8.4, 51.7] },
        { x: 2, y: 4, w: 42, t: 'the cardboard remains ____', line: [9, 14, 17.1, 48.2] },
        { x: 45, y: 4, w: 31, t: '____ gets caught', line: [50, 14, 53.4, 33.5] },
        { x: 79, y: 4, w: 20, t: '____', line: [83, 14, 74.5, 49.2] },
        { x: 58, y: 90, w: 24, t: '____', line: [65, 89.5, 76.3, 63.4] }
      ] },
      group: 'Label the diagram below. Choose NO MORE THAN THREE WORDS from the passage for each answer. Write your answers in boxes 32–36 on your answer sheet.',
      items: [
        { q: 'what blows in through the front wall: ____', a: 'hot dry air|hot, dry air|hot dry desert air',
          ev: 'hot dry air blows in through a front wall',
          en: 'Paragraph D: the greenhouse faces the wind "so that hot dry air blows in through a front wall".' },
        { q: 'the cardboard remains ____', a: 'moist',
          ev: 'perforated cardboard kept moist by a constant trickle of seawater',
          en: 'Paragraph D: the wall is "perforated cardboard kept moist by a constant trickle of seawater".' },
        { q: '____ gets caught (between the two layers of the roof)', a: 'heat|heat from the infrared radiation',
          ev: 'heat from the infrared radiation is trapped in the space between the layers',
          en: 'Paragraph E: "heat from the infrared radiation is trapped in the space between the layers" (trapped = caught).' },
        { q: 'the metal surface at the back, kept cool by seawater: ____', a: 'condenser|the condenser',
          ev: 'The condenser is a metal surface kept cool by still more seawater',
          en: 'Paragraph F: "The condenser is a metal surface kept cool by still more seawater" – the arrow points at it.' },
        { q: 'what forms on the condenser and flows down into the tank: ____', a: 'pure distilled water|distilled water',
          ev: 'Drops of pure distilled water form on the condenser and flow into a tank',
          en: 'Paragraph F: "Drops of pure distilled water form on the condenser and flow into a tank for irrigating the crops."' }
      ] },
    { type: 'completion', title: 'The Abu Dhabi greenhouse',
      group: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 37–40 on your answer sheet.',
      items: [
        { q: 'To some extent, the Abu Dhabi greenhouse functions automatically. When there is no wind, ____ help to keep the air flowing.', a: 'fans',
          ev: 'On windless days, fans ensure a constant flow of air through the greenhouse',
          en: 'Paragraph G: "On windless days, fans ensure a constant flow of air through the greenhouse."' },
        { q: 'In the future, there is a plan to power the greenhouse from ____.', a: 'solar panels|a few solar panels',
          ev: 'powered from a few solar panels',
          en: 'Paragraph G: "in the future we could make it entirely independent of the grid, powered from a few solar panels".' },
        { q: 'However, there are still some critics who argue that the ____ are not good economics.', a: 'construction costs',
          ev: 'Critics point out that construction costs of around $4 a square foot are quite high',
          en: 'Paragraph H: "Critics point out that construction costs of around $4 a square foot are quite high."' },
        { q: 'Paton argues against these critics and suggests that it is an ____ approach to providing air conditioning on a large scale.', a: 'environmentally-friendly|environmentally friendly',
          ev: 'an environmentally-friendly way of providing air conditioning on a scale large enough',
          en: 'Paragraph H: "it really suggests an environmentally-friendly way of providing air conditioning on a scale large enough to cool large greenhouses".' }
      ] }
  ]
};
