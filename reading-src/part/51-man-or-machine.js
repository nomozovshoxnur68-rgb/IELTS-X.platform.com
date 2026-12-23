/* Man or Machine — Reading Passage 1, Questions 1–13 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'man-or-machine',
  title: 'Man or Machine',
  passageLabel: 'Passage 1',
  cardTypes: ['Matching Information', 'Summary Completion'],
  images: ['/assets/img/reading-part/man-or-machine.jpg'],
  passage: `
A During July 2003, the Museum of Science in Cambridge, Massachusetts exhibited what Honda calls 'the world's most advanced humanoid robot', ASIMO (the Advanced Step in Innovative Mobility). Honda's brainchild is on tour in North America and delighting audiences wherever it goes. After 17 years in the making, ASIMO stands at four feet tall, weighs around 115 pounds and looks like a child in an astronaut's suit. Though it is difficult to see ASIMO's face at a distance, on closer inspection it has a smile and two large 'eyes' that conceal cameras. The robot cannot work autonomously – its actions are 'remote controlled' by scientists through the computer in its backpack. Yet watching ASIMO perform at a show in Massachusetts it seemed uncannily human. The audience cheered as ASIMO walked forwards and backwards, side to side and up and downstairs. After the show, a number of people told me that they would like robots to play more of a role in daily life – one even said that the robot would be like 'another person'.

B While the Japanese have made huge strides in solving some of the engineering problems of human kinetics and bipedal movements, for the past 10 years scientists at MIT's former Artificial Intelligence (AI) lab (recently renamed the Computer Science and Artificial Intelligence Laboratory, CSAIL) have been making robots that can behave like humans and interact with humans. One of MIT's robots, Kismet, is an anthropomorphic head and has two eyes (complete with eyelids), ears, a mouth, and eyebrows. It has several facial expressions, including happy, sad, frightened and disgusted. Human interlocutors are able to read some of the robot's facial expressions, and often change their behavior towards the machine as a result – for example, playing with it when it appears 'sad'. Kismet is now in MIT's museum, but the ideas developed here continue to be explored in new robots.

C Cog (short for Cognition) is another pioneering project from MIT's former AI lab. Cog has a head, eyes, two arms, hands and a torso – and its proportions were originally measured from the body of a researcher in the lab. The work on Cog has been used to test theories of embodiment and developmental robotics, particularly getting a robot to develop intelligence by responding to its environment via sensors, and to learn through these types of interactions.

D MIT is getting furthest down the road to creating human-like and interactive robots. Some scientists argue that ASIMO is a great engineering feat but not an intelligent machine – because it is unable to interact autonomously with unpredictabilities in its environment in meaningful ways, and learn from experience. Robots like Cog and Kismet and new robots at MIT's CSAIL and media lab, however, are beginning to do this.

E These are exciting developments. Creating a machine that can walk, make gestures and learn from its environment is an amazing achievement. And watch this space: these achievements are likely rapidly to be improved upon. Humanoid robots could have a plethora of uses in society, helping to free people from everyday tasks. In Japan, for example, there is an aim to create robots that can do the tasks similar to an average human, and also act in more sophisticated situations as firefighters, astronauts or medical assistants to the elderly in the workplace and in homes – partly in order to counterbalance the effects of an ageing population.

F Such robots say much about the way in which we view humanity, and they bring out the best and worst of us. On one hand, these developments express human creativity – our ability to invent, experiment, and to extend our control over the world. On the other hand, the aim to create a robot like a human being is spurred on by dehumanized ideas – by the sense that human companionship can be substituted by machines; that humans lose their humanity when they interact with technology; or that we are little more than surface and ritual behaviors, that can be simulated with metal and electrical circuits.
`,
  groups: [
    { type: 'matching',
      group: 'Reading Passage 1 has six paragraphs, A–F. Which paragraph contains the following information? Write the correct letter, A–F, in boxes 1–6 on your answer sheet. NB You may use any letter more than once.',
      options: ['A', 'B', 'C', 'D', 'E', 'F'],
      items: [
        { q: 'different ways of using robots', a: 'E', ev: 'Humanoid robots could have a plethora of uses in society',
          en: 'Paragraph E lists uses: "helping to free people from everyday tasks", and working as "firefighters, astronauts or medical assistants to the elderly".' },
        { q: 'a robot whose body has the same proportion as that of an adult', a: 'C', ev: 'its proportions were originally measured from the body of a researcher in the lab',
          en: 'Paragraph C: Cog\'s proportions "were originally measured from the body of a researcher in the lab", that is, an adult.' },
        { q: 'the fact that humans can be copied and replaced by robots', a: 'F', ev: 'human companionship can be substituted by machines',
          en: 'Paragraph F: "human companionship can be substituted by machines" and our behaviours "can be simulated with metal and electrical circuits".' },
        { q: 'a comparison between ASIMO from Honda and other robots', a: 'D', ev: ['ASIMO is a great engineering feat but not an intelligent machine', 'Robots like Cog and Kismet and new robots at MIT\'s CSAIL and media lab, however, are beginning to do this'],
          en: 'Paragraph D compares them: ASIMO cannot "interact autonomously" or "learn from experience", while "robots like Cog and Kismet … however, are beginning to do this". Paragraph A describes only ASIMO.' },
        { q: 'the pros and cons of creating robots', a: 'F', ev: 'they bring out the best and worst of us',
          en: 'Paragraph F: robots "bring out the best and worst of us" – "On one hand" they show human creativity, "On the other hand" the aim is "spurred on by dehumanized ideas".' },
        { q: 'a robot that has eyebrows', a: 'B', ev: 'has two eyes (complete with eyelids), ears, a mouth, and eyebrows',
          en: 'Paragraph B: Kismet "has two eyes (complete with eyelids), ears, a mouth, and eyebrows".' }
      ] },
    { type: 'completion', title: 'Humanoid robots',
      group: 'Complete the following summary of the paragraphs of Reading Passage 1, using NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 7–13 on your answer sheet.',
      items: [
        { q: 'In 2003, Massachusetts displayed a robot named ASIMO which was invented by Honda, after a period of ____ in the making.', a: '17 years|seventeen years', ev: 'After 17 years in the making',
          en: 'Paragraph A: "After 17 years in the making, ASIMO stands at four feet tall".' },
        { q: 'The operating information is stored in the computer in its ____ so that scientists can control ASIMO\'s movement.', a: 'backpack', ev: "its actions are 'remote controlled' by scientists through the computer in its backpack",
          en: 'Paragraph A: the robot is "\'remote controlled\' by scientists through the computer in its backpack".' },
        { q: 'While Japan is making great progress, MIT is developing robots that are human-like and can ____ humans.', a: 'interact with', ev: 'making robots that can behave like humans and interact with humans',
          en: 'Paragraph B: MIT scientists "have been making robots that can behave like humans and interact with humans".' },
        { q: 'What is special about Kismet is that it has different ____ which can be read by human interlocutors.', a: 'facial expressions', ev: "Human interlocutors are able to read some of the robot's facial expressions",
          en: 'Paragraph B: "Human interlocutors are able to read some of the robot\'s facial expressions".' },
        { q: '____ is another robot from MIT, whose body\'s proportion is the same as an adult.', a: 'Cog|Cognition', ev: "Cog (short for Cognition) is another pioneering project from MIT's former AI lab",
          en: 'Paragraph C: "Cog (short for Cognition) is another pioneering project from MIT\'s former AI lab".' },
        { q: 'By responding to the surroundings through ____ ,', a: 'sensors', ev: 'responding to its environment via sensors',
          en: 'Paragraph C: "responding to its environment via sensors" – "via" = "through", "environment" = "surroundings".' },
        { q: 'it could develop its ____ .', a: 'intelligence', ev: 'getting a robot to develop intelligence by responding to its environment',
          en: 'Paragraph C: "getting a robot to develop intelligence by responding to its environment".' }
      ] }
  ]
};
