/* Adventure Land Theme Park — Listening Part 2 (from the channel's videos). Format: listening-src/part/index.js */
module.exports = {
  key: "video-adventure-land-theme-park",
  title: "Adventure Land Theme Park",
  section: 2,
  plan: 'max',
  cardTypes: ["Map Labelling"],
  images: [{"url":"/assets/img/listening-part/adventure-land-map.webp","caption":""}],
  cover: "/assets/img/listening-part/adventure-land-map.webp",
  groups: [
    { type: "map", title: "Adventure Land Theme Park",
      group: "Label the map below. Write the correct letter, **A–H**, next to Questions 11–15.",
      options: ["A","B","C","D","E","F","G","H"],
      items: [
        { q: "Information office", a: "B", ev: "the information office is the smaller of the two" },
        { q: "Cash machines", a: "H", ev: "the building next to security, in the southeast corner of the park" },
        { q: "Picnic area", a: "D", ev: "the rectangular shape you can see amongst the trees, on the northern side of the lake" },
        { q: "Lockers", a: "G", ev: "the building attached to the toilets on your left, close to security" },
        { q: "Gift shop", a: "F", ev: "you’ll find the gift shop, in the L-shaped building" }
      ] }
  ],
  transcript: [
    "Manager: Welcome to the Adventure Land theme park. It’s great to see so many staff who are joining us for the busy holiday season.",
    "Manager: … the park layout, because it’s large and we want visitors to enjoy themselves rather than having to search for where everything is.",
    "Manager: To begin with, you’ll notice that the map only includes one part of the park. The rides aren’t shown here; they’re all off to the left. You’ll see that we’re just outside the main entrance, at the bottom of the map.",
    "Manager: The first place to locate is the information office. To find it, go along the path from the main entrance until it divides, then go left towards the rides, and you’ll see a little lake on one side of the path and two buildings on the other. And the information office is the smaller of the two.",
    "Manager: If visitors want to get some money, you’ll need to know where the cash machines are. They’re in the building next to security, in the southeast corner of the park.",
    "Manager: … a place to have lunch and take a bit of a rest. If you look at the map, you’ll see the big lake directly in front of the entrance. The picnic area is the rectangular shape you can see amongst the trees, on the northern side of the lake.",
    "Manager: The lockers are where visitors can keep any extra items that they may have brought with them that they don’t want to carry around all day. Go straight ahead and take the right-hand fork, … and it’s the building attached to the toilets on your left, close to security.",
    "Manager: The gift shop is where people can pick up a souvenir of their day. To get to it from the entrance, go straight ahead, then take the right-hand fork. … past the lost property office, and beyond that you’ll find the gift shop, in the L-shaped building."
  ].join('\n')
};
