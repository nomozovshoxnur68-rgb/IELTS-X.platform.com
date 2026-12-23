/* Left-handed or Right-handed — Reading Passage 2, Questions 14–26 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'left-handed-or-right-handed',
  title: 'Left-handed or Right-handed',
  passageLabel: 'Passage 2',
  cardTypes: ['Matching Information', 'Matching Features', 'Yes No Not Given'],
  images: ['/assets/img/reading-part/left-handed-or-right-handed.jpg'],
  passage: `
A The probability that two right-handed people would have a left-handed child is only about 9.5 percent. The chance rises to 19.5 percent if one parent is a lefty and 26 percent if both parents are left-handed. The preference, however, could also stem from an infant's imitation of his parents. To test genetic influence, starting in the 1970s British biologist Marian Annett of the University of Leicester hypothesized that no single gene determines handedness. Rather, during fetal development, a certain molecular factor helps to strengthen the brain's left hemisphere, which increases the probability that the right hand will be dominant, because the left side of the brain controls the right side of the body, and vice versa. Among the minority of people who lack this factor, handedness develops entirely by chance. Research conducted on twins complicates the theory, however. One in five sets of identical twins involves one right-handed and one left-handed person, despite the fact that their genetic material is the same. Genes, therefore, are not solely responsible for handedness.

B Genetic theory is also undermined by results from Peter Hepper and his team at Queen's University in Belfast, Ireland. In 2004 the psychologists used ultrasound to show that by the 15th week of pregnancy, fetuses already have a preference as to which thumb they suck. In most cases, the preference continued after birth. At 15 weeks, though, the brain does not yet have control over the body's limbs. Hepper speculates that fetuses tend to prefer whichever side of the body is developing quicker and that their movements, in turn, influence the brain's development. Whether this early preference is temporary or holds up throughout development and infancy is unknown. Genetic predetermination is also contradicted by the widespread observation that children do not settle on either their right or left hand until they are two or three years old.

C But even if these correlations were true, they did not explain what actually causes left-handedness. Furthermore, specialization on either side of the body is common among animals. Cats will favor one paw over another when fishing toys out from under the couch. Horses stomp more frequently with one hoof than the other. Certain crabs motion predominantly with the left or right claw. In evolutionary terms, focusing power and dexterity in one limb is more efficient than having to train two, four or even eight limbs equally. Yet for most animals, the preference for one side or the other is seemingly random. The overwhelming dominance of the right hand is associated only with humans. That fact directs attention toward the brain's two hemispheres and perhaps toward language.

D Interest in hemispheres dates back to at least 1836. That year, at a medical conference, French physician Marc Dax reported on an unusual commonality among his patients. During his many years as a country doctor, Dax had encountered more than 40 men and women for whom speech was difficult, the result of some kind of brain damage. What was unique was that every individual suffered damage to the left side of the brain. At the conference, Dax elaborated on his theory, stating that each half of the brain was responsible for certain functions and that the left hemisphere controlled speech. Other experts showed little interest in the Frenchman's ideas. Over time, however, scientists found more and more evidence of people experiencing speech difficulties following injury to the left brain. Patients with damage to the right hemisphere most often displayed disruptions in perception or concentration. Major advancements in understanding the brain's asymmetry were made in the 1960s as a result of so-called split-brain surgery, developed to help patients with epilepsy. During this operation, doctors severed the corpus callosum – the nerve bundle that connects the two hemispheres. The surgical cut also stopped almost all normal communication between the two hemispheres, which offered researchers the opportunity to investigate each side's activity.

E In 1949 neurosurgeon Juhn Wada devised the first test to provide access to the brain's functional organization of language. By injecting an anesthetic into the right or left carotid artery, Wada temporarily paralyzed one side of a healthy brain, enabling him to more closely study the other side's capabilities. Based on this approach, Brenda Milner and the late Theodore Rasmussen of the Montreal Neurological Institute published a major study in 1975 that confirmed the theory that country doctor Dax had formulated nearly 140 years earlier: in 96 percent of right-handed people, language is processed much more intensely in the left hemisphere. The correlation is not as clear in lefties, however. For two thirds of them, the left hemisphere is still the most active language processor. But for the remaining third either the right side is dominant or both sides work equally, controlling different language functions. That last statistic has slowed acceptance of the notion that the predominance of right-handedness is driven by left-hemisphere dominance in language processing. It is not at all clear why language control should somehow have dragged the control of body movement with it. Some experts think one reason the left hemisphere reigns over language is because the organs of speech processing – the larynx and tongue – are positioned on the body's symmetry axis. Because these structures were centered, it may have been unclear, in evolutionary terms, which side of the brain should control them, and it seems unlikely that shared operation would result in smooth motor activity. Language and handedness could have developed preferentially for very different reasons as well. For example, some researchers, including evolutionary psychologist Michael C. Corballis of the University of Auckland in New Zealand, think that the origin of human speech lies in gestures. Gestures predated words and helped language emerge. If the left hemisphere began to dominate speech, it would have dominated gestures, too, and because the left brain controls the right side of the body, the right hand developed more strongly.

F Perhaps we will know more soon. In the meantime, we can revel in what, if any, differences handedness brings to our human talents. Popular wisdom says right-handed, left-brained people excel at logical, analytical thinking. Left-handed, right-brained individuals are thought to possess more creative skills and may be better at combining the functional features emergent in both sides of the brain. Yet some neuroscientists see such claims as pure speculation. Fewer scientists are ready to claim that left-handedness means greater creative potential. Yet lefties are prevalent among artists, composers and the generally acknowledged great political thinkers. Possibly if these individuals are among the lefties whose language abilities are evenly distributed between hemispheres, the intense interplay required could lead to unusual mental capabilities.

G Or perhaps some lefties become highly creative simply because they must be more clever to get by in our right-handed world. This battle, which begins during the very early stages of childhood, may lay the groundwork for exceptional achievements.
`,
  groups: [
    { type: 'matching',
      group: 'Reading Passage 2 has seven sections, A–G. Which section contains the following information? Write the correct letter, A–G, in boxes 14–18 on your answer sheet.',
      options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
      items: [
        { q: 'Preference of using one side of the body in animal species.', a: 'C', ev: 'specialization on either side of the body is common among animals',
          en: 'Section C: "specialization on either side of the body is common among animals" – cats, horses and crabs are the examples.' },
        { q: 'How likely one-handedness is born.', a: 'A', ev: 'The probability that two right-handed people would have a left-handed child is only about 9.5 percent',
          en: 'Section A gives the chances: 9.5, 19.5 and 26 percent, depending on the parents.' },
        { q: 'The age when the preference of using one hand is settled.', a: 'B', ev: 'children do not settle on either their right or left hand until they are two or three years old',
          en: 'Section B: children do not settle on one hand "until they are two or three years old".' },
        { q: 'Occupations usually found in left-handed population.', a: 'F', ev: 'lefties are prevalent among artists, composers and the generally acknowledged great political thinkers',
          en: 'Section F: "lefties are prevalent among artists, composers and the generally acknowledged great political thinkers".' },
        { q: "A reference to an early discovery of each hemisphere's function.", a: 'D', ev: 'each half of the brain was responsible for certain functions and that the left hemisphere controlled speech',
          en: 'Section D: in 1836 Marc Dax said that "each half of the brain was responsible for certain functions".' }
      ] },
    { type: 'matching', title: 'List of Findings',
      group: 'Look at the following researchers and the list of findings below. Match each researcher with the correct finding. Write the correct letter, A–G, in boxes 19–22 on your answer sheet.',
      options: ['A. Early language evolution is correlated to body movement and thus affects the preference of use of one hand.', 'B. No single biological component determines the handedness of a child.', 'C. Each hemisphere of the brain is in charge of different body functions.', 'D. Language process is mainly centered in the left hemisphere of the brain.', 'E. Speech difficulties are often caused by brain damage.', 'F. The rate of development of one side of the body has influence on hemisphere preference in the fetus.', 'G. Brain function already matures by the end of the fetal stage.'],
      items: [
        { q: 'Marian Annett', a: 'B', ev: 'hypothesized that no single gene determines handedness',
          en: 'Section A: Annett "hypothesized that no single gene determines handedness" – "gene" = "biological component".' },
        { q: 'Peter Hepper', a: 'F', ev: "fetuses tend to prefer whichever side of the body is developing quicker and that their movements, in turn, influence the brain's development",
          en: 'Section B: Hepper thinks fetuses "prefer whichever side of the body is developing quicker" and that this influences "the brain\'s development".' },
        { q: 'Brenda Milner & Theodore Rasmussen', a: 'D', ev: 'in 96 percent of right-handed people, language is processed much more intensely in the left hemisphere',
          en: 'Section E: their 1975 study confirmed that "language is processed much more intensely in the left hemisphere".' },
        { q: 'Michael Corballis', a: 'A', ev: 'the origin of human speech lies in gestures',
          en: 'Section E: Corballis thinks "the origin of human speech lies in gestures", so the right hand "developed more strongly" together with language.' }
      ] },
    { type: 'ynng',
      group: 'Do the following statements agree with the information given in Reading Passage 2? In boxes 23–26 on your answer sheet, write',
      items: [
        { q: 'The study of twins shows that genetic determination is not the only factor for left-handedness.', a: 'YES', ev: 'Genes, therefore, are not solely responsible for handedness',
          en: 'Section A, after the twin research: "Genes, therefore, are not solely responsible for handedness."' },
        { q: "Marc Dax's report was widely accepted in his time.", a: 'NO', ev: "Other experts showed little interest in the Frenchman's ideas",
          en: 'Section D: "Other experts showed little interest in the Frenchman\'s ideas" – the evidence came only over time.' },
        { q: 'Juhn Wada based his findings on his research of people with language problems.', a: 'NO', ev: 'Wada temporarily paralyzed one side of a healthy brain',
          en: 'Section E: Wada worked with "a healthy brain", paralysing one side of it for a short time, not with people who had language problems.' },
        { q: 'There tend to be more men with left-handedness than women.', a: 'NOT GIVEN', 
          en: 'The passage does not compare the number of left-handed men and women.' }
      ] }
  ]
};
