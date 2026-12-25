'use strict';
/* Stress Less — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'stress-less',
  title: 'Stress Less',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['Matching Features', 'Multiple Choice', 'Summary Completion'],
  text: `
How busy is too busy? For some it means sometimes having to have a short lunch; for others it may mean missing lunch altogether. For a few, it is not being able to take a day off once a month. Then there is a group of people for whom working every evening and weekend is normal, and feeling stressed is taken for granted. For most senior executives, workloads swing between extremely busy and frenzied. Neil Plumridge, vice-president of a management consultancy company, says that his weeks vary from a ‘manageable’ 45 hours to 80 hours, but average 60 hours.

Three signs warn Plumridge about his workload: sleep, scheduling and family. He knows he is doing too much when he gets less than six hours’ sleep for three consecutive nights, when he is constantly having to reschedule appointments, and when he misses a family birthday or anniversary. ‘Then,’ he says, ‘I know things are out of control.’ Plumridge states that stress is often caused by his having unrealistic expectations of himself. ‘I’ll promise a client that I’ll do something tomorrow, and then I’ll promise another client that I’ll do the same thing, when I know it’s not going to happen. I could have said: “Why don’t I give that to you in 48 hours?” The client wouldn’t care.’

Over-committing is something people experience as an individual problem. However, new research indicates that people may be designed to over-commit. A study in the Journal of Experimental Psychology shows that people always believe that they will be less busy in the future. This is a misapprehension according to the authors of the report, Gal Zauberman of the University of North Carolina and John Lynch of Duke University. ‘On average, an individual will be just as busy two weeks or a month from now as he or she is today. But that is not how it appears in everyday life,’ they say. ‘People make commitments long in advance that they would never make if the same commitments required immediate action. They discount future time investments relatively steeply.’

Being ‘too busy’ is highly subjective, but for any individual there are some concrete signs of stress: disturbed sleep and declining mental and physical health are the most common examples. Figures for National Workers’ Compensation (insurance against injury caused by work) show that stress causes the most lost time of any workplace injury: employees suffering stress are absent from work for an average of 16.6 weeks. The effects of stress are also expensive. The Australian Government insurer reports that in 2003-2004, claims for stress-related psychological injury accounted for 7% of insurance claims, but almost 27% of the amount paid out in claim payments.

Experts say the key to dealing with stress is not to focus on relief – a game of golf or a massage – but to reassess workloads. Neil Plumridge says he makes it a priority to work out what has to change: that might mean allocating extra staff to a job, allowing more time, or changing expectations. He also relies on the advice of colleagues, saying that his peers coach each other on business problems: ‘Just a fresh pair of eyes over an issue can help,’ he states.

Executive stress is not confined to big organisations. Vanessa Stoykov has been running her own advertising agency and public relations business for seven years. Her company has grown so fast that it appeared on the Business Review Weekly ‘Fast 100’ list of fastest-growing small enterprises in 2004, just after Stoykov had her first child. In 2005, revenue was projected to double to $2.4 million. She had just had her second child. With a fast-growing business and two small children, Stoykov says she has mastered the art of caring for children, typing, and talking on the phone at the same time. But, unlike many others, she appears to thrive on the mental stimulation of running her own business, despite the stress.

Jan Elsner, a psychologist who specialises in executive coaching, says that doing well on a demanding workload is typical of senior executives. Some people work best with high-adrenaline periods followed by quieter times, while others thrive under sustained pressure. Elsner’s practice is based on a movement known as positive psychology, a school of thought that argues that positive experiences – feeling engaged and challenged, for example – do not balance out negative experiences such as stress; instead they help people increase their resilience over time. Elsner says that many of the senior business people she coaches are increasingly relying more on regulating stress through methods such as meditation. She points to research showing that meditation can alter the biochemistry of the brain and the way that brains and bodies react to stress.

Some experts believe there is too much emphasis on treating job stress as an individual problem. Tony LaMontagne, of the University of Melbourne, says that while personality traits do have some effect on stress, it is systemic stressors – qualities of job roles and organisations themselves – that have a far greater effect. His recent research shows that the major predictor of stress is the level of job control a person has. The best type of job combines challenging work with high autonomy. The worst jobs combine challenging work and low control. People with demanding jobs but little autonomy have up to four times the probability of depression and more than double the risk of heart attack.
`,
  groups: [
    { type: 'matching-features', p: 2, listTitle: 'List of People', nb: true, options: ['Neil Plumridge', 'Gal Zauberman and John Lynch', 'Jan Elsner', 'Tony LaMontagne'],
      items: [
        { q: 'High-level workers tend to react positively to stress', a: 'C', ev: 'doing well on a demanding workload is typical of senior executives', en: 'Jan Elsner (C) says senior executives typically do well under a demanding workload, i.e. they react positively to stress.', uz: 'Jan Elsner (C) yuqori lavozimli rahbarlar og‘ir yuklamada yaxshi ishlashini aytadi (react positively = doing well).' },
        { q: 'Stress levels are increased by trying to please customers', a: 'A', ev: 'stress is often caused by his having unrealistic expectations of himself', en: 'Neil Plumridge (A) over-promises to clients, which causes his stress.', uz: 'Neil Plumridge (A) mijozlarga haddan ortiq va’da berishi stressga sabab bo‘ladi.' },
        { q: 'Support from other workers may relieve stress', a: 'A', ev: 'his peers coach each other on business problems', en: 'Plumridge (A) says colleagues coach each other and a fresh pair of eyes can help.', uz: 'Plumridge (A) hamkasblar bir-biriga maslahat berishini aytadi (support from other workers = peers coach each other).' },
        { q: 'Lack of independence at work is often responsible for stress', a: 'D', ev: 'the major predictor of stress is the level of job control a person has', en: 'Tony LaMontagne (D) says the major predictor of stress is the level of job control (autonomy).', uz: 'Tony LaMontagne (D): stressning asosiy ko‘rsatkichi – ish ustidan nazorat (mustaqillik) darajasi.' },
        { q: 'Workers commonly expect their workloads to lessen over time', a: 'B', ev: 'people always believe that they will be less busy in the future', en: 'Zauberman and Lynch (B) found people always believe they will be less busy in the future.', uz: 'Zauberman va Lynch (B): odamlar kelajakda bandligi kamayadi deb o‘ylaydi.' }
      ] },
    { type: 'mcq', p: 2,
      items: [
        { q: 'Which of the following is NOT mentioned by Neil Plumridge as an indication that his workload is too heavy?', opts: ['an inability to keep to his schedule', 'inattention to family celebrations', 'a lack of concentration on a task', 'a period of insufficient sleep'], a: 'C', ev: 'Three signs warn Plumridge about his workload: sleep, scheduling and family', en: 'He names sleep (D), rescheduling (A) and missing family events (B). Concentration (C) is never mentioned.', uz: 'U uyqu (D), jadval (A) va oilaviy tadbirlar (B) ni aytadi. Konsentratsiya (C) tilga olinmagan.' },
        { q: 'Which method of lessening work stress is NOT suggested by Neil Plumridge?', opts: [
          'rethinking ideas of what can be achieved',
          'extending the deadline for completing the task',
          'using more workers on a project',
          'taking more time off for sport or other recreation'
        ], a: 'D', ev: 'allocating extra staff to a job, allowing more time, or changing expectations', en: 'He suggests extra staff (C), more time (B) and changing expectations (A). Sport or recreation (D) is what experts say NOT to focus on.', uz: 'U qo‘shimcha xodim (C), ko‘proq vaqt (B) va kutishlarni o‘zgartirish (A) ni taklif qiladi. Sport (D) taklif qilinmagan.' },
        { q: 'According to Jan Elsner, meditation offers a method of', opts: [
          'taking a worker’s mind off his troubles',
          'changing physical response to stress',
          'resting more effectively',
          'encouraging executives to take breaks'
        ], a: 'B', ev: 'meditation can alter the biochemistry of the brain and the way that brains and bodies react to stress', en: 'Elsner points to research that meditation changes how brains and bodies react to stress, so B.', uz: 'Elsner meditatsiya miya va tananing stressga reaksiyasini o‘zgartirishini aytadi, shuning uchun B.' }
      ] },
    { type: 'summary', p: 2, title: 'Stress: its effects and how to reduce it', limit: '2n', prose: 'Statistics on workers’ compensation show that people take more time off work due to stress than for any other {{}} at work. On average, workers who take time off because of stress stay away for {{}}. This absence comes at a high price – while the number of insurance claims due to stress amount to only {{}} of the total, they account for a much higher proportion of the cost of claims payments. Experts believe that seeking to relieve stress through physical therapies such as sport or {{}} may be less effective than simply reviewing your {{}}.',
      items: [
        { a: 'injury', ev: 'stress causes the most lost time of any workplace injury', en: 'Stress causes the most lost time of any workplace injury.', uz: 'Stress ish joyidagi har qanday jarohatdan ko‘proq yo‘qotilgan vaqtga sabab bo‘ladi.' },
        { a: '16.6 weeks', ev: 'employees suffering stress are absent from work for an average of 16.6 weeks', en: 'Employees with stress are absent for an average of 16.6 weeks.', uz: 'Stressdan aziyat chekkan xodimlar o‘rtacha 16,6 hafta ishga chiqmaydi.' },
        { a: '7%|7 %|7 percent|7 per cent|seven percent', ev: 'claims for stress-related psychological injury accounted for 7% of insurance claims', en: 'Stress claims were only 7% of insurance claims, but almost 27% of the money paid out.', uz: 'Stress bilan bog‘liq da’volar 7% bo‘lgan, lekin to‘lovlarning deyarli 27% ini tashkil qilgan.' },
        { a: 'massage', ev: 'a game of golf or a massage', en: 'Experts say not to focus on relief such as golf or a massage.', uz: 'Mutaxassislar golf yoki massaj kabi yengillashtirishga e’tibor qaratmaslikni aytadi.' },
        { a: 'workloads|workload', ev: 'to reassess workloads', en: 'The key is to reassess (review) workloads rather than seek relief.', uz: 'Asosiy narsa – ish yuklamasini qayta baholash (reviewing = reassess).' }
      ] }
  ]
};
