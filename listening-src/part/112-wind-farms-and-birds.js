/* Wind Farms and Birds — Listening Part 4. Format: listening-src/part/index.js */
module.exports = {
  key: "wind-farms-and-birds",
  title: "Wind Farms and Birds",
  section: 4,
  plan: 'max',
  cardTypes: ["Multiple Choice","Table Completion"],
  groups: [
    { type: "mcq", title: "Wind farms and birds",
      group: "Choose the correct letter, **A**, **B** or **C**.",
      items: [
        { q: "The speaker says he is going to report on", options: ["his own research.","the research of wildlife experts.","research carried out by the government."], a: "B", ev: "So wildlife experts have been doing a number of studies recently, trying to monitor the effects of wind farms on bird populations and suggest solutions, and that's what I'm going to look at today." },
        { q: "Wind turbine farms are most dangerous to birds which", options: ["live in coastal regions.","gather in large flocks.","feed on fish and other seafood."], a: "B", ev: "It has been established that the species in greatest danger from the turbines are those which, irrespective of their feeding or patterns of migration, collect together in significant numbers either on the coast or inland." },
        { q: "The speaker implies that wind farms should be sited", options: ["in gaps between hills.","along sea coasts.","on higher ground."], a: "C", ev: "So in my opinion, efforts should be made to site new wind farms responsibly, and that means avoiding low-lying areas and narrow valleys between mountains or hills." }
      ] },
    { type: "table", title: "Studies of wind farms and birds",
      group: "Complete the table below. Write **ONE WORD ONLY** for each answer.",
      table: [
        ["Study","Main focus","Problems","Proposed solutions"],
        ["Vulture study","Connection between how high they fly and weather conditions, e.g. quantity of ____","Vultures fly lower in strong winds, so are in more ____","Use a fixed ____ to monitor bird activity"],
        ["Nocturnal bird survey","Bird movements at night, particularly near wind farms and ____","Previous tracking methods not practical because they were not very ____","Develop a new ____ system; produce ____ models for use"]
      ],
      items: [
        { a: "cloud|clouds", ev: "But as well as that, another thing they considered to do with the weather was the amount of cloud." },
        { a: "danger", ev: "And of course, this means that more birds are in danger of flying straight into the turbines." },
        { a: "camera", ev: "Now, the project team suggest that to deal with this problem, a fixed camera should be set up to film any birds in flight near the turbines, so that if necessary, the turbines can be switched off." },
        { a: "airports|airport", ev: "These were mainly airports, which for obvious reasons tend to cause problems for birds." },
        { a: "reliable", ev: "And in addition to this, they weren't really reliable." },
        { a: "alarm", ev: "And what they proposed as a priority was to create alarm systems that switch on whenever a bird passes a certain point, alerting monitors so that action can be taken." },
        { a: "computer", ev: "And then, their second proposal was that findings should be processed to generate computer models, which can be used by wind farm planners and anyone else with an interest in reducing the number of collisions." }
      ] }
  ],
  transcript: [
    "Part 4. You will hear a talk about the impact of wind farms on birds.",
    "First, a bit of background. In recent years, people have been trying to exploit a number of different renewable forms of energy. One of these is wind power. Electricity can be generated from wind power by turbines, and at present large numbers of these tall wind turbines are being erected in what are called wind farms, and the government is backing these as part of its moves towards sustainable energy production. But wind farms can be a problem for birds because they can fly into the turbines and injure themselves. So wildlife experts have been doing a number of studies recently, trying to monitor the effects of wind farms on bird populations and suggest solutions, and that's what I'm going to look at today.",
    "Now, before I look in detail at specific studies of different birds, I want to make some general points. It has been established that the species in greatest danger from the turbines are those which, irrespective of their feeding or patterns of migration, collect together in significant numbers either on the coast or inland. And as well as that, birds are often vulnerable when they're setting off on long sea migrations, or when they're flying below cloud. So in my opinion, efforts should be made to site new wind farms responsibly, and that means avoiding low-lying areas and narrow valleys between mountains or hills.",
    "Now I'd like to look at some specific studies. Firstly, a project looking at one particular species of bird, the vulture. This investigation mainly focused on how high the birds fly, and the correlation between this and weather conditions. One of the weather features they were looking at was wind speed. But as well as that, another thing they considered to do with the weather was the amount of cloud. Now, what emerged from this study was that these vultures tend to fly lower at times when the wind is very strong. And of course, this means that more birds are in danger of flying straight into the turbines. Now, the project team suggest that to deal with this problem, a fixed camera should be set up to film any birds in flight near the turbines, so that if necessary, the turbines can be switched off.",
    "Another survey looked at the night-time, or nocturnal, habits of several species of birds. This study actually had a slightly wider scope. It looked at risks to these birds near other installations, not just wind farms. These were mainly airports, which for obvious reasons tend to cause problems for birds. But the study also looked at what happened near tall structures, such as radio transmitters.",
    "In the past, the most usual means of tracking the movements of birds at night were radar and thermal imaging. Now, the problem was that these methods were expensive because someone had to control the devices all through the night. And in addition to this, they weren't really reliable. So the researchers looked for an alternative that didn't need human intervention. And what they proposed as a priority was to create alarm systems that switch on whenever a bird passes a certain point, alerting monitors so that action can be taken. And then, their second proposal was that findings should be processed to generate computer models, which can be used by wind farm planners and anyone else with an interest in reducing the number of collisions."
  ].join('\n')
};
