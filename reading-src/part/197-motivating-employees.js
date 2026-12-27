'use strict';
/* Motivating Employees — Reading Passage 3, 14 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'motivating-employees',
  title: 'Motivating Employees',
  subtitle: 'Nitin Nohria, Boris Groysberg and Linda-Eling Lee examine current research into what motivates employees, and report on their own research in this area.',
  passageLabel: 'Passage 3',
  plan: 'max',
  cardTypes: ['Multiple Choice', 'Short Answer', 'Yes No Not Given'],
  text: `
Getting people to do their best work, even in trying circumstances, is one of a manager's most enduring challenges. Indeed, deciphering what motivates us as human beings is a centuries-old puzzle. Some of history's most influential thinkers about human behavior – among them Aristotle in the ancient world and Sigmund Freud in the early 20th century – have struggled to understand its nuances and have taught us a tremendous amount about why people do the things they do. Some philosophers, however, didn't have the advantage of knowledge gleaned from modern brain science. Imagine trying to infer how a car works by examining its movements (starting, stopping, accelerating, turning) without being able to take apart the engine.

Fortunately, new cross-disciplinary research in fields like neuroscience, biology and evolutionary psychology has allowed us to learn more about the human brain. Our synthesis of this research suggests that people are guided by four basic emotional needs, or drives, that are the product of our common evolutionary heritage. These are the drives to acquire, bond, comprehend, and defend. Because these four drives are hardwired into our brains, the degree to which they are satisfied directly affects our emotions and, by extension, our behavior. Let's look at how each one operates.

The drive to acquire. We are all driven to acquire goods that bolster our sense of well-being. We experience delight when this drive is fulfilled, discontentment when it is thwarted. This phenomenon applies not only to physical goods like clothing, housing and money, but also to events that improve social status, such as being promoted. The drive to acquire tends to be relative (we always compare what we have with what others possess) and insatiable (we always want more). That explains why people always care not just about their own compensation packages but about others' as well.

The drive to bond. Many animals bond with their parents, kinship group, or tribe, but only humans extend that connection to larger collectives such as organizations and nations. When fulfilled, this drive is associated with strong positive emotions like love and caring and, when not, with negative ones like loneliness. At work, the drive to bond accounts for the enormous boost in motivation when employees feel proud of belonging to the organization, and for their loss of morale when the institution betrays them. It also explains why employees find it hard to break out of a work group: people become attached to their closest co-workers.

The drive to comprehend. We want very much to make sense of the world around us, to produce theories that make events comprehensible. We are frustrated when things seem senseless, and we are invigorated by the challenge of working out answers. In the workplace, the drive to comprehend accounts for the desire to make a meaningful contribution. Employees are motivated by jobs that challenge them and enable them to grow and learn, and they are demoralized by those that seem to be monotonous or lead to a dead end. Talented employees who feel trapped often leave their companies to find new challenges elsewhere.

The drive to defend. This drive manifests itself both at the individual and the group level. We naturally defend ourselves, our family and friends, our ideas, beliefs and resources against external threats. When people feel safe, they experience confidence and trust; when they feel threatened, they respond with fear and anger. In the workplace, this drive translates into the need for fair, transparent processes and trustworthy relationships. Employees are highly sensitive to fairness in company policies. Organizations that maintain open communication and build trust tend to have more motivated employees, while those perceived as unjust or secretive breed resentment and disengagement.

## Satisfying the four drives

How can organizations meet these drives effectively? No single policy will do it all, but our research suggests that certain organizational levers can be pulled to address each drive. The drive to acquire is best met through an effective reward system that clearly links performance to recognition and pay.

The drive to bond is fostered by a culture that promotes teamwork, openness, and mutual respect. The drive to comprehend can be satisfied by designing jobs that are meaningful, interesting, and that provide opportunities for learning and growth.

The drive to defend is met through fair, trustworthy, and transparent processes. Managers who can implement policies that collectively satisfy all four drives will see the strongest impact on motivation and performance.

## The implications for managers

Our research shows that the most effective organizations are those that successfully engage all four drives. Companies that excel in this area are rewarded with employees who are more committed, more satisfied, and more productive. The lesson for managers is clear: motivation is not just about money or perks. It’s about understanding and nurturing the basic human drives that underlie behavior. By doing so, leaders can unlock the full potential of their workforce and create organizations where people truly want to give their best.
`,
  groups: [
    { type: 'mcq', p: 1,
      items: [
        { q: 'What is mentioned as one of the main difficulties for managers?', opts: ['Setting fair policies for all employees.', 'Encouraging staff to perform at their best.', 'Balancing reward systems and teamwork.', 'Deciding which employees deserve promotion.'], a: 'B', ev: 'Getting people to do their best work, even in trying circumstances, is one of a manager\'s most enduring challenges', en: 'B. Paragraph 1: “Getting people to do their best work, even in trying circumstances, is one of a manager\'s most enduring challenges”. “Challenges” = difficulties.', uz: 'B. 1-xatbosh: Rahbarning asosiy qiyinchiligi – xodimlarni bor kuchi bilan ishlashga undash.' },
        { q: 'According to the passage, what has recent research in neuroscience helped to reveal?', opts: ['Why people’s motivations have changed over time.', 'How emotional needs influence human behavior.', 'The difference between physical and emotional drives.', 'Why some people are naturally more ambitious.'], a: 'B', ev: 'the degree to which they are satisfied directly affects our emotions and, by extension, our behavior', en: 'B. Paragraph 2: “the degree to which they are satisfied directly affects our emotions and, by extension, our behavior”. The four emotional needs shape what we do.', uz: 'B. 2-xatbosh: To‘rtta hissiy ehtiyoj xulqimizga bevosita ta’sir qiladi.' },
        { q: 'What characterizes the drive to acquire, according to the authors?', opts: ['It can only be satisfied by physical possessions.', 'It focuses mainly on achieving financial stability.', 'It is never fully satisfied and depends on comparison with others.', 'It makes employees ignore social relationships at work.'], a: 'C', ev: 'relative (we always compare what we have with what others possess) and insatiable (we always want more)', en: 'C. Paragraph 3: “relative (we always compare what we have with what others possess) and insatiable (we always want more)”. “Insatiable” = never satisfied.', uz: 'C. 3-xatbosh: Bu istak hech qachon to‘liq qonmaydi va boshqalar bilan solishtirishga bog‘liq.' },
        { q: 'What happens when the drive to bond is fulfilled?', opts: ['Employees compete to gain recognition.', 'People develop strong negative feelings.', 'Workers feel connected and proud of their organization.', 'Staff members become less motivated to change jobs.'], a: 'C', ev: 'the enormous boost in motivation when employees feel proud of belonging to the organization', en: 'C. Paragraph 4: “the enormous boost in motivation when employees feel proud of belonging to the organization”. Bonding brings pride and connection.', uz: 'C. 4-xatbosh: Xodimlar tashkilotga bog‘lanib, u bilan faxrlanadi.' },
        { q: 'What kind of jobs satisfy the drive to comprehend?', opts: ['Jobs that are simple and easy to do.', 'Jobs that involve routine and repetition.', 'Jobs that allow growth and meaningful contribution.', 'Jobs that offer high salary and status.'], a: 'C', ev: 'Employees are motivated by jobs that challenge them and enable them to grow and learn', en: 'C. Paragraph 5: “Employees are motivated by jobs that challenge them and enable them to grow and learn”. “Meaningful contribution” is also mentioned.', uz: 'C. 5-xatbosh: O‘sish va foydali hissa qo‘shish imkonini beradigan ishlar kerak.' },
        { q: 'What is the main message of the passage for managers?', opts: ['Motivation depends mainly on monetary rewards.', 'Fulfilling all four human drives improves performance.', 'Creating a competitive culture is the key to success.', 'Transparency at work is more important than pay.'], a: 'B', ev: 'the most effective organizations are those that successfully engage all four drives', en: 'B. Paragraph 10: “the most effective organizations are those that successfully engage all four drives”. All four drives lead to more productive employees.', uz: 'B. 10-xatbosh: To‘rtala ehtiyoj qondirilsa, natija yaxshilanadi.' }
      ] },
    { type: 'short', p: 1, limit: 3, instruction: 'Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.',
      items: [
        { q: 'Which field of study has helped modern researchers understand the human brain better? ____', a: 'neuroscience|biology|evolutionary psychology', ev: 'new cross-disciplinary research in fields like neuroscience, biology and evolutionary psychology has allowed us to learn more about the human brain', en: 'neuroscience. Paragraph 2: “new cross-disciplinary research in fields like neuroscience, biology and evolutionary psychology has allowed us to learn more about the human brain”. Any one of the three fields answers the question.', uz: 'neuroscience. 2-xatbosh: Uchta sohadan istalgan biri javob bo‘la oladi.' },
        { q: 'What should an organization use to satisfy the drive to acquire? An effective ____', a: 'reward system', ev: 'The drive to acquire is best met through an effective reward system', en: 'reward system. Paragraph 7: “The drive to acquire is best met through an effective reward system”. “Met” = satisfied.', uz: 'reward system. 7-xatbosh: Egalik istagini samarali mukofot tizimi (reward system) qondiradi.' },
        { q: 'What does the drive to comprehend make people want to make in the workplace? ____', a: 'meaningful contribution|a meaningful contribution', ev: 'the drive to comprehend accounts for the desire to make a meaningful contribution', en: 'meaningful contribution. Paragraph 5: “the drive to comprehend accounts for the desire to make a meaningful contribution”. “Desire” = want.', uz: 'meaningful contribution. 5-xatbosh: Odam ishda foydali hissa (meaningful contribution) qo‘shishni xohlaydi.' }
      ] },
    { type: 'ynng', p: 1,
      items: [
        { q: 'People’s motivation can be fully explained by their desire to earn more money.', a: 'NO', ev: 'motivation is not just about money or perks', en: 'NO. Paragraph 10: “motivation is not just about money or perks”. Money is only one part.', uz: 'NO. 10-xatbosh: Motivatsiya faqat pul bilan bog‘liq emas.' },
        { q: 'Employees are often discouraged when they feel that promotion decisions are unfair.', a: 'NOT GIVEN', ev: 'Employees are highly sensitive to fairness in company policies', en: 'NOT GIVEN. Paragraph 6: “Employees are highly sensitive to fairness in company policies”. Fairness is mentioned, but promotion decisions are not.', uz: 'NOT GIVEN. 6-xatbosh: Adolat haqida gap bor, ammo lavozim oshirish qarorlari haqida yo‘q.' },
        { q: 'Some workers lose motivation because their jobs are repetitive and offer no challenge.', a: 'YES', ev: 'they are demoralized by those that seem to be monotonous or lead to a dead end', en: 'YES. Paragraph 5: “they are demoralized by those that seem to be monotonous or lead to a dead end”. “Monotonous” = repetitive.', uz: 'YES. 5-xatbosh: Bir xil, zerikarli ish xodimning ishtiyoqini so‘ndiradi.' },
        { q: 'A strong sense of belonging can make it difficult for employees to leave their work group.', a: 'YES', ev: 'employees find it hard to break out of a work group: people become attached to their closest co-workers', en: 'YES. Paragraph 4: “employees find it hard to break out of a work group: people become attached to their closest co-workers”. “Hard” = difficult.', uz: 'YES. 4-xatbosh: Hamkasblarga bog‘lanib qolish jamoadan ketishni qiyinlashtiradi.' },
        { q: 'It is impossible for managers to satisfy all four drives at the same time.', a: 'NO', ev: 'Managers who can implement policies that collectively satisfy all four drives will see the strongest impact', en: 'NO. Paragraph 9: “Managers who can implement policies that collectively satisfy all four drives will see the strongest impact”. It is possible, and it works best.', uz: 'NO. 9-xatbosh: To‘rtala ehtiyojni birga qondirish mumkin va eng katta natija beradi.' }
      ] }
  ],
  vocab: `
enduring (adj) | lasting for a long time | uzoq davom etadigan
decipher {deciphering} (v) | to find the meaning of | ma’nosini topmoq
glean {gleaned} (v) | to collect information slowly | yig‘ib olmoq
infer (v) | to reach a conclusion from facts | xulosa chiqarmoq
synthesis (n) | a combination of ideas | birlashtirish, sintez
bolster (v) | to make stronger | mustahkamlamoq
thwart {thwarted} (v) | to prevent from succeeding | to‘sqinlik qilmoq
insatiable (adj) | always wanting more | to‘ymas
kinship (n) | family relationship | qarindoshlik
morale (n) | the level of confidence of a group | ruhiy holat, kayfiyat
invigorate {invigorated} (v) | to give energy to | tetiklantirmoq
monotonous (adj) | boring because always the same | bir xil, zerikarli
resentment (n) | anger about something unfair | ranjish, alam
`
};
