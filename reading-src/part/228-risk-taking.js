'use strict';
/* Risk Taking — Reading Passage 3, 14 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'risk-taking',
  title: 'Risk Taking',
  passageLabel: 'Passage 3',
  plan: 'ultra',
  cardTypes: ['Sentence Endings', 'Matching Information', 'Multiple Choice'],
  lettered: true,
  text: `
A We run risks. Most of the time we ignore them; sometimes we stop and decide how to deal with them. That’s life. Risks arise in sports, in business, in personal relationships; they are present in the laboratory, in political calculations, everywhere. Acting individually, we often prefer to gain some benefit by accepting some danger. Acting collectively, we make similar trade-offs.

B When society must assess risks, and those risks can be clarified, at least in part, by science, technology or mathematics, the responsibility of the research community is to be clear and complete. But that is not always so easy. Furthermore, too few people pay full attention to the best evidence, much less modify their behavior as a result. Even when the evidence of high risk is clear – about smoking, for instance – many will deny the risk, or dispute it, or accept that it exists and still go ahead. As a former cigarette smoker, I understand denial.

C Perhaps more important than the basic facts of risk are the varied perceptions of it. Hearing the prediction of 60% chance of rain, or recognizing the minuscule likelihood of becoming ill from a flu shot, most people understand the right responses: take your umbrella and get your flu shot. But some, fearfully but irrationally, go to the extreme and stay at home and avoid all contact with other people. Irrational decisions occasionally affect us all. When it comes to risks the best odds do not always influence people to make the correct decision.

D In her book, The Universe and the Teacup, the science writer K. C. Cole reminds us that the risks of losing something and gaining something appear to be calculated in our minds according to quite different scales. People will risk a lot to prevent a loss, she notes; some people will rush into a burning building to save a pet. But they will usually risk very little if the only perceived outcome is a possible gain; many people won’t even risk pursuing an exciting job, if the current job, though unfulfilling, remains comfortable. That psychological mechanism, a desire to maintain the status quo, helps explain the high hurdles that any rational risk assessment must confront.

E Organizations face the same hurdles whenever they must cope with major shifts in policy. In his classic examination of the character of high-tech industry, Only the Paranoid Survive, Andrew S. Grove gives a perceptive account of a crisis that took place during his tenure as Chairman of the Intel Corporation. The business environment for Intel and its competitors was transformed by a flood of low-cost memory chips from Japan, and Intel made the difficult decision to abandon its chip-making business. Such a period of change in the outside world is filled with danger, Grove notes, precisely because it is so easy for executives to try to disregard it or misinterpret the mounting evidence showing the profound risks of not making change at the very core. The distinction Cole cites is instructive here: one reason management and staff may not act is that they tend to focus on the potential gains of risking change (which they characterize as small), rather than on the catastrophic losses that risking change could prevent. The period becomes critical for a company, according to Grove, and deadly when unattended to.

F Likewise, at the national level, and even the global one, institutions tend to be more willing to take a risk if it means avoiding a loss, than they are if it might confer a gain. Almost everyone, for instance, sees the signs of ecological decay. Reid J. Lifset’s article, ‘Full Accounting’, describes newly developed techniques for clarifying which critical decision would have the highest pay-offs for the environment. Once these ‘leverage points’, as he calls them, are located, many environmental organizations will be willing to risk the resources needed to prevent further deterioration.

G More complicated are decisions by nations to invest broadly in educational research. Some governmental leaders are oblivious to the risks posed by social under-investment, because the urgent needs of the present take precedence over actions that would give rise to even more substantial gains in the future. Their attitude is that today’s risks must be manageable, and that tomorrow’s gains are at the very least difficult to measure. Better consideration and decision making for what lies ahead is essential.

H Nevertheless, I confess to being an optimist. My glass is generally half full – though that may not help me handle risk. Whether one’s temperament is optimistic or pessimistic, everyone in our scientific and engineering community has a social responsibility: measure with care and portray with honesty the level of risk involved in any action or decision.
`,
  groups: [
    { type: 'endings', p: 1, endings: ['planning for the future.', 'predicting their errors.', 'continuing in the present situation.', 'recent findings on the most effective solutions to problems.', 'achieving a gain.', 'changes occurring externally.', 'a high level of agreement.'],
      items: [
        { q: 'K. C. Cole points out that avoiding a loss seems more important to people than', a: 'E', ev: ['People will risk a lot to prevent a loss, she notes', 'But they will usually risk very little if the only perceived outcome is a possible gain'], en: 'E. Paragraph D: “People will risk a lot to prevent a loss, she notes” … “But they will usually risk very little if the only perceived outcome is a possible gain”. Preventing a loss matters more than a gain.', uz: 'E. D-xatbosh: Odamlar uchun yo‘qotmaslik yutishdan muhimroq.' },
        { q: 'According to Andrew S. Grove, it can be very dangerous for companies to ignore', a: 'F', ev: 'Such a period of change in the outside world is filled with danger, Grove notes, precisely because it is so easy for executives to try to disregard it', en: 'F. Paragraph E: “Such a period of change in the outside world is filled with danger, Grove notes, precisely because it is so easy for executives to try to disregard it”. “Outside world” = externally; “disregard” = ignore.', uz: 'F. E-xatbosh: Tashqi o‘zgarishlarni e’tiborsiz qoldirish kompaniya uchun xavfli.' },
        { q: 'Reid J. Lifset argues that environmental agencies can benefit from', a: 'D', ev: 'newly developed techniques for clarifying which critical decision would have the highest pay-offs for the environment', en: 'D. Paragraph F: “newly developed techniques for clarifying which critical decision would have the highest pay-offs for the environment”. “Newly developed” = recent; “highest pay-offs” = most effective.', uz: 'D. F-xatbosh: Eng samarali yechimni ko‘rsatadigan yangi usullar foyda beradi.' },
        { q: 'The writer suggests that government leaders need to focus more on', a: 'A', ev: 'Better consideration and decision making for what lies ahead is essential', en: 'A. Paragraph G: “Better consideration and decision making for what lies ahead is essential”. “What lies ahead” = the future.', uz: 'A. G-xatbosh: Rahbarlar kelajakni ko‘proq o‘ylashi kerak.' }
      ] },
    { type: 'matching-info', p: 1, count: 8, nb: true,
      items: [
        { q: 'the areas of study that help us understand risk', a: 'B', ev: 'those risks can be clarified, at least in part, by science, technology or mathematics', en: 'B. Paragraph B: “those risks can be clarified, at least in part, by science, technology or mathematics”. Three areas of study are named.', uz: 'B. B-xatbosh: Xavfni tushunishga yordam beradigan fanlar aytilgan.' },
        { q: 'reference to key actions that might benefit the world', a: 'F', ev: 'Once these ‘leverage points’, as he calls them, are located, many environmental organizations will be willing to risk the resources', en: 'F. Paragraph F: “Once these ‘leverage points’, as he calls them, are located, many environmental organizations will be willing to risk the resources”. Leverage points are key actions for the environment.', uz: 'F. F-xatbosh: Atrof-muhitga foyda beradigan muhim qadamlar haqida.' },
        { q: 'examples of statistical predictions that the majority of the public react to in the same way', a: 'C', ev: 'Hearing the prediction of 60% chance of rain, or recognizing the minuscule likelihood of becoming ill from a flu shot, most people understand the right responses', en: 'C. Paragraph C: “Hearing the prediction of 60% chance of rain, or recognizing the minuscule likelihood of becoming ill from a flu shot, most people understand the right responses”. “Most people” = the majority.', uz: 'C. C-xatbosh: Ko‘pchilik bir xil munosabatda bo‘ladigan statistik misollar.' },
        { q: 'the variety of contexts in which risk occurs', a: 'A', ev: 'Risks arise in sports, in business, in personal relationships; they are present in the laboratory, in political calculations, everywhere', en: 'A. Paragraph A: “Risks arise in sports, in business, in personal relationships; they are present in the laboratory, in political calculations, everywhere”. Many contexts are listed.', uz: 'A. A-xatbosh: Xavf uchraydigan turli sohalar sanab o‘tilgan.' },
        { q: 'mention of a habit that has been proved to be very risky', a: 'B', ev: 'Even when the evidence of high risk is clear – about smoking, for instance', en: 'B. Paragraph B: “Even when the evidence of high risk is clear – about smoking, for instance”. Smoking is the habit.', uz: 'B. B-xatbosh: Chekish – xavfi isbotlangan odat.' },
        { q: 'reference to market forces motivating change', a: 'E', ev: 'was transformed by a flood of low-cost memory chips from Japan, and Intel made the difficult decision to abandon its chip-making business', en: 'E. Paragraph E: “was transformed by a flood of low-cost memory chips from Japan, and Intel made the difficult decision to abandon its chip-making business”. Cheap competition is a market force.', uz: 'E. E-xatbosh: Bozordagi raqobat Intelni o‘zgarishga majbur qilgan.' },
        { q: 'the writer’s current attitude towards risk', a: 'H', ev: 'I confess to being an optimist. My glass is generally half full', en: 'H. Paragraph H: “I confess to being an optimist. My glass is generally half full”. The writer describes himself or herself.', uz: 'H. H-xatbosh: Muallif o‘zining xavfga munosabatini aytadi.' },
        { q: 'a reason why some individuals avoid making a career change', a: 'D', ev: 'many people won’t even risk pursuing an exciting job, if the current job, though unfulfilling, remains comfortable', en: 'D. Paragraph D: “many people won’t even risk pursuing an exciting job, if the current job, though unfulfilling, remains comfortable”. Comfort keeps them where they are.', uz: 'D. D-xatbosh: Hozirgi ish qulay bo‘lgani uchun odamlar kasbini o‘zgartirmaydi.' },
        { q: 'how some people over-react to information about risk', a: 'C', ev: 'go to the extreme and stay at home and avoid all contact with other people', en: 'C. Paragraph C: “go to the extreme and stay at home and avoid all contact with other people”. “Go to the extreme” = over-react.', uz: 'C. C-xatbosh: Ba’zilar haddan tashqari qo‘rqib, uydan chiqmaydi.' }
      ] },
    { type: 'mcq', p: 1,
      items: [
        { q: 'At the end of the passage the writer concludes that', opts: ['Risk is something we must try to avoid.', 'Experts should be truthful about risk to the public.', 'Optimists are better able to deal with risk than pessimists.', 'It is important to take risks in order to fulfil social obligations.'], a: 'B', ev: 'measure with care and portray with honesty the level of risk involved in any action or decision', en: 'B. Paragraph H: “measure with care and portray with honesty the level of risk involved in any action or decision”. “With honesty” = truthful.', uz: 'B. H-xatbosh: Olimlar xavf haqida jamiyatga rostini aytishi kerak.' }
      ] }
  ],
  vocab: `
trade-off {trade-offs} (n) | a balance between two opposite things | murosa
dispute (v) | to argue against | e’tiroz bildirmoq
perception {perceptions} (n) | the way you see or understand something | idrok
minuscule (adj) | extremely small | juda kichik
irrational (adj) | not based on clear thinking | mantiqsiz
pursue {pursuing} (v) | to try to get | intilmoq
unfulfilling (adj) | not giving satisfaction | qoniqtirmaydigan
status quo (n) | the present situation | mavjud holat
hurdle {hurdles} (n) | a difficulty to overcome | to‘siq
tenure (n) | the period of holding a job | lavozimdagi davr
disregard (v) | to ignore | e’tiborsiz qoldirmoq
catastrophic (adj) | causing great damage | halokatli
confer (v) | to give | bermoq
deterioration (n) | the process of getting worse | yomonlashuv
oblivious (adj) | not noticing | bexabar
`
};
