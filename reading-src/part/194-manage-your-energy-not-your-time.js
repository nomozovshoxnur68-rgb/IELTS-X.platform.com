'use strict';
/* Manage Your Energy, Not Your Time — Reading Passage 3, 14 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'manage-your-energy-not-your-time',
  title: 'Manage Your Energy, Not Your Time',
  subtitle: 'by Tony Schwartz and Catherine McCarthy',
  passageLabel: 'Passage 3',
  plan: 'ultra',
  cardTypes: ['Yes No Not Given', 'Multiple Choice', 'Sentence Endings'],
  text: `
At our company, the Energy Project, we have worked with thousands of executives and, with remarkable consistency, they tell us they're pushing themselves harder than ever to keep up. The problem with working longer hours is that time is a finite resource. However, energy is a different story. Energy comes from four main wellsprings: the body, emotions, mind and spirit and, in each area, energy can be systematically expanded.

Most organizations invest in developing employees' knowledge and competence but few help build and sustain their energy. In fact, greater energy makes it possible to get more done in less time at a higher level of engagement.

## The Body

It is scarcely news that inadequate nutrition, exercise, and rest diminish our basic energy levels. Nonetheless, many executives don't practice healthy behaviors, given all the other demands in their lives. When Gary Faro, from Wachovia Bank, began our program, he was overweight, lacked an exercise routine and slept for five hours a night. That is not unusual among the leaders we see. Faro began cardiovascular training, started going to bed at a designated time and changed from two big meals a day to smaller meals every three hours. He lost weight, and his energy soared. 'I used to schedule tough projects for the morning, when I knew that I would be more focused,' Faro says. 'I don't have to do that anymore because I find that I'm just as focused now at 5 pm as I am at 8 am.' Faro also began taking brief breaks, leaving his desk at specific intervals. The value of such breaks is grounded in our physiology. 'Ultradian rhythms' are 90- to 120-minute cycles during which we move from a high-energy state into a physiological trough. Toward the end of each cycle, our systems crave recovery. The signals include restlessness and difficulty concentrating, but we often ignore them and keep working. Consequently, our energy reservoir burns down as the day wears on. While having breaks every hour or so goes against the culture of most organizations, their value is multifaceted.

## The Emotions

Most people realize that they perform best when they feel positive. What surprises them is that they're not able to perform well when they're feeling any other way. Confronted with relentless demands, people slip into negative emotions often multiple times a day. This drains energy, causes friction between workers and makes it impossible to think clearly. Deep abdominal breathing is one way of defusing negative emotions. When we began working with Fujio Nishida, from Sony, he would light a cigarette when something stressful occurred - at least twice a day. Otherwise, he didn't smoke. The breathing exercise we taught him worked straight away: he no longer desired cigarettes. It wasn't the smoking that had relieved his stress but the relaxation from deep inhalation and exhalation.

Another ritual that fuels positive emotions is expressing appreciation, an action that seems to be as beneficial to the giver as the receiver - and the fuller and more precise it is, the higher the impact. Allocating time for this vastly increases the chances of success. Ben Jenkins, of Wachovia, has built his appreciation ritual into regular dinners with team members. He recognizes their accomplishments and talks with them about themselves and their aspirations, rather than their immediate work responsibilities.

## The Mind

Many executives view multitasking as necessary but it actually undermines productivity. A temporary shift in attention - stopping to answer e-mails for instance - increases the time necessary to finish the primary task by as much as 25 per cent, a phenomenon known as 'switching time'. Dan Cluna, at Wachovia, now leaves his desk to go into a conference room whenever a task requires concentration and finishes reports in a third of the time they used to require.

Perhaps the most effective focus ritual executives can adopt is identifying each night the most important challenge for the next day and giving it priority the following morning. Jean Luc Desquesne, of Sony, used to answer e-mails as soon as he got to work. He now dedicates the first hour every day to the most important task and often emerges at 10 am feeling he's already had a productive day.

## The Spirit

Most people live at such a furious pace that they rarely ask themselves what they stand for; external demands dictate their actions. We don't suggest that people explicitly define their values, because the results are usually too predictable. Instead, we ask questions, such as, 'What are the qualities you find most off-putting when you see them in others?' By describing what they can't stand, people unintentionally divulge what they stand for.

## A New Focus

This new way of working depends on organizations adopting new behaviors. Organizational support entails shifts in policies and practices. However, one factor that hinders success is crisis mentality. Optimal candidates for our programs are feeling enough pain to be eager for new solutions but not so much that they're completely overwhelmed. At one organization where we had the active support of the CEO, the senior team couldn't tear their focus away from immediate survival - although taking time out might have allowed them to be more sustainably productive.

An explicit contract that benefits all parties will require organizations to shift their emphasis from getting more from people to investing more in them, so they bring more energy to work every day. For their part, individuals need to recognize the costs of energy-depleting behaviors and take responsibility for changing them.
`,
  groups: [
    { type: 'ynng', p: 1,
      items: [
        { q: 'Human beings have a fixed supply of energy.', a: 'NO', ev: 'in each area, energy can be systematically expanded', en: 'NO. Paragraph 1: “in each area, energy can be systematically expanded”. “Expanded” means that the supply is not fixed.', uz: 'NO. 1-xatbosh: Vaqt cheklangan, energiyani esa ko‘paytirish mumkin.' },
        { q: 'People tend to experience hunger at the end of an energy cycle.', a: 'NOT GIVEN', ev: 'The signals include restlessness and difficulty concentrating', en: 'NOT GIVEN. Paragraph 3: “The signals include restlessness and difficulty concentrating”. Hunger is not one of the signals named.', uz: 'NOT GIVEN. 3-xatbosh: Belgilar orasida ochlik tilga olinmagan.' },
        { q: 'Taking regular breaks is seen as inappropriate in the majority of organisations.', a: 'YES', ev: 'While having breaks every hour or so goes against the culture of most organizations', en: 'YES. Paragraph 3: “While having breaks every hour or so goes against the culture of most organizations”. “Goes against the culture” = is seen as inappropriate.', uz: 'YES. 3-xatbosh: Ko‘pchilik tashkilotlarda tez-tez tanaffus qilish odatga zid hisoblanadi.' },
        { q: 'Negative emotions in the workplace can increase staff absences.', a: 'NOT GIVEN', ev: 'causes friction between workers and makes it impossible to think clearly', en: 'NOT GIVEN. Paragraph 4: “causes friction between workers and makes it impossible to think clearly”. Staff absences are not mentioned.', uz: 'NOT GIVEN. 4-xatbosh: Salbiy hislarning ta’siri aytilgan, ishga kelmaslik haqida gap yo‘q.' }
      ] },
    { type: 'mcq', p: 1,
      items: [
        { q: 'The writers mention ultradian rhythms to support their argument that', opts: ['We need to work for longer periods at a time.', 'More intense activity should be encouraged.', 'The human body requires regular downtime.', 'Overwork may lead to ill health.'], a: 'C', ev: 'Toward the end of each cycle, our systems crave recovery', en: 'C. Paragraph 3: “Toward the end of each cycle, our systems crave recovery”. “Recovery” = downtime, rest.', uz: 'C. 3-xatbosh: Har bir sikl oxirida tanaga dam olish kerak bo‘ladi.' },
        { q: 'According to the writers, many people are surprised to discover that', opts: ['They do well at work when they are optimistic.', 'Negative emotions provide an opportunity to improve relationships.', 'Consciously taking the right attitude can eliminate destructive emotions.', 'A pessimistic approach prevents them from reaching their potential.'], a: 'D', ev: 'What surprises them is that they\'re not able to perform well when they\'re feeling any other way', en: 'D. Paragraph 4: “What surprises them is that they\'re not able to perform well when they\'re feeling any other way”. Any other way = not positive.', uz: 'D. 4-xatbosh: Odamlarni ijobiy kayfiyatsiz yaxshi ishlay olmasligi hayron qoldiradi.' },
        { q: 'The writers believe that expressions of appreciation', opts: ['Should be detailed in order to produce the best results.', 'Help us more than the recipient.', 'Should have a financial component.', 'Encourage others to work harder.'], a: 'A', ev: 'the fuller and more precise it is, the higher the impact', en: 'A. Paragraph 5: “the fuller and more precise it is, the higher the impact”. “Fuller and more precise” = detailed.', uz: 'A. 5-xatbosh: Minnatdorchilik qancha batafsil bo‘lsa, ta’siri shuncha kuchli.' },
        { q: 'According to the writers, people can discover what their values are by', opts: ['Putting into words what is most important to them.', 'Asking what their colleagues would think of a given action.', 'Anticipating how they would react in a given situation.', 'Considering what kind of behaviour offends them.'], a: 'D', ev: 'By describing what they can\'t stand, people unintentionally divulge what they stand for', en: 'D. Paragraph 8: “By describing what they can\'t stand, people unintentionally divulge what they stand for”. “What they can\'t stand” = behaviour that offends them.', uz: 'D. 8-xatbosh: Odamlar o‘ziga yoqmaydigan xulqni aytib, o‘z qadriyatlarini bilib oladi.' },
        { q: 'The most suitable candidates to undertake the writers\' programmes would be', opts: ['Those in an extremely stressful working environment.', 'Those who want to change but are still in control of their situation.', 'Those where the head of the company is committed to change.', 'Those that place the greatest value on innovation.'], a: 'B', ev: 'feeling enough pain to be eager for new solutions but not so much that they\'re completely overwhelmed', en: 'B. Paragraph 9: “feeling enough pain to be eager for new solutions but not so much that they\'re completely overwhelmed”. They want to change but are not overwhelmed.', uz: 'B. 9-xatbosh: Ular o‘zgarishni xohlaydi, lekin vaziyatni hali nazorat qila oladi.' }
      ] },
    { type: 'endings', p: 1, endings: ['he acknowledges other people\'s achievements and discusses life outside the workplace.', 'he gets a sense of accomplishment early in the day.', 'he has gone against the company culture.', 'he could immediately adopt a positive technique to help him cope with pressure.', 'he could not believe the favourable results.', 'he no longer needs to complete challenging tasks at a certain time of day.', 'he could complete challenging tasks more quickly.', 'he found other workers have responded positively.'],
      items: [
        { q: 'Gary Faro has found that after changing his diet, exercise and sleeping patterns', a: 'F', ev: 'I don\'t have to do that anymore because I find that I\'m just as focused now at 5 pm as I am at 8 am', en: 'F. Paragraph 3: “I don\'t have to do that anymore because I find that I\'m just as focused now at 5 pm as I am at 8 am”. “That” is planning tough projects for the morning.', uz: 'F. 3-xatbosh: Faro endi qiyin ishlarni faqat ertalabga qo‘yishi shart emas.' },
        { q: 'Through working with the writers, Fujio Nishida discovered', a: 'D', ev: 'The breathing exercise we taught him worked straight away', en: 'D. Paragraph 4: “The breathing exercise we taught him worked straight away”. “Straight away” = immediately.', uz: 'D. 4-xatbosh: Nafas mashqi Nishidaga darhol yordam bergan.' },
        { q: 'Ben Jenkins has established a ritual in which', a: 'A', ev: 'He recognizes their accomplishments and talks with them about themselves and their aspirations, rather than their immediate work responsibilities', en: 'A. Paragraph 5: “He recognizes their accomplishments and talks with them about themselves and their aspirations, rather than their immediate work responsibilities”. “Recognizes” = acknowledges.', uz: 'A. 5-xatbosh: Jenkins yutuqlarni e’tirof etib, ishdan tashqari mavzularda suhbatlashadi.' },
        { q: 'Dan Cluna decided to spend time in another part of the building so that', a: 'G', ev: 'finishes reports in a third of the time they used to require', en: 'G. Paragraph 6: “finishes reports in a third of the time they used to require”. A third of the time = more quickly.', uz: 'G. 6-xatbosh: Cluna hisobotlarni avvalgidan uch barobar tez tugatadi.' },
        { q: 'Jean Luc Desquesne found that by changing the time that he responds to emails', a: 'B', ev: 'often emerges at 10 am feeling he\'s already had a productive day', en: 'B. Paragraph 7: “often emerges at 10 am feeling he\'s already had a productive day”. A productive morning gives a sense of accomplishment.', uz: 'B. 7-xatbosh: Desquesne ertalabdayoq samarali ishlaganini his qiladi.' }
      ] }
  ],
  vocab: `
finite (adj) | having a limit | cheklangan
wellspring {wellsprings} (n) | a source of something | manba
competence (n) | the ability to do something well | malaka
diminish (v) | to make smaller or weaker | kamaytirmoq
soar {soared} (v) | to rise quickly | keskin ko‘tarilmoq
trough (n) | a low point | pasayish nuqtasi
crave (v) | to want very strongly | juda xohlamoq
relentless (adj) | never stopping | tinimsiz
defuse {defusing} (v) | to make a situation calmer | yumshatmoq
allocate {allocating} (v) | to give for a purpose | ajratmoq
aspiration {aspirations} (n) | a strong hope or ambition | orzu, intilish
divulge (v) | to make a secret known | oshkor qilmoq
hinder {hinders} (v) | to make progress difficult | xalaqit bermoq
deplete {energy-depleting} (v) | to use up | tugatmoq
`
};
