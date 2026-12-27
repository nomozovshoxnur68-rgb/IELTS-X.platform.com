'use strict';
/* Inside the Mind of a Fan — Reading Passage 3, 14 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'inside-the-mind-of-a-fan',
  title: 'Inside the Mind of a Fan',
  passageLabel: 'Passage 3',
  plan: 'max',
  cardTypes: ['Matching Information', 'Multiple Choice', 'Yes No Not Given'],
  lettered: true,
  text: `
A At about the same time that the poet Homer invented the epic hero, the ancient Greeks started a festival in which men competed in a single race, about 200 metres long. The winner received a branch of wild olives. The Greeks called this celebration the Olympics. Though the ancient sprint remains, today the Olympics are far more than that. Indeed, the Games seem to celebrate the dream of progress as embodied in the human form. That the Games are intoxicating to watch is beyond question. During the Athens Olympics in 2004, 3.4 billion people, half the world, watched them on television. Certainly, being a spectator is a thrilling experience: but why?

B In 1996, three Italian neuroscientists, Giacomo Rizzolatti, Leonardo Fogassi and Vittorio Gallese, examined the premotor cortex of monkeys. They discovered that inside these primate brains there were groups of cells that ‘store vocabularies of motor actions’. Just as there are grammars of movement, these networks of cells are the bodily ‘sentences’ we use every day, the ones our brain has chosen to retain and refine. Think, for example, about a golf swing. To those who have only watched the Master’s Tournament on TV, golfing seems easy. To the novice, however, the skill of casting a smooth arc with a lop-sided metal stick is virtually impossible. This is because most novices swing with their consciousness, using an area of brain next to the premotor cortex. To the expert, on the other hand, a perfectly balanced stroke is second nature. For him, the motor action has become memorized, and the movements are embedded in the neurons of his premotor cortex. He hits the ball with the tranquility of his perfected autopilot.

C These neurons in the premotor cortex, besides explaining why certain athletes seem to possess almost unbelievable levels of skill, have an even more amazing characteristic — one that caused Rizzolatti, Fogassi and Gallese to give them the lofty title ‘mirror neurons’. They note, “The main functional characteristic of mirror neurons is that they become active both when the monkey performs a particular action (for example, grasping an object or holding it) and, astonishingly, when it sees another individual performing a similar action.” Humans have an even more elaborate mirror neuron system. These peculiar cells mirror, inside the brain, the outside world: they enable us to internalize the actions of another. In order to be activated, though, these cells require what the scientists call ‘goal-orientated movements’. If we are staring at a photograph, a fixed image of a runner mid-stride, our mirror neurons are totally silent. They only fire when the runner is active — running, moving or sprinting.

D What these electrophysiological studies indicate is that when we watch a golfer or a runner in action, the mirror neurons in our own premotor cortex light up as if we were the ones competing. This phenomenon of neural mirroring was first discovered in 1954, when two French physiologists, Gastaut and Berf, found that the brains of humans vibrate with two distinct wavelengths — alpha and mu. The mu system is involved in neural mirroring. It is active when our bodies are still, and disappears whenever we do something active, like playing a sport or changing the TV channel. The surprising fact is that the mu signal is also quiet when we watch someone else being active, as on TV; these results are the effect of mirror neurons.

E Rizzolatti, Fogassi and Gallese call their idea about mirror neurons the ‘direct matching hypothesis’. They believe that we only understand the movement of sports stars when we “map the visual representation of the observed action onto our motor representation of the same action.” According to this theory, watching an Olympic athlete “causes the motor system of the observer to resonate.” The “motor knowledge” of the observer is used to understand the observed action. But mirror neurons are more than just the neural basis for our attitude to sport. It turns out that watching a great golfer makes us better golfers, and watching a great sprinter actually makes us run faster. This ability to learn by watching is a crucial skill. From the acquisition of language as infants to learning facial expressions, mimesis (copying) is an essential part of being conscious. The best athletes are those with a premotor cortex capable of imagining the movements of victory, together with the physical properties to make those movements real.

F But how many of us regularly watch sports in order to be a better athlete? Rather, we watch sport for the feeling, the human drama. This feeling also derives from mirror neurons. By letting spectators share in the motions of victory, they also allow us to share in its feelings. This is because they are directly connected to the amygdala, one of the main brain regions involved in emotion. During the Olympics, the mirror neurons of whole nations will be electrically identical — their athletes causing spectators to feel, just for a second or two, the same thing. Watching sports brings people together. Most of us will never run a mile in under four minutes, or hit a home run. Our consolation comes in watching: when we gather around the TV, we all feel, just for a moment, what it is to do something perfectly.
`,
  groups: [
    { type: 'matching-info', p: 1, count: 6, nb: true,
      items: [
        { q: 'an explanation of why watching sport may be emotionally satisfying', a: 'F', ev: 'By letting spectators share in the motions of victory, they also allow us to share in its feelings', en: 'F. Paragraph F: “By letting spectators share in the motions of victory, they also allow us to share in its feelings”. Mirror neurons are connected to the part of the brain involved in emotion.', uz: 'F. F-xatbosh: Ko‘zgu neyronlar tomoshabinga g‘alaba hissini ulashish imkonini beradi.' },
        { q: 'an explanation of why beginners find sporting tasks difficult', a: 'B', ev: 'most novices swing with their consciousness', en: 'B. Paragraph B: “most novices swing with their consciousness”. “Novices” = beginners.', uz: 'B. B-xatbosh: Yangi o‘rganuvchilar har bir harakatni ongli ravishda o‘ylab bajargani uchun qiynaladi.' },
        { q: 'a factor that needs to combine with mirroring to attain sporting excellence', a: 'E', ev: 'together with the physical properties to make those movements real', en: 'E. Paragraph E: “together with the physical properties to make those movements real”. The extra factor is the right body.', uz: 'E. E-xatbosh: Aqliy tasavvurdan tashqari, jismoniy imkoniyat ham kerak.' },
        { q: 'a comparison of human and animal mirror neurons', a: 'C', ev: 'Humans have an even more elaborate mirror neuron system', en: 'C. Paragraph C: “Humans have an even more elaborate mirror neuron system”. The human system is compared with that of monkeys.', uz: 'C. C-xatbosh: Odam va maymunning ko‘zgu neyronlari solishtirilgan.' },
        { q: 'the first discovery of brain activity related to mirror neurons', a: 'D', ev: 'This phenomenon of neural mirroring was first discovered in 1954', en: 'D. Paragraph D: “This phenomenon of neural mirroring was first discovered in 1954”. Two French physiologists made the discovery.', uz: 'D. D-xatbosh: Bu hodisani 1954-yilda ikki fransuz fiziologi kashf etgan.' },
        { q: 'a claim linking observation to improvement in performance', a: 'E', ev: 'watching a great golfer makes us better golfers', en: 'E. Paragraph E: “watching a great golfer makes us better golfers”. Observation leads to better performance.', uz: 'E. E-xatbosh: Zo‘r sportchini kuzatish o‘zimizning natijamizni yaxshilaydi.' }
      ] },
    { type: 'mcq', p: 1,
      items: [
        { q: 'The writer uses the term ‘grammar of movement’ to mean', opts: ['A level of sporting skill.', 'A system of words about movement.', 'A pattern of connected cells.', 'A type of golf swing.'], a: 'C', ev: 'these networks of cells are the bodily ‘sentences’ we use every day', en: 'C. Paragraph B: “these networks of cells are the bodily ‘sentences’ we use every day”. “Networks of cells” = a pattern of connected cells.', uz: 'C. B-xatbosh: “Harakat grammatikasi” – o‘zaro bog‘langan hujayralar tarmog‘i.' },
        { q: 'The writer states that expert players perform their actions', opts: ['Without conscious thought.', 'By planning each phase of movement.', 'Without regular practice.', 'By thinking about the actions of others.'], a: 'A', ev: 'He hits the ball with the tranquility of his perfected autopilot', en: 'A. Paragraph B: “He hits the ball with the tranquility of his perfected autopilot”. “Autopilot” = without thinking.', uz: 'A. B-xatbosh: Usta o‘yinchi harakatni o‘ylamasdan, avtomatik bajaradi.' },
        { q: 'The writer states that the most common motive for watching sport is to', opts: ['Improve personal performance.', 'Feel linked with people of different nationalities.', 'Experience strong positive emotions.', 'Realize what skill consists of.'], a: 'C', ev: 'we watch sport for the feeling, the human drama', en: 'C. Paragraph F: “we watch sport for the feeling, the human drama”. We share the feelings of victory.', uz: 'C. F-xatbosh: Odamlar sportni asosan kuchli ijobiy hissiyot uchun tomosha qiladi.' }
      ] },
    { type: 'ynng', p: 1,
      items: [
        { q: 'Inexpert sports players are too aware of what they are doing.', a: 'YES', ev: 'This is because most novices swing with their consciousness', en: 'YES. Paragraph B: “This is because most novices swing with their consciousness”. They think too much about each movement.', uz: 'YES. B-xatbosh: Tajribasiz o‘yinchilar o‘z harakatini haddan ortiq o‘ylaydi.' },
        { q: 'Monkeys have a more complex mirror neuron system than humans.', a: 'NO', ev: 'Humans have an even more elaborate mirror neuron system', en: 'NO. Paragraph C: “Humans have an even more elaborate mirror neuron system”. “More elaborate” = more complex, so the statement is the wrong way round.', uz: 'NO. C-xatbosh: Odamlarniki murakkabroq, maymunlarniki emas.' },
        { q: 'Looking at a photograph can activate mirror neurons.', a: 'NO', ev: 'If we are staring at a photograph, a fixed image of a runner mid-stride, our mirror neurons are totally silent', en: 'NO. Paragraph C: “If we are staring at a photograph, a fixed image of a runner mid-stride, our mirror neurons are totally silent”. “Totally silent” = not activated.', uz: 'NO. C-xatbosh: Suratga qaraganda ko‘zgu neyronlar ishlamaydi.' },
        { q: 'Gastaut and Berf were both researchers and sports players.', a: 'NOT GIVEN', ev: 'two French physiologists, Gastaut and Berf', en: 'NOT GIVEN. Paragraph D: “two French physiologists, Gastaut and Berf”. We learn only their profession and discovery.', uz: 'NOT GIVEN. D-xatbosh: Ular fiziolog bo‘lgani aytilgan, sport bilan shug‘ullangani aytilmagan.' },
        { q: 'The mu system is at rest when we are engaged in an activity.', a: 'YES', ev: 'disappears whenever we do something active', en: 'YES. Paragraph D: “disappears whenever we do something active”. It is active only when the body is still.', uz: 'YES. D-xatbosh: Biz harakat qilganimizda mu tizimi “jim” bo‘ladi.' }
      ] }
  ],
  vocab: `
embody {embodied} (v) | to represent an idea | gavdalantirmoq
intoxicating (adj) | making you very excited | sarxush qiluvchi
spectator (n) | a person watching an event | tomoshabin
novice (n) | a person who is new to something | yangi o‘rganuvchi
lop-sided (adj) | with one side bigger or lower | bir tomoni og‘ir, qiyshiq
embed {embedded} (v) | to fix firmly inside | mustahkam o‘rnatmoq
tranquility (n) | calm | xotirjamlik
lofty (adj) | grand, high | yuksak
grasp {grasping} (v) | to take hold of | ushlamoq
internalize (v) | to make something part of your own mind | o‘zlashtirmoq
vibrate (v) | to move quickly from side to side | tebranmoq
resonate (v) | to produce a matching response | aks sado bermoq
consolation (n) | something that makes you feel better | tasalli
`
};
