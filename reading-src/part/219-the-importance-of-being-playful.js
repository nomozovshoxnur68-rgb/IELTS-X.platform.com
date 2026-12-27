'use strict';
/* The Importance of Being Playful — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-importance-of-being-playful',
  title: 'The Importance of Being Playful',
  subtitle: 'Free play makes us better adjusted, smarter and less stressed',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['Matching Information', 'Matching Features', 'Summary Completion'],
  lettered: true,
  text: `
A While it has long been recognized that play affords benefits that last through adulthood, psychologists in the US are now becoming concerned that lack of play could actually be harming their country's kids. In the past, few children grew up without ample free-play time. But youngsters' leisure hours are now filled with structured activities such as music lessons and sports. Kids play soccer, Scrabble and saxophone – so why are experts worried that these activities are eating into free play? Most games are fun and sources of learning experiences – fostering group cohesion, for instance, says educational psychologist Anthony Pellegrini. But, Pellegrini explains, 'games have predetermined rules – set up in advance and followed. Play, on the other hand, does not have rules, so affords more creative responses. Children initiate and create free play, and use their imagination to try out new activities and roles.'

B Perhaps most crucially, play helps us develop strong social skills. 'You don't become socially competent via teachers telling you how to behave,' Pellegrini says. 'Kids learn those skills by interacting with peers, learning what is and isn't acceptable. They want this thing to keep going, so they're willing to go the extra mile to accommodate their playmates' desires.' Keeping things friendly requires communication – arguably the most valuable social skill of all. Play among peers is the most important in this regard. Studies show that children use more sophisticated language when playing with other children than when playing with adults. In pretend play, for instance, they 'have to communicate about something that's not physically present, so they have to use complicated language to communicate what it is that they're trying to say,' Pellegrini explains.

C If play helps children become socialized, then lack of play should impede social development – and research suggests that it does. A study of children in Michigan revealed that kids who enrolled in play-oriented preschools are more socially adjusted later in life – and less likely to commit a felony or be suspended from work – than are kids who attended play-free preschools where they were constantly instructed by teachers.

D A 2003 study even suggests that play promotes emotional and social development in animals. Researchers allowed thirteen control rats to play freely with companions for three and a half days, and kept fourteen others isolated for the same period. Examination revealed that the brains of the rats which had played contained much higher levels of BDNF – a protein that stimulates the growth of new neurons – than those of the animals that had not. "I think play is the major mechanism whereby higher regions of the brain get socialized," says neuroscientist Jaak Panksepp, who co-authored the study.

E Research also suggests that imaginative play is critical for children's emotional health, as it enables them to work through anxiety. In a 1984 study, researchers assessed the anxiety levels of seventy-four children on their first day of preschool. They labeled each child as either 'anxious' or 'not anxious', then randomly split the kids into groups. Half were escorted to rooms full of toys, where they played for 15 minutes; the other half listened to a teacher tell a story for 15 minutes. Afterward, the levels were assessed again. The anxiety levels of the anxious kids who had played had dropped by more than twice as much compared with the anxious kids who had listened to the story.

F Results of animal studies support these views. In 2008, neuroscientist Stephen Siviy put rats into a chamber and exposed them to a collar previously worn by a cat, making them visibly anxious. Later, the chamber was cleaned to remove the cat odor, and the rats were put back without the collar. They immediately became anxious again, probably because they associated the space with the cat. The researchers then introduced another rat – one that had never been exposed to the collar and was not afraid – and it began playing with one of the rats. "Shortly thereafter, the first rat relaxed and became calm," says Siviy, "suggesting that play helped lessen its anxiety."

G Play even appears to make kids smarter. In a classic study, researchers told a group of preschool children to play freely with some common objects such as paper towels, a screwdriver, a wooden board and paper clips. Another group was asked to imitate an experimenter using the objects in common ways. A third set was told to sit and draw whatever they wanted, without seeing the objects. After 10 minutes, the researchers asked the children to come up with ideas for how one of the objects could be used. The kids who had played with the objects named, on average, three times as many nonstandard, creative uses for the objects than those in either of the other two groups did, suggesting that play fosters imaginative thinking.

H A later animal study produced similar results. Experimenters isolated young rats during the development period when they would have most frequently played. The researchers taught these rats, and a group that had been allowed to play without constraints, to pull a rubber ball out of the way to get a food treat. A few days later they switched the setup so the rats would have to push the same ball to get the treat. Compared with the isolated rats, the ones which had played proved to be far more adept at solving problems. "Play is like a kaleidoscope," says evolutionary biologist Marc Bekoff, "in that it is random and creative. It encourages flexibility and creativity that may, in the future, be advantageous in unexpected situations or new environments. And in the absence of play, children miss vital learning experiences."
`,
  groups: [
    { type: 'matching-info', p: 1, count: 8, nb: true,
      items: [
        { q: 'reference to how play can develop children’s verbal skills', a: 'B', ev: 'children use more sophisticated language when playing with other children than when playing with adults', en: 'B. Paragraph B: “children use more sophisticated language when playing with other children than when playing with adults”. “Language” = verbal skills.', uz: 'B. B-xatbosh: O‘yin bolalarning nutqini rivojlantiradi.' },
        { q: 'mention of a change in the amount of free play children engage in', a: 'A', ev: 'In the past, few children grew up without ample free-play time. But youngsters\' leisure hours are now filled with structured activities', en: 'A. Paragraph A: “In the past, few children grew up without ample free-play time. But youngsters\' leisure hours are now filled with structured activities”. “In the past … now” shows the change.', uz: 'A. A-xatbosh: Avval erkin o‘yin ko‘p edi, hozir kamaygan.' },
        { q: 'an account of some research indicating that free play stimulates children’s creativity', a: 'G', ev: 'The kids who had played with the objects named, on average, three times as many nonstandard, creative uses', en: 'G. Paragraph G: “The kids who had played with the objects named, on average, three times as many nonstandard, creative uses”. “Creative uses” = creativity.', uz: 'G. G-xatbosh: Erkin o‘ynagan bolalar uch barobar ko‘p ijodiy g‘oya aytgan.' },
        { q: 'evidence of the link between antisocial behaviour and a lack of free play', a: 'C', ev: 'less likely to commit a felony or be suspended from work', en: 'C. Paragraph C: “less likely to commit a felony or be suspended from work”. A felony is a serious crime.', uz: 'C. C-xatbosh: O‘yinsiz bog‘cha bolalarida keyinchalik jinoyat ehtimoli yuqori.' },
        { q: 'a comparison between free play and other forms of play', a: 'A', ev: 'games have predetermined rules – set up in advance and followed. Play, on the other hand, does not have rules', en: 'A. Paragraph A: “games have predetermined rules – set up in advance and followed. Play, on the other hand, does not have rules”. “On the other hand” makes the comparison.', uz: 'A. A-xatbosh: Qoidali o‘yinlar va erkin o‘yin solishtirilgan.' }
      ] },
    { type: 'matching-features', p: 1, nb: true, listTitle: 'List of Researchers', options: ['Anthony Pellegrini', 'Jaak Panksepp', 'Stephen Siviy', 'Marc Bekoff'],
      items: [
        { q: 'It encourages children to take other people’s wishes into account.', a: 'A', ev: 'they\'re willing to go the extra mile to accommodate their playmates\' desires', en: 'A. Paragraph B: “they\'re willing to go the extra mile to accommodate their playmates\' desires”. “Desires” = wishes.', uz: 'A. B-xatbosh: Pellegrini: bolalar do‘stlarining xohishini hisobga oladi.' },
        { q: 'It can serve to relieve stress.', a: 'C', ev: 'suggesting that play helped lessen its anxiety', en: 'C. Paragraph F: “suggesting that play helped lessen its anxiety”. “Lessen” = relieve.', uz: 'C. F-xatbosh: Siviy: o‘yin xavotirni kamaytiradi.' },
        { q: 'It prepares children for dealing with unpredictable situations.', a: 'D', ev: 'It encourages flexibility and creativity that may, in the future, be advantageous in unexpected situations', en: 'D. Paragraph H: “It encourages flexibility and creativity that may, in the future, be advantageous in unexpected situations”. “Unexpected” = unpredictable.', uz: 'D. H-xatbosh: Bekoff: o‘yin kutilmagan vaziyatlarga tayyorlaydi.' },
        { q: 'It is less useful for children when adults are involved.', a: 'A', ev: 'You don\'t become socially competent via teachers telling you how to behave', en: 'A. Paragraph B: “You don\'t become socially competent via teachers telling you how to behave”. “Play among peers is the most important”.', uz: 'A. B-xatbosh: Pellegrini: kattalar emas, tengdoshlar bilan o‘yin foydaliroq.' }
      ] },
    { type: 'summary', p: 1, limit: 1, prose: 'In studies researching links between play and social learning, experiments analysing protein levels in the {{}} of rats noted significant differences between rats which had played and those which had not. In another study, rats made distressed by an object smelling of a {{}} experienced a noticeable reduction in their {{}} levels after they had been allowed to play. A further experiment, in which rats had to move a {{}} in order to reach a reward, indicated that rats deprived of play were less skilled at dealing with problems.',
      items: [
        { a: 'brains', ev: 'the brains of the rats which had played contained much higher levels of BDNF', en: 'brains. Paragraph D: “the brains of the rats which had played contained much higher levels of BDNF”. BDNF is a protein.', uz: 'brains. D-xatbosh: O‘ynagan kalamushlar miyasida (brains) oqsil ko‘proq bo‘lgan.' },
        { a: 'cat', ev: 'exposed them to a collar previously worn by a cat', en: 'cat. Paragraph F: “exposed them to a collar previously worn by a cat”. The collar smelled of a cat.', uz: 'cat. F-xatbosh: Bo‘yinbog‘dan mushuk (cat) hidi kelgan.' },
        { a: 'anxiety', ev: 'suggesting that play helped lessen its anxiety', en: 'anxiety. Paragraph F: “suggesting that play helped lessen its anxiety”. “Lessen” = a reduction.', uz: 'anxiety. F-xatbosh: O‘yindan so‘ng xavotir (anxiety) kamaygan.' },
        { a: 'ball', ev: 'to pull a rubber ball out of the way to get a food treat', en: 'ball. Paragraph H: “to pull a rubber ball out of the way to get a food treat”. “Food treat” = reward.', uz: 'ball. H-xatbosh: Mukofot uchun to‘pni (ball) surish kerak bo‘lgan.' }
      ] }
  ],
  vocab: `
afford {affords} (v) | to provide | bermoq, ta’minlamoq
ample (adj) | more than enough | yetarlicha, ko‘p
foster {fostering} (v) | to help to develop | rivojlantirmoq
cohesion (n) | the state of being united | jipslik
competent (adj) | having enough skill | layoqatli
peer {peers} (n) | a person of the same age | tengdosh
impede (v) | to slow down or prevent | to‘sqinlik qilmoq
felony (n) | a serious crime | og‘ir jinoyat
suspend {suspended} (v) | to stop from working for a time | vaqtincha chetlatmoq
isolate {isolated} (v) | to keep apart from others | ajratib qo‘ymoq
escort {escorted} (v) | to go with somebody | kuzatib bormoq
chamber (n) | a closed space or room | kamera, xona
constraint {constraints} (n) | a limit | cheklov
adept (adj) | very skilled | mohir
`
};
