/* Radiocarbon Dating – The Profile of Nancy Athfield — Reading Passage 1, Questions 1–13 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'radiocarbon-dating',
  title: 'Radiocarbon Dating – The Profile of Nancy Athfield',
  passageLabel: 'Passage 1',
  cardTypes: ['True False Not Given', 'Flow-chart Completion'],
  images: ['/assets/img/reading-part/radiocarbon-dating.jpg'],
  passage: `
A Have you ever picked up a small stone off the ground and wondered how old it was? Chances are, that stone has been around many more years than your own lifetime. Many scientists share this curiosity about the age of inanimate objects like rocks, fossils and precious stones. Knowing how old an object is can provide valuable information about our prehistoric past. In most societies, human beings have kept track of history through writing. However, scientists are still curious about the world before writing, or even the world before humans. Studying the age of objects is our best way to piece together histories of our prehistoric past. One such method of finding the age of an object is called radiocarbon dating. This method can find the age of any object based on the kind of particles and atoms that are found inside of the object. Depending on what elements the object is composed of, radiocarbon can be a reliable way to find an object's age. One famous specialist in this method is the researcher Nancy Athfield. Athfield studied the ancient remains found in the country of Cambodia. Many prehistoric remains were discovered by the local people of Cambodia. These objects were thought to belong to some of the original groups of humans that first came to the country of Cambodia. The remains had never been scientifically studied, so Nancy was greatly intrigued by the opportunity to use modern methods to discover the true age of these ancient objects.

B Athfield had this unique opportunity because her team, comprised of scientists and filmmakers, was in Cambodia working on a documentary. The team was trying to discover evidence to prove a controversial claim in history: that Cambodia was the resting place for the famous royal family of Angkor. At that time, written records and historic accounts conflicted on the true resting place. Many people across the world disagreed over where the final resting place was. For the first time, Athfield and her team had a chance to use radiocarbon dating to find new evidence. They had a chance to solve the historic mystery that many had been arguing over for years.

C Athfield and her team conducted radiocarbon dating of many of the ancient objects found in the historic site of Angkor Wat. Nancy found the history of Angkor went back to as early as 1620. According to historical records, the remains of the Angkor royal family were much younger than that, so this evidence cast a lot of doubt as to the status of the ancient remains. The research ultimately raised more questions. If the remains were not of the royal family, then whose remains were being kept in the ancient site? Athfield's team left Cambodia with more questions unanswered. Since Athfield's team studied the remains, new remains have been unearthed at the ancient site of Angkor Wat, so it is possible that these new remains could be the true remains of the royal family. Nancy wished to come back to continue her research one day.

D In her early years, the career of Athfield was very unconventional. She didn't start her career as a scientist. At the beginning, she would take any kind of job to pay her bills. Most of them were low-paying jobs or brief community service opportunities. She worked often but didn't know what path she would ultimately take. But eventually, her friend suggested that Athfield invest in getting a degree. The friend recommended that Athfield attend a nearby university. Though doubtful of her own qualifications, she applied and was eventually accepted by the school. It was there that she met Willard Libby, the inventor of radiocarbon dating. She took his class and soon had the opportunity to complete hands-on research. She soon realised that science was her passion. After graduation, she quickly found a job in a research institution.

E After college, Athfield's career in science blossomed. She eventually married, and her husband landed a job at the prestigious organisation GNN. Athfield joined her husband in the same organisation, and she became a lab manager in the institution. She earned her PhD in scientific research, and completed her studies on a kind of rat in New Zealand. There, she created original research and found many flaws in the methods being used in New Zealand laboratories. Her research showed that the subject's diet led to the fault in the earlier research. She was seen as an expert by her peers in New Zealand, and her opinion and expertise were widely respected. She had come a long way from her old days of working odd jobs. It seemed that Athfield's career was finally taking off.

F But Athfield's interest in scientific laboratories wasn't her only interest. She didn't settle down in New Zealand. Instead, she expanded her areas of expertise. Athfield eventually joined the field of Anthropology, the study of human societies, and became a well-qualified archaeologist. It was during her blossoming career as an archaeologist that Athfield became involved with the famous Cambodia project. Even as the filmmakers ran out of funding and left Cambodia, Athfield continued to stay and continue her research.

G In 2003, the film was finished in uncertain conclusions, but Nancy continued her research on the ancient ruins of Angkor Wat. This research was not always easy. Her research was often delayed by lack of funding, and government paperwork. Despite her struggles, she committed to finishing her research. Finally, she made a breakthrough. Using radiocarbon dating, Athfield completed a database for the materials found in Cambodia. As a newcomer to Cambodia, she lacked a complete knowledge of Cambodian geology, which made this feat even more difficult. Through steady determination and ingenuity, Athfield finally completed the database. Though many did not believe she could finish, her research now remains an influential and tremendous contribution to geological sciences in Cambodia. In the future, radiocarbon dating continues to be a valuable research skill. Athfield will be remembered as one of the first to bring this scientific method to the study of the ancient ruins of Angkor Wat.
`,
  groups: [
    { type: 'tfng',
      group: 'Do the following statements agree with the information given in Reading Passage 1? In boxes 1–7 on your answer sheet, write',
      items: [
        { q: 'Nancy Athfield first discovered the ancient remains in Cambodia.', a: 'FALSE',
          ev: 'Many prehistoric remains were discovered by the local people of Cambodia',
          en: 'Paragraph A: the remains "were discovered by the local people of Cambodia", not by Athfield. She only studied them.' },
        { q: 'The remains found in Cambodia were in good condition.', a: 'NOT GIVEN',
          ev: 'The remains had never been scientifically studied',
          en: 'The passage says the remains "had never been scientifically studied", but nothing about the condition they were in.' },
        { q: 'Nancy took some time off from her regular work to do research in Cambodia.', a: 'NOT GIVEN',
          ev: 'her team, comprised of scientists and filmmakers, was in Cambodia working on a documentary',
          en: 'She was in Cambodia with a documentary team. The passage does not say whether she took time off from a regular job.' },
        { q: 'The Cambodian government asked Nancy to radiocarbon date the remains.', a: 'FALSE',
          ev: 'Athfield had this unique opportunity because her team, comprised of scientists and filmmakers, was in Cambodia working on a documentary',
          en: 'Paragraph B gives a different reason: she had the opportunity "because her team … was in Cambodia working on a documentary", not because the government asked her.' },
        { q: 'The filmmakers aimed to find out how Angkor was rebuilt.', a: 'FALSE',
          ev: 'The team was trying to discover evidence to prove a controversial claim in history: that Cambodia was the resting place for the famous royal family of Angkor',
          en: 'Their aim was to prove that Cambodia was "the resting place for the famous royal family of Angkor", not to learn how Angkor was rebuilt.' },
        { q: 'Nancy initially doubted whether the royal family was hidden in Cambodia.', a: 'NOT GIVEN',
          ev: 'Many people across the world disagreed over where the final resting place was',
          en: 'The passage says that many people disagreed about the resting place, but it does not say what Nancy herself thought at the beginning.' },
        { q: 'Nancy disproved the possibility that the remains belonged to the Angkor royal family.', a: 'TRUE',
          ev: 'the remains of the Angkor royal family were much younger than that, so this evidence cast a lot of doubt as to the status of the ancient remains',
          en: 'Paragraph C: her dating went back to 1620, while the royal family\'s remains "were much younger than that" – so the remains she studied did not fit the royal family.' }
      ] },
    { type: 'completion', title: 'The Career of Nancy Athfield',
      group: 'Complete the flow-chart below. Choose ONE WORD ONLY from the passage for each answer. Write your answers in boxes 8–13 on your answer sheet.',
      items: [
        { q: 'During her mid-teens, Nancy wasn\'t expected to attend ____. Willard Libby later helped Nancy to find that she was interested in science.', a: 'university',
          ev: 'The friend recommended that Athfield attend a nearby university',
          en: 'Paragraph D: she started with low-paying jobs and was "doubtful of her own qualifications"; only later did a friend recommend that she "attend a nearby university".' },
        { q: 'Her PhD degree was researching when a kind of ____ first went into New Zealand.', a: 'rat',
          ev: 'completed her studies on a kind of rat in New Zealand',
          en: 'Paragraph E: she earned her PhD and "completed her studies on a kind of rat in New Zealand".' },
        { q: 'Her research showed that the subject\'s ____ accounted for the fault in the earlier research.', a: 'diet',
          ev: "Her research showed that the subject's diet led to the fault in the earlier research",
          en: 'Paragraph E: "the subject\'s diet led to the fault in the earlier research" – "led to" = "accounted for".' },
        { q: 'She was a professional ____ before she went back to Cambodia in 2003.', a: 'archaeologist',
          ev: 'became a well-qualified archaeologist',
          en: 'Paragraph F: she "became a well-qualified archaeologist" – "well-qualified" = "professional".' },
        { q: 'When she returned to Cambodia, the lack of ____ was a barrier for her research.', a: 'funding',
          ev: 'Her research was often delayed by lack of funding',
          en: 'Paragraph G: "Her research was often delayed by lack of funding, and government paperwork."' },
        { q: 'Then she compiled the ____ of the Cambodia radiocarbon dating of the ancients. After that, the lack of a detailed map of the geology of Cambodia became a hindrance to her research.', a: 'database',
          ev: 'Athfield completed a database for the materials found in Cambodia',
          en: 'Paragraph G: "Using radiocarbon dating, Athfield completed a database for the materials found in Cambodia" – "completed" = "compiled".' }
      ] }
  ]
};
