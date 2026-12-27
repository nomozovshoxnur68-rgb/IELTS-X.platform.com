/* Bruce County — Listening Part 2 (Prediction tests). Format: listening-src/part/index.js */
module.exports = {
  key: "prediction-bruce-county",
  title: "Bruce County",
  section: 2,
  plan: 'max',
  groups: [
    { type: "mcq-multi", title: "Bruce County",
      group: "Choose **TWO** letters, **A–E**.",
      items: [
        { q: "Which TWO things does the speaker say about Bruce County?", options: ["It is mainly a farming area.","It has a range of landscapes.","It has rocky beaches.","It is a good region for hiking.","It is recommended for rock climbing."], a: "B,D", ev: "you can explore the diverse and spectacular landscapes || full of interesting and challenging hiking trails" }
      ] },
    { type: "mcq-multi", title: "",
      group: "Choose **TWO** letters, **A–E**.",
      items: [
        { q: "Which TWO things does the speaker say about the history of the area?", options: ["It was first inhabited by hunters.","It had a successful port.","It was discovered by a man called Sydenham.","It had many famous sailors.","It was named after a local artist."], a: "A,B", ev: "The original inhabitants hunted the land || ships crowded the town's busy harbour" }
      ] },
    { type: "mcq-multi", title: "",
      group: "Choose **TWO** letters, **A–E**.",
      items: [
        { q: "Which TWO things does the speaker say about touring the town of Woods Hill?", options: ["There are buses every day of the week.","There are maps at the information office.","There are signs to guide visitors to interesting sites.","There is a playground in the Central Square.","There are only two bridges crossing the river."], a: "B,C", ev: "with a short description and directions to places of cultural and historical interest || get a map of the town at the information centre" }
      ] },
    { type: "matching", title: "Activities",
      group: "What activity can people do at each of the following events? Choose **FOUR** answers from the box and write the correct letter, **A–G**, next to questions 17–20.",
      options: ["enter a competition","hear recorded music","see coloured light displays","eat freshly made food","experience great scenery","see a boat race","learn how to sail"],
      items: [
        { q: "March Festival", a: "D", ev: "The festival cooks prepare them for you as you wait" },
        { q: "Lakeside Sundays", a: "F", ev: "they watch the sailboats compete for first place" },
        { q: "Salmon Spectacular", a: "A", ev: "its 10-day fishing contest at the end of August" },
        { q: "November Festival", a: "C", ev: "hundreds of thousands of multicolored illuminations all over town" }
      ] }
  ],
  transcript: [
    "Welcome to the Bruce County Tourist Information Podcast about the area and the special events that we have throughout the year. Be sure to come and enjoy them.",
    "Bruce County is on a large bay in one of the largest lakes in Canada. It's the perfect place to visit, as you can explore the diverse and spectacular landscapes that make the whole area so appealing to visitors.",
    "You can experience the rocky, crystal-clear waters of the lake and its white, sandy beaches. The area's also famous for its high cliffs and interesting caves.",
    "The rock cliffs are too risky to climb, but people enjoy visiting the caves. The region's also full of interesting and challenging hiking trails.",
    "As you travel south, you'll start to see rolling farmland and small towns. The area has a lot of history.",
    "The original inhabitants hunted the land long before the arrival of the European settlers. In 1815, an English sailor called William Bruce discovered the area and named it after himself, Bruce County.",
    "Over the years, the settlers planted the rich land of the south with crops. The first town was called Sydenham, and ten years later, the name changed to what it is today, Woods Hill.",
    "In the late 1800s, ships crowded the town's busy harbour as it was the main access to shipping on Canada's Great Lakes. At that time, the town was full of sailors and places to eat and to stay.",
    "Bruce County is also the birthplace of a famous artist who loved to paint scenes of the area. The town of Woods Hill is interesting to visit.",
    "It's easy to get around because there's public transport to get you places. The buses run Monday to Saturday, but not to worry.",
    "On Sundays, we have plenty of taxis. Of course, since the town is not that large, a tour on foot is easy.",
    "As you walk around, you won't get lost, as you will see over 40 wooden plaques, each with a short description and directions to places of cultural and historical interest. It's a good idea to get a map of the town at the information centre near the front of Central Square.",
    "This will show you the location of the town's parks and the children's playgrounds. The town is divided in two by the river, so you will need to locate the pedestrian bridge.",
    "There are four bridges, but two are for cars only. The town has many parks and several children's playgrounds.",
    "Now, all year long, Bruce County has great events. The first event's the March Festival.",
    "This is a French-Canadian tradition where friends and family gather to celebrate after the long, cold Canadian winter. As the weather warms, the maple trees release their sweet sap, which is collected and boiled.",
    "The result is wonderful maple syrup, which you can enjoy for just a couple of dollars on pancakes. The festival cooks prepare them for you as you wait.",
    "Enjoy them while listening to entertainers singing traditional French songs. In the summer, we've got what we call the Lakeside Sundays at the harbour.",
    "Visitors and locals have the chance to walk around and talk to the sailboat captains. Most people bring a picnic of tasty food, which they can enjoy later on while they watch the sailboats compete for first place.",
    "The Salmon Spectacular is for anyone who loves fishing. The area is well known for its salmon fishing and for its 10-day fishing contest at the end of August.",
    "There are always a lot of fishermen trying to catch the biggest fish, and anyone can take part. Everyone hopes to catch a big one to take home to cook.",
    "Of course, you don't have to fish to enjoy the activities. There's lots of entertainment at the event.",
    "At the November Festival, there are hundreds of thousands of multicolored illuminations all over town. Some of the illuminations even have moving parts and are accompanied by live music."
  ].join('\n')
};
