/* The National Coal Mining Museum — Listening Part 2 (Prediction tests). Format: listening-src/part/index.js */
module.exports = {
  key: "prediction-the-national-coal-mining-museum",
  title: "The National Coal Mining Museum",
  section: 2,
  plan: 'max',
  images: [{ url: '/assets/img/listening-part/ncm-museum-plan.webp', caption: '' }],
  groups: [
    { type: "sentence", title: "Briefing for new employees",
      group: "Complete the sentences below. Write **NO MORE THAN TWO WORDS AND/OR A NUMBER** for each answer.",
      text: [
        "The coal mine was finally closed down in the year ____ .",
        "The museum displays show both the ____ and the technical aspects of mining history.",
        "Museum visitors can take a one-hour ____ tour, led by ex-miners.",
        "If you are unable to come into work, contact ____ (553 176).",
        "Find out break times from the ____ (located in the staff room)."
      ].join('\n'),
      items: [
        { a: "1988", ev: "The mine functioned for 228 years, from 1760 until 1988, when it was finally closed down." },
        { a: "social impact", ev: "Nowadays, these buildings are home to a number of displays that show both the social impact of the mines, which employed women and children as well as men, and also the technical developments that took place over this period." },
        { a: "underground", ev: "the one-hour tour where they go underground to see exactly how the coal was extracted" },
        { a: "reception", ev: "If you have any difficulties, for example, if you're feeling unwell and are not able to come to work, do not contact me, call reception on 553 176." },
        { a: "notice board|noticeboard", ev: "To get your break times, look on the notice board in the staff room." }
      ] },
    { type: "mcq-multi", title: "",
      group: "Choose **TWO** letters, **A–E**.",
      items: [
        { q: "In addition to postcards and books, which TWO things does the museum shop sell?", options: ["maps","clothing","food","posters","drinks"], a: "B,E", ev: "sweatshirts sporting the museum logo || selling teas and coffees in the shop" }
      ] },
    { type: "map", title: "Plan of the NCM Museum Visitor Centre",
      group: "Label the plan below. Write the correct letter, **A–G**, next to questions 18–20.",
      options: ["A","B","C","D","E","F","G"],
      items: [
        { q: "lecture theatre", a: "B", ev: "between that and the cafe is the small lecture theatre" },
        { q: "lift entrance", a: "A", ev: "Next to that, and opening off the cafe, is the entrance to the lifts" },
        { q: "workshop", a: "C", ev: "next to the exhibition gallery, is what we call the workshop" }
      ] }
  ],
  transcript: [
    "Good morning. My name's Julie Ashcroft and I'm the manager here.",
    "We're very pleased that you'll be working for us this summer at the National Coal Mining Museum. First, a bit of background information.",
    "As you probably know, the site of this museum was once a working coal mine. The miners worked underground, digging out the coal, which was then transported to the surface.",
    "The mine functioned for 228 years, from 1760 until 1988, when it was finally closed down. The buildings now used for the museum once housed the machinery that was used for lowering the men down into the mine and for bringing up the coal and the waste products from the mine.",
    "Nowadays, these buildings are home to a number of displays that show both the social impact of the mines, which employed women and children as well as men, and also the technical developments that took place over this period. Probably the most popular thing with visitors to the museum is the one-hour tour where they go underground to see exactly how the coal was extracted, and we have a team of ex-miners to guide them and explain the whole process to them.",
    "Now, all of you will be working in the museum shop. You'll be starting work next Monday.",
    "If you have any difficulties, for example, if you're feeling unwell and are not able to come to work, do not contact me, call reception on 553 176. Regarding breaks, during the day you are given a total of 90 minutes off time.",
    "To get your break times, look on the notice board in the staff room. Now, turning to your specific work in the museum shop.",
    "The shop is of central importance to the museum, not just because it brings in very helpful income, but also for the goods and services it offers. We sell the usual items, books, postcards and so forth, but we are expanding our operations and you need to know about this.",
    "Because the cafe gets very busy at peak times, we have recently started selling teas and coffees in the shop, so that we can let the cafe side of the operation concentrate on serving food. However, unfortunately, we have had to stop selling maps of the local area for various copyright reasons.",
    "We sell museum merchandise such as baseball caps and sweatshirts sporting the museum logo, which are particularly popular with children. We have, however, made it policy not to sell video games, because we felt this was incompatible with the educational ethos of the museum.",
    "And although we did sell posters, we've stopped because there really wasn't much demand for them.",
    "Now, when you're working in the shop, you will be frequently asked for directions to different parts of the museum, so it's useful to know the plan of the buildings and areas which make up the site. We're currently gathered in the entrance area.",
    "Directly in front of us, you can see the shop, and between that and the cafe is the small lecture theatre, where we show videos of mining operations. One section you can't miss is the large conference centre in front of the cafe.",
    "Next to that, and opening off the cafe, is the entrance to the lifts that take visitors down to the mine. And turning to our right, next to the exhibition gallery, is what we call the workshop, where younger children attend art and craft sessions.",
    "OK, if anyone has any questions, I'll be happy to answer them."
  ].join('\n')
};
