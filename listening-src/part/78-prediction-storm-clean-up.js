/* Storm Clean-up — Listening Part 2 (Prediction tests). Format: listening-src/part/index.js */
module.exports = {
  key: "prediction-storm-clean-up",
  title: "Storm Clean-up",
  section: 2,
  plan: 'ultra',
  groups: [
    { type: "mcq", title: "Storm Clean-up",
      group: "Choose the correct letter, **A**, **B** or **C**.",
      items: [
        { q: "Compared to last year's storm, this year", options: ["more houses in the area were affected.","the water levels rose much higher.","there was more severe damage to trees."], a: "A", ev: "a much larger number of homes have been damaged this year" },
        { q: "According to the speaker, what should you do if your home has been flooded?", options: ["Switch off the electricity.","Try to drain the water.","Wait for a few days."], a: "C", ev: "there's nothing you can do until the river level drops, hopefully in two or three days" },
        { q: "What does the speaker advise residents to do with their garden waste?", options: ["Put it in a special bin.","Take it to the council rubbish centre.","Pile it next to the road."], a: "C", ev: "simply stack them outside on the footpath" },
        { q: "People who cannot cook food should", options: ["pick up vouchers from the council office.","get a meal in the community centre.","arrange for food to be brought to their home."], a: "A", ev: "Just come to the council office to collect them" },
        { q: "People who want to help out are asked to", options: ["contact their local council office.","come to the community centre in the morning.","bring their tools to the council office."], a: "B", ev: "just turn up at the community centre by 8am tomorrow" },
        { q: "What problem should residents report to the council?", options: ["an increased number of mosquitoes","native animals found in unusual places","contaminated water"], a: "B", ev: "Let the council know of any unusual sightings" }
      ] },
    { type: "matching", title: "Comments",
      group: "What comment does the speaker make about each of the following places? Choose **FOUR** answers from the box and write the correct letter, **A–F**, next to questions 17–20.",
      options: ["It can't be reached by car.","Repairs are now finished.","Planned work has been cancelled.","Help is needed to move furniture.","New equipment will be bought.","Part of the building is damaged."],
      items: [
        { q: "the school", a: "D", ev: "assist in getting the classrooms set back up again" },
        { q: "the hospital", a: "F", ev: "the canteen where a tree branch broke a window" },
        { q: "the High Street", a: "A", ev: "you'll have to collect your shopping on foot for a little while" },
        { q: "the bikeway", a: "C", ev: "it's now unlikely that this will ever go ahead" }
      ] }
  ],
  transcript: [
    "Presenter: Welcome to Radio OK, your community radio station. After our recent bad storm, we have Councillor Phil Evans joining us to tell us about the cleanup effort. Welcome Phil.",
    "Phil Evans: Hello, thanks for having me. Well, we had some pretty severe weather at the weekend. Thankfully it wasn't quite as bad as last year's storm.",
    "Phil Evans: Although there was some damage to trees, it was definitely not on the same scale as last year. And we were expecting the river level to rise higher than it did. But having said that, a much larger number of homes have been damaged this year due to flash flooding near the creek.",
    "Phil Evans: Those of you who have experienced flooding, we ask you to be especially careful. I know it's upsetting to see your home full of water, but please be patient as there's nothing you can do until the river level drops, hopefully in two or three days. You won't have any electricity at the moment, but we are working as fast as we can to get it reconnected.",
    "Phil Evans: When it comes to cleaning up your garden, you might be tempted to just throw dead branches and so on into your normal garbage bin. Please don't. We're asking people to simply stack them outside on the footpath ready for council collection.",
    "Phil Evans: We plan to cut them up and use them for composting. For those of you who don't have cooking facilities at the moment, I'm afraid we won't be able to deliver hot meals to your home like the community centre did last year. Instead, we'll be issuing vouchers that you can use to get food from any of the nominated restaurants.",
    "Phil Evans: Just come to the council office to collect them. We've had an overwhelming number of people offering to help out. Anyone who would like to volunteer, please don't call the council office directly.",
    "Phil Evans: Instead, if you're available to help clean up, just turn up at the community centre by 8am tomorrow and you'll be given the necessary tools and assigned a task by the council work supervisor. As the water level goes down, we may discover more problems. We'll be assessing the drinking water regularly so that there's no risk of contamination.",
    "Phil Evans: Just be aware that local wildlife can be forced out of their natural habitat in this weather. Let the council know of any unusual sightings so we can safely relocate them. It may seem that mosquitoes are around in abundance right now, but the actual population is usual for this time of year.",
    "Phil Evans: Now I'll give you some information about key areas in the town. The school escaped any real problems and will be using its car park and some of the classrooms to coordinate the clean up. Because of that, the principal is asking for volunteers to assist in getting the classrooms set back up again, with the desks back in their proper places before the new term begins after the holidays.",
    "Phil Evans: The hospital is still fully functional and the only damage there was to the canteen where a tree branch broke a window. You can still access the area as normal, we just ask that you park at the rear of the hospital until the repair work has been completed. If you need to get to the shops, the High Street is still a little flooded so I'm afraid you'll have to collect your shopping on foot for a little while.",
    "Phil Evans: Hopefully it won't be long before you'll be able to drive there again. Before the storm, we had hoped to begin work on modernising the bikeway that runs along the river. We were particularly looking forward to having bike storage facilities installed.",
    "Phil Evans: While the bikeway itself is okay, unfortunately the area around it is covered in water. So we've postponed our work there indefinitely and I'm afraid it's now unlikely that this will ever go ahead. Well, that's everything for now.",
    "Phil Evans: I'll be back with a further update tomorrow."
  ].join('\n')
};
