/* Silverwood Coastal Country Park — Listening Part 2 (from the channel's videos). Format: listening-src/part/index.js */
module.exports = {
  key: "video-silverwood-coastal-country-park",
  title: "Silverwood Coastal Country Park",
  section: 2,
  plan: 'ultra',
  cardTypes: ["Map Labelling"],
  images: [{"url":"/assets/img/listening-part/silverwood-country-park-map.webp","caption":""}],
  cover: "/assets/img/listening-part/silverwood-country-park-map.webp",
  groups: [
    { type: "map", title: "Silverwood Coastal Country Park",
      group: "Label the map below. Write the correct letter, **A–I**, next to Questions 11–15.",
      options: ["A","B","C","D","E","F","G","H","I"],
      items: [
        { q: "Kayak Hire Station", a: "C", ev: "bypassing the first small storage shed || the building situated further up the western boundary, just past the midpoint" },
        { q: "Seabird Observation Deck", a: "B", ev: "it was built right on the northern edge || turn immediately to your right" },
        { q: "Ranger Station & First Aid", a: "I", ev: "The first aid post occupies the room in the bottom right-hand corner of the complex" },
        { q: "Old Lighthouse Museum", a: "D", ev: "located in the top right area, just below the northeast corner" },
        { q: "Tidal Rockpool Exhibit", a: "A", ev: "right where the coastal path meets the northern cliffs" }
      ] }
  ],
  transcript: [
    "Manager: Good morning, rangers, and welcome to Silverwood Coastal Country Park. With our new clifftop trails open to the public this season, visitors frequently get disoriented by the layout …",
    "Manager: We’re gathered at the coastal entrance, on the southern boundary. … is the main pavilion, and tucked into the bottom left-hand corner is the visitor centre …",
    "Manager: … Visitors look for the kayak hire station down near the entrance, because they assume it’s right by the gate. However, we had to move it away from the main arrival zone to keep the paths clear of heavy equipment trailers.",
    "Manager: To find it, walk past the visitor centre. Follow the western perimeter track northwards, bypassing the first small storage shed. The kayak station is the building situated further up the western boundary, just past the midpoint.",
    "Manager: For the wildlife enthusiasts wanting a panoramic view of the nesting gulls, the seabird observation deck is a major highlight. Because it requires a high vantage point, it was built right on the northern edge. … When you reach the northern path, turn immediately to your right …",
    "Manager: In case of accidents on the steep cliff paths, you must know where the ranger station and first aid post is located. Some staff assumed this would stay inside the main visitor centre at the gate, but response times were too slow. Instead, it has been moved to a central location.",
    "Manager: As you come through the coastal entrance, bypass the main pavilion and look immediately to your right. The first aid post occupies the room in the bottom right-hand corner of the complex.",
    "Manager: History buffs will constantly ask about the Old Lighthouse Museum. We originally planned to put the ticket office there, but structural surveys showed it needed to be preserved as an exhibition space.",
    "Manager: To get there, walk up the eastern side of the park, heading past the first aid post and continuing … The museum is located in the top right area, just below the northeast corner.",
    "Manager: … marine biologists run touch tank sessions. … but the shoreline there is too rocky. … up the western side of the park, past the kayak hire, … right where the coastal path meets the northern cliffs."
  ].join('\n')
};
