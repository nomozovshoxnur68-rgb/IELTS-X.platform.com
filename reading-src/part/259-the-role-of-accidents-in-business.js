'use strict';
/* The Role of Accidents in Business — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-role-of-accidents-in-business',
  title: 'The Role of Accidents in Business',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['Yes No Not Given', 'Sentence Endings', 'Multiple Choice'],
  text: `
In 1894 Dr John Kellogg and his brother, Will, were supervising a hospital and health spa in Michigan. The patients were on a restricted diet. One day, the brothers left cooked wheat untended for more than 24 hours. When they returned, they saw what they had done. It was no good to eat, but they decided to run the stale wheat through rollers, just to see how it would turn out. Normally, the process produced long sheets, but they were surprised to discover that this time the rollers created flat flakes. They baked them, and then tried the same thing with corn. From this accidental discovery came the cornflakes that generations have now been eating for breakfast.

Accidents happen; there is nothing predictable and orderly about innovation. Nobel laureate Sir Alan Hodgkin, who discovered how nerve cells transmit electrical impulses between the skin and the brain, commented: 'I believe that the record of my published papers conveys an impression of directedness and planning which does not at all coincide with the actual sequence of events.’

The same rule applies in business. The mistake that gave us cornflakes keeps repeating itself in the history of disruptive innovation, the kind that transforms markets. Louis Daguerre, for instance, discovered the technique that gave us photography in the 1830s, when drops of mercury from a shattered thermometer produced a photographic image. The microwave was discovered when Percy Spencer, a scientist with Raytheon, was testing a new vacuum tube and discovered that the sweet in his pocket had melted. The artificial sweetener, saccharin, was the unintentional result of a medical scientist’s work on a chemical treatment for gastric ulcers. While working for the firm 3M, researcher Art Fry had no idea he was taking the first steps towards Post-It Notes when he used bits of adhesive office paper that could be easily lifted off the page to replace the scrap paper bookmarks that kept falling out of his hymn book.

Breakthrough and disruptive innovation are rarely driven by orderly process. Usually they come out of a chaotic, haphazard mess, which is why big companies, full of managers schooled in business programmes designed to eliminate random variation and mistakes, struggle with them. In these sorts of environments, accidents are called failures and are discouraged.

It is no surprise then that research from the late British economist Paul Geroski and London Business School’s Constantinos Markides found that companies that were skilled at innovation were usually not that skilled when it came to commercialisation, and vice versa. Their book, Fast Second, divides businesses into 'colonists’ and 'consolidators’. Small and nimble, colonists are adept at creating market niches but are terrible institution builders. Consolidators, with their strong cultures of discipline and cost control, know how to take clever ideas from other firms and turn them into mass-market items. Microsoft is a prime instance of this.

With companies spending hundreds of billions of dollars on research and development, US academics Robert Austin and Lee Devin examined how managers can encourage productive slip-ups. In their article Accident, Intention and Expectation in the Innovation Process, they argue that business processes actually prevent helpful mis-steps from occurring. According to their catalogue of accidents, not all false steps and mishaps are equal. Accidents, they say, come from unlikely mental associations such as memories and vague connections, looking for something and finding it in an unexpected way, looking for one thing and finding something else, and not looking for anything but finding something valuable.

Accident-prone innovation, they say, requires companies to get outside the ‘cone of expectation’. It means throwing together groups from diverse backgrounds, and combining ideas in unpredictable ways. Other strategies also include having systems that watch out for accidents and examine them for value, generating them when they do not happen often enough, seizing on the useful ones, capturing their valuable features, and building on them to add value and give potential for useful accidents. All this, however, requires thinking that is often counter-intuitive to the way businesses operate. In other words, it is the kind of thinking that goes against the beliefs of most business managers. It runs counter to the notion frequently pushed by consultants that you can ‘harness’ creativity and direct it to line up with intention. In business, people tend to call such efforts failure.

There are tentative signs that more companies are starting to realise that failure can lead to commercial gain, and that this is part of the risk-taking that underpins innovation. Australia’s largest brewing company, for example, made a bad error when it launched a new beer called Empire Lager, pitched at younger consumers. Having spent a fortune creating a beer with a sweeter taste, designing a great-looking bottle and a television campaign, Foster’s was left with a drink that no-one wanted to buy. The target market was more interested in brands built up by word of mouth.

Instead of writing off the unsuccessful product launch, Foster’s used this lesson to go on and develop other brands instead. One of them, Pure Blonde, is now ranked as Australia’s fifth-largest beer brand. Unlike Empire Lager, there has been almost no promotion and its sales are generated more by word of mouth.

Other companies are taking similar steps to study their own slip-ups. Intuit, the company behind financial tools such as Quicken, holds regular ‘When Learning Hurts’ sessions. But this sort of transformation is never easy. In a market that focuses on the short-term, convincing employees and shareholders to tolerate failure and not play it safe is a big thing to ask.
`,
  groups: [
    { type: 'ynng', p: 1,
      items: [
        { q: 'The delay in the process used by the Kellogg brothers affected the final product.', a: 'YES', ev: ['the brothers left cooked wheat untended for more than 24 hours', 'this time the rollers created flat flakes'], en: 'YES. Paragraph 1: “the brothers left cooked wheat untended for more than 24 hours” … “this time the rollers created flat flakes”. “Normally, the process produced long sheets”, so the delay changed the result.', uz: 'YES. 1-xatbosh: Bug‘doy uzoq qolib ketgani uchun natija boshqacha chiqqan.' },
        { q: 'Sir Alan Hodgkin is an example of someone whose work proceeded in a logical and systematic way.', a: 'NO', ev: 'conveys an impression of directedness and planning which does not at all coincide with the actual sequence of events', en: 'NO. Paragraph 2: “conveys an impression of directedness and planning which does not at all coincide with the actual sequence of events”. “Does not coincide” = it was not planned.', uz: 'NO. 2-xatbosh: Uning ishi aslida rejali va izchil bo‘lmagan.' },
        { q: 'Daguerre is an exception to the general rule of innovation.', a: 'NO', ev: ['The same rule applies in business', 'Louis Daguerre, for instance'], en: 'NO. Paragraph 3: “The same rule applies in business” … “Louis Daguerre, for instance”. “For instance” = he is an example of the rule.', uz: 'NO. 3-xatbosh: Dager qoidadan istisno emas, unga misol.' },
        { q: 'The discovery of saccharin occurred by accident during drug research.', a: 'YES', ev: 'was the unintentional result of a medical scientist’s work on a chemical treatment for gastric ulcers', en: 'YES. Paragraph 3: “was the unintentional result of a medical scientist’s work on a chemical treatment for gastric ulcers”. “Unintentional” = by accident.', uz: 'YES. 3-xatbosh: Saxarin dori ustida ishlaganda tasodifan topilgan.' },
        { q: 'The company 3M should have supported Art Fry by funding his idea of Post-It Notes.', a: 'NOT GIVEN', ev: 'researcher Art Fry had no idea he was taking the first steps towards Post-It Notes', en: 'NOT GIVEN. Paragraph 3: “researcher Art Fry had no idea he was taking the first steps towards Post-It Notes”. Funding is not mentioned.', uz: 'NOT GIVEN. 3-xatbosh: 3M mablag‘ berishi kerakligi haqida aytilmagan.' }
      ] },
    { type: 'endings', p: 1, endings: ['can be found in unusual thoughts and chance events.', 'can be taught in business schools.', 'has made a success from someone else’s invention.', 'is designed to nurture differences.', 'is unlikely to lead to creative innovation.', 'says that all mistakes are the same.', 'shows that businesses are good at either inventing or selling.', 'suggests ways of increasing the number of mistakes.'],
      items: [
        { q: 'The usual business environment', a: 'E', ev: 'In these sorts of environments, accidents are called failures and are discouraged', en: 'E. Paragraph 4: “In these sorts of environments, accidents are called failures and are discouraged”. Innovation comes out of a “chaotic, haphazard mess”.', uz: 'E. 4-xatbosh: Odatdagi biznes muhiti yangilikka to‘sqinlik qiladi.' },
        { q: 'Geroski and Markides’s book', a: 'G', ev: 'companies that were skilled at innovation were usually not that skilled when it came to commercialisation, and vice versa', en: 'G. Paragraph 5: “companies that were skilled at innovation were usually not that skilled when it came to commercialisation, and vice versa”. “Commercialisation” = selling.', uz: 'G. 5-xatbosh: Kompaniya yo ixtiroda, yo sotishda kuchli bo‘ladi.' },
        { q: 'Microsoft is an example of a company which', a: 'C', ev: 'know how to take clever ideas from other firms and turn them into mass-market items', en: 'C. Paragraph 5: “know how to take clever ideas from other firms and turn them into mass-market items”. “Microsoft is a prime instance of this.”', uz: 'C. 5-xatbosh: Microsoft boshqalar g‘oyasidan foydalanib muvaffaqiyat qozongan.' },
        { q: 'The origin of useful accidents', a: 'A', ev: 'come from unlikely mental associations such as memories and vague connections, looking for something and finding it in an unexpected way', en: 'A. Paragraph 6: “come from unlikely mental associations such as memories and vague connections, looking for something and finding it in an unexpected way”. “Unlikely associations” = unusual thoughts.', uz: 'A. 6-xatbosh: Foydali tasodiflar g‘ayrioddiy fikrlardan kelib chiqadi.' }
      ] },
    { type: 'mcq', p: 1,
      items: [
        { q: 'How do Austin and Devin advise companies to get out of the \'cone of expectation\'?', opts: ['By decreasing the number of company systems', 'By forming teams of different types of people', 'By hiring new and creative people', 'By holding regular brainstorming meetings'], a: 'B', ev: 'throwing together groups from diverse backgrounds', en: 'B. Paragraph 7: “throwing together groups from diverse backgrounds”. “Diverse backgrounds” = different types of people.', uz: 'B. 7-xatbosh: Turli sohadagi odamlardan jamoa tuzish tavsiya qilingan.' },
        { q: 'In recommending ‘counter-intuitive’ thinking, what do Austin and Devin imply?', opts: ['That failing at business is bad for staff morale', 'That innovation cannot be planned for', 'That most businesses should be devoted to avoiding mistakes', 'That the cost of mistakes is an important consideration'], a: 'B', ev: 'It runs counter to the notion frequently pushed by consultants that you can ‘harness’ creativity and direct it to line up with intention', en: 'B. Paragraph 7: “It runs counter to the notion frequently pushed by consultants that you can ‘harness’ creativity and direct it to line up with intention”. You cannot direct creativity by a plan.', uz: 'B. 7-xatbosh: Ijodkorlikni rejalashtirib bo‘lmaydi degan ma’no.' },
        { q: 'The writer describes the Empire Lager disaster in order to show that', opts: ['Success can come out of a business failure.', 'The majority of companies now value risk-taking.', 'TV advertising works better on older people', 'Young beer drinkers do not like a sweet taste'], a: 'A', ev: 'more companies are starting to realise that failure can lead to commercial gain', en: 'A. Paragraph 8: “more companies are starting to realise that failure can lead to commercial gain”. Empire Lager is given as the example.', uz: 'A. 8-xatbosh: Muvaffaqiyatsizlik foyda keltirishi mumkinligiga misol.' },
        { q: 'Pure Blonde has been more successful than Empire Lager because', opts: ['Digital media other than TV were used.', 'It was advertised under a different brand name.', 'It was launched with very little advertising.', 'The advertising budget was larger.'], a: 'C', ev: 'Unlike Empire Lager, there has been almost no promotion and its sales are generated more by word of mouth', en: 'C. Paragraph 9: “Unlike Empire Lager, there has been almost no promotion and its sales are generated more by word of mouth”. “Almost no promotion” = very little advertising.', uz: 'C. 9-xatbosh: Pure Blonde deyarli reklamasiz sotilgan.' }
      ] }
  ],
  vocab: `
untended (adj) | not looked after | qarovsiz
stale (adj) | no longer fresh | eskirgan
transmit (v) | to pass from one place to another | uzatmoq
convey {conveys} (v) | to communicate an idea | yetkazmoq
coincide (v) | to be the same or agree | mos kelmoq
disruptive (adj) | causing great change | tubdan o‘zgartiruvchi
shatter {shattered} (v) | to break into small pieces | chil-chil sinmoq
haphazard (adj) | with no plan or order | tartibsiz
nimble (adj) | able to move or change quickly | chaqqon
adept (adj) | skilled | mohir
niche {niches} (n) | a small special area of a market | tor bozor
mishap {mishaps} (n) | a small accident | kichik falokat
counter-intuitive (adj) | opposite to what you would expect | kutilganga zid
tentative (adj) | not certain | dastlabki
underpin {underpins} (v) | to support, to be the basis of | asosi bo‘lmoq
tolerate (v) | to accept without complaining | toqat qilmoq
`
};
