/* What Do Babies Know? — Reading Passage 3, Questions 27–40 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'what-do-babies-know',
  title: 'What Do Babies Know?',
  passageLabel: 'Passage 3',
  cardTypes: ['True False Not Given', 'Sentence Endings', 'Multiple Choice'],
  images: ['/assets/img/reading-part/what-do-babies-know.jpg'],
  passage: `
As Daniel Haworth is settled into a high chair and wheeled behind a black screen, a sudden look of worry furrows his 9-month-old brow. His dark blue eyes dart left and right in search of the familiar reassurance of his mother's face. She calls his name and makes soothing noises, but Daniel senses something unusual is happening. He sucks his fingers for comfort, but, finding no solace, his mouth crumples, his body stiffens, and he lets rip an almighty shriek of distress. This is the usual expression when babies are left alone or abandoned. Mom picks him up, reassures him, and two minutes later, a chortling and alert Daniel returns to the darkened booth behind the screen and submits himself to baby lab, a unit set up in 2005 at the University of Manchester in northwest England to investigate how babies think.

Watching infants piece life together, seeing their senses, emotions and motor skills take shape, is a source of mystery and endless fascination – at least to parents and developmental psychologists. We can decode their signals of distress or read a million messages into their first smile. But how much do we really know about what's going on behind those wide, innocent eyes? How much of their understanding of and response to the world comes preloaded at birth? How much is built from scratch by experience? Such are the questions being explored at baby lab. Though the facility is just 18 months old and has tested only 100 infants, it's already challenging current thinking on what babies know and how they come to know it.

Daniel is now engrossed in watching video clips of a red toy train on a circular track. The train disappears into a tunnel and emerges on the other side. A hidden device above the screen is tracking Daniel's eyes as they follow the train and measuring the diameter of his pupils 50 times a second. As the child gets bored – or "habituated", as psychologists call the process – his attention level steadily drops. But it picks up a little whenever some novelty is introduced. The train might be green, or it might be blue. And sometimes an impossible thing happens – the train goes into the tunnel one color and comes out another.

Variations of experiments like this one, examining infant attention, have been a standard tool of developmental psychology ever since the Swiss pioneer of the field, Jean Piaget, started experimenting on his children in the 1920s. Piaget's work led him to conclude that infants younger than 9 months have no innate knowledge of how the world works or any sense of "object permanence" (that people and things still exist even when they're not seen). Instead, babies must gradually construct this knowledge from experience. Piaget's "constructivist" theories were massively influential on postwar educators and psychologists, but over the past 20 years or so they have been largely set aside by a new generation of "nativist" psychologists and cognitive scientists whose more sophisticated experiments led them to theorise that infants arrive already equipped with some knowledge of the physical world and even rudimentary programming for math and language. Baby lab director Sylvain Sirois has been putting these smart-baby theories through a rigorous set of tests. His conclusions so far tend to be more Piagetian: "Babies," he says, "know nothing."

What Sirois and his postgraduate assistant Iain Jackson are challenging is the interpretation of a variety of classic experiments begun in the mid-1980s in which babies were shown physical events that appeared to violate such basic concepts as gravity, solidity and contiguity. In one such experiment, by University of Illinois psychologist Renee Baillargeon, a hinged wooden panel appeared to pass right through a box. Baillargeon and M.I.T.'s Elizabeth Spelke found that babies as young as 3 1/2 months would reliably look longer at the impossible event than at the normal one. Their conclusion: babies have enough built-in knowledge to recognise that something is wrong.

Sirois does not take issue with the way these experiments were conducted. "The methods are correct and replicable," he says, "it's the interpretation that's the problem." In a critical review to be published in the forthcoming issue of the European Journal of Developmental Psychology, he and Jackson pour cold water over recent experiments that claim to have observed innate or precocious social cognition skills in infants. His own experiments indicate that a baby's fascination with physically impossible events merely reflects a response to stimuli that are novel. Data from the eye tracker and the measurement of the pupils (which widen in response to arousal or interest) show that impossible events involving familiar objects are no more interesting than possible events involving novel objects. In other words, when Daniel had seen the red train come out of the tunnel green a few times, he gets as bored as when it stays the same color. The mistake of previous research, says Sirois, has been to leap to the conclusion that infants can understand the concept of impossibility from the mere fact that they are able to perceive some novelty in it. "The real explanation is boring," he says.

So how do babies bridge the gap between knowing squat and drawing triangles – a task Daniel's sister Lois, 2 1/2, is happily tackling as she waits for her brother? "Babies have to learn everything, but as Piaget was saying, they start with a few primitive reflexes that get things going," said Sirois. For example, hardwired in the brain is an instinct that draws a baby's eyes to a human face. From brain imaging studies we also know that the brain has some sort of visual buffer that continues to represent objects after they have been removed – a lingering perception rather than conceptual understanding. So when babies encounter novel or unexpected events, Sirois explains, "there's a mismatch between the buffer and the information they're getting at that moment. And what you do when you've got a mismatch is you try to clear the buffer. And that takes attention." So learning, says Sirois, is essentially the laborious business of resolving mismatches. "The thing is, you can do a lot of it with this wet sticky thing called a brain. It's a fantastic, statistical-learning machine." Daniel, exams ended, picks up a plastic tiger and, chewing thoughtfully upon its head, smiles as if to agree.
`,
  groups: [
    { type: 'tfng',
      group: 'Do the following statements agree with the information given in Reading Passage 3? In boxes 27–32 on your answer sheet, write',
      items: [
        { q: 'A baby\'s behaviour after being left alone is not surprising.', a: 'TRUE',
          ev: 'This is the usual expression when babies are left alone or abandoned',
          en: 'Daniel\'s shriek of distress is described as "the usual expression when babies are left alone or abandoned".' },
        { q: 'Parents are over-estimating what babies know.', a: 'NOT GIVEN',
          en: 'Parents "read a million messages into their first smile", but the passage does not say they over-estimate babies\' knowledge.' },
        { q: 'Only 100 experiments have been done, but they can prove the theories about what babies know.', a: 'FALSE',
          ev: 'has tested only 100 infants, it\'s already challenging current thinking',
          en: 'The lab "has tested only 100 infants" and is "challenging current thinking" – it questions the theories rather than proving them.' },
        { q: 'Piaget\'s theory was rejected by parents in the 1920s.', a: 'NOT GIVEN',
          en: 'Piaget started experimenting in the 1920s and his theories were later "set aside" by nativist psychologists; nothing is said about parents rejecting them.' },
        { q: 'Sylvain Sirois\'s conclusion on infants\' cognition is similar to Piaget\'s.', a: 'TRUE',
          ev: 'His conclusions so far tend to be more Piagetian',
          en: '"His conclusions so far tend to be more Piagetian: \'Babies,\' he says, \'know nothing.\'"' },
        { q: 'Sylvain Sirois found serious flaws in the experimental designs by Baillargeon and Elizabeth Spelke.', a: 'FALSE',
          ev: 'Sirois does not take issue with the way these experiments were conducted',
          en: '"Sirois does not take issue with the way these experiments were conducted. \'The methods are correct and replicable\'" – only the interpretation is the problem.' }
      ] },
    { type: 'matching',
      group: 'Complete each sentence with the correct ending, A–E, below. Write the correct letter, A–E, in boxes 33–37 on your answer sheet.',
      options: ['A. before they are born.', 'B. before they learn from experience.', 'C. when they have seen the same thing for a while.', 'D. when facing possible and impossible events.', 'E. when the previous things appear again in their lives.'],
      items: [
        { q: 'Jean Piaget thinks infants younger than 9 months won\'t know that something still exists', a: 'B',
          ev: 'infants younger than 9 months have no innate knowledge of how the world works or any sense of "object permanence"',
          en: 'Infants under 9 months have no sense of "object permanence"; "babies must gradually construct this knowledge from experience".' },
        { q: 'Jean Piaget thinks babies only get the knowledge', a: 'E',
          ev: 'babies must gradually construct this knowledge from experience',
          en: 'Knowledge is built "from experience" – babies learn that things still exist as they meet them again and again.' },
        { q: 'Some cognitive scientists think babies have the mechanism to learn a language', a: 'A',
          ev: 'infants arrive already equipped with some knowledge of the physical world and even rudimentary programming for math and language',
          en: 'Nativists think "infants arrive already equipped with ... rudimentary programming for math and language" – it is there before birth.' },
        { q: 'Sylvain Sirois thinks that babies show a response to stimuli that are novel', a: 'D',
          ev: "a baby's fascination with physically impossible events merely reflects a response to stimuli that are novel",
          en: 'Impossible events with familiar objects "are no more interesting than possible events involving novel objects" – babies respond to novelty in both.' },
        { q: 'Sylvain Sirois thinks babies\' attention level will drop', a: 'C',
          ev: 'he gets as bored as when it stays the same color',
          en: 'After seeing the train change colour "a few times, he gets as bored as when it stays the same color" – attention drops as the child gets "habituated".' }
      ] },
    { type: 'mcq',
      group: 'Choose the correct letter, A, B, C or D. Write the correct letter in boxes 38–40 on your answer sheet.',
      items: [
        { q: 'What can we learn about Daniel in the third paragraph?', a: 'B',
          opts: ['A. Daniel\'s attention level rose when he saw a blue train.', 'B. The child\'s attention fell when he was accustomed to the changes.', 'C. The child\'s brain activity was monitored by special equipment.', 'D. The size of the train changed when it came out of the tunnel.'],
          ev: 'As the child gets bored – or "habituated", as psychologists call the process – his attention level steadily drops',
          en: '"As the child gets bored – or \'habituated\' ... his attention level steadily drops." The device tracks his eyes and pupils, not brain activity (C).' },
        { q: 'What does the writer tell us in the fourth paragraph?', a: 'A',
          opts: ['A. The theories about what babies know have changed over time.', 'B. Why the experiments that had been done before were rejected.', 'C. Infants have the innate knowledge to understand the external environment.', 'D. Piaget\'s "constructivist" theories were massively influential on parents.'],
          ev: 'they have been largely set aside by a new generation of "nativist" psychologists',
          en: 'Piaget\'s theories were influential, then "set aside by a new generation of \'nativist\' psychologists", and now Sirois tests the nativist ideas – the theories changed over time. D is wrong: they influenced "educators and psychologists".' },
        { q: 'What can we learn from the argument about the experiment in the sixth paragraph?', a: 'D',
          opts: ['A. Infants are attracted by various colours of the trains all the time.', 'B. Sylvain Sirois criticises the misleading approaches of current experiments.', 'C. Sylvain Sirois indicates that only impossible events make children interested.', 'D. Sylvain Sirois suggests that novel things attract babies\' attention.'],
          ev: "a baby's fascination with physically impossible events merely reflects a response to stimuli that are novel",
          en: 'Sirois says babies\' fascination "merely reflects a response to stimuli that are novel". B is wrong: "The methods are correct and replicable".' }
      ] }
  ]
};
