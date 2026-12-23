/* Musical Maladies — Reading Passage 1, Questions 1–10 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'musical-maladies',
  title: 'Musical Maladies',
  passageLabel: 'Passage 1',
  cardTypes: ['Multiple Choice', 'Yes No Not Given'],
  passage: `
A Music and the brain are both endlessly fascinating subjects, and as a neuroscientist specializing in auditory learning and memory, I find them especially intriguing. So I had high expectations of Musicophilia, the latest offering from neurologist and prolific author Oliver Sacks. And I confess to feeling a little guilty reporting that my reactions to the book are mixed.

B Sacks himself is the best part of Musicophilia. He richly documents his own life in the book and reveals highly personal experiences. The photograph of him on the cover of the book – which shows him wearing headphones, eyes closed, clearly enchanted as he listens to Alfred Brendel perform Beethoven's Pathétique Sonata – makes a positive impression that is borne out by the contents of the book. Sacks's voice throughout is steady and erudite but never pontifical. He is neither self-conscious nor self-promoting.

C The preface gives a good idea of what the book will deliver. In it Sacks explains that he wants to convey the insights gleaned from the "enormous and rapidly growing body of work on the neural underpinnings of musical perception and imagery, and the complex and often bizarre disorders to which these are prone." He also stresses the importance of "the simple art of observation" and the richness of the human context. He wants to combine "observation and description with the latest in technology," he says, and to imaginatively enter into the experience of his patients and subjects. The reader can see that Sacks, who has been practicing neurology for 40 years, is torn between the old-fashioned path of observation and the new-fangled, high-tech approach: he knows that he needs to take heed of the latter but his heart lies with the former.

D The book consists mainly of detailed descriptions of cases, most of them involving patients whom Sacks has seen in his practice. Brief discussions of contemporary neuroscientific reports are sprinkled liberally throughout the text. Part I, "Haunted by Music," begins with the strange case of Tony Cicoria, a nonmusical, middle-aged surgeon who was consumed by a love of music after being hit by lightning. He suddenly began to crave listening to piano music, which he had never cared for in the past. He started to play the piano and then to compose music, which arose spontaneously in his mind in a torrent of notes. How could this happen? Was the cause psychological? (He had had a near-death experience when the lightning struck him.) Or was it the direct result of a change in the auditory regions of his cerebral cortex? Electro-encephalography (EEG) showed his brain waves to be normal in the mid-1990s, just after his trauma and subsequent conversion to music. There are now more sensitive tests, but Cicoria has declined to undergo them; he does not want to delve into the causes of his musicality. What a shame!

E Part II, "A Range of Musicality," covers a wider variety of topics, but unfortunately some of the chapters offer little or nothing that is new. For example, chapter 13, which is five pages long, merely notes that the blind often have better hearing than the sighted. The most interesting chapters are those that present the strangest cases. Chapter 8 is about "amusia," an inability to hear sounds as music, and "dysharmonia," a highly specific impairment of the ability to hear harmony, with the ability to understand melody left intact. Such specific dissociations are found throughout the cases Sacks recounts.

F To Sacks's credit, part III, "Memory, Movement and Music," brings us into the underappreciated realm of music therapy. Chapter 16 explains how "melodic intonation therapy" is being used to help expressive aphasic patients (those unable to express their thoughts verbally following a stroke or other cerebral incident) once again become capable of fluent speech. In chapter 20, Sacks demonstrates the near-miraculous power of music to animate Parkinson's patients and other people with severe movement disorders, even those who are frozen into odd postures. Scientists cannot yet explain how music achieves this effect.

G To readers who are unfamiliar with neuroscience and music behavior, Musicophilia may be something of a revelation. But the book will not satisfy those seeking the causes and implications of the phenomena Sacks describes. For one thing, Sacks appears to be more at ease discussing patients than discussing experiments. And he tends to be rather uncritical in accepting scientific findings and theories.

H It's true that the causes of music-brain oddities remain poorly understood. However, Sacks could have done more to draw out some of the implications of the careful observations that he and other neurologists have made and of the treatments that have been successful. For example, he might have noted that the many specific dissociations among components of music comprehension, such as loss of the ability to perceive harmony but not melody, indicate that there is no music center in the brain. Because many people who read the book are likely to believe in the brain localization of all mental functions, this was a missed educational opportunity.

I Another conclusion one could draw is that there seem to be no cures for neurological problems involving music. A drug can alleviate a symptom in one patient and aggravate it in another, or can have both positive and negative effects in the same patient. Treatments mentioned seem to be almost exclusively antiepileptic medications, which "damp down" the excitability of the brain in general; their effectiveness varies widely.

J Finally, in many of the cases described here the patient with music-brain symptoms is reported to have "normal" EEG results. Although Sacks recognizes the existence of new technologies, among them far more sensitive ways to analyze brain waves than the standard neurological EEG test, he does not call for their use. In fact, although he exhibits the greatest compassion for patients, he conveys no sense of urgency about the pursuit of new avenues in the diagnosis and treatment of music-brain disorders. This absence echoes the book's preface, in which Sacks expresses fear that "the simple art of observation may be lost" if we rely too much on new technologies. He does call for both approaches, though, and we can only hope that the neurological community will respond.
`,
  groups: [
    { type: 'mcq',
      group: 'Choose the correct letter, A, B, C or D. Write the correct letter in boxes 1–4 on your answer sheet.',
      items: [
        { q: 'Why does the writer have mixed feelings about the book?', a: 'B',
          opts: ['A. The guilty feeling made him so.', 'B. The writer expected it to be better than it was.', 'C. Sacks failed to include his personal stories in the book.', 'D. This is the only book written by Sacks.'],
          ev: 'So I had high expectations of Musicophilia',
          en: 'Paragraph A: "I had high expectations of Musicophilia" but "my reactions to the book are mixed" – it was not as good as he expected. Guilt is the result, not the reason; C is wrong (he "richly documents his own life").' },
        { q: 'What is the best part of the book?', a: 'C',
          opts: ['A. the photo of Sacks listening to music', 'B. the tone of voice of the book', 'C. the autobiographical description in the book', 'D. the description of Sacks\'s wealth'],
          ev: 'Sacks himself is the best part of Musicophilia. He richly documents his own life in the book',
          en: 'Paragraph B: "Sacks himself is the best part of Musicophilia. He richly documents his own life in the book and reveals highly personal experiences."' },
        { q: 'In the preface, what did Sacks try to achieve?', a: 'A',
          opts: ['A. come to terms with the new technologies', 'B. give a detailed description of various musical disorders', 'C. explain how people understand music', 'D. explain why he needs to do away with simple observation'],
          ev: 'he knows that he needs to take heed of the latter but his heart lies with the former',
          en: 'Paragraph C: he wants to combine observation "with the latest in technology" – "he knows that he needs to take heed of" the high-tech approach, although his heart lies with observation.' },
        { q: 'What is disappointing about Tony Cicoria\'s case?', a: 'A',
          opts: ['A. He refuses to have further tests.', 'B. He can\'t determine the cause of his sudden musicality.', 'C. He nearly died because of the lightning.', 'D. His brain waves were too normal to show anything.'],
          ev: 'There are now more sensitive tests, but Cicoria has declined to undergo them',
          en: 'Paragraph D: "There are now more sensitive tests, but Cicoria has declined to undergo them ... What a shame!"' }
      ] },
    { type: 'ynng',
      group: 'Do the following statements agree with the views of the writer in Reading Passage 1? In boxes 5–10 on your answer sheet, write',
      items: [
        { q: 'It is difficult to give a well-reputed writer a less than favourable review.', a: 'YES',
          ev: 'I confess to feeling a little guilty reporting that my reactions to the book are mixed',
          en: 'Paragraph A: the writer feels "a little guilty reporting that my reactions to the book are mixed" – a mixed review of the famous Sacks is uncomfortable.' },
        { q: 'Beethoven\'s Pathétique Sonata is a good treatment for musical disorders.', a: 'NOT GIVEN',
          en: 'The sonata is only what Sacks listens to in the cover photograph; nothing is said about it as a treatment.' },
        { q: 'Sacks believes technological methods are not important compared with observation when studying his patients.', a: 'NO',
          ev: 'he knows that he needs to take heed of the latter',
          en: 'Sacks "knows that he needs to take heed of" the high-tech approach and "does call for both approaches", so he does not think technology is unimportant.' },
        { q: 'It is difficult to understand why music therapy is undervalued.', a: 'NOT GIVEN',
          en: 'Paragraph F calls music therapy "underappreciated", but the writer does not say whether the reason is hard to understand.' },
        { q: 'Sacks should have more scepticism about other theories and findings.', a: 'YES',
          ev: 'he tends to be rather uncritical in accepting scientific findings and theories',
          en: 'Paragraph G criticises Sacks: "he tends to be rather uncritical in accepting scientific findings and theories".' },
        { q: 'Sacks is impatient to use new testing methods.', a: 'NO',
          ev: 'he conveys no sense of urgency about the pursuit of new avenues in the diagnosis and treatment',
          en: 'Paragraph J: "he does not call for their use" and "conveys no sense of urgency about the pursuit of new avenues".' }
      ] }
  ]
};
