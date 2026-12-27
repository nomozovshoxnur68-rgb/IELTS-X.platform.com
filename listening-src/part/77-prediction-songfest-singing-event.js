/* Songfest singing event — Listening Part 2 (Prediction tests). Format: listening-src/part/index.js */
module.exports = {
  key: "prediction-songfest-singing-event",
  title: "Songfest singing event",
  section: 2,
  plan: 'max',
  groups: [
    { type: "mcq", title: "Songfest singing event",
      group: "Choose the correct letter, **A**, **B** or **C**.",
      items: [
        { q: "What does Joanne say about the singing teachers?", options: ["They are all very experienced.","They are all very well known.","They can all sing in many different styles."], a: "A", ev: "the same four wonderful singing teachers so they really know what they're doing" },
        { q: "Where does Joanne recommend that people stay?", options: ["in a guest house","on the campsite","in the farmhouse"], a: "C", ev: "it's well worth trying to book one as they're cosier than a tent" },
        { q: "What does Joanne say about this year's fees?", options: ["The prices for single people are lower.","There are special rates for teenagers.","There are reductions for couples."], a: "A", ev: "so this is actually a reduction" },
        { q: "What does the fee include?", options: ["all food","parking","song sheets"], a: "C", ev: "photocopy sheets of the songs" }
      ] },
    { type: "mcq-multi", title: "",
      group: "Choose **TWO** letters, **A–E**.",
      items: [
        { q: "Which TWO things does Joanne advise people to bring?", options: ["a powerful torch","a recording device","waterproof footwear","a musical instrument","something to write on"], a: "C,E", ev: "bring boots or something similar to keep your feet dry || bring some paper to write on" }
      ] },
    { type: "mcq-multi", title: "",
      group: "Choose **TWO** letters, **A–E**.",
      items: [
        { q: "Which TWO things does Joanne suggest people do to prepare for Songfest?", options: ["drink plenty of water","sing with a friend or family member","listen to lots of different types of music","practise singing in the bathroom","do breathing practice"], a: "D,E", ev: "While you're having a shower is good || exercises you can do to improve your breathing" }
      ] },
    { type: "mcq-multi", title: "",
      group: "Choose **TWO** letters, **A–E**.",
      items: [
        { q: "Which TWO benefits do most people say they gain from attending Songfest?", options: ["making new friends","meeting professional musicians","improving their voices","becoming more relaxed","learning to enjoy performing"], a: "A,E", ev: "build up relationships with a whole range of people || happy standing about and singing in front of an audience" }
      ] }
  ],
  transcript: [
    "Presenter: Welcome to Joanne Thorek, who's the organiser of the region's largest amateur choir festival, Songfest. Can you start by telling us how Songfest operates?",
    "Joanne: Songfest's all about participation. We welcome people of all ages who want to come along and have a fun time singing in a choir. This is the 10th year we've run the festival with the same four wonderful singing teachers so they really know what they're doing.",
    "Joanne: They'll help you to develop your own individual style and they know very well how to inspire you and work you hard.",
    "Joanne: Songfest is held on farmland in a beautiful country setting. There's a large campsite which can take about 50 tents but it can be quite chilly at night.",
    "Joanne: There are also rooms to rent in the farmhouse. There are a limited number but it's well worth trying to book one as they're cosier than a tent.",
    "Joanne: On our website there's a list of recommended guest houses but they're quite a drive away.",
    "Presenter: What about the fees?",
    "Joanne: Well we're a non-profit making organisation and we're always looking for ways to make Songfest accessible to everyone. This year it's £70 for each individual.",
    "Joanne: Last year we charged £78 per person so this is actually a reduction although we no longer have discounts for couples. We have kept the reduction for children under 12 but those older than that pay full fees.",
    "Joanne: The fee for Songfest covers all the teaching and materials such as photocopy sheets of the songs. It also includes food for the evenings though we do ask you to provide your own lunch.",
    "Joanne: We try to encourage use of public transport so there's a small fee for car parking.",
    "Presenter: What advice would you give to people coming to Songfest for the first time?",
    "Joanne: The site is safe and has good lighting throughout so you won't need a torch but moving between the different parts can get rather muddy so bring boots or something similar to keep your feet dry.",
    "Joanne: You might want to jot down notes so bring some paper to write on. We do ask that you don't try to record the singing.",
    "Joanne: We make a CD which you can buy after the event and we discourage you from bringing an instrument because we've had a couple of people's guitars get damaged. If you want to play along you can borrow one from the organisers.",
    "Joanne: There are things you can do to prepare to make the most of the Songfest weekend. Try singing without any musical accompaniment in a secluded area.",
    "Joanne: While you're having a shower is good because your family won't be able to hear you through the sound of the water. We'll send you some ideas for exercises you can do to improve your breathing.",
    "Joanne: If you can do those for a few days beforehand it'll make a big difference. People who've been to Songfest before say they benefit hugely from the experience though not always in the way they'd expected.",
    "Joanne: People say that it's not actually that their singing gets all that much better but that they find they're able to be happy standing about and singing in front of an audience. It's not a relaxing weekend.",
    "Joanne: Everyone says they're busy the whole time but as well as that there's the chance to build up relationships with a whole range of people and many people have said it's this shared interest in music that's led to a greater appreciation of what it has to offer to our lives."
  ].join('\n')
};
