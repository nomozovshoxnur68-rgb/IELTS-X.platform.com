/* Accidental Scientists — Reading Passage 3, Questions 27–40 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'accidental-scientists',
  title: 'Accidental Scientists',
  passageLabel: 'Passage 3',
  cardTypes: ['Matching Headings', 'Multiple Choice', 'Short Answer'],
  images: ['/assets/img/reading-part/accidental-scientists.jpg'],
  passage: `
A A paradox lies close to the heart of scientific discovery. If you know just what you are looking for, finding it can hardly count as a discovery, since it was fully anticipated. But if, on the other hand, you have no notion of what you are looking for, you cannot know when you have found it, and discovery, as such, is out of the question. In the philosophy of science, these extremes map onto the purest forms of deductivism and inductivism: in the former, the outcome is supposed to be logically contained in the premises you start with; in the latter, you are recommended to start with no expectations whatsoever and see what turns up.

B As in so many things, the ideal position is widely supposed to reside somewhere in between these two impossible-to-realise extremes. You want to have a good enough idea of what you are looking for to be surprised when you find something else of value, and you want to be ignorant enough of your end point that you can entertain alternative outcomes. Scientific discovery should, therefore, have an accidental aspect, but not too much of one. Serendipity is a word that expresses a position something like that. It's a fascinating word, and the late Robert King Merton – "the father of the sociology of science" – liked it well enough to compose its biography, assisted by the French cultural historian Elinor Barber.

C The word did not appear in the published literature until the early 19th century and did not become well enough known to use without explanation until sometime in the first third of the 20th century. Serendipity means a "happy accident" or "pleasant surprise", specifically, the accident of finding something good or useful without looking for it. The first noted use of "serendipity" in the English language was by Horace Walpole. He explained that it came from the fairy tale called The Three Princes of Serendip (the ancient name for Ceylon, or present-day Sri Lanka), whose heroes "were always making discoveries, by accidents and sagacity, of things which they were not in quest of".

D Antiquarians, following Walpole, found use for it, as they were always rummaging about for curiosities, and unexpected but pleasant surprises were not unknown to them. Some people just seemed to have a knack for that sort of thing, and serendipity was used to express that special capacity. The other community that came to dwell on serendipity to say something important about their practice was that of scientists, and here usages cut to the heart of the matter and were often vigorously contested. Many scientists, including the Harvard physiologist Walter Cannon and, later, the British immunologist Peter Medawar, liked to emphasise how much of scientific discovery was unplanned and even accidental. One of the examples is Hans Christian Oersted's discovery of electromagnetism when he unintentionally brought a current-carrying wire parallel to a magnetic needle. Rhetoric about the sufficiency of rational method was so much hot air. Indeed, as Medawar insisted, "There is no such thing as The Scientific Method," no way at all of systematising the process of discovery. Really important discoveries had a way of showing up when they had a mind to do so and not when you were looking for them. Maybe some scientists, like some book collectors, had a happy knack; maybe serendipity described the situation rather than a personal skill or capacity.

E Some scientists using the word meant to stress those accidents belonging to the situation; some treated serendipity as a personal capacity; many others exploited the ambiguity of the notion. Yet what Cannon and Medawar took as a benign nose-thumbing at Dreams of Method, other scientists found incendiary. To say that science had a significant serendipitous aspect was taken by some as dangerous denigration. If scientific discovery were really accidental, then what was the special basis of expert authority? In this connection, the aphorism of choice came from no less an authority on scientific discovery than Louis Pasteur: "Chance favors the prepared mind." Accidents may happen, and things may turn up unplanned and unforeseen, as one is looking for something else, but the ability to notice such events, to see their potential bearing and meaning, to exploit their occurrence and make constructive use of them – these are the results of systematic mental preparation. What seems like an accident is just another form of expertise. On closer inspection, it is insisted, accident dissolves into sagacity.

F The context in which scientific serendipity was most contested and had its greatest resonance was that connected with the idea of planned science. The serendipitists were not all inhabitants of academic ivory towers. As Merton and Barber note, two of the great early-20th-century American pioneers of industrial research – Willis Whitney and Irving Langmuir, both of General Electric – made much play of serendipity, in the course of arguing against overly rigid research planning. Langmuir thought that misconceptions about the certainty and rationality of the research process did much harm and that a mature acceptance of uncertainty was far more likely to result in productive research policies. For his own part, Langmuir said that satisfactory outcomes "occurred as though we were just drifting with the wind. These things came about by accident." If there is no very determinate relationship between cause and effect in research, he said, "then planning does not get us very far." So, from within the bowels of corporate capitalism came powerful arguments, by way of serendipity, for scientific spontaneity and autonomy. The notion that industry was invariably committed to the regimentation of scientific research just doesn't wash.

G For Merton himself – who one supposes must have been the senior author – serendipity represented the keystone in the arch of his social scientific work. In 1936, as a very young man, Merton wrote a seminal essay on "The Unanticipated Consequences of Purposive Social Action." It is, he argued, the nature of social action that what one intends is rarely what one gets: intending to provide resources for buttressing Christian religion, the natural philosophers of the Scientific Revolution laid the groundwork for secularism; people wanting to be alone with nature in Yosemite Valley wind up crowding one another. We just don't know enough – and we can never know enough – to ensure that the past is an adequate guide to the future: uncertainty about outcomes, even of our best-laid plans, is endemic. All social action, including that undertaken with the best evidence and formulated according to the most rational criteria, is uncertain in its consequences.
`,
  groups: [
    { type: 'matching', title: 'List of Headings',
      group: 'Choose the most suitable heading for paragraphs A and C–G from the list of headings below. Write the correct number, i–x, in boxes 27–32 on your answer sheet.',
      options: ['i. Examples of some scientific discoveries', 'ii. Horace Walpole\'s fairy tale', 'iii. Resolving the contradiction', 'iv. What is the Scientific Method?', 'v. The contradiction of views on scientific discovery', 'vi. Some misunderstandings of serendipity', 'vii. Opponents of authority', 'viii. Reality doesn\'t always match expectation', 'ix. How the word came into being', 'x. Illustration of serendipity in the business sector'],
      items: [
        { q: 'Paragraph A', a: 'v', ev: 'A paradox lies close to the heart of scientific discovery',
          en: 'Paragraph A sets out "a paradox": two opposite views – deductivism and inductivism – of how discovery happens.' },
        { q: 'Paragraph C', a: 'ix', ev: 'The first noted use of "serendipity" in the English language was by Horace Walpole',
          en: 'Paragraph C explains the origin of the word: first used by Horace Walpole, taken from the fairy tale The Three Princes of Serendip.' },
        { q: 'Paragraph D', a: 'i', ev: "One of the examples is Hans Christian Oersted's discovery of electromagnetism",
          en: 'Paragraph D gives examples of accidental discoveries, such as "Oersted\'s discovery of electromagnetism".' },
        { q: 'Paragraph E', a: 'vi', ev: 'many others exploited the ambiguity of the notion',
          en: 'Paragraph E: scientists used the word in different, ambiguous ways, and some took it as "dangerous denigration"; Pasteur says the accident is really "another form of expertise".' },
        { q: 'Paragraph F', a: 'x', ev: 'two of the great early-20th-century American pioneers of industrial research',
          en: 'Paragraph F: Whitney and Langmuir of General Electric used serendipity to argue against rigid planning – "from within the bowels of corporate capitalism".' },
        { q: 'Paragraph G', a: 'viii', ev: 'what one intends is rarely what one gets',
          en: 'Paragraph G: Merton argued that "what one intends is rarely what one gets" – reality does not match expectation.' }
      ] },
    { type: 'mcq',
      group: 'Choose the correct letter, A, B, C or D. Write the correct letter in boxes 33–37 on your answer sheet.',
      items: [
        { q: 'In paragraph A, the word "inductivism" means', a: 'C',
          opts: ['A. anticipate results in the beginning.', 'B. work with prepared premises.', 'C. accept chance discoveries.', 'D. look for what you want.'],
          ev: 'you are recommended to start with no expectations whatsoever and see what turns up',
          en: 'With inductivism "you are recommended to start with no expectations whatsoever and see what turns up". A and B describe deductivism.' },
        { q: 'Medawar says "there is no such thing as The Scientific Method" because', a: 'B',
          opts: ['A. discoveries are made by people with a determined mind.', 'B. discoveries tend to happen unplanned.', 'C. the process of discovery is unpleasant.', 'D. serendipity is not a skill.'],
          ev: 'Really important discoveries had a way of showing up when they had a mind to do so and not when you were looking for them',
          en: 'Medawar emphasised "how much of scientific discovery was unplanned and even accidental" – discoveries show up "not when you were looking for them".' },
        { q: 'Many scientists dislike the idea of serendipity because', a: 'D',
          opts: ['A. it is easily misunderstood and abused.', 'B. it is too unpredictable.', 'C. it is beyond their comprehension.', 'D. it devalues their scientific expertise.'],
          ev: 'If scientific discovery were really accidental, then what was the special basis of expert authority?',
          en: 'It "was taken by some as dangerous denigration. If scientific discovery were really accidental, then what was the special basis of expert authority?"' },
        { q: 'The writer mentions Irving Langmuir to illustrate that', a: 'D',
          opts: ['A. planned science should be avoided.', 'B. industrial development needs uncertainty.', 'C. people tend to misunderstand the relationship between cause and effect.', 'D. accepting uncertainty can help produce positive results.'],
          ev: 'a mature acceptance of uncertainty was far more likely to result in productive research policies',
          en: 'Langmuir thought "a mature acceptance of uncertainty was far more likely to result in productive research policies". He argued against "overly rigid" planning, not all planning (A).' },
        { q: 'The example of Yosemite is used to show', a: 'A',
          opts: ['A. the conflict between reality and expectation.', 'B. the importance of systematic planning.', 'C. the intention of social action.', 'D. the power of anticipation.'],
          ev: 'people wanting to be alone with nature in Yosemite Valley wind up crowding one another',
          en: 'People want to be alone in Yosemite but "wind up crowding one another" – "what one intends is rarely what one gets".' }
      ] },
    { type: 'completion',
      group: 'Answer the questions below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 38–40 on your answer sheet.',
      items: [
        { q: 'Who was the first person to use the word "serendipity"? ____', a: 'Horace Walpole|Walpole',
          ev: 'The first noted use of "serendipity" in the English language was by Horace Walpole',
          en: 'Paragraph C: "The first noted use of \'serendipity\' in the English language was by Horace Walpole."' },
        { q: 'What kind of story does the word come from? ____', a: 'fairy tale|a fairy tale',
          ev: 'it came from the fairy tale called The Three Princes of Serendip',
          en: 'Paragraph C: "it came from the fairy tale called The Three Princes of Serendip".' },
        { q: 'What is the present name of Serendip? ____', a: 'Sri Lanka',
          ev: 'the ancient name for Ceylon, or present-day Sri Lanka',
          en: 'Paragraph C: Serendip is "the ancient name for Ceylon, or present-day Sri Lanka".' }
      ] }
  ]
};
