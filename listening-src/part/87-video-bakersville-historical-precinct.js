/* Bakersville Historical Precinct — Listening Part 2 (from the channel's videos). Format: listening-src/part/index.js */
module.exports = {
  key: "video-bakersville-historical-precinct",
  title: "Bakersville Historical Precinct",
  section: 2,
  plan: 'max',
  cardTypes: ["Map Labelling"],
  images: [{"url":"/assets/img/listening-part/bakersville-precinct-map.webp","caption":""}],
  cover: "/assets/img/listening-part/bakersville-precinct-map.webp",
  groups: [
    { type: "map", title: "Bakersville Historical Precinct",
      group: "Label the map below. Write the correct letter, **A–I**, next to Questions 11–15.",
      options: ["A","B","C","D","E","F","G","H","I"],
      items: [
        { q: "Community Craft Centre", a: "A", ev: "That’s the building you’ll find tucked right up there" },
        { q: "Visitor Information Point", a: "H", ev: "The information point is the building situated right there, tucked into the southeast corner" },
        { q: "Heritage Exhibition Hall", a: "C", ev: "nestled right inside those old stone remnants" },
        { q: "Open-Air Market Square", a: "B", ev: "it leads you right into the broad square open space" },
        { q: "Traditional Fountain", a: "F", ev: "situated between the main path and the watchtower’s trail" }
      ] }
  ],
  transcript: [
    "Guide: Hello everyone, and welcome to your orientation here at the Bakersville Historical Precinct.",
    "Guide: We’ll begin from the archway entrance, down on the southern border. Immediately as you pass under the arch, you’ll see a small ticket booth on your right.",
    "Guide: Now, many visitors will be asking for the Community Craft Centre, which has workshops and artist studios. A lot of people think it’s situated in the old watchtower, but that’s just a historic landmark now.",
    "Guide: To find it, take the path that branches immediately to your left as soon as you enter through the archway, passing between the boundary and the watchtower. Follow this track as it loops all the way along the western edge of the site, heading upwards. Ignore the first right-hand turn that leads back towards the centre instead. Continue straight up, keeping to the far western side, until you reach the very top left corner of the grounds. That’s the building you’ll find tucked right up there.",
    "Guide: For guests who need help or want to book tours, the Visitor Information Point is a vital stop. Most expect this to be by the archway entrance, but we found the entrance became too congested.",
    "Guide: … a path leads straight up the South Walk toward the old well. … Take the right-hand path heading east. You will pass a small square building on your left-hand side, … towards the bottom right corner of the map. The information point is the building situated right there, tucked into the southeast corner.",
    "Guide: … To get to the Heritage Exhibition Hall, walk up the South Walk past the old well and cross the tiny stone footbridge over the stream, then go west. You will pass a small circular building on your right, but bypass that and keep following the path as it curves back around the outer edge of the ruins. It’s the rectangular building nestled right inside those old stone remnants.",
    "Guide: For those looking for fresh local produce and arts, the Open-Air Market Square is the place to go. It’s an open area, and it is located on the eastern side.",
    "Guide: Walk up through the centre of the precinct, past the old well, and cross the tiny stone footbridge. Take the first track on your right that heads east, which runs parallel to the water. Avoid turning off to the left and follow this eastern route, as it leads you right into the broad square open space.",
    "Guide: Finally, a highlight for families is the Traditional Fountain. Now, we used to have one near the archway entrance, but that area was too crowded. It was also suggested to place it near the well, but the ground was too uneven.",
    "Guide: Instead, from the archway entrance, if you walk just a short distance up the South Walk, there’s a bank on your left, situated between the main path and the watchtower’s trail. In that grassy area we have installed the fountain. It’s very popular on warm days."
  ].join('\n')
};
