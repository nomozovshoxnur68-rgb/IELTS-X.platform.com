/* Company Innovation — Reading Passage 3 (from the IELTS Reading 2024 recent-exams PDF). The PDF has 13 questions (28–40, no 27),
   so here they are Questions 27–39. Format: reading-src/part/index.js */
module.exports = {
  key: 'company-innovation',
  title: 'Company Innovation',
  passageLabel: 'Passage 3',
  cardTypes: ['Matching Information', 'True False Not Given', 'Multiple Choice'],
  images: ['/assets/img/reading-part/company-innovation.jpg'],
  passage: `
A In a shabby office in downtown Manhattan, a group of 30 AI (artificial intelligence) programmers from Umagic are attempting to mimic the brains of a famous sexologist, a celebrated dietitian, a popular fitness coach and a bunch of other specialists. Umagic Systems is an up-and-coming firm, which sets up websites that enable their clients to seek advice from the virtual versions of those figures. The users put in all the information regarding themselves and their objectives; then it's Umagic's job to give the advice that a star expert would give. Even though the neuroses of American consumers have always been a marketing focus, the future of Umagic is difficult to predict (who knows what it'll be like in ten years? Asking a computer about your sex life might be either normal or crazy). However, companies such as Umagic are starting to intimidate major American firms, because these young companies regard half-crazy 'creative' ideas as the portal to their triumph in the future.

B Innovation has established itself as the catchword of American business management. Enterprises have realised that they are running out of things that can be outsourced or re-engineered (worryingly, by their competitors too). Winners of today's American business tend to be companies with innovative powers such as Dell, Amazon and Wal-Mart, which have come up with concepts or goods that have reshaped their industries.

C According to a new book by two consultants from Arthur D. Little, during the last 15 years, the top 20% of firms in Fortune magazine's annual innovation survey have attained twice the shareholder returns of their peers. The desperate search for new ideas is the stimulus for a large part of today's merger boom. The same goes for the money spent on licensing and purchasing others' intellectual property. Based on the statistics from Pasadena-based Patent & Licence Exchange, trade volume in intangible assets in America has gone up from $15 billion in 1990 to $100 billion in 1998, with small firms and individuals taking up an increasing share of the rewards.

D And that terrifies big companies: it appears that innovative work is incompatible with them. Some major famous companies that are always known for 'innovative ideas', such as 3M, Procter & Gamble, and Rubbermaid, have recently had dry spells. Peter Chernin, who runs the Fox TV and film empire for News Corporation, points out that 'In the management of creativity, size is your enemy.' It's impossible for someone who's managing 20 movies to be as involved as someone doing 5. Therefore, he has tried to divide the studio into smaller parts, disregarding the risk of higher expenses.

E Nowadays, ideas are more likely to prosper outside big companies. In the old days, when a brilliant scientist came up with an idea and wanted to make money out of it, he would take it to a big company first. But now, with all this cheap venture capital around, he would probably want to commercialise it by himself. So far, Umagic has already raised $5m and is on its way to another $25m. Even in the case of capital-intensive businesses like pharmaceuticals, entrepreneurs have the option to conduct early-stage research and sell out to the big firms when they're faced with costly, risky clinical trials. Approximately one third of drug firms' total revenue is now from licensed-in technology.

F Some of the major enterprises such as General Electric and Cisco have been impressively successful when it comes to snapping up and incorporating small companies. However, other giants are concerned about the money they have to spend and the way to keep the geniuses who generated the ideas. It is everyone's dream to develop more ideas within their organisations. Procter & Gamble is currently switching their entire business focus from countries to products; one of the goals is to get the whole company to accept innovations. In other places, the craving for innovation has caused 'a frenzy for entrepreneurship', transferring power by establishing internal idea-workshops and tracking inventory so that the talent will stay.

G Some people don't believe that this kind of restructuring is sufficient. Clayton Christensen argues in his new book that big firms' many advantages, such as taking care of their existing customers, can get in the way of the innovative behaviour that is necessary for handling disruptive technologies. That's why there's been the trend of cannibalisation, which brings about businesses that will confront and jeopardise the existing ones. For example, Bank One has set up Wingspan, which is an online bank that in fact competes with its actual branches.

H There's no denying that innovation is a big deal. However, do major firms have to be this pessimistic? According to a recent survey of the top 50 innovations in America by Industry Week, ideas are equally likely to come from both big and small companies. Big companies can adopt new ideas when they are mature enough and the risks and rewards have become more quantifiable.

I Can all the creative destruction, cannibalisation and culture tweaking render the big firms more innovative? David Post, the founder of Umagic, casts doubt on this issue: "The only successful intrapreneurs are ones who leave and become entrepreneurs." He also recalls with glee the look of incomprehension when he tried to convince the idea lab of a big corporation such as IBM of his "virtual experts" idea three years ago – though, he delightfully adds, "of course, they could have been right. Innovation, unlike sex, parenting, or fitness, is one area where a computer cannot tell people what to do."
`,
  groups: [
    { type: 'matching',
      group: 'Reading Passage 3 has nine paragraphs, A–I. Which paragraph contains the following information? Write the correct letter, A–I, in boxes 27–32 on your answer sheet. NB You may use any letter more than once.',
      options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
      items: [
        { q: 'an approach to retaining the best employees', a: 'F',
          ev: 'establishing internal idea-workshops and tracking inventory so that the talent will stay',
          en: 'Paragraph F: companies worry about "the way to keep the geniuses" and set up "internal idea-workshops ... so that the talent will stay".' },
        { q: 'increasing spending on acquiring innovative ideas', a: 'C',
          ev: 'trade volume in intangible assets in America has gone up from $15 billion in 1990 to $100 billion in 1998',
          en: 'Paragraph C: money is spent "on licensing and purchasing others\' intellectual property" – trade rose "from $15 billion in 1990 to $100 billion in 1998".' },
        { q: 'a certain counter-effect produced by integrating outside firms', a: 'G',
          ev: 'businesses that will confront and jeopardise the existing ones',
          en: 'Paragraph G: "cannibalisation" creates "businesses that will confront and jeopardise the existing ones" – Wingspan competes with Bank One\'s own branches.' },
        { q: 'an example of three famous innovative American companies', a: 'B',
          ev: 'companies with innovative powers such as Dell, Amazon and Wal-Mart',
          en: 'Paragraph B: "companies with innovative powers such as Dell, Amazon and Wal-Mart".' },
        { q: 'an example of a company changing its focus', a: 'F',
          ev: 'Procter & Gamble is currently switching their entire business focus from countries to products',
          en: 'Paragraph F: "Procter & Gamble is currently switching their entire business focus from countries to products".' },
        { q: 'an example of a company resolving financial difficulties by itself', a: 'E',
          ev: 'Umagic has already raised $5m and is on its way to another $25m',
          en: 'Paragraph E: with cheap venture capital, inventors commercialise ideas themselves – "Umagic has already raised $5m and is on its way to another $25m".' }
      ] },
    { type: 'tfng',
      group: 'Do the following statements agree with the information given in Reading Passage 3? In boxes 33–36 on your answer sheet, write',
      items: [
        { q: 'Umagic is the most successful innovative company in this new field.', a: 'FALSE',
          ev: 'the future of Umagic is difficult to predict',
          en: 'Umagic is only "an up-and-coming firm" and "the future of Umagic is difficult to predict" – it is not presented as the most successful.' },
        { q: 'Amazon and Wal-Mart exchanged their innovation experience.', a: 'NOT GIVEN',
          en: 'Amazon and Wal-Mart are only named as innovative winners; nothing is said about them sharing experience.' },
        { q: 'In the past, the originators of new ideas took them to small companies.', a: 'FALSE',
          ev: 'he would take it to a big company first',
          en: 'Paragraph E: "In the old days ... he would take it to a big company first."' },
        { q: 'IBM failed to understand Umagic\'s proposal of a new idea.', a: 'TRUE',
          ev: 'the look of incomprehension when he tried to convince the idea lab of a big corporation such as IBM',
          en: 'Paragraph I: Post remembers "the look of incomprehension" when he presented his "virtual experts" idea to IBM\'s idea lab.' }
      ] },
    { type: 'mcq',
      group: 'Choose the correct letter, A, B, C or D. Write the correct letter in boxes 37–39 on your answer sheet.',
      items: [
        { q: 'What is the author\'s opinion on innovation in paragraph C?', a: 'C',
          opts: ['A. It only works for big companies.', 'B. Fortune magazine has a huge global influence.', 'C. It is becoming increasingly important.', 'D. Its effects on American companies are more evident.'],
          ev: 'The desperate search for new ideas is the stimulus for a large part of today\'s merger boom',
          en: 'Innovative firms earn "twice the shareholder returns", "the desperate search for new ideas" drives mergers and spending on ideas has risen – innovation matters more and more.' },
        { q: 'What is Peter Chernin\'s point of view on innovation?', a: 'A',
          opts: ['A. Small companies are more innovative than big ones.', 'B. The film industry needs more innovation than other industries.', 'C. We need to cut costs when risks occur.', 'D. New ideas are more likely to go to big companies.'],
          ev: "'In the management of creativity, size is your enemy.'",
          en: 'Chernin: "In the management of creativity, size is your enemy", so he divided the studio into smaller parts. C is wrong: he accepted "higher expenses".' },
        { q: 'What is the author\'s opinion on innovation at the end of the passage?', a: 'D',
          opts: ['A. Umagic\'s success lies in the accidental \'virtual expert\'.', 'B. Innovation is easy and straightforward.', 'C. IBM sets a good example of innovation.', 'D. The author\'s attitude to innovation is uncertain.'],
          ev: '"of course, they could have been right',
          en: 'The passage ends with a question and Post\'s comment that IBM "could have been right" – no firm conclusion is given about how big firms can innovate.' }
      ] }
  ]
};
