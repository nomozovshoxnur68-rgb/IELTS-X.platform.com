'use strict';
/* What Is Social History? — Reading Passage 3, Questions 27–40. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'what-is-social-history',
  title: 'What Is Social History?',
  passageLabel: 'Passage 3',
  cardTypes: ['Summary Completion', 'Yes No Not Given', 'Multiple Choice'],
  text: `
Ever since its elevation to the status of an academic discipline, history has been very largely concerned with problems of its own making. These may be gaps which the young researcher is advised by supervisors to fill; or established views which he or she is encouraged to challenge. In either case, the need for the researcher to provide new insights in order to gain professional advancement often counts for more than the intrinsic interest of the topic.

Social history is quite different. It touches on, and arguably helps to focus, major issues of public debate. It mobilizes popular enthusiasm and engages popular passions. It prides itself on being concerned with everyday things rather than sensational events and is directed against the ‘Great Man’ theories that originally characterized history, and the tedious focus on bureaucratic issues that subsequently dominated the 1920s and 30s. This is also reflected in the way it is taught, through the adoption of multi-disciplinary perspectives rather than a narrow historical interpretation.

Social history emerged, both as a popular enthusiasm and as a scholarly practice, from the cultural revolution of the 1960s in North America and Europe, and reproduces its leading inspirations. The spirit of social history was pre-eminently a modernising one, as reflected in its choice of subject matter. Whereas traditional history had focused on the 12th to 17th centuries, social history was apt to make its historical homeland in the 19th century. Latterly, it has even begun to extend its inquiry up to contemporary events and movements.

The subject matter favoured by the new social history, with its move away from the aristocracy and the establishment, corresponds to other cultural manifestations of the 1960s, such as New Wave British cinema, with its working-class protagonists, or ‘Pop art’, with its use of everyday artefacts. Similarly, the anti-institutional bias of the new social history – the renewed determination to write the history of ‘ordinary’ people as against that of statecraft – could be said to echo a much more widespread collapse of social deference, and a questioning of authority figures of all kinds.

Another major 1960s influence on the new social history – very different in its origins and effects – was the ‘nostalgia industry’, which focused on the sale of memorabilia and artefacts from recent history. This emerged as a kind of negative counterpart to the otherwise dominant modernisation of the decade and reflected a disenchantment, no less apparent on the Left of the political spectrum than on the Right, with post-war social change.

Industrial archaeology, an invention of the 1960s, elevated disused factories and mills to the status of national monuments. Following in the same track, property restorers turned houses built for 19th-century factory workers—once emblems of poverty, overcrowding, and ill-health— into picturesque residences. In another sphere, one could point to the proliferation of folk clubs and the discovery of industrial folk songs, prefiguring one of the major themes of the new social history – the dignity of labour.

So far as historical work was concerned, by the 1970s, the sense of disenchantment had crystallized into an idealized view of the past, fostering a nostalgic regard for disappearing communities. The restoration of vanished components of ‘the world we have lost’ became a major impetus in historical writing and research. The dignity of ordinary people could be said to be the unifying theme of this line of historical inquiry and retrieval—a celebration of everyday life, even, perhaps especially, when it involved hardship and suffering.

Despite the novelty of its subject matter, social history reproduces many of the characteristic biases of its predecessors. Social historians are good at amassing details on household artefacts, budgets, daily purchases, but at times the evidence is assumed to speak for itself, and the simple reproduction of fact masquerades as explanation. The facts accumulated may leave no conceptual space for the great absences, for the many areas where the documentary record is silent.

The indulgence which social historians extend towards their subjects, and the desire to establish ‘empathy’—seeing the past in terms of its own values rather than those of today—can also serve to flatter our self-esteem, making history a field in which, at no great cost to ourselves, we can demonstrate our enlarged sympathies and benevolence. Recognising our kinship to people in the past, and tracing, or discovering, their likeness to ourselves, we are flattered in the belief that underneath we are all lovable; eccentric perhaps and even absurd, but large-hearted, generous and frank. This sense of integration with the past can thus serve as a comfortable alternative to critical awareness and self-questioning, allowing us to dignify the present by illegitimate association with the past.

Social history, if it is to fulfil its subversive potential, needs to be a great deal more disturbing. If it is to celebrate a common humanity, and to bring past and present closer together, far more weight needs to be given to the effects of insecurities and emergencies—the fears that shadow the growing up of children, the oppositions we encounter during our lives—experiences which may be hard for an individual to categorise but which nevertheless have a significance which goes beyond that individual.

Perhaps too we might recognise that there is a profound condescension in the notion of ‘ordinary people’—that unified totality in which social historians are apt to deal. Implicitly it is a category from which we tend to exclude ourselves, although in fact we are exceptional only by our privilege of hindsight. ‘There are ... no masses,’ Raymond Williams wrote, ‘only ways of seeing people as masses.’ It is perhaps time for historians to scrutinise the term ‘ordinary people’ in the same way.
`,
  groups: [
    { type: 'wordbank', title: 'How is social history different from historical study?', bank: ['methodology', 'needs', 'originality', 'important people', 'accuracy', 'interests and feelings', 'explanation', 'organisational matters'], prose: 'Since it became an academic discipline, historical study has been too concerned with a search for {{}} by researchers who want to develop their careers. Social history, however, is more closely related to the {{}} of the public. It avoids history’s traditional focus on {{}}, and its later concentration on {{}}, and it is also different from traditional history in its teaching {{}}, which is derived from different academic subjects.', p: 3, items: [
      { a: 'C', ev: 'the need for the researcher to provide new insights in order to gain professional advancement', en: 'New insights = originality.', uz: 'Yangi fikr (originallik) martaba uchun kerak bo‘lgan.' },
      { a: 'F', ev: 'It mobilizes popular enthusiasm and engages popular passions', en: 'Enthusiasm and passions = interests and feelings.', uz: 'Ijtimoiy tarix odamlarning qiziqish va his-tuyg‘ulariga yaqin.' },
      { a: 'D', ev: 'the ‘Great Man’ theories that originally characterized history', en: '“Great Man” = important people.', uz: 'An’anaviy tarix buyuk shaxslarga qaratilgan.' },
      { a: 'H', ev: 'the tedious focus on bureaucratic issues that subsequently dominated the 1920s and 30s', en: 'Bureaucratic issues = organisational matters.', uz: 'Keyinroq byurokratik masalalarga e’tibor berilgan.' },
      { a: 'A', ev: 'the adoption of multi-disciplinary perspectives rather than a narrow historical interpretation', en: 'The way it is taught = methodology.', uz: 'O‘qitish usuli bir necha fanga asoslangan.' }
    ] },
    { type: 'ynng', p: 3, items: [
      { q: 'The rise of social history led to the cultural revolution of the 1960s.', a: 'NO', ev: 'Social history emerged, both as a popular enthusiasm and as a scholarly practice, from the cultural revolution of the 1960s', en: 'It is the other way round.', uz: 'Aksincha: ijtimoiy tarix madaniy inqilobdan kelib chiqqan.' },
      { q: 'Social historians tend to study a later period of history than traditional historians did.', a: 'YES', ev: 'Whereas traditional history had focused on the 12th to 17th centuries, social history was apt to make its historical homeland in the 19th century', en: 'The 19th century is later.', uz: 'Ijtimoiy tarixchilar XIX asrni o‘rganadi.' },
      { q: 'British cinema in the 1960s lacked any working-class characters.', a: 'NO', ev: 'New Wave British cinema, with its working-class protagonists', en: 'Its main characters were working-class.', uz: 'Filmlarning bosh qahramonlari ishchilar edi.' },
      { q: 'The loss of respect for authority in the 1960s was a leading cause of social problems.', a: 'NOT GIVEN', ev: 'a much more widespread collapse of social deference, and a questioning of authority figures of all kinds', en: 'Social problems caused by this are not mentioned.', uz: 'Bu ijtimoiy muammolarga olib kelgani aytilmagan.' }
    ] },
    { type: 'mcq', p: 3, items: [
      { q: 'What point is made about the ‘nostalgia industry’?', a: 'D', ev: 'This emerged as a kind of negative counterpart to the otherwise dominant modernisation of the decade', en: '“Negative counterpart to the … dominant modernisation” = it opposed the main trend.', uz: 'U o‘sha davrdagi asosiy oqim – modernizatsiyaga qarshi edi.', opts: ['Its products were not always genuine historical items.', 'It led to the abandonment of modernisation.', 'Its origins were political rather than industrial.', 'It opposed the dominant trend of the time.'] },
      { q: 'In the sixth paragraph, the writer makes the point that in the 1960s', a: 'B', ev: 'elevated disused factories and mills to the status of national monuments', en: 'Old industrial buildings became interesting.', uz: 'Eski zavod va fabrikalarga qiziqish paydo bo‘lgan.', opts: ['construction workers gained greater status.', 'there was a new interest in traditional industrial buildings.', 'architects applied industrial techniques to home design.', 'many older homes were unsuitable as places of residence.'] },
      { q: 'By the 1970s, historians had come to believe that', a: 'B', ev: 'the sense of disenchantment had crystallized into an idealized view of the past', en: 'If the past is idealised, modern life is not seen as better.', uz: 'O‘tmish ideallashtirilgan, zamonaviy hayot undan yaxshi deb hisoblanmagan.', opts: ['researchers should focus on the immediate past.', 'modern life is not necessarily an improvement on the past.', 'they should not overemphasise the difficulties of life in the past.', 'there was a need for more ‘ordinary’ people to do research into the past.'] },
      { q: 'One problem related to the use of detail by social historians is that', a: 'C', ev: 'The facts accumulated may leave no conceptual space for the great absences', en: 'The “great absences” are the important issues that are missed.', uz: 'Tafsilotlar ortida muhimroq masalalar e’tibordan qoladi.', opts: ['the wrong types of facts are collected.', 'some information may be hard to categorise.', 'more important issues may be ignored.', 'some of the data may be incorrect.'] },
      { q: 'The writer recommends that to be effective, social history must', a: 'A', ev: 'far more weight needs to be given to the effects of insecurities and emergencies', en: 'Insecurities and fears are negative emotions.', uz: 'Kundalik hayotdagi qo‘rquv va xavotirlarni ham o‘rganish kerak.', opts: ['explore the negative emotions that are part of daily life.', 'build on what has already been established by historians.', 'try to provide an objective view of the recent past.', 'offer solutions to the pressing problems of our day.'] }
    ] }
  ],
  /* word (part of speech) | definition | o‘zbekcha   – the example sentence is found in the passage */
  vocab: `
elevation (n) | being raised to a higher position | ko‘tarilish
intrinsic (adj) | belonging naturally to something | ichki, tabiiy
mobilize {mobilizes} (v) | to bring people together for action | safarbar qilmoq
tedious (adj) | long and boring | zerikarli
pre-eminently (adv) | most of all | birinchi navbatda
protagonist {protagonists} (n) | the main character | bosh qahramon
deference (n) | respectful behaviour | hurmat, ehtirom
counterpart (n) | a person or thing with the same position elsewhere | muqobil, qarama-qarshi jufti
disenchantment (n) | no longer believing in something | hafsalasi sovish
disused (adj) | no longer used | tashlandiq
impetus (n) | a force that makes something happen | turtki
amass {amassing} (v) | to collect a lot of | to‘plamoq
masquerade {masquerades} (v) | to pretend to be something else | o‘zini boshqa qilib ko‘rsatmoq
subversive (adj) | trying to change accepted ideas | o‘zgartirishga undovchi
condescension (n) | behaving as if you are better than others | mensimaslik
hindsight (n) | understanding something after it has happened | keyin anglash
`
};
