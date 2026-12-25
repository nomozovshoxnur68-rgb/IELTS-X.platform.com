'use strict';
/* Museums and Family Visitors in Australia — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'museums-and-family-visitors-in-australia',
  title: 'Museums and Family Visitors in Australia',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['Notes Completion', 'True False Not Given'],
  text: `
Museums in Australia have recognised the need to become more responsive to their audiences, especially families who visit museums in large numbers. Research has consistently found that positive early family visits to museums have a significant impact on later visiting habits. What is more, researchers have identified the importance of learning in family visits and the different roles that various family members play before, during and after their visit.

For many years museums in Australia have acknowledged the importance of families as visitors, with several establishing separate spaces for these groups, especially those with very young children. Major museums have developed dedicated spaces specifically designed for children and families. For example, the Melbourne Museum’s Children’s Gallery is aimed at three- to eight-year-olds and has a mandate to encourage children to discover and explore within a range of science issues. The goal is to provide an interactive, hands-on and playful space that engages all the senses through continually updated exhibitions. The National Museum of Australia in Canberra developed Kspace, an interactive space where children ‘design their own future with the help of technology’. This museum also designed Our Place, a series of cosy play spaces where children can explore the museum’s themes in their own ways.

Other museums have also considered the entire family when designing their dedicated spaces. The Australian National Maritime Museum in Sydney, when developing Pirates, its below-the-deck pirate ship experience, realised that exhibitions aimed at children, particularly school-aged children, also needed more sophisticated exhibits to occupy their accompanying parents. The Powerhouse Museum in Sydney, while catering to varying tastes within families through its many temporary exhibitions and programs, recognised the value of a dedicated space for children who were visiting with their parents. The museum’s installation, Zoe’s House, caters specifically for children aged three to five years, to facilitate cooperation in children through play.

Family visits to museums in Australia share a number of characteristics. Generally, visitors take time for orientation, enter with a sense of curiosity, link what they see to their own prior experiences and are most attracted to interactive displays. Their common viewing behaviour involves looking very closely at each display in the first gallery and then skimming and moving randomly in subsequent galleries. Their visiting behaviour is modified by increased experience with the setting: they like to revisit favourite displays, share their viewing and learning in a social context and interact with people from the museum. They respond to physical needs by using the comfortable chairs provided or having a break after a little more than an hour, and generally stay for two hours at most.

Research has found that adult members of family groups play three roles which are particularly relevant to the family group during the visit: visit manager by directing and organising; museum expert through explaining, clarifying and correcting; and learning-facilitator in questioning and reminiscing. These roles occur simultaneously, are closely linked to the process of learning and are dependent on both the social context of the visit and the group composition, particularly the ages of any accompanying children.

Parents consider museum visits to be valuable in creating and strengthening relationships with their children and in enabling them to tune into what fascinates their children. Parents make use of learning facilities such as open access libraries and activity kits if they know the resources are there and understand their role. Family members each take notice of different aspects of an exhibit and construct a shared meaning together. Museums are seen as a good day out, something the whole family can enjoy as a different form of education and are generally considered good value for money.

In this increasingly complex world, where the real and virtual are blurring, and where changes in society can seem overwhelming, museums are able to provide spaces for families to be together as well as learn together. Parents value museum visits because they provide children with opportunities to learn in different ways through bringing concepts to life and enhancing school learning experiences. Museums stimulate visitors of all ages and open their minds to new ideas, the world around them, history and other cultures. Children enjoy museums as places where they can fantasise, explore and learn in ways that are more engaging than they experience in more formal settings, such as school. Museums need to identify the elements that families value, the ways families interact with museums, and how museums operate as extremely effective learning units. The challenge is for museums to then apply these principles, not only to the development of future exhibitions and programs, but also to the ways they plan for all visitors.
`,
  groups: [
    { type: 'notes', p: 1, title: 'Dedicated museum spaces for families with children', limit: 1, lines: [
        '- Melbourne Museum — Children’s Gallery — 3–8 year olds',
        '- Aim: present {{}} topics in interesting ways; stimulate children’s senses.',
        '- National Museum of Australia — Kspace / Our Place — Children',
        '- Aim: use {{}} to imagine the future.',
        '- Australian National Maritime Museum — Pirates — Children of school age. Aim: simulate the life of a pirate.',
        '- Target users also include the children’s {{}}.',
        '- The {{}} Museum — Zoe’s House — Pre-schoolers.',
        '- Aim: use play to encourage {{}} between children.'
      ],
      items: [
        { a: 'science', ev: 'encourage children to discover and explore within a range of science issues', en: 'SCIENCE — Paragraph 2: the Melbourne Museum\'s Children\'s Gallery \'has a mandate to encourage children to discover and explore within a range of science issues.\' The gap needs the topic area: science.', uz: 'SCIENCE — 2-paragraf: Melburn muzeyining Bolalar galereyasi \'bolalarni turli fan masalalarini kashf etish va o\'rganishga undash\' vazifasiga ega. Bo\'sh joyga soha nomi kerak: science.' },
        { a: 'technology', ev: 'design their own future with the help of technology', en: 'TECHNOLOGY — Paragraph 2: at Kspace children \'design their own future with the help of technology\'. Imagine the future = design their own future.', uz: 'TECHNOLOGY — 2-paragraf: Kspace\'da bolalar \'texnologiya yordamida o\'z kelajagini loyihalashadi\'. Kelajakni tasavvur qilish = o\'z kelajagini loyihalash.' },
        { a: 'parents', ev: 'also needed more sophisticated exhibits to occupy their accompanying parents', en: 'PARENTS — Paragraph 3: the Pirates exhibition \'realised that exhibitions aimed at children... also needed more sophisticated exhibits to occupy their accompanying parents.\'', uz: 'PARENTS — 3-paragraf: Pirates ko\'rgazmasi \'bolalarga mo\'ljallangan ekspozitsiyalar ular bilan kelgan ota-onalarni band qilish uchun murakkabroq eksponatlarni ham talab qilishini\' anglagan.' },
        { a: 'Powerhouse', ev: 'The Powerhouse Museum in Sydney', en: 'POWERHOUSE — Paragraph 3: \'The Powerhouse Museum in Sydney... recognised the value of a dedicated space for children... The museum\'s installation, Zoe\'s House.\' Zoe\'s House belongs to the Powerhouse.', uz: 'POWERHOUSE — 3-paragraf: \'Sidneydagi Powerhouse muzeyi... bolalar uchun alohida makonning qadrini angladi... Muzeyning Zoe\'s House inshooti.\' Zoe\'s House — Powerhouse muzeyiniki.' },
        { a: 'cooperation', ev: 'to facilitate cooperation in children through play', en: 'COOPERATION — Paragraph 3: Zoe\'s House \'caters specifically for children aged three to five years, to facilitate cooperation in children through play.\'', uz: 'COOPERATION — 3-paragraf: Zoe\'s House \'uch-besh yoshli bolalar uchun mo\'ljallangan bo\'lib, o\'yin orqali bolalarda hamkorlikni rivojlantiradi.\'' }
      ] },
    { type: 'notes', p: 1, title: 'Family visits to museums', limit: '2n', lines: [
        '- When families visit museums, they usually:',
        '- determine the location of exhibits',
        '- move slowly through the first gallery',
        '- move without planning through the remaining galleries',
        '- speak to staff',
        '- prefer exhibits that are {{}}.',
        '- enjoy seeing their {{}} a second time.',
        '- sit or take a {{}}.',
        '- stay for a maximum of {{}}.'
      ],
      items: [
        { a: 'interactive', ev: 'are most attracted to interactive displays', en: 'INTERACTIVE — Paragraph 4: families \'are most attracted to interactive displays.\' Prefer = most attracted to.', uz: 'INTERACTIVE — 4-paragraf: oilalar \'eng ko\'p interaktiv eksponatlarga qiziqadi\'. Prefer = eng ko\'p qiziqish.' },
        { a: 'favourite displays|favorite displays', ev: 'they like to revisit favourite displays', en: 'FAVOURITE DISPLAYS — Paragraph 4: \'they like to revisit favourite displays\'. Revisit = see a second time.', uz: 'FAVOURITE DISPLAYS — 4-paragraf: \'ular sevimli eksponatlarni qayta ko\'rishni yoqtiradi\'. Revisit = ikkinchi marta ko\'rish.' },
        { a: 'break', ev: 'having a break after a little more than an hour', en: 'BREAK — Paragraph 4: \'They respond to physical needs by using the comfortable chairs provided or having a break after a little more than an hour.\'', uz: 'BREAK — 4-paragraf: \'Ular jismoniy ehtiyojga javoban qulay kreslolardan foydalanadi yoki bir soatdan sal ko\'proq vaqtdan keyin tanaffus qiladi.\'' },
        { a: 'two hours|2 hours', ev: 'generally stay for two hours at most', en: 'TWO HOURS — Paragraph 4: \'generally stay for two hours at most.\' \'At most\' = a maximum of.', uz: 'TWO HOURS — 4-paragraf: \'odatda ko\'pi bilan ikki soat qolishadi\'. \'At most\' = maksimal.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'Some adult visitors behave like a museum specialist when guiding younger visitors.', a: 'TRUE', ev: 'museum expert through explaining, clarifying and correcting', en: 'TRUE — Paragraph 5: adults play the role of \'museum expert through explaining, clarifying and correcting\'. Museum expert = museum specialist.', uz: 'TRUE — 5-paragraf: kattalar \'tushuntirish, aniqlashtirish va tuzatish orqali muzey mutaxassisi\' rolini o\'ynaydi. Museum expert = muzey mutaxassisi.' },
        { q: 'It is more enjoyable to visit a museum with a group of children who are all the same age.', a: 'NOT GIVEN', en: 'NOT GIVEN — The passage says the roles depend on \'the ages of any accompanying children\', but it never compares how enjoyable a visit is with same-age or mixed-age children.', uz: 'NOT GIVEN — Matnda rollar \'birga kelgan bolalarning yoshiga\' bog\'liqligi aytiladi, lekin bir xil yoshdagi bolalar bilan tashrif ko\'proq zavqli ekani taqqoslanmagan.' },
        { q: 'Parents think that the cost of visiting museums is too high.', a: 'FALSE', ev: 'generally considered good value for money', en: 'FALSE — Paragraph 6: museum visits \'are generally considered good value for money.\' Good value is the opposite of too expensive.', uz: 'FALSE — 6-paragraf: muzeyga tashrif \'odatda pulga arziydigan deb hisoblanadi\'. Bu \'juda qimmat\'ning aksi.' },
        { q: 'Children want to visit museums after they learn about a topic at school.', a: 'NOT GIVEN', en: 'NOT GIVEN — The passage says museum visits enhance school learning experiences, but it never says children want to visit a museum after studying a topic at school.', uz: 'NOT GIVEN — Matnda muzey tashrifi maktabdagi o\'qishni boyitishi aytiladi, lekin bolalar maktabda mavzuni o\'rgangach muzeyga borishni xohlashi aytilmagan.' }
      ] }
  ]
};
