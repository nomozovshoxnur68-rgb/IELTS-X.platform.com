/* Irrigation machine — Listening Part 3 (from the channel's videos). Format: listening-src/part/index.js */
module.exports = {
  key: "video-irrigation-machine",
  title: "Irrigation machine",
  section: 3,
  from: 26,
  plan: 'max',
  cardTypes: ["Diagram Labelling"],
  images: [{"url":"/assets/img/listening-part/irrigation-machine-diagram.svg","caption":""}],
  cover: "/assets/img/listening-part/irrigation-machine-diagram.svg",
  groups: [
    { type: "map", title: "Irrigation machine",
      group: "Label the diagram below. Choose the correct letter, **A–H**, next to Questions 26–30.",
      options: ["A","B","C","D","E","F","G","H"],
      items: [
        { q: "inlet pipe", a: "E", ev: "it’s the one with the right-angled bend in it, on the bottom right" },
        { q: "sprinkler attachment point", a: "G", ev: "the sprinkler fits onto the end of the short horizontal pipe on the left" },
        { q: "piston", a: "C", ev: "You have to push down the piston || the one near the middle of the diagram" },
        { q: "cylinder", a: "F", ev: "Is that the drum-shaped container" },
        { q: "foot pedal", a: "B", ev: "the pedals are those two long planks at the top" }
      ] }
  ],
  transcript: [
    "A: Right. Well, the other thing we’ve got to do is prepare some PowerPoint slides.",
    "B: … It’s designed to draw water from under the ground. Oh, plus that it can be moved around the fields easily, because it’s very light. Yes, that’s good.",
    "A: I’ve downloaded some photos. … But I think we should show this diagram too. It’s clearer.",
    "B: Oh yes, that looks good. Let’s put some labels on, shall we?",
    "A: … That pipe for the water … Is it the one on the left of the diagram?",
    "B: No, it’s the one with the right-angled bend in it, on the bottom right.",
    "A: Oh yes, of course.",
    "B: … Straight away you can attach a water sprinkler, can’t you?",
    "A: … the sprinkler fits onto the end of the short horizontal pipe on the left.",
    "B: And how does the pump action work?",
    "A: You have to push down the piston.",
    "B: That thin vertical rod …?",
    "A: No, the one near the middle of the diagram.",
    "B: Where’s the cylinder, then? Is that the drum-shaped container?",
    "A: Yes, there are two of them. When the piston’s moved, it creates a vacuum inside it and the water is sucked in.",
    "B: And the whole machine is operated by foot. Apparently, it’s built in such a way that you don’t have to press very hard to work it.",
    "A: And the pedals are those two long planks at the top. You stand on those to work the machine.",
    "B: It’s smaller than you think, isn’t it? … Well, I think we’re just about ready to start."
  ].join('\n')
};
