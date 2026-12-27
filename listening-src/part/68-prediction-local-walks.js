/* Local Walks — Listening Part 1 (Prediction tests). Format: listening-src/part/index.js */
module.exports = {
  key: "prediction-local-walks",
  title: "Local Walks",
  section: 1,
  plan: 'ultra',
  groups: [
    { type: "table", title: "Local Walks",
      group: "Complete the table below. Write **ONE WORD AND/OR A NUMBER** for each answer.",
      table: [
        ["","Village Walk","McGrady Falls Trail","Coal Mine Walk"],
        ["Length","6 km (Example)","12 km","13.5 km"],
        ["General level of difficulty","easy","____","easy"],
        ["Attractions","the ____ (centrally located)\na ____ with a good view","a ____ below the falls\nlots of ____","signs about the ____ of the mine"]
      ],
      items: [
        { a: "moderate", ev: "McGrady Falls has some climbing, which is a bit difficult, but overall it's moderate." },
        { a: "museum", ev: "And right in the middle, there's the museum." },
        { a: "park", ev: "Then at the edge of the village, there's a park where you can have a rest and look at the view before you set off on the walk back." },
        { a: "pool", ev: "Yeah, just under the falls there's a great pool." },
        { a: "flowers", ev: "if you're interested in flowers, it's a really good walk" },
        { a: "history", ev: "No, it's closed down now, but there are signs along the path telling you all about the mine's history." }
      ] },
    { type: "notes", title: "McGrady Falls Trail",
      group: "Complete the notes below. Write **ONE WORD AND/OR A NUMBER** for each answer.",
      text: [
        "- Will be given a ____ with the ticket",
        "- Can buy a picnic from the ____ at the entrance",
        "- Most direct bus: number ____",
        "- Get off the bus at the ____"
      ].join('\n'),
      items: [
        { a: "map", ev: "It's $10 for adults, and you'll need a map because the walk's not guided, but they'll give you one when you pay your entry fee." },
        { a: "cafe|café", ev: "The best thing is to get that from the cafe at the beginning of the trail." },
        { a: "279", ev: "It's best if you walk down to the market, and then you can catch the number 279 there." },
        { a: "lake", ev: "You need to ask the bus driver to stop at the lake." }
      ] }
  ],
  transcript: [
    "Man: G'day. What can I do for you?",
    "Woman: I'd like to do a day's walk in the area. Do you have any suggestions?",
    "Man: Well, the most popular day walks around here are the Village Walk, the McGrady Falls Trail and the Coal Mine Walk. If you just want a short walk, you can do the Village Walk. That's just 6 kilometres. The McGrady Falls is 12 kilometres. The Coal Mine Walk's a bit longer again. It's 13.5.",
    "Woman: Right. So are those two more difficult as well as longer?",
    "Man: Well, the Village Walk's classified as easy. McGrady Falls has some climbing, which is a bit difficult, but overall it's moderate. But the Coal Mine Walk's mostly on flat ground and the paths are very good, so that's down as easy in spite of the length.",
    "Woman: And what's special about each of the walks? I mean, what interesting things could I see?",
    "Man: Well, with the Village Walk, you start off in the village. It's really nice. And right in the middle, there's the museum. That's very popular. It tells you a bit about the background to the region.",
    "Woman: OK.",
    "Man: Then at the edge of the village, there's a park where you can have a rest and look at the view before you set off on the walk back. It's pretty impressive on a clear day. You get a fantastic view of the mountains.",
    "Woman: I wouldn't mind a chance to go swimming. Can I do that at the McGrady Falls?",
    "Man: Yeah, just under the falls there's a great pool. At this time of year, it's quite chilly, but it's a good way of cooling off after the climb up. And if you're interested in flowers, it's a really good walk. You'll see lots of them.",
    "Woman: Oh, right. And the Coal Mine Walk? Do you actually go down a mine?",
    "Man: No, it's closed down now, but there are signs along the path telling you all about the mine's history. It's very popular with school parties, but it's not just aimed at children. It's interesting for anyone.",
    "Woman: Well, it sounds good, but I think I'll go for the McGrady Falls Trail.",
    "Woman: Is there anything else I should know about it? Things to take and so on?",
    "Man: Well, I should tell you there's an entrance fee for the trail, for maintenance, etc. It's $10 for adults, and you'll need a map because the walk's not guided, but they'll give you one when you pay your entry fee.",
    "Woman: Right. And I'd like to take a picnic.",
    "Man: The best thing is to get that from the cafe at the beginning of the trail. They'll pack it all up for you.",
    "Woman: Great. And can you tell me how to get there?",
    "Man: Sure. The start of the trail is about nine kilometres from here, so it's best to get a bus.",
    "Woman: Will the bus that stops at the front of the hotel take me there?",
    "Man: That's the number 268 bus. It wouldn't take you there directly. It's best if you walk down to the market, and then you can catch the number 279 there. It'll take you directly to the start of the trail.",
    "Woman: OK. And will it be easy to tell when to get off?",
    "Man: You need to ask the bus driver to stop at the lake. The start of the walk is just beyond that.",
    "Woman: OK. And the trail is a round trip?",
    "Man: Yes, so you can get the same bus back. But mind that you're not too late. The last bus leaves at 5.30 on weekdays, and 6.30 on Saturdays, and 6 o'clock on Sundays.",
    "Woman: OK. Well, thanks for all that information",
    "Man: No problems. Have a good walk"
  ].join('\n')
};
