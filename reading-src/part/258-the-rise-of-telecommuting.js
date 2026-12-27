'use strict';
/* The Rise of Telecommuting — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-rise-of-telecommuting',
  title: 'The Rise of Telecommuting',
  subtitle: 'Telecommuting, or ‘remote work’, is an arrangement in which employees do not commute to a place of work',
  passageLabel: 'Passage 2',
  plan: 'ultra',
  cardTypes: ['Matching Information', 'Matching Features', 'Summary Completion'],
  lettered: true,
  text: `
A The most complete definition of a 'telecommuter' is someone employed full time at a private, nonprofit or government organization, who works at least half the time at home. By one estimate, telecommuting rose 79 percent between 2005 and 2012 and by 2014 made up 2.6 percent of the work force in the United States, or 3.2 million workers, according to the American Community Survey. However, the scope of telecommuting has at times been expanded to include the self-employed; those whose work has to be done outside an office, such as taxi drivers, plumbers and construction workers; companies where everyone works remotely, so there is no centralized office; and those who work at home one day or less a week. If all of those workers are included, the number of Americans who work remotely can reach as high as 30 percent. Jennifer Glass, a professor of sociology at the University of Texas in the United States, has studied teleworking for two decades, and says much of what managers and professionals call telecommuting occurs after a 40-hour week spent in the office. People check email, return calls and write reports from home, but in the evenings and weekends. This is not strictly telecommuting as the general population would understand it.

B There is a widespread perception that telecommuting is usually done by someone in their 20s, or a mother with small children. In fact, according to numbers from the Census Bureau's annual American Community Survey, the typical telecommuter is a 49-year-old college graduate – man or woman – who belongs to a company with more than 100 employees. The phenomenon appears to be growing: the annual survey last year by the Society for Human Resource Management found a greater increase in the number of companies planning to offer telecommuting than those offering any other new benefit. And it seems that winter conditions might push the trend even faster. Federal employees in Washington who worked from home recently during four official snow days, saved the government an estimated $32 million, according to Kate Lister, president of Global Workplace Analytics.

C Kipp Jarecke-Cheng fits the typical teleworker profile: he is 44, and for the last year has been director of global public relations and communications for a design and technology consulting company based in Montreal in Canada. At his old job, he commuted about 45 minutes to Manhattan from his home in New Jersey, but he chose to telecommute to be closer to his wife and children. Jarecke Cheng found that it took some time to get used to working at home. Like many teleworkers, he found that communicating with his colleagues and subordinates was more difficult, at least initially. 'Probably one of the biggest transitions was that in a physical office, you can stroll by and ask questions,' says Jarecke Cheng. 'Here I have to accumulate a list of questions.' But it helped tremendously, he said, that after he was hired, his employer sent him to its national and international offices to see people face-to-face. 'I'm not just a name on an email,' he explains.

D David Haddad of New York City began working remotely as chief executive of a nonprofit start-up in 2011. His start-up is made up solely of telecommuters, with no centralized location. Haddad likes the flexibility, but there are downsides. 'It’s difficult to keep tabs of what everyone is doing, as well as keep myself motivated to constantly report on my goals,' he said. While technology can't replace the human connection, Haddad says it makes communicating easier. Video conferencing is used, as are communications apps which provide virtual places for people to drop in and 'visit'. For some people, virtual connections are enough, while for others nothing takes the place of being able to chat with a colleague over an office cubicle divider.

E Nicholas Bloom, a professor of economics at Stanford University in the US, teamed up with China's largest travel agency to test some ideas about telecommuting. Over nine months, about 250 workers volunteered for the experiment; half were randomly chosen to work at home and half in the office. At the end of the experiment, employers found that the home-based employees worked more than office workers - 9.5 percent longer – and were 13 percent more productive. Also, by reducing office space, the company saved what would amount to US$2000 per employee annually. Bloom reports that the home-based workers also were judged to be happier, as quitting rates were cut in half. However, those working at home were also promoted at half the rate of their colleagues working in the office. 'It may be a case of "out of sight, out of mind",' Professor Bloom said. 'Or it might be that you're not drinking in the bar with your boss. Or it could be you're not managing your employees as well if you're not around them.'

F Interestingly, at the end of the experiment, 50 percent of those who worked at home asked to come back to the office. They said they were lonely and didn't like being passed over for promotion. It does seem that most people like to have some combination of home and office work according to Lister.
`,
  groups: [
    { type: 'matching-info', p: 1, count: 6, nb: true,
      items: [
        { q: 'an example of a company where all of the employees work remotely', a: 'D', ev: 'His start-up is made up solely of telecommuters, with no centralized location', en: 'D. Paragraph D: “His start-up is made up solely of telecommuters, with no centralized location”. “Solely” = all of the employees.', uz: 'D. D-xatbosh: Haddadning kompaniyasida hamma masofadan ishlaydi.' },
        { q: 'an explanation of why some workers chose to stop telecommuting once they had tried it', a: 'F', ev: 'They said they were lonely and didn\'t like being passed over for promotion', en: 'F. Paragraph F: “They said they were lonely and didn\'t like being passed over for promotion”. 50 percent asked to come back to the office.', uz: 'F. F-xatbosh: Uyda ishlaganlar nega ofisga qaytmoqchi bo‘lgani tushuntirilgan.' },
        { q: 'a discussion of the kinds of working arrangements that qualify as telecommuting', a: 'A', ev: 'the scope of telecommuting has at times been expanded to include the self-employed', en: 'A. Paragraph A: “the scope of telecommuting has at times been expanded to include the self-employed”. Several kinds of work are discussed.', uz: 'A. A-xatbosh: Qaysi ish turlari masofaviy ish hisoblanishi muhokama qilingan.' },
        { q: 'a comparison between telecommuters and other workers in terms of efficiency', a: 'E', ev: 'the home-based employees worked more than office workers - 9.5 percent longer', en: 'E. Paragraph E: “the home-based employees worked more than office workers - 9.5 percent longer”. They were also “13 percent more productive” = efficiency.', uz: 'E. E-xatbosh: Uyda va ofisda ishlaganlar samaradorligi solishtirilgan.' },
        { q: 'an example of a person who is telecommuting for family reasons', a: 'C', ev: 'he chose to telecommute to be closer to his wife and children', en: 'C. Paragraph C: “he chose to telecommute to be closer to his wife and children”. “Wife and children” = family reasons.', uz: 'C. C-xatbosh: U oilasiga yaqin bo‘lish uchun uydan ishlaydi.' },
        { q: 'reasons why teleworkers may have fewer career opportunities than workers in offices', a: 'E', ev: ['those working at home were also promoted at half the rate of their colleagues', 'It may be a case of "out of sight, out of mind"'], en: 'E. Paragraph E: “those working at home were also promoted at half the rate of their colleagues” … “It may be a case of \'out of sight, out of mind\'”. Bloom suggests several reasons.', uz: 'E. E-xatbosh: Uyda ishlaganlar nega kam ko‘tarilishi sabablari aytilgan.' }
      ] },
    { type: 'matching-features', p: 1, nb: true, listTitle: 'List of people', options: ['Jennifer Glass', 'Kate Lister', 'Kipp Jarecke-Cheng', 'Nicholas Bloom'],
      items: [
        { q: 'Finding out information from co-workers is a less casual process for a telecommuter.', a: 'C', ev: 'in a physical office, you can stroll by and ask questions', en: 'C. Paragraph C: “in a physical office, you can stroll by and ask questions”. At home he has to “accumulate a list of questions”.', uz: 'C. C-xatbosh: Ofisda yo‘l-yo‘lakay so‘rash mumkin, uydan esa oldindan tayyorlanish kerak.' },
        { q: 'Telecommuters were less likely than office workers to leave their job.', a: 'D', ev: 'the home-based workers also were judged to be happier, as quitting rates were cut in half', en: 'D. Paragraph E: “the home-based workers also were judged to be happier, as quitting rates were cut in half”. “Quitting” = leaving the job; this is Bloom\'s report.', uz: 'D. E-xatbosh: Uyda ishlaganlar ishdan ikki baravar kam bo‘shagan.' },
        { q: 'Bad weather proved cost-effective for an employer.', a: 'B', ev: 'saved the government an estimated $32 million, according to Kate Lister', en: 'B. Paragraph B: “saved the government an estimated $32 million, according to Kate Lister”. It happened on “snow days”.', uz: 'B. B-xatbosh: Qorli kunlarda uydan ishlash davlatga pul tejagan.' },
        { q: 'Meeting people initially in person is beneficial for someone who works from home.', a: 'C', ev: 'it helped tremendously, he said, that after he was hired, his employer sent him to its national and international offices to see people face-to-face', en: 'C. Paragraph C: “it helped tremendously, he said, that after he was hired, his employer sent him to its national and international offices to see people face-to-face”. “After he was hired” = initially; “face-to-face” = in person.', uz: 'C. C-xatbosh: Dastlab yuzma-yuz tanishish katta foyda bergan.' }
      ] },
    { type: 'summary', p: 1, title: 'David Haddad, CEO', limit: 1, prose: 'David Haddad leads an organisation that does not have a {{}} workplace. For Haddad, {{}} is an advantage of telecommuting. However, he finds it challenging to keep track of workers\' activities and to keep informing people about his {{}}. Although it is not the same as live personal contact, Haddad finds that technology helps people interact.',
      items: [
        { a: 'centralized', ev: 'is made up solely of telecommuters, with no centralized location', en: 'centralized. Paragraph D: “is made up solely of telecommuters, with no centralized location”. “Location” = workplace.', uz: 'centralized. D-xatbosh: Tashkilotning markaziy (centralized) ofisi yo‘q.' },
        { a: 'flexibility', ev: 'Haddad likes the flexibility, but there are downsides', en: 'flexibility. Paragraph D: “Haddad likes the flexibility, but there are downsides”. “Likes” = an advantage.', uz: 'flexibility. D-xatbosh: Unga moslashuvchanlik (flexibility) yoqadi.' },
        { a: 'goals', ev: 'as well as keep myself motivated to constantly report on my goals', en: 'goals. Paragraph D: “as well as keep myself motivated to constantly report on my goals”. “Report on” = inform people about.', uz: 'goals. D-xatbosh: U maqsadlari (goals) haqida doim xabar berishi kerak.' }
      ] }
  ],
  vocab: `
commute (v) | to travel regularly to work | ishga qatnamoq
estimate (n) | an approximate calculation | taxminiy hisob
scope (n) | the range of things included | qamrov
strictly (adv) | exactly | qat’iy ma’noda
phenomenon (n) | something that happens or exists | hodisa
perception (n) | the way something is understood | tasavvur
subordinate {subordinates} (n) | a person with a lower position | qo‘l ostidagi xodim
transition {transitions} (n) | a change from one state to another | o‘tish, o‘zgarish
accumulate (v) | to collect gradually | to‘plamoq
tremendously (adv) | very much | juda ham
solely (adv) | only | faqat
downside {downsides} (n) | a disadvantage | salbiy tomon
keep tabs (phr) | to watch what somebody is doing | kuzatib turmoq
productive (adj) | doing a lot of work | samarali
pass over {passed over} (phr v) | not to choose for a better job | e’tiborsiz qoldirmoq
`
};
