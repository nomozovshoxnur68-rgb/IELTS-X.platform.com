/* Can Scientists Tell Us: What happiness is? — Reading Passage 2, Questions 14–26 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'what-happiness-is',
  title: 'Can Scientists Tell Us: What happiness is?',
  passageLabel: 'Passage 2',
  cardTypes: ['Matching Information', 'Summary Completion', 'Multiple Choice'],
  passage: `
A Economists accept that if people describe themselves as happy, then they are happy. However, psychologists differentiate between levels of happiness. The most immediate type involves a feeling – pleasure or joy. But sometimes happiness is a judgment that life is satisfying, and does not imply an emotional state. Esteemed psychologist Martin Seligman has spearheaded an effort to study the science of happiness. The bad news is that we're not wired to be happy. The good news is that we can do something about it. Since its origins in a Leipzig laboratory 130 years ago, psychology has had little to say about goodness and contentment. Mostly psychologists have concerned themselves with weakness and misery. There are libraries full of theories about why we get sad, worried, and angry. It hasn't been respectable science to study what happens when lives go well. Positive experiences, such as joy, kindness, altruism and heroism, have mainly been ignored. For every 100 psychology papers dealing with anxiety or depression, only one concerns a positive trait.

B A few pioneers in experimental psychology bucked the trend. Professor Alice Isen of Cornell University and colleagues have demonstrated how positive emotions make people think faster and more creatively. Showing how easy it is to give people an intellectual boost, Isen divided doctors making a tricky diagnosis into three groups: one received candy, one read humanistic statements about medicine, one was a control group. The doctors who had candy displayed the most creative thinking and worked more efficiently. Inspired by Isen and others, Seligman got stuck in. He raised millions of dollars of research money and funded 50 research groups involving 150 scientists across the world. Four positive psychology centres opened, decorated in cheerful colours and furnished with sofas and baby-sitters. There were get-togethers on Mexican beaches where psychologists would snorkel and eat fajitas, then form 'pods' to discuss subjects such as wonder and awe. A thousand therapists were coached in the new science.

C But critics are demanding answers to big questions. What is the point of defining levels of happiness and classifying the virtues? Aren't these concepts vague and impossible to pin down? Can you justify spending funds to research positive states when there are problems such as famine, flood and epidemic depression to be solved? Seligman knows his work can be belittled alongside trite notions such as 'the power of positive thinking'. His plan to stop the new science floating 'on the waves of self-improvement fashions' is to make sure it is anchored to positive philosophy above, and to positive biology below.

D And this takes us back to our evolutionary past. Homo sapiens evolved during the Pleistocene era (1.8 m to 10,000 years ago), a time of hardship and turmoil. It was the Ice Age, and our ancestors endured long freezes as glaciers formed, then ferocious floods as the ice masses melted. We shared the planet with terrifying creatures such as mammoths, elephant-sized ground sloths and sabre-toothed cats. But by the end of the Pleistocene, all these animals were extinct. Humans, on the other hand, had evolved large brains and used their intelligence to make fire and sophisticated tools, to develop talk and social rituals. Survival in a time of adversity forged our brains into a persistent mould. Professor Seligman says: 'Because our brain evolved during a time of ice, flood and famine, we have a catastrophic brain. The way the brain works is looking for what's wrong. The problem is, that worked in the Pleistocene era. It favoured you, but it doesn't work in the modern world.'

E Although most people rate themselves as happy, there is a wealth of evidence to show that negative thinking is deeply ingrained in the human psyche. Experiments show that we remember failures more vividly than successes. We dwell on what went badly, not what went well. Of the six universal emotions, four – anger, fear, disgust and sadness – are negative and only one, joy, is positive. (The sixth, surprise, is neutral.) According to the psychologist Daniel Nettle, author of Happiness, and one of the Royal Institution lecturers, the negative emotions each tell us 'something bad has happened' and suggest a different course of action.

F What is it about the structure of the brain that underlies our bias towards negative thinking? And is there a biology of joy? At Iowa University, neuroscientists studied what happens when people are shown pleasant and unpleasant pictures. When subjects see landscapes or dolphins playing, part of the frontal lobe of the brain becomes active. But when they are shown unpleasant images – a bird covered in oil, or a dead soldier with part of his face missing – the response comes from more primitive parts of the brain. The ability to feel negative emotions derives from an ancient danger-recognition system formed early in the brain's evolution. The pre-frontal cortex, which registers happiness, is the part used for higher thinking, an area that evolved later in human history.

G Our difficulty, according to Daniel Nettle, is that the brain systems for liking and wanting are separate. Wanting involves two ancient regions – the amygdala and the nucleus accumbens – that communicate using the chemical dopamine to form the brain's reward system. They are involved in anticipating the pleasure of eating and in addiction to drugs. A rat will press a bar repeatedly, ignoring sexually available partners, to receive electrical stimulation of the "wanting" parts of the brain. But having received brain stimulation, the rat eats more but shows no sign of enjoying the food it craved. In humans, a drug like nicotine produces much craving but little pleasure.

H In essence, what the biology lesson tells us is that negative emotions are fundamental to the human condition and it's no wonder they are difficult to eradicate. At the same time, by a trick of nature, our brains are designed to crave but never really achieve lasting happiness.
`,
  groups: [
    { type: 'matching',
      group: 'Reading Passage 2 has eight paragraphs, A–H. Which paragraph contains the following information? Write the correct letter, A–H, in boxes 14–20 on your answer sheet.',
      options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
      items: [
        { q: 'an experiment dividing people into several groups, one of which received a positive incentive', a: 'B',
          ev: 'Isen divided doctors making a tricky diagnosis into three groups: one received candy',
          en: 'Paragraph B: "Isen divided doctors ... into three groups: one received candy" – the candy group thought most creatively.' },
        { q: 'a review of a poorly researched psychology area', a: 'A',
          ev: 'Positive experiences, such as joy, kindness, altruism and heroism, have mainly been ignored',
          en: 'Paragraph A: positive experiences "have mainly been ignored" – "For every 100 psychology papers dealing with anxiety or depression, only one concerns a positive trait."' },
        { q: 'a contrast between the brain\'s responses to positive and negative stimuli', a: 'F',
          ev: 'part of the frontal lobe of the brain becomes active. But when they are shown unpleasant images',
          en: 'Paragraph F: pleasant pictures activate "part of the frontal lobe", unpleasant ones get a response "from more primitive parts of the brain".' },
        { q: 'the sceptical view that the research seemed to be a waste of funds', a: 'C',
          ev: 'Can you justify spending funds to research positive states',
          en: 'Paragraph C: critics ask "Can you justify spending funds to research positive states when there are problems such as famine, flood and epidemic depression to be solved?"' },
        { q: 'a substance that produces much wanting rather than much liking', a: 'G',
          ev: 'a drug like nicotine produces much craving but little pleasure',
          en: 'Paragraph G: "a drug like nicotine produces much craving but little pleasure".' },
        { q: 'a conclusion that lasting happiness is hardly obtainable because of the nature of our brains', a: 'H',
          ev: 'our brains are designed to crave but never really achieve lasting happiness',
          en: 'Paragraph H: "our brains are designed to crave but never really achieve lasting happiness".' },
        { q: 'a description that lists the categories of human emotions', a: 'E',
          ev: 'Of the six universal emotions, four – anger, fear, disgust and sadness – are negative',
          en: 'Paragraph E lists "the six universal emotions": four negative, joy (positive) and surprise (neutral).' }
      ] },
    { type: 'completion', title: 'The science of happiness',
      group: 'Complete the summary below. Choose NO MORE THAN FOUR WORDS from the passage for each answer. Write your answers in boxes 21–25 on your answer sheet.',
      items: [
        { q: 'Professor Isen divided doctors making a tricky diagnosis into three groups: besides the control group, one group read humanistic statements about medicine and the other received ____. The latter displayed the most creative thinking and worked more efficiently.', a: 'candy',
          ev: 'The doctors who had candy displayed the most creative thinking',
          en: 'Paragraph B: one group "received candy", and "the doctors who had candy displayed the most creative thinking and worked more efficiently".' },
        { q: 'Critics are questioning the point of the ____ of levels of happiness and the classification of the virtues.', a: 'definition|defining|definitions',
          ev: 'What is the point of defining levels of happiness and classifying the virtues',
          en: 'Paragraph C: "What is the point of defining levels of happiness and classifying the virtues?"' },
        { q: 'Professor Seligman answered with an evolutionary theory: survival in a time of adversity made our brains look for what is wrong, because we have a ____.', a: 'catastrophic brain',
          ev: 'we have a catastrophic brain. The way the brain works is looking for what\'s wrong',
          en: 'Paragraph D: "we have a catastrophic brain. The way the brain works is looking for what\'s wrong."' },
        { q: 'At Iowa University, when positive images like ____ are shown, part of the frontal lobe of the brain becomes active.', a: 'landscapes or dolphins playing|landscapes|dolphins playing',
          ev: 'When subjects see landscapes or dolphins playing, part of the frontal lobe of the brain becomes active',
          en: 'Paragraph F: "When subjects see landscapes or dolphins playing, part of the frontal lobe of the brain becomes active."' },
        { q: 'But when people are shown unpleasant images, the response comes from ____ of the brain.', a: 'more primitive parts|primitive parts',
          ev: 'the response comes from more primitive parts of the brain',
          en: 'Paragraph F: with unpleasant images "the response comes from more primitive parts of the brain".' }
      ] },
    { type: 'mcq',
      group: 'Choose the correct letter, A, B, C or D. Write the correct letter in box 26 on your answer sheet.',
      items: [
        { q: 'According to Daniel Nettle in the last two paragraphs, what can scientists tell us about happiness?', a: 'D',
          opts: ['A. Brain systems always mix liking and wanting together.', 'B. Negative emotions can be easily got rid of if we think positively.', 'C. Happiness is like nicotine: we crave it but get little pleasure.', 'D. The inner mechanism of the human brain does not help us to achieve lasting happiness.'],
          ev: 'by a trick of nature, our brains are designed to crave but never really achieve lasting happiness',
          en: 'Paragraph H: "our brains are designed to crave but never really achieve lasting happiness". A is wrong (liking and wanting "are separate"), B is wrong (negative emotions are "difficult to eradicate").' }
      ] }
  ]
};
