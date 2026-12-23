/* Facial Expressions — Reading Passage 2, Questions 14–26 (from the IELTS Reading 2024 recent-exams PDF). Another text than 16-facial-expressions. Format: reading-src/part/index.js */
module.exports = {
  key: 'facial-expressions-ekman',
  title: 'Facial Expressions',
  passageLabel: 'Passage 2',
  cardTypes: ['Matching Information', 'Summary Completion', 'Multiple Choice Many'],
  images: ['/assets/img/reading-part/facial-expressions-ekman.jpg'],
  passage: `
A Facial expressions are a form of non-verbal communication, which make up a large part of our daily communication. By facial movements, we can suggest volumes of information without speaking any words. They are a primary means of conveying social information among humans but are also found in most other mammals and a few other animal species. Facial expressions and their significance in the perceiver can, to some extent, vary between cultures with evidence from descriptions in the works of Charles Darwin. Understanding facial impressions is of great importance, and also, some essential elements should be taken into account when people interpret the impressions.

B Facial expressions are closely tied to emotions. Expressions are configurations of different small muscle movements in the face that show an individual's discrete emotional states and a vast amount of cognitive information. A number of studies have proved that facial expressions are viewed as one of the best measures of emotional response. Sometimes words do not necessarily coincide with emotions, but the face might betray a person's actual feelings. At the same time, the close link between emotions and expressions can also work in the other direction; it has been observed that voluntarily assuming an expression can actually cause the associated emotion.

C Some expressions like anger and extreme contentment can be accurately comprehended even between members of different species. Others, however, are hard to interpret even in familiar individuals. For instance, disgust and fear can be tough to distinguish. Because faces have only a limited range of movements, expressions rely upon fairly slight differences in the proportions and relative positions of facial features, and reading them requires considerable sensitivity to some. Meanwhile, one's life experiences, beliefs and conceptual knowledge will have an influence on how he deciphers the facial expressions.

D Also, a person's eyes reveal much about how they are feeling or what they are thinking. Research by Boston College professor Joe Tecce suggests that stress levels are reflected by blink rates. He supports his findings with statistics on the relation between the blink rates of presidential candidates and their success in their races. Tecce claims that the faster blinker in the presidential debates has lost every election since 1980, which seems interesting. However, it is important to recognise that non-verbal communication is multichannelled, and focusing on only one aspect is biased. Nervousness can also be measured by examining each candidate's perspiration, eye contact and stiffness.

E As Charles Darwin, the first person who pointed out that the facial expressions of particular emotions were universal, noted in his book The Expression of the Emotions in Man and Animals: 'The young and the old of widely different races, both with man and animals, express the same state of mind by the same muscle movement.' Still, up to the mid-20th century, most anthropologists believed that facial expressions were entirely learned and could therefore differ among cultures. Studies conducted in the 1960s by Paul Ekman eventually supported Darwin's belief to a large degree.

F Ekman's opinion, which was contrary to that of some anthropologists including Margaret Mead, showed that facial expressions of emotions are not culturally determined but universal across human cultures. During the period between 1967 and 1968, Dr. Ekman travelled to Papua New Guinea to investigate the non-verbal communication behaviours of the South Fore people. If the South Fore tribe, a remote and primitive one, could interpret the facial expressions as their western counterparts, we would gain significant evidence of the universality of facial expressions. Subjects, including 189 adults and 130 children from a very isolated population, as well as 23 members who lived in a less-isolated lifestyle, were shown three pictures (two for children) of facial expressions and then asked to match those pictures to three different scenarios that described particular emotions.

G It was discovered that the isolated South Fore people could identify emotions with the same accuracy as the less-isolated control group, but the study displayed some problems including the fact that both fear and surprise are constantly misidentified. He also drew a conclusion that certain facial expressions correspond to particular emotions and cannot be covered, no matter what the cultural background is, and regardless of whether or not the culture has been isolated or exposed to the mainstream.

H Expressions Ekman found to be generally recognised included those indicating anger, disgust, fear, joy, sadness and surprise (note that none of these emotions has a definitive social component, such as shame, pride or schadenfreude). Findings on contempt (which is social), an expression which can occur with or without a hint of small muscle motions, are less clear, though there is at least some preliminary evidence that this emotion and its expression are universal. This may suggest that the facial expressions are largely related to the mind, with each part of the face expressing a particular emotion.
`,
  groups: [
    { type: 'matching',
      group: 'Reading Passage 2 has eight paragraphs, A–H. Which paragraph contains the following information? Write the correct letter, A–H, in boxes 14–19 on your answer sheet. NB You may use any letter more than once.',
      options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
      items: [
        { q: 'mention of the data correlation between blink frequency and election results', a: 'D', ev: 'the faster blinker in the presidential debates has lost every election since 1980',
          en: 'Paragraph D: "the faster blinker in the presidential debates has lost every election since 1980".' },
        { q: 'early records of how culture influences the interpretation of facial expressions', a: 'A', ev: 'vary between cultures with evidence from descriptions in the works of Charles Darwin',
          en: 'Paragraph A: expressions and their meaning can "vary between cultures with evidence from descriptions in the works of Charles Darwin".' },
        { q: 'the difficulty in identifying the actual meaning of facial expressions', a: 'C', ev: 'are hard to interpret even in familiar individuals',
          en: 'Paragraph C: some expressions "are hard to interpret even in familiar individuals. For instance, disgust and fear can be tough to distinguish."' },
        { q: 'reference to the sociality of several facial expressions', a: 'H', ev: 'none of these emotions has a definitive social component, such as shame, pride or schadenfreude',
          en: 'Paragraph H discusses the "social component" of emotions such as "shame, pride or schadenfreude" and contempt.' },
        { q: 'various indicators of how nervous a person is', a: 'D', ev: "Nervousness can also be measured by examining each candidate's perspiration, eye contact and stiffness",
          en: 'Paragraph D: nervousness can be measured by "perspiration, eye contact and stiffness", as well as blink rate.' },
        { q: 'mention of the relation between emotions and facial expressions', a: 'B', ev: 'Facial expressions are closely tied to emotions',
          en: 'Paragraph B begins: "Facial expressions are closely tied to emotions."' }
      ] },
    { type: 'completion', title: "Ekman's findings",
      group: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 20–24 on your answer sheet.',
      items: [
        { q: "Ekman's findings demonstrated that fear and surprise are persistently ____ ,", a: 'misidentified', ev: 'both fear and surprise are constantly misidentified',
          en: 'Paragraph G: "both fear and surprise are constantly misidentified" – "constantly" = "persistently".' },
        { q: 'and Ekman concluded that some facial expressions coincide with certain ____', a: 'emotions', ev: 'certain facial expressions correspond to particular emotions and cannot be covered',
          en: 'Paragraph G: "certain facial expressions correspond to particular emotions" – "correspond to" = "coincide with".' },
        { q: 'and are impossible to be masked, regardless of ____ ,', a: 'cultural background|the cultural background', ev: 'cannot be covered, no matter what the cultural background is',
          en: 'Paragraph G: they "cannot be covered, no matter what the cultural background is".' },
        { q: 'or whether the culture is ____', a: 'isolated', ev: 'regardless of whether or not the culture has been isolated or exposed to the mainstream',
          en: 'Paragraph G: "whether or not the culture has been isolated or exposed to the mainstream".' },
        { q: 'or ____ to the mainstream.', a: 'exposed', ev: 'regardless of whether or not the culture has been isolated or exposed to the mainstream',
          en: 'Paragraph G: "whether or not the culture has been isolated or exposed to the mainstream".' }
      ] },
    { type: 'mcq-multi',
      group: 'Choose TWO letters, A–E. Write the correct letters in boxes 25 and 26 on your answer sheet.',
      items: [
        { q: "Which TWO of the following statements are true according to Ekman's theory?", a: 'C,E',
          opts: ['A. There is no evidence that animals have their own facial expressions.', 'B. Facial expressions are associated with different cultures.', 'C. There is an underlying relationship between facial expressions and mental states.', "D. Men's facial expressions are more controlled by psychology than women's.", 'E. Facial expressions that express certain emotions are the same even across cultures.'],
          ev: ['the facial expressions are largely related to the mind', 'facial expressions of emotions are not culturally determined but universal across human cultures'],
          en: 'C – paragraph H: "the facial expressions are largely related to the mind". E – paragraph F: expressions are "not culturally determined but universal across human cultures", which also makes B wrong. D is not mentioned.' }
      ] }
  ]
};
