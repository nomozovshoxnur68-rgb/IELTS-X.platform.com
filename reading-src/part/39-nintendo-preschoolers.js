/* Computer Games for Preschoolers: Nintendo's Research and Design Process — Reading Passage 1, Questions 1–13 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'nintendo-preschoolers',
  title: 'Computer Games for Preschoolers: Nintendo\'s Research and Design Process',
  passageLabel: 'Passage 1',
  cardTypes: ['Note Completion', 'True False Not Given', 'Flow-chart Completion'],
  images: ['/assets/img/reading-part/nintendo-preschoolers.jpg'],
  passage: `
Designing computer games for young children is a daunting task for game producers, who, for a long time, have concentrated on more "hard core" game fans. This article chronicles the design process and research involved in creating Nintendo DS games for preschool gamers. After speaking with our producers, who have a keen interest in designing for the DS, we finally agreed on three key goals for our project. First, to understand the range of physical and cognitive abilities of preschoolers in the context of handheld system game play; second, to understand how preschool gamers interact with the DS, specifically how they control the different forms of play and game mechanics offered by the games presently on the market for this platform; third, to understand the expectations of preschoolers' parents concerning the handheld systems as well as the purchase and play contexts within which game play occurs.

The research team decided that in-home ethnographies with preschoolers and their families would yield a comprehensive database with which to give our producers more information and insights, so we started by conducting 26 in-home ethnographies in three markets across the United States: an East coast urban/suburban area, a West coast urban/suburban area, and a Midwest suburban/rural area. The subjects in this study included 15 girls and 11 boys ranging from 3 years and 3 months old to 5 years and 11 months old. Also, because previous research had shown the effects of older siblings on game play (demonstrated, for example, by more advanced motor coordination when using a computer mouse), households were chosen to have a combination of preschoolers with and without elder siblings. In order to understand both "experienced" and "new" preschool users of the platform, we divided the sample so that 13 families owned at least one Nintendo DS and the others did not. For those households that did not own a DS, one was brought to the interview for the kid to play. This allowed us to see both the instinctive and intuitive movements of the new players (and of the more experienced players when playing new games), as well as the learned movements of the more experienced players. Each of those interviews took about 60 to 120 minutes and included the preschooler, at least one parent, and often siblings and another caregiver.

Three kinds of information were collected after each interview. From any older siblings and the parents that were available, we gathered data about: the buying decisions surrounding game systems in the household, the family's typical game play patterns, levels of parental moderation with regard to computer gaming, and the most favorite games played by family members. We could also understand the ideology of gaming in these homes because of these in-home interviews: what types of spaces were used for game play, how the systems were installed, where the handheld play occurred in the house (as well as on-the-go play), and the number and type of games and game systems owned. Most importantly, we gathered the game-playing information for every single kid.

Before carrying out the interviews, the research team had closely discussed with the in-house game producers to create a list of game mechanics and problems tied to preschoolers' motor and cognitive capabilities that were critical for them to understand prior to writing the games. These ranged from general dexterity issues related to game controllers to the effectiveness of in-game instructions to specific mechanics in current games that the producers were interested in implementing for future preschool titles. During the interviews, the moderator gave specific guidance to the preschooler through a series of games, so that he or she could observe the interaction and probe both the preschooler and his or her parents on feelings, attitudes, and frustrations that arose in the different circumstances.

If the subject in the experiment had previous exposure to the DS system, he or she was first asked to play his or her favorite game on that machine. This gave the researchers information about the current level of gaming skill related to the complexity of the chosen one, allowing them to see the child playing a game with mechanics he or she was already familiar with. Across the 26 preschoolers, the scope of Nintendo DS selections was very broad, including New Super Mario Bros, Sonic Rush, Nintendogs, and Tony Hawk's Proving Ground. The interviewer observed the child play, noting preferences for game mechanics and motor interactions with the device as well as the complexity level each game mechanic was for the tested subject. The researchers asked all of the preschoolers to play a specific game chosen in consultation with our producers, The Little Mermaid: Ariel's Undersea Adventure. The game was chosen for two major reasons. First, it was one of the few games on the market with characters that appeal to this young age group. Second, it incorporated a large variety of mechanics that highlighted the uniqueness of the DS platform, including using the microphone for blowing or singing.

The findings from this initial experiment were extensive. After reviewing the outcomes and discussing the implications for the game design with our internal game production team, we then outlined the design needs and presented the findings to a firm specialising in game design. We worked closely with those experts to set the game design for the two preschool-targeted DS games under development on what we had gathered.

As the two DS games went into the development process, a formative research course of action was set up. Whenever we developed new game mechanics, we brought preschoolers into our in-house usability lab to test the mechanics and to evaluate both their simplicity and whether they were engaging. We tested either alpha or beta versions of different elements of the game, in addition to looking at the overarching game structure. Once a full version of the DS game was ready, we went back into the field to test it with a dozen preschoolers and their parents to make sure that each of the game elements worked for the children, and that the overall objective of the game was understandable and the process was enjoyable for players. We also collected parents' feedback on whether they thought the game was appropriate, engaging, and worth the purchase.
`,
  groups: [
    { type: 'completion', title: 'Exploratory Research Project',
      group: 'Complete the notes below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 1–5 on your answer sheet.',
      items: [
        { q: 'Main objectives: determine the relevant ____ of preschoolers in the context of handheld game play', a: 'abilities',
          ev: 'to understand the range of physical and cognitive abilities of preschoolers',
          en: 'The first goal: "to understand the range of physical and cognitive abilities of preschoolers in the context of handheld system game play".' },
        { q: 'Main objectives: investigate attitudes of ____ towards games', a: 'parents',
          ev: "to understand the expectations of preschoolers' parents concerning the handheld systems",
          en: 'The third goal: "to understand the expectations of preschoolers\' parents concerning the handheld systems".' },
        { q: 'Subjects: 26 children from different US ____', a: 'markets',
          ev: 'conducting 26 in-home ethnographies in three markets across the United States',
          en: '"26 in-home ethnographies in three markets across the United States".' },
        { q: 'Subjects: some children have older ____', a: 'siblings',
          ev: 'households were chosen to have a combination of preschoolers with and without elder siblings',
          en: 'Because older siblings affect game play, households had "preschoolers with and without elder siblings".' },
        { q: 'Subjects: equal number of new and ____ players', a: 'experienced',
          ev: 'In order to understand both "experienced" and "new" preschool users of the platform, we divided the sample',
          en: 'To study "experienced" and "new" users, 13 families owned a DS and the other 13 did not – equal numbers.' }
      ] },
    { type: 'tfng',
      group: 'Do the following statements agree with the information given in Reading Passage 1? In boxes 6–9 on your answer sheet, write',
      items: [
        { q: 'One area of research was how far mothers and fathers controlled children\'s playing after school.', a: 'NOT GIVEN',
          en: 'Data were gathered on "levels of parental moderation with regard to computer gaming", but nothing about play after school.' },
        { q: 'The researchers were allowed free access to the subjects\' houses.', a: 'TRUE',
          ev: 'in-home ethnographies',
          en: 'The team carried out "26 in-home ethnographies" and saw the spaces, systems and where play "occurred in the house" – they were let into the homes.' },
        { q: 'The researchers regarded The Little Mermaid: Ariel\'s Undersea Adventure as likely to appeal to preschoolers.', a: 'TRUE',
          ev: 'it was one of the few games on the market with characters that appeal to this young age group',
          en: 'The game was chosen because "it was one of the few games on the market with characters that appeal to this young age group".' },
        { q: 'The Little Mermaid: Ariel\'s Undersea Adventure is operated entirely by hand controls.', a: 'FALSE',
          ev: 'including using the microphone for blowing or singing',
          en: 'Its mechanics include "using the microphone for blowing or singing" – not only hand controls.' }
      ] },
    { type: 'completion', title: 'Using the Results of the Study',
      group: 'Complete the flow-chart below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 10–13 on your answer sheet.',
      items: [
        { q: 'Presentation of design requirements to a specialist ____', a: 'firm',
          ev: 'presented the findings to a firm specialising in game design',
          en: 'They "presented the findings to a firm specialising in game design".' },
        { q: 'Testing the mechanics of two new games in the Nintendo lab (assess ____ and interest)', a: 'simplicity',
          ev: 'to evaluate both their simplicity and whether they were engaging',
          en: 'In the lab they tested the mechanics "to evaluate both their simplicity and whether they were engaging" (engaging = interest).' },
        { q: 'A ____ of the games trialled by twelve children', a: 'full version',
          ev: 'Once a full version of the DS game was ready, we went back into the field to test it with a dozen preschoolers',
          en: '"Once a full version of the DS game was ready, we went back into the field to test it with a dozen preschoolers" (a dozen = twelve).' },
        { q: 'Collection of ____ from parents', a: 'feedback',
          ev: "We also collected parents' feedback",
          en: '"We also collected parents\' feedback on whether they thought the game was appropriate, engaging, and worth the purchase."' }
      ] }
  ]
};
