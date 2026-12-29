/* Autonomous Underwater Vehicle (A.U.V.) — Listening Part 4 (from the channel's videos). Format: listening-src/part/index.js */
module.exports = {
  key: "video-autonomous-underwater-vehicle",
  title: "Autonomous Underwater Vehicle (A.U.V.)",
  section: 4,
  plan: 'max',
  cardTypes: ["Note Completion"],
  groups: [
    { type: "notes", title: "Autonomous Underwater Vehicle (A.U.V.)",
      group: "Complete the notes below. Write **ONE WORD ONLY** for each answer.",
      text: "## Description\n" +
        "- looks like a small ____\n" +
        "- acts like a ____\n" +
        "## Functions\n" +
        "Can be used to measure:\n" +
        "- water pressure\n" +
        "- level of ____ in water\n" +
        "- water temperature\n" +
        "- water ____\n" +
        "Measurements are used to help us understand:\n" +
        "- how the ocean behaves\n" +
        "- the impact the ocean has on the ____\n" +
        "## The benefits\n" +
        "- easy to launch\n" +
        "- isn’t connected to a boat by ____\n" +
        "## What are the disadvantages?\n" +
        "- not fast-moving\n" +
        "- can’t be used to assess ____ levels in water\n" +
        "## How does the A.U.V. work?\n" +
        "- ____ is pumped between two bladders.\n" +
        "- It measures and records data as it moves to the ____\n" +
        "- It sends the data from an antenna in the ____ wing-tip.",
      items: [
        { a: "airplane|aeroplane|plane", ev: "It actually resembles a miniature airplane" },
        { a: "robot", ev: "its behaviour is really that of a robot" },
        { a: "salt", ev: "how much salt there is in the water" },
        { a: "quality", ev: "assess the quality of the water in general" },
        { a: "climate", ev: "its role in and influence on our climate" },
        { a: "cables|cable", ev: "there’s no need for cables to physically link it to a boat" },
        { a: "chemical", ev: "other equipment must be used to conduct a chemical analysis of the water" },
        { a: "oil", ev: "It moves by pumping oil between two bladders" },
        { a: "surface", ev: "while it rises to the surface" },
        { a: "right", ev: "embedded within the tip of the right wing" }
      ] }
  ],
  transcript: [
    "Speaker: I want to begin today’s lecture by introducing the autonomous underwater vehicle, or AUV.",
    "Speaker: It actually resembles a miniature airplane that moves deep in the ocean. It’s not large enough to have a human crew aboard, and so its behaviour is really that of a robot.",
    "Speaker: The AUV is programmed to calculate and record a range of data on the mission it is carrying out at any one time.",
    "Speaker: On previous missions, it has been programmed to record water pressure, as well as how much salt there is in the water.",
    "Speaker: On a more recent mission around Bermuda, an AUV was equipped with a special instrument that showed the temperature of the ocean. It can also assess the quality of the water in general. So, as you see, it is quite a versatile and useful little piece of equipment.",
    "Speaker: We use its measurements to determine and increase our understanding of ocean behaviours, as well as its role in and influence on our climate.",
    "Speaker: This instrument also has many other benefits. It can be launched and used relatively quickly. Also, there’s no need for cables to physically link it to a boat.",
    "Speaker: There are disadvantages, though. AUVs move at only modest speeds, up to 25 cm per second. In addition, the AUV structure cannot collect water samples, so other equipment must be used to conduct a chemical analysis of the water.",
    "Speaker: Now, I’m sure you’re all wondering how the AUV actually works. First, let’s see how an AUV actually moves. It moves by pumping oil between two bladders. This helps the AUV to sink or float.",
    "Speaker: The AUV records the data and measurements that it has been programmed to take while it rises to the surface.",
    "Speaker: At the beginning and end of each dive, it obtains records and transmits its position by exposing an antenna embedded within the tip of the right wing."
  ].join('\n')
};
