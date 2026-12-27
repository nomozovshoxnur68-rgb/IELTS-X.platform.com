'use strict';
/* The Nature of Yawning — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-nature-of-yawning',
  title: 'The Nature of Yawning',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['Matching Information', 'Matching Features', 'Summary Completion'],
  lettered: true,
  text: `
A While fatigue, drowsiness or boredom easily bring on yawns, scientists are discovering there is more to yawning than most people think. Not much is known about why we yawn or if it serves any useful function. People have already learned that yawning can be infectious. “Contagious yawning” is the increase in likelihood that you will yawn after watching or hearing someone else yawn, but not much is known about the under-lying causes, and very little research has been done on the subject. However, scientists at the University of Albany, as well as the University of Leeds and the University of London have done some exploration.

B It is commonly believed that people yawn as a result of being sleepy or tired because they need oxygen. However, the latest research shows that a yawn can help cool the brain and help it work more effectively, which is quite different from the popular belief that yawning promotes sleep and is a sign of tiredness. Dr. Andrew Gallup and his colleagues at the University of Albany in New York State said their experiments on 44 students showed that raising or lowering oxygen and carbon dioxide levels in the blood did not produce that reaction. In the study participants were shown videos of people laughing and yawning, and researchers counted how many times the volunteers responded to the “contagious yawns”. The researchers found that those who breathed through the nose rather than the mouth were less likely to yawn when watching a video of other people yawning. The same effect was found among those who held a cool pack to their foreheads, whereas those who held a warm pack yawned while watching the video. Since yawning occurs when brain temperature rises, sending cool blood to the brain serves to maintain the best conditions for working.

C Yawning is universal to humans and many animals. Cats, dogs and fish yawn just like humans do, but they yawn spontaneously. Only humans and chimpanzees, our closest relatives in the animal kingdom, have shown definite contagious yawning. Though much of yawning is due to suggestibility, sometimes people do not need to actually see a person yawn to involuntarily yawn themselves: hearing someone yawning or even reading about yawning can cause the same reaction.

D However, contagious yawning goes beyond mere suggestibility. Recent studies show that contagious yawning is also related to our predisposition toward empathy, the ability to understand and connect with others’ emotional states. So empathy is important, sure, but how could it possibly be related to contagious yawning? Leave it up to psychologists at Leeds University in England to answer that. In their study, researchers selected 40 psychology students and 40 engineering students. Generally, psychology students are more likely to feel empathy for others, while engineering students are thought to be concerned with objects and science. Each student was made to wait individually in a waiting room, along with an undercover assistant who yawned 10 times in as many minutes. The students were then administered an emotional quotient test: students were shown 40 images of eyes and asked what emotion each one displayed. The results of the test support the idea that contagious yawning is linked to empathy. The psychology students whose future profession requires them to focus on others yawned contagiously an average of 5.5 times in the waiting room and scored 28 out of 40 on the emotional test. The engineering students yawned only 1 time and scored 25.5 out of 40 on the emotional test. The difference doesn’t sound like much, but researchers consider it significant. Strangely enough, women, who are generally considered more emotionally attuned, didn’t score any higher than men.

E Another study, led by Atsushi Senju, a cognitive researcher at the University of London, also sought to answer that question. People with autism disorder are considered to be developmentally impaired emotionally. Autistics have trouble connecting with others and find it difficult to feel empathy. Since autistics have difficulty feeling empathy, then they shouldn’t be susceptible to contagious yawning. To find out, Senju and his colleagues placed 49 kids aged 7 to 15 in a room with a television. 24 of the test subjects had been diagnosed with autism spectrum disorder, the other 25 were non-autistic kids. The test subjects were shown short clips of people yawning as well as clips of people opening their mouths but not yawning. While the kids with autism had the same lack of reaction to both kinds of clips, the non-autistic kids yawned more after the clips of people yawning.

F There also have been studies that suggest yawning, especially psychological “contagious” yawning, may have developed as a way of keeping a group of animals alert and bonding members of a group into a more united one. If an animal is drowsy or bored, it may not be as alert as it should be to spring into action and its yawning is practically saying, “Hey, I need some rest, you stay awake”. Therefore, a contagious yawn could be an instinctual reaction to a signal from one member of the herd reminding the others to stay alert when danger comes. So the theory suggests evidence that yawning comes from the evolution of early humans to be ready to physically exert themselves at any given moment.
`,
  groups: [
    { type: 'matching-info', p: 1, count: 6, nb: true,
      items: [
        { q: 'Humans’ imaginations can cause yawning.', a: 'C', ev: 'hearing someone yawning or even reading about yawning can cause the same reaction', en: 'C. Paragraph C: “hearing someone yawning or even reading about yawning can cause the same reaction”. You imagine the yawn; you do not see it.', uz: 'C. C-xatbosh: Esnash haqida o‘qishning o‘zi ham esnatadi.' },
        { q: 'Research shows that yawning is closely related to occupations.', a: 'D', ev: 'The psychology students whose future profession requires them to focus on others yawned contagiously an average of 5.5 times', en: 'D. Paragraph D: “The psychology students whose future profession requires them to focus on others yawned contagiously an average of 5.5 times”. “Profession” = occupation.', uz: 'D. D-xatbosh: Esnash bo‘lajak kasbga bog‘liqligi aniqlangan.' },
        { q: 'An overview of the latest research in yawning', a: 'A', ev: 'scientists at the University of Albany, as well as the University of Leeds and the University of London have done some exploration', en: 'A. Paragraph A: “scientists at the University of Albany, as well as the University of Leeds and the University of London have done some exploration”. The three studies are introduced.', uz: 'A. A-xatbosh: Uch universitetning yangi tadqiqotlari sanab o‘tilgan.' },
        { q: 'Yawning is used to regulate brain temperature.', a: 'B', ev: 'Since yawning occurs when brain temperature rises, sending cool blood to the brain serves to maintain the best conditions for working', en: 'B. Paragraph B: “Since yawning occurs when brain temperature rises, sending cool blood to the brain serves to maintain the best conditions for working”. “Maintain” = regulate.', uz: 'B. B-xatbosh: Esnash miya haroratini me’yorda saqlaydi.' },
        { q: 'Scientists discovered some evidence disproving the early understanding of yawning.', a: 'B', ev: 'which is quite different from the popular belief that yawning promotes sleep and is a sign of tiredness', en: 'B. Paragraph B: “which is quite different from the popular belief that yawning promotes sleep and is a sign of tiredness”. “Different from the popular belief” = disproving it.', uz: 'B. B-xatbosh: Yangi dalillar eski tushunchaga zid.' }
      ] },
    { type: 'matching-features', p: 1, nb: true, listTitle: 'List of options', options: ['University of Albany', 'University of Leeds', 'University of London'],
      items: [
        { q: 'There is no gender difference in the cause of yawning.', a: 'B', ev: 'women, who are generally considered more emotionally attuned, didn’t score any higher than men', en: 'B. Paragraph D: “women, who are generally considered more emotionally attuned, didn’t score any higher than men”. This is the Leeds study.', uz: 'B. D-xatbosh: Lids tadqiqotida ayol va erkaklar farq qilmagan.' },
        { q: 'People with certain disorders are less likely to be affected by other people yawning.', a: 'C', ev: 'While the kids with autism had the same lack of reaction to both kinds of clips', en: 'C. Paragraph E: “While the kids with autism had the same lack of reaction to both kinds of clips”. Senju works at the University of London.', uz: 'C. E-xatbosh: Autizmli bolalar boshqalar esnashiga javob bermagan (London).' },
        { q: 'Yawning is associated with the way people breathe.', a: 'A', ev: 'those who breathed through the nose rather than the mouth were less likely to yawn when watching a video of other people yawning', en: 'A. Paragraph B: “those who breathed through the nose rather than the mouth were less likely to yawn when watching a video of other people yawning”. Gallup\'s team is from Albany.', uz: 'A. B-xatbosh: Burun orqali nafas olganlar kamroq esnagan (Olbani).' },
        { q: 'People who are trained to feel empathy for others are more likely to yawn than those who are untrained.', a: 'B', ev: 'The psychology students whose future profession requires them to focus on others yawned contagiously an average of 5.5 times in the waiting room', en: 'B. Paragraph D: “The psychology students whose future profession requires them to focus on others yawned contagiously an average of 5.5 times in the waiting room”. The engineering students yawned only once.', uz: 'B. D-xatbosh: Psixologiya talabalari ko‘proq esnagan (Lids).' }
      ] },
    { type: 'summary', p: 1, title: 'Yawning and the group', limit: 1, prose: 'Another theory shows that yawning is used for {{}} individuals into a tighter social unit. Alternatively, yawning can help increase alertness of group members in case {{}} is close. For example, yawning signals that a member of the group needs some {{}} and requires the others to stay aware of the surrounding situation. This theory proves that yawning is only a spontaneous behaviour resulting from some part of a simple {{}} system in early humans.',
      items: [
        { a: 'bonding', ev: 'may have developed as a way of keeping a group of animals alert and bonding members of a group', en: 'bonding. Paragraph F: “may have developed as a way of keeping a group of animals alert and bonding members of a group”. “More united” = a tighter unit.', uz: 'bonding. F-xatbosh: Esnash guruhni jipslashtiradi (bonding).' },
        { a: 'danger', ev: 'reminding the others to stay alert when danger comes', en: 'danger. Paragraph F: “reminding the others to stay alert when danger comes”. “Comes” = is close.', uz: 'danger. F-xatbosh: Xavf (danger) yaqinlashganda hushyor bo‘lishga undaydi.' },
        { a: 'rest', ev: 'Hey, I need some rest, you stay awake', en: 'rest. Paragraph F: “Hey, I need some rest, you stay awake”. The yawn “says” this to the group.', uz: 'rest. F-xatbosh: Esnagan hayvonga dam (rest) kerak.' },
        { a: 'evolution', ev: 'yawning comes from the evolution of early humans', en: 'evolution. Paragraph F: “yawning comes from the evolution of early humans”. The theory explains yawning by evolution.', uz: 'evolution. F-xatbosh: Esnash ilk odamlar evolyutsiyasi (evolution) bilan bog‘liq.' }
      ] }
  ],
  vocab: `
fatigue (n) | great tiredness | charchoq
drowsiness (n) | the state of being almost asleep | uyqusirash
contagious (adj) | spreading from one person to another | yuqumli
underlying {under-lying} (adj) | real but not obvious | asosiy, yashirin
spontaneously (adv) | happening without planning | o‘z-o‘zidan
suggestibility (n) | the state of being easily influenced | ta’sirchanlik
involuntarily (adv) | without wanting to | beixtiyor
predisposition (n) | a natural tendency | moyillik
empathy (n) | the ability to share another person's feelings | hamdardlik
attuned (adj) | able to understand feelings well | sezgir
impaired (adj) | damaged or weakened | zaiflashgan
susceptible (adj) | easily influenced | beriluvchan
instinctual (adj) | done by instinct | instinktiv
alert (adj) | quick to notice danger | hushyor
exert (v) | to use strength or effort | kuch sarflamoq
`
};
