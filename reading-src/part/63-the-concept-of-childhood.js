/* The Concept of Childhood in the Western Countries — Reading Passage 3, Questions 27–39 (from the IELTS Reading 2024 recent-exams PDF, where they are 28–40). Format: reading-src/part/index.js */
module.exports = {
  key: 'the-concept-of-childhood',
  title: 'The Concept of Childhood in the Western Countries',
  passageLabel: 'Passage 3',
  cardTypes: ['True False Not Given', 'Short Answer'],
  images: ['/assets/img/reading-part/the-concept-of-childhood.jpg'],
  passage: `
The history of childhood has been a topic of interest in social history since the highly influential 1960 book Centuries of Childhood, written by French historian Philippe Ariès. He argued that 'childhood' is a concept created by modern society.

A One of the most hotly debated issues in the history of childhood has been whether childhood is itself a recent invention. The historian Philippe Ariès argued that in Western Europe during the Middle Ages (up to about the end of the fifteenth century) children were regarded as miniature adults, with all the intellect and personality that this implies. He scrutinized medieval pictures and diaries, and found no distinction between children and adults as they shared similar leisure activities and often the same type of work. Ariès, however, pointed out that this is not to suggest that children were neglected, forsaken or despised. The idea of childhood is not to be confused with affection for children; it corresponds to an awareness of the particular nature of childhood, that particular nature which distinguishes the child from the adult, even the young adult.

B There is a long tradition of the children of the poor playing a functional role in contributing to the family income by working either inside or outside the home. In this sense children are seen as 'useful'. Back in the Middle Ages, children as young as 5 or 6 did important chores for their parents and, from the sixteenth century, were often encouraged (or forced) to leave the family by the age of 9 or 10 to work as servants for wealthier families or to be apprenticed to a trade.

C With industrialization in the eighteenth and nineteenth centuries, a new demand for child labour was created, and many children were forced to work for long hours, in mines, workshops and factories. Social reformers began to question whether labouring long hours from an early age would harm children's growing bodies. They began to recognize the potential of carrying out systematic studies to monitor how far these early deprivations might be affecting children's development.

D Gradually, the concerns of the reformers began to impact on the working conditions of children. In Britain, the Factory Act of 1833 signified the beginning of legal protection of children from exploitation and was linked to the rise of schools for factory children. The worst forms of child exploitation were gradually eliminated, partly through factory reform but also through the influence of trade unions and economic changes during the nineteenth century which made some forms of child labour redundant. Childhood was increasingly seen as a time for play and education for all children, not just for a privileged minority. Initiating children into work as 'useful' children became less of a priority. As the age for starting full-time work was delayed, so childhood was increasingly understood as a more extended phase of dependency, development and learning. Even so, work continued to play a significant, if less central role in children's lives throughout the later nineteenth and twentieth century. And the 'useful child' has become a controversial image during the first decade of the twenty-first century especially in the context of global concern about large numbers of the world's children engaged in child labour.

E The Factory Act of 1833 established half-time schools which allowed children to work and attend school. But in the 1840s, a large proportion of children never went to school, and if they did, they left by the age of 10 or 11. The situation was very different by the end of the nineteenth century in Britain. The school became central to images of a 'normal' childhood.

F Attending school was no longer a privilege and all children were expected to spend a significant part of their day in a classroom. By going to school, children's lives were now separated from domestic life at home and from the adult world of work. School became an institution dedicated to shaping the minds, behaviour and morals of the young. Education dominated the management of children's waking hours, not just through the hours spent in classrooms but through homework, the growth of 'after-school' activities and the importance attached to 'parental involvement'.

G Industrialization, urbanization and mass schooling also set new challenges for those responsible for protecting children's welfare, and promoting their learning. Increasingly, children were being treated as a group with distinctive needs and they were organized into groups according to their age. For example, teachers needed to know what to expect of children in their classrooms, what kinds of instruction were appropriate for different age groups and how best to assess children's progress. They also wanted tools that could enable them to sort and select children according to their abilities and potential.
`,
  groups: [
    { type: 'tfng',
      group: 'Do the following statements agree with the information given in Reading Passage 3? In boxes 27–33 on your answer sheet, write',
      items: [
        { q: 'Ariès pointed out that children did different types of work from adults during the Middle Ages.', a: 'FALSE', ev: 'they shared similar leisure activities and often the same type of work',
          en: 'Paragraph A: children and adults "shared similar leisure activities and often the same type of work".' },
        { q: 'During the Middle Ages, going to work necessarily meant that children were unloved, as indicated by Ariès.', a: 'FALSE', ev: 'this is not to suggest that children were neglected, forsaken or despised',
          en: 'Paragraph A: Ariès said that "this is not to suggest that children were neglected, forsaken or despised".' },
        { q: 'Scientists think that overworked labour damages the health of young children.', a: 'NOT GIVEN', ev: "Social reformers began to question whether labouring long hours from an early age would harm children's growing bodies",
          en: 'Paragraph C: "Social reformers began to question whether" long hours would harm children. The passage does not say what scientists think.' },
        { q: 'The rise of trade unions contributed the most to protecting children from exploitation in the 19th century.', a: 'NOT GIVEN', ev: 'partly through factory reform but also through the influence of trade unions and economic changes',
          en: 'Paragraph D names factory reform, trade unions and economic changes together. It does not say which of them contributed the most.' },
        { q: 'With the aid of half-time schools, most children went to school in the middle of the 19th century.', a: 'FALSE', ev: 'in the 1840s, a large proportion of children never went to school',
          en: 'Paragraph E: "in the 1840s, a large proportion of children never went to school", although half-time schools existed.' },
        { q: 'In the 20th century almost all children needed to go to school on a full-time schedule.', a: 'NOT GIVEN', ev: 'all children were expected to spend a significant part of their day in a classroom',
          en: 'Paragraph F says that children were expected to spend "a significant part of their day in a classroom", but it gives no information about a full-time schedule in the 20th century.' },
        { q: "Nowadays, children's needs are much differentiated and categorised based on how old they are.", a: 'TRUE', ev: 'children were being treated as a group with distinctive needs and they were organized into groups according to their age',
          en: 'Paragraph G: children were treated "as a group with distinctive needs and they were organized into groups according to their age".' }
      ] },
    { type: 'completion',
      group: 'Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer. Write your answers in boxes 34–39 on your answer sheet.',
      items: [
        { q: "What is the controversial topic that arises with the French historian Philippe Ariès's concept? ____", a: 'history of childhood|the history of childhood|childhood', ev: 'One of the most hotly debated issues in the history of childhood',
          en: 'Paragraph A: "One of the most hotly debated issues in the history of childhood" – "hotly debated" = "controversial".' },
        { q: 'What image did Ariès believe children had in Western Europe during the Middle Ages? ____', a: 'miniature adults', ev: 'children were regarded as miniature adults',
          en: 'Paragraph A: in the Middle Ages "children were regarded as miniature adults".' },
        { q: 'What historical event generated the need for a great amount of child labour to work long hours in the 18th and 19th centuries? ____', a: 'industrialization|industrialisation', ev: 'With industrialization in the eighteenth and nineteenth centuries, a new demand for child labour was created',
          en: 'Paragraph C: "With industrialization in the eighteenth and nineteenth centuries, a new demand for child labour was created".' },
        { q: 'What legal document initiated the protection of children from exploitation in the 19th century? ____', a: 'the Factory Act|Factory Act', ev: 'the Factory Act of 1833 signified the beginning of legal protection of children from exploitation',
          en: 'Paragraph D: "the Factory Act of 1833 signified the beginning of legal protection of children from exploitation".' },
        { q: 'What activities were more and more regarded as being preferable for almost all children in the 19th century? ____', a: 'play and education', ev: 'Childhood was increasingly seen as a time for play and education for all children',
          en: 'Paragraph D: "Childhood was increasingly seen as a time for play and education for all children".' },
        { q: 'Where are children expected to spend a large part of their day in modern society? ____', a: 'classroom|a classroom|the classroom|in a classroom', ev: 'all children were expected to spend a significant part of their day in a classroom',
          en: 'Paragraph F: "all children were expected to spend a significant part of their day in a classroom".' }
      ] }
  ]
};
