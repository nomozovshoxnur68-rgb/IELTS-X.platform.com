/* Elephant Communication — Reading Passage 3 (from the IELTS Reading 2024 recent-exams PDF). The PDF has 13 questions (28–40, no 27),
   so here they are Questions 27–39. Format: reading-src/part/index.js */
module.exports = {
  key: 'elephant-communication',
  title: 'Elephant Communication',
  passageLabel: 'Passage 3',
  cardTypes: ['Diagram Labelling', 'Summary Completion', 'Multiple Choice'],
  images: ['/assets/img/reading-part/elephant-communication.jpg'],
  passage: `
O'Connell-Rodwell, a postdoctoral fellow at Stanford University, has travelled to Namibia's first-ever wildlife reserve to explore the mystical and complicated realm of elephant communication. She, along with her colleagues, is part of a scientific revolution that started almost 20 years ago. This revolution has made a stunning revelation: elephants are capable of communicating with each other over long distances with low-frequency sounds, also known as infrasounds, which are too deep for humans to hear.

As might be expected, the ability of African elephants to detect seismic sound may have something to do with their ears. The hammer bone in an elephant's inner ear is proportionally huge for a mammal, but it is rather normal for animals that use vibrational signals. Thus, it may be a sign that suggests elephants can use seismic sounds to communicate.

Other aspects of elephant anatomy also support that ability. First, their massive bodies, which enable them to give out low-frequency sounds almost as powerful as the sound a jet makes during takeoff, serve as ideal frames for receiving ground vibrations and transmitting them to the inner ear. Second, the elephant's toe bones are set on a fatty pad, which might be of help when focusing vibrations from the ground into the bone. Finally, the elephant has an enormous brain that sits in the cranial cavity behind the eyes in line with the auditory canal. The front of the skull is riddled with sinus cavities, which might function as resonating chambers for ground vibrations.

It remains unclear how the elephants detect such vibrations, but O'Connell-Rodwell raises a point that the pachyderms are 'listening' with their trunks and feet instead of their ears. The elephant trunk may just be the most versatile appendage in nature. Its utilization encompasses drinking, bathing, smelling, feeding and scratching. Both trunk and feet contain two types of nerve endings that are sensitive to pressure – one detects infrasonic vibration, and another responds to vibrations higher in frequencies. As O'Connell-Rodwell sees it, this research has a boundless and unpredictable future. 'Our work is really at the interface of geophysics, neurophysiology and ecology,' she says. 'We're raising questions that have never even been considered before.'

It has been well-known to scientists that seismic communication is widely observed among small animals, such as spiders, scorpions, insects and quite a lot of vertebrate species like white-lipped frogs, blind mole rats, kangaroo rats and golden moles. Nevertheless, O'Connell-Rodwell first argued that a giant land animal is also sending and receiving seismic signals. 'I used to lay a male planthopper on a stem and replay the calling sound of a female, and then the male one would exhibit the same kind of behaviour that happens in elephants – he would freeze, then press down on his legs, move forward a little, then stay still again. I find it so fascinating, and it got me thinking that perhaps auditory communication is not the only thing that is going on.'

Scientists have confirmed that an elephant's capacity to communicate over long distance is essential for survival, especially in places like Etosha, where more than 2,400 savanna elephants range over a land bigger than New Jersey. It is already difficult for an elephant to find a mate in such a vast wild land, and the elephant reproductive biology only complicates it. Breeding herds also adopt low-frequency sounds to send alerts regarding predators. Even though grown-up elephants have no enemies other than human beings, baby elephants are vulnerable and are susceptible to attacks by lions and hyenas. At the sight of a predator, older ones in the herd will clump together to form protection before running away.

We now know that elephants can respond to warning calls in the air, but can they detect signals transmitted solely through the ground? To look into that matter, the research team designed an experiment in 2002, which used electronic devices that enabled them to give out signals through the ground at Mushara. 'The outcomes of our 2002 study revealed that elephants could indeed sense warning signals through the ground,' O'Connell-Rodwell observes.

Last year, an experiment was set up in the hope of solving that problem. It used three different recordings – the 1994 warning call from Mushara, an anti-predator call recorded by scientist Joyce Poole in Kenya and a made-up warble tone. 'The data I've observed to this point implies that the elephants were responding the way I always expected. However, the fascinating finding is that the anti-predator call from Kenya, which is unfamiliar to them, caused them to gather around, tense up and rumble aggressively as well – but they didn't always flee. I didn't expect the results to be that clear-cut.'
`,
  groups: [
    { type: 'diagram', title: '',
      diagram: { img: '/assets/img/reading-part/elephant-communication-diagram.webp', alt: 'An elephant with four labels', iw: 664, ih: 470, pad: [24, 42, 4, 34], labels: [
        { x: 33, y: 3, w: 36, t: '____ bones in inner ear', line: [42, 12, 36.4, 35.4] },
        { x: 76, y: 19, w: 23, t: 'an extremely large ____', line: [75.5, 24, 55.1, 36.4] },
        { x: 76, y: 66, w: 23, t: 'toe and fatty ____', line: [80, 75, 66.9, 90.2] },
        { x: 1, y: 12, w: 19, t: 'big-sized brain skull with many ____', line: [20, 26, 31.6, 36.4] }
      ] },
      group: 'Label the diagram below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 27–30 on your answer sheet.',
      items: [
        { q: '____ bones in the inner ear', a: 'hammer',
          ev: "The hammer bone in an elephant's inner ear is proportionally huge",
          en: '"The hammer bone in an elephant\'s inner ear is proportionally huge for a mammal".' },
        { q: 'an extremely large ____', a: 'body|massive body',
          ev: 'their massive bodies',
          en: '"Their massive bodies ... serve as ideal frames for receiving ground vibrations" (massive = extremely large).' },
        { q: 'toe and fatty ____', a: 'pad|pads|fatty pad',
          ev: "the elephant's toe bones are set on a fatty pad",
          en: '"The elephant\'s toe bones are set on a fatty pad".' },
        { q: 'big-sized brain skull with many ____', a: 'sinus cavities|sinus cavity',
          ev: 'The front of the skull is riddled with sinus cavities',
          en: 'The elephant "has an enormous brain" and "the front of the skull is riddled with sinus cavities".' }
      ] },
    { type: 'completion', title: 'How elephants sense vibrations',
      group: 'Complete the summary below. Choose NO MORE THAN THREE WORDS from the passage for each answer. Write your answers in boxes 31–37 on your answer sheet.',
      items: [
        { q: 'How elephants sense sound vibrations is still unknown, but O\'Connell-Rodwell proposes that elephants are \'listening\' with their ____', a: 'trunks and feet|trunk and feet',
          ev: "the pachyderms are 'listening' with their trunks and feet instead of their ears",
          en: 'She "raises a point that the pachyderms are \'listening\' with their trunks and feet instead of their ears".' },
        { q: 'through two kinds of nerve endings that respond to vibrations of both ____ frequency and slightly higher frequencies.', a: 'infrasonic|low',
          ev: 'one detects infrasonic vibration, and another responds to vibrations higher in frequencies',
          en: '"One detects infrasonic vibration, and another responds to vibrations higher in frequencies."' },
        { q: 'O\'Connell-Rodwell\'s work is at the combination of geophysics, neurophysiology and ____.', a: 'ecology',
          ev: 'geophysics, neurophysiology and ecology',
          en: '"Our work is really at the interface of geophysics, neurophysiology and ecology".' },
        { q: 'It was known that seismic communication existed widely among small animals, but O\'Connell-Rodwell was the first person to suggest that a large land animal would send and receive ____ too.', a: 'seismic signals',
          ev: 'a giant land animal is also sending and receiving seismic signals',
          en: '"O\'Connell-Rodwell first argued that a giant land animal is also sending and receiving seismic signals."' },
        { q: 'She noticed the freezing behaviour of a male planthopper, which might prove that there are ways of communicating besides ____.', a: 'auditory communication',
          ev: 'perhaps auditory communication is not the only thing that is going on',
          en: 'The planthopper "got me thinking that perhaps auditory communication is not the only thing that is going on".' },
        { q: 'An elephant\'s ability to communicate over long distances is essential, especially when elephants are finding a ____ or warning of predators.', a: 'mate',
          ev: 'It is already difficult for an elephant to find a mate in such a vast wild land',
          en: '"It is already difficult for an elephant to find a mate in such a vast wild land", and herds "send alerts regarding predators".' },
        { q: 'The results of the 2002 study showed that elephants could detect warning calls through the ____.', a: 'ground|the ground',
          ev: 'elephants could indeed sense warning signals through the ground',
          en: '"The outcomes of our 2002 study revealed that elephants could indeed sense warning signals through the ground."' }
      ] },
    { type: 'mcq',
      group: 'Choose the correct letter, A, B, C or D. Write the correct letter in boxes 38–39 on your answer sheet.',
      items: [
        { q: 'According to the passage, an elephant needs to communicate over long distances for its survival', a: 'A',
          opts: ['A. when a threatening predator appears.', 'B. when young elephants meet humans.', 'C. when older members of the herd want to flee from the group.', 'D. when a male elephant is in estrus.'],
          ev: 'Breeding herds also adopt low-frequency sounds to send alerts regarding predators',
          en: '"Breeding herds also adopt low-frequency sounds to send alerts regarding predators" – lions and hyenas attack baby elephants.' },
        { q: 'What is the author\'s attitude to the experiment using three different recordings in the last paragraph?', a: 'C',
          opts: ['A. The outcome is definitely beyond the original expectation.', 'B. The data cannot be obtained very clearly.', 'C. The result can be somewhat undecided or inaccurate.', 'D. The result can be unfamiliar to the public.'],
          ev: "but they didn't always flee. I didn't expect the results to be that clear-cut",
          en: 'The elephants responded to the unfamiliar Kenyan call too, "but they didn\'t always flee" – the results are mixed, not clear-cut, so they are still somewhat undecided.' }
      ] }
  ]
};
