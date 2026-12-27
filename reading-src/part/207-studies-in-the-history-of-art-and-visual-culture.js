'use strict';
/* Studies in the History of Art and Visual Culture — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'studies-in-the-history-of-art-and-visual-culture',
  title: 'Studies in the History of Art and Visual Culture',
  subtitle: 'Postgraduate course overview and optional modules',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
The Department of the History of Art, which operates within the Faculty of History, offers a one-year postgraduate course in the History of Art and Visual Culture. We welcome applicants from a broad range of backgrounds and do not require students to have a first degree in art history. In addition to a compulsory course on Theory and Methods, students take two one-term optional courses, and write a 15,000-word dissertation on a topic of their choice. The course aims to redefine art history and includes a broader range of objects and visual media than other art history courses.

## Theory and Methods

This core course provides an advanced introduction to the major methodological issues and traditions of art history. The course is organised around a series of issues that relate to the production of art and people's responses to it. Students will discuss these issues in small weekly classes. In lectures, tutors consider works of art from a variety of cultures to demonstrate that context and artistic method are important aspects of art history.

## Choosing Courses

The optional courses listed below are not available every year and prospective students are advised to check availability. Students should note there may be some restrictions on combining particular courses. Students wishing to take a course not in the list but offered by the Faculty of History will need permission from the relevant Course Tutor. An application should then be made by the candidate's supervisor.

## Authenticity and Replication

This course is designed to give students exposure to a central issue of the visual arts in an inter-disciplinary and cross-cultural framework. It uses case studies to explore the idea of 'the real' or 'the authentic' in both images and objects. Contexts range from ancient Greece and Rome to early modern China and contemporary art, including works seen as genuine as well as works regarded as fraudulent. The course makes particularly extensive use of trips to museums to view actual objects and images.

## French Painting 1880–1912

The course examines the development of Post-impressionist painting between 1880 and 1912, at which point Cubism began to have a major impact. Rather than tracing a history of styles or individuals, we consider how artistic practices were closely linked to contemporary developments. The rise of new forms of image distribution, including cinema, will be addressed, as well as the changing role of painting in the public sphere.

## Medieval European Art

This course addresses two problems central to the history of art: the roots of artistic invention, and suitable methods for instructing on technique. During this period, young would-be artists acted as assistants to a master painter in his workshop. With this type of training, what was the scope for originality, and how was stylistic change encouraged? These issues are brought into focus by the changing visual culture of late-medieval Europe, between the twelfth and the fifteenth centuries.

## Reception of Classical European Art

From the fourteenth century the discovery of classical antiquities inspired contemporary artists. The course focuses on sculpture, painting and architecture in Britain. Painting is studied through the designs painted on vases, particularly Athenian and South Italian. Architecture is examined through the ancient Greek temples that were excavated in the nineteenth century and also replicated in miniature for sale to travelers.

## Women, Art and Culture in Early Modern Europe

This course explores the various roles played by women in the production and reception of art and architecture in fifteenth- to seventeenth-century Europe. The course will examine the careers of professional women artists working in Northern and Southern Europe. We also consider how famous women patrons, such as Isabella d'Este and Catherine de Medici, influenced the careers of artists. Another topic is the representation of women in the visual arts, for example as sitters for state portraits and marriage paintings.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Applicants to the department must have previously studied art history.', a: 'FALSE', ev: 'do not require students to have a first degree in art history', en: 'FALSE. Paragraph 1: “do not require students to have a first degree in art history”. “Not require” = it is not a must.', uz: 'FALSE. 1-xatbosh: San’at tarixi bo‘yicha diplom talab qilinmaydi.' },
        { q: 'Students can choose two optional courses instead of the Theory and Methods course.', a: 'FALSE', ev: 'In addition to a compulsory course on Theory and Methods, students take two one-term optional courses', en: 'FALSE. Paragraph 1: “In addition to a compulsory course on Theory and Methods, students take two one-term optional courses”. The Theory course is compulsory.', uz: 'FALSE. 1-xatbosh: “Theory and Methods” majburiy, uni almashtirib bo‘lmaydi.' },
        { q: 'The course organisers had more problems collecting art objects from some historical periods than others.', a: 'NOT GIVEN', ev: 'Contexts range from ancient Greece and Rome to early modern China and contemporary art', en: 'NOT GIVEN. Paragraph 4: “Contexts range from ancient Greece and Rome to early modern China and contemporary art”. Problems with collecting objects are not mentioned.', uz: 'NOT GIVEN. 4-xatbosh: San’at buyumlarini yig‘ishdagi muammolar haqida gap yo‘q.' },
        { q: 'The Theory and Methods course focuses on the way art is made and perceived.', a: 'TRUE', ev: 'a series of issues that relate to the production of art and people\'s responses to it', en: 'TRUE. Paragraph 2: “a series of issues that relate to the production of art and people\'s responses to it”. “Production” = made; “responses” = perceived.', uz: 'TRUE. 2-xatbosh: Kurs san’at qanday yaratilishi va qabul qilinishi haqida.' },
        { q: 'Students will be able to do any of the optional courses that are listed.', a: 'FALSE', ev: 'The optional courses listed below are not available every year', en: 'FALSE. Paragraph 3: “The optional courses listed below are not available every year”. There are also restrictions on combining courses.', uz: 'FALSE. 3-xatbosh: Kurslarning hammasi har yili ochilmaydi.' },
        { q: 'Students may be able to take an unlisted course if they get the appropriate approval.', a: 'TRUE', ev: 'Students wishing to take a course not in the list but offered by the Faculty of History will need permission from the relevant Course Tutor', en: 'TRUE. Paragraph 3: “Students wishing to take a course not in the list but offered by the Faculty of History will need permission from the relevant Course Tutor”. “Permission” = approval.', uz: 'TRUE. 3-xatbosh: Ruxsat olinsa, ro‘yxatda yo‘q kursni ham olish mumkin.' }
      ] },
    { type: 'notes', p: 1, title: 'Optional Courses', limit: 1, lines: ['## Authenticity and Replication', '- genuine art is studied alongside that considered {{}}', '- art objects are studied in {{}}', '## French Painting 1880–1912', '- covers the period up to when {{}} started to be prominent', '- looks at connections between art and new developments such as {{}}', '## Medieval European Art', '- considers how artists could be original when taught by an expert in a {{}}', '## Reception of Classical European Art', '- painting is examined by looking at the decoration of {{}}', '- architecture is assessed by studying 19th-century models bought by {{}}'],
      items: [
        { a: 'fraudulent', ev: 'works seen as genuine as well as works regarded as fraudulent', en: 'fraudulent. Paragraph 4: “works seen as genuine as well as works regarded as fraudulent”. “Regarded as” = considered.', uz: 'fraudulent. 4-xatbosh: Haqiqiy asarlar bilan birga soxtalari (fraudulent) ham o‘rganiladi.' },
        { a: 'museums', ev: 'makes particularly extensive use of trips to museums to view actual objects', en: 'museums. Paragraph 4: “makes particularly extensive use of trips to museums to view actual objects”. Objects are seen in museums.', uz: 'museums. 4-xatbosh: Buyumlar muzeylarda (museums) ko‘riladi.' },
        { a: 'Cubism', ev: 'at which point Cubism began to have a major impact', en: 'Cubism. Paragraph 5: “at which point Cubism began to have a major impact”. “Major impact” = prominent.', uz: 'Cubism. 5-xatbosh: Kurs kubizm (Cubism) kuchaygan 1912-yilgacha bo‘lgan davrni qamraydi.' },
        { a: 'cinema', ev: 'The rise of new forms of image distribution, including cinema', en: 'cinema. Paragraph 5: “The rise of new forms of image distribution, including cinema”. “Including” = such as.', uz: 'cinema. 5-xatbosh: Yangi rivojlanishlarga kino (cinema) misol qilingan.' },
        { a: 'workshop', ev: 'young would-be artists acted as assistants to a master painter in his workshop', en: 'workshop. Paragraph 6: “young would-be artists acted as assistants to a master painter in his workshop”. “Master painter” = an expert.', uz: 'workshop. 6-xatbosh: Yosh rassomlar ustaxonada (workshop) o‘rgangan.' },
        { a: 'vases', ev: 'Painting is studied through the designs painted on vases', en: 'vases. Paragraph 7: “Painting is studied through the designs painted on vases”. “Designs” = decoration.', uz: 'vases. 7-xatbosh: Rassomlik guldonlardagi (vases) naqshlar orqali o‘rganiladi.' },
        { a: 'travelers|travellers', ev: 'replicated in miniature for sale to travelers', en: 'travelers. Paragraph 7: “replicated in miniature for sale to travelers”. “In miniature” = small models.', uz: 'travelers. 7-xatbosh: Kichik nusxalar sayohatchilarga (travelers) sotilgan.' }
      ] }
  ],
  vocab: `
compulsory (adj) | that must be done | majburiy
dissertation (n) | a long piece of academic writing | dissertatsiya
prospective (adj) | likely to become | bo‘lajak
restriction {restrictions} (n) | a limit or rule | cheklov
authenticity (n) | the quality of being real | haqiqiylik
replication (n) | the act of making a copy | nusxa ko‘chirish
fraudulent (adj) | false, made to deceive | soxta
contemporary (adj) | of the present or the same time | zamonaviy
distribution (n) | the way something is spread | tarqatish
originality (n) | the quality of being new and different | o‘ziga xoslik
antiquity {antiquities} (n) | an object from ancient times | qadimiy yodgorlik
excavate {excavated} (v) | to dig out of the ground | qazib olmoq
patron {patrons} (n) | a person who supports artists with money | homiy
`
};
