/* Quantitative Research in Education — Reading Passage 3 (from the IELTS Reading 2024 recent-exams PDF). The PDF has 13 questions
   (28–40, no 27), so here they are Questions 27–39. Two answers follow the passage instead of the PDF key: the "Disneyland"
   statement is Mehan (B, the key had D), and the three qualitative features are B, E, F (the key had B, D, E – but recording
   and field-notes, F, is stated word for word). Format: reading-src/part/index.js */
module.exports = {
  key: 'quantitative-research-education',
  title: 'Quantitative Research in Education',
  passageLabel: 'Passage 3',
  cardTypes: ['Matching Features', 'Sentence Completion', 'Multiple Choice'],
  images: ['/assets/img/reading-part/quantitative-research-education.jpg'],
  passage: `
Many education researchers used to work on the assumption that children experience different phases of development, and that they cannot execute the most advanced level of cognitive operation until they have reached the most advanced forms of cognitive process. For example, one researcher, Piaget, had a well-known experiment in which he asked the children to compare the amount of liquid in containers with different shapes. Those containers had the same capacity, but even when the young children were shown that the same amount of fluid could be poured between the containers, many of them still believed one was larger than the other. Piaget concluded that the children were incapable of performing the logical task of figuring out that the two containers were the same size even though they had different shapes, because their cognitive development had not reached the necessary phase.

Critics of his work, such as Donaldson, have questioned this interpretation. They point out the possibility that the children were just unwilling to play the experimenter's game, or that they did not quite understand the question asked by the experimenter. These criticisms surely do state the facts, but more importantly, they suggest that experiments are social situations where interpersonal interactions take place. The implication here is that Piaget's investigation and the attempts to replicate it are not solely about measuring the children's capabilities of logical thinking, but also the degree to which they could understand the directions given to them, their willingness to comply with these requirements, how well the experimenters did in communicating the requirements and in motivating those children, etc.

The same kinds of criticisms have been targeted at psychological and educational tests. For instance, Mehan argues that the subjects might interpret the test questions in a way different from that meant by the experimenter. In a language development test, researchers show children a picture of a medieval fortress, complete with moat, drawbridge and parapets, and three initial consonants: D, C, and G. The children are required to circle the correct initial consonant for 'castle'. The answer is C, but many kids choose D. When asked what the name of the building was, the children responded 'Disneyland'. They adopted the line of reasoning expected by the experimenter but got to the wrong substantive answer. The score sheet with the wrong answers does not show a child's lack of reasoning capacity; it only records that the children gave a different answer rather than the one the tester expected.

Here we are constantly getting questions about how valid the measures are on which the findings of quantitative research are usually based. Some scholars such as Donaldson consider these as technical issues, which can be resolved through more rigorous experimentation. In contrast, others like Mehan reckon that the problems are not merely with particular experiments or tests, but they might legitimately jeopardise the validity of all research of this type.

Meanwhile, there are also questions regarding the assumption in the logic of quantitative educational research that causes can be identified through physical and/or statistical manipulation of the variables. Critics argue that this does not take into consideration the nature of human social life, by assuming it to be made up of static, mechanical causal relationships, while in reality it includes complicated procedures of interpretation and negotiation, which do not come with determinate results. From this perspective, it is not clear that we can understand the pattern and mechanism behind people's behaviours simply in terms of the causal relationships which are the focus of quantitative research. It is implied that social life is much more contextually variable and complex.

Such criticisms of quantitative educational research have also inspired more and more educational researchers to adopt qualitative methodologies during the last three or four decades. These researchers have steered away from measuring and manipulating variables experimentally or statistically. There are many forms of qualitative research, which is loosely illustrated by terms like 'ethnography', 'case study', 'participant observation', 'life history', 'unstructured interviewing', 'discourse analysis' and so on. Generally speaking, though, it has the following characteristics.

Qualitative research has an intensive focus on exploring the nature of certain phenomena in the field of education, instead of setting out to test hypotheses about them. It also inclines to deal with 'unstructured data', which refers to the kind of data that have not been coded during the collection process in terms of a closed set of analytical categories. As a result, when engaging in observation, qualitative researchers use audio or video devices to record what happens or write detailed open-ended field-notes, instead of coding behaviour in terms of a pre-determined set of categories, which is what quantitative researchers typically would do when conducting 'systematic observation'. Similarly, in an interview, interviewers will ask open-ended questions instead of ones that require specific predefined answers of the kind typical in, for example, a postal questionnaire. Actually, qualitative interviews are often designed to resemble casual conversations.

The primary forms of data analysis include verbal description and explanations and involve explicit interpretations of both the meanings and functions of human behaviours. At most, quantification and statistical analysis only play a subordinate role. The sociology of education and evaluation studies were the two areas of educational research where criticism of quantitative research and the development of qualitative methodologies initially emerged in the most intense way. A series of studies conducted by Lacey, Hargreaves and Lambert in a boys' grammar school, a boys' secondary modern school, and a girls' grammar school in Britain in the 1960s marked the beginning of the trend towards qualitative research in the sociology of education. The researchers employed an ethnographic or participant observation approach, although they did also collect some quantitative data, for instance on friendship patterns among the students. These researchers observed lessons, interviewed both the teachers and the students, and made the most of school records. They studied the schools for a considerable amount of time and spent many months gathering data and tracking changes over all these years.
`,
  groups: [
    { type: 'matching', title: 'List of People',
      group: 'Look at the following statements (Questions 27–31) and the list of people below. Match each statement with the correct person or people, A, B, C or D. Write the correct letter, A, B, C or D, in boxes 27–31 on your answer sheet. NB You may use any letter more than once.',
      options: ['A. Piaget', 'B. Mehan', 'C. Donaldson', 'D. Lacey, Hargreaves and Lambert'],
      items: [
        { q: 'A wrong answer shows more of a child\'s different perspective than incompetence in reasoning.', a: 'B',
          ev: "The score sheet with the wrong answers does not show a child's lack of reasoning capacity",
          en: 'Mehan\'s "Disneyland" example: the children reasoned as expected, and the wrong answer "does not show a child\'s lack of reasoning capacity".' },
        { q: 'The logical reasoning involved in the experiment is beyond children\'s cognitive development.', a: 'A',
          ev: 'because their cognitive development had not reached the necessary phase',
          en: 'Piaget concluded the children could not do the logical task "because their cognitive development had not reached the necessary phase".' },
        { q: 'Children\'s reluctance to follow the rules of the game, or miscommunication, may be another explanation.', a: 'C',
          ev: "the children were just unwilling to play the experimenter's game, or that they did not quite understand the question",
          en: 'Critics such as Donaldson say "the children were just unwilling to play the experimenter\'s game, or ... did not quite understand the question".' },
        { q: 'There is evidence of an observation-based approach to research.', a: 'D',
          ev: 'The researchers employed an ethnographic or participant observation approach',
          en: 'Lacey, Hargreaves and Lambert "employed an ethnographic or participant observation approach" and "observed lessons".' },
        { q: 'There is a flawed detail in experiments on children\'s language development.', a: 'B',
          ev: 'In a language development test',
          en: 'Mehan argues that subjects interpret test questions differently – the castle picture "in a language development test".' }
      ] },
    { type: 'completion',
      group: 'Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 32–35 on your answer sheet.',
      items: [
        { q: 'In Piaget\'s experiment, he asked the children to compare the amount of ____ in different containers.', a: 'liquid|fluid',
          ev: 'he asked the children to compare the amount of liquid in containers with different shapes',
          en: 'Piaget "asked the children to compare the amount of liquid in containers with different shapes".' },
        { q: 'In Mehan\'s example, children were more inclined to answer with ____ instead of the correct answer C.', a: 'Disneyland',
          ev: "the children responded 'Disneyland'",
          en: 'Many chose D: "When asked what the name of the building was, the children responded \'Disneyland\'."' },
        { q: 'Donaldson thought the flaw could be rectified by ____.', a: 'rigorous experimentation|more rigorous experimentation',
          ev: 'which can be resolved through more rigorous experimentation',
          en: 'Donaldson considers these "technical issues, which can be resolved through more rigorous experimentation".' },
        { q: 'Most of the qualitative research by Lacey, Hargreaves and Lambert was done in a ____.', a: 'grammar school|grammar schools',
          ev: "in a boys' grammar school, a boys' secondary modern school, and a girls' grammar school",
          en: 'Two of their three schools were grammar schools: "a boys\' grammar school ... and a girls\' grammar school".' }
      ] },
    { type: 'mcq-multi',
      group: 'Choose THREE letters, A–F. Write the correct letters in boxes 36–38 on your answer sheet.',
      items: [
        { q: 'The list below includes characteristics of qualitative research. Which THREE are mentioned by the writer of the passage?', a: 'B,E,F',
          opts: ['A. coding behaviour in terms of a predefined set of categories', 'B. designing an interview as an easy conversation', 'C. working with well-organised data in a closed set of analytical categories', 'D. full of details instead of loads of data in questionnaires', 'E. asking open-ended questions instead of the predefined answers of questionnaires', 'F. recording the research situation and taking notes'],
          ev: ['qualitative interviews are often designed to resemble casual conversations', 'interviewers will ask open-ended questions instead of ones that require specific predefined answers', 'use audio or video devices to record what happens or write detailed open-ended field-notes'],
          en: 'B: interviews "resemble casual conversations". E: they "ask open-ended questions instead of ones that require specific predefined answers" like a questionnaire. F: they "record what happens or write detailed open-ended field-notes". A and C describe quantitative research.' }
      ] },
    { type: 'mcq',
      group: 'Choose the correct letter, A, B, C or D. Write the correct letter in box 39 on your answer sheet.',
      items: [
        { q: 'What is the main idea of the passage?', a: 'C',
          opts: ['A. to prove that quantitative research is most applicable to children\'s education', 'B. to illustrate that society lacks a deep understanding of educational approaches', 'C. to explain the ideas of quantitative research and the characteristics of the related criticisms', 'D. to imply that qualitative research is a flawless method compared with the quantitative one'],
          en: 'The passage explains quantitative research (Piaget), the criticisms of it (Donaldson, Mehan, causal logic) and the qualitative research those criticisms led to. It never calls qualitative research flawless.' }
      ] }
  ]
};
