'use strict';
/* The Life of Louis Braille — Reading Passage 1, Questions 1–13. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-life-of-louis-braille',
  title: 'The Life of Louis Braille',
  passageLabel: 'Passage 1',
  cardTypes: ['Notes Completion', 'True False Not Given'],
  subtitle: 'Teacher and advocate for the blind, Louis Braille designed the coding system, based on patterns of raised dots, by which the blind can read through touch',
  text: `
Louis Braille was born in Coupvray, France on January 4, 1809, the only child of Louis and Constance Braille. His father made leather saddles and harnesses for farmers in the area. At the age of three, while playing in his father's shop, young Louis was struck in the eye by a tool. Within weeks of the accident, the infection that had developed in his eyes took away his sight completely. Although there were few options for blind people at that time, Braille's parents wanted their son to be educated. He attended school in their village with sighted children and followed the lessons through listening alone. He was an excellent student, mostly because of his exceptional memory.

In 1819 Braille received a scholarship that enabled him to attend the Institut National des Jeunes Aveugles (National Institute of Blind Youth) in Paris, France. He continued to excel in his studies and also began playing the piano and organ. The same year Braille entered the school, Captain Charles Barbier invented sonography, or night writing, a system of embossed symbols standing out from the surface that soldiers adopted to communicate silently at night on the battlefield. The fifteen-year-old Braille was inspired by a lecture Barbier gave at the Institute a few years later. Braille adapted Barbier's system to replace the awkward embossed-word books in the Institute's library, which were the only thing he and his classmates could use up to that point.

Louis Braille was one of many people at the school who found Barbier's system promising; but he also discovered its shortcomings. It was quite complex (soldiers had difficulty learning it) and it was based on sounds rather than letters. Braille spent three years developing a much simpler system. Braille began experimenting with shapes cut from leather as well as nails and tacks hammered into boards. He finally settled on a six-dot code, based on the twenty-six letters of the alphabet, which could be recognized with a single contact of one finger.

By changing the number and placement of dots, he coded letters, punctuation, numbers, familiar words, scientific symbols, mathematical and musical notation, and capitalization. With the right hand the reader touched individual dots, and with the left hand he or she moved toward the next line, grasping the text as smoothly and rapidly as sighted readers. Using the Braille system, students were also able to take notes and write essays by punching dots into paper with pointed instrument that was lined up with a metal guide. This writing technique devised by Braille was known as decapoint and it was later developed by one of his colleagues into a machine that operated like a typewriter.

At the age of twenty, Braille published a written account describing the use of his coded system. In 1837 he issued a second publication featuring an expanded system of coding text. King Louis Philippe (1773-1850) praised the system publicly after a demonstration at the Paris Exposition of Industry in 1834, and Braille's fellow students loved it. However, Braille's system proved to be controversial at the Institute. The school's director, Alexandre François Pignier, supported using the Braille system, but Pierre-Armand Dufau banned it when he became director of the school in 1840. Sighted instructors and school board members worried that growing numbers of well-educated blind individuals might take away their jobs so they decided to stick with the embossed-letter system. Nonetheless, by 1850, when illness forced Louis Braille to retire from teaching, his six-dot method was well on its way to widespread acceptance.

Braille's ear for music enabled him to become an accomplished cellist and organist. Later in life, his musical talents led him to play the organ all over France, where he became famous as a musician, composer, and teacher. Unfortunately, he grew seriously ill with incurable tuberculosis (a lung infection) in 1835. Shortly before his death, a former student of his, a blind musician, gave a performance in Paris. She made a point of letting the audience know that she had learned everything she knew using the forgotten system developed by the now-dying Braille. This created renewed interest and a revival of the Braille system, although it was not fully accepted until 1854, two years after the inventor's death. The system underwent alteration from time to time. The version employed today was first used in the United States in 1860 at the Missouri School for the Blind.
`,
  groups: [
    { type: 'notes', limit: 1, title: 'Louis Braille', lines: ['## Early life', '- was born in Coupvray in 1809', '- became blind as the result of an {{}} in the eye', '- excelled at the local school on account of his outstanding memory', '## National Institute of Blind Youth, Paris', '- Braille was awarded a scholarship', '- Captain Charles Barbier developed sonography, based on a system originally used by {{}}', '- Braille became aware of sonography after attending Barbier’s {{}}', '## The development of the Braille system', 'Problems with Barbier’s system:', '- too complex', '- {{}} were used as its basis instead of letters', 'Braille’s system:', '- was based on the alphabet', '- could be recognised with the touch of an individual {{}}', '- the left hand takes readers to the following {{}} while the right hand touches dots', '- blind students could write using Braille’s method called {{}}'], p: 1, items: [
      { a: 'infection', ev: 'the infection that had developed in his eyes took away his sight completely', en: 'The accident led to an infection.', uz: 'Ko‘zidagi yallig‘lanish (infeksiya) uni ko‘r qilgan.' },
      { a: 'soldiers', ev: 'that soldiers adopted to communicate silently at night on the battlefield', en: 'Night writing was used by soldiers.', uz: 'Bu tizimdan askarlar tunda foydalangan.' },
      { a: 'lecture', ev: 'was inspired by a lecture Barbier gave at the Institute', en: 'He learned about it from the lecture.', uz: 'Brayl Barbier ma’ruzasidan ilhomlangan.' },
      { a: 'sounds', ev: 'it was based on sounds rather than letters', en: '“Rather than” = instead of.', uz: 'Barbier tizimi harflarga emas, tovushlarga asoslangan.' },
      { a: 'finger', ev: 'which could be recognized with a single contact of one finger', en: '“A single contact” = the touch.', uz: 'Belgini bitta barmoq bilan tanish mumkin edi.' },
      { a: 'line', ev: 'with the left hand he or she moved toward the next line', en: '“Next” = following.', uz: 'Chap qo‘l keyingi qatorga o‘tadi.' },
      { a: 'decapoint', ev: 'This writing technique devised by Braille was known as decapoint', en: 'The writing method was called decapoint.', uz: 'Yozish usuli “decapoint” deb atalgan.' }
    ] },
    { type: 'tfng', p: 1, items: [
      { q: 'Braille received financial assistance from King Louis Philippe.', a: 'NOT GIVEN', ev: 'praised the system publicly after a demonstration', en: 'The king praised the system; money is not mentioned.', uz: 'Qirol tizimni maqtagan, pul bergani aytilmagan.' },
      { q: 'Braille’s invention was rejected by students at the National Institute of Blind Youth.', a: 'FALSE', ev: 'Braille’s fellow students loved it', en: 'The students loved it; the school board and some teachers did not want it.', uz: 'Talabalar bu tizimni juda yoqtirgan.' },
      { q: 'Sighted teachers at the National Institute of Blind Youth felt threatened by Braille’s reading system.', a: 'TRUE', ev: 'worried that growing numbers of well-educated blind individuals might take away their jobs', en: 'They were afraid of losing their jobs.', uz: 'O‘qituvchilar ishsiz qolishdan qo‘rqqan.' },
      { q: 'Braille’s students visited him after his retirement.', a: 'NOT GIVEN', ev: 'illness forced Louis Braille to retire from teaching', en: 'A former student gave a concert, but visits are not mentioned.', uz: 'Talabalar uni ko‘rgani borgani aytilmagan.' },
      { q: 'Braille’s system became popular again after it was promoted by a musician.', a: 'TRUE', ev: 'This created renewed interest and a revival of the Braille system', en: 'A blind musician told the audience about it at her performance.', uz: 'Ko‘r musiqachi tufayli tizimga qiziqish qayta uyg‘ongan.' },
      { q: 'The Braille system that is currently used is unchanged from Braille’s original invention.', a: 'FALSE', ev: 'The system underwent alteration from time to time', en: '“Alteration” = change.', uz: 'Tizim vaqti-vaqti bilan o‘zgartirilgan.' }
    ] }
  ],
  /* word (part of speech) | definition | o‘zbekcha   – the example sentence is found in the passage */
  vocab: `
harness (n) | leather straps for a horse | egar-jabduq
sighted (adj) | able to see | ko‘radigan
exceptional (adj) | unusually good | ajoyib, noyob
embossed (adj) | with a raised pattern | bo‘rtma
awkward (adj) | difficult to use | noqulay
shortcoming (n) | a fault or weakness | kamchilik
devise (v) | to invent a method | o‘ylab topmoq
controversial (adj) | causing disagreement | bahsli
widespread (adj) | existing among many people | keng tarqalgan
accomplished (adj) | very good at something | mohir
incurable (adj) | that cannot be cured | davolab bo‘lmaydigan
revival (n) | becoming popular again | qayta jonlanish
alteration (n) | a change | o‘zgartirish
`
};
