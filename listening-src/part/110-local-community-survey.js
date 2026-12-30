/* Local Community Survey — Listening Part 1. Format: listening-src/part/index.js */
module.exports = {
  key: "local-community-survey",
  title: "Local Community Survey",
  section: 1,
  plan: 'max',
  cardTypes: ["Note Completion","Matching"],
  groups: [
    { type: "notes", title: "Local community survey",
      group: "Complete the notes below. Write **ONE WORD AND/OR A NUMBER** for each answer.",
      text: "- Name of the interviewee: Alex Munali\n" +
        "- Address: Flat 12, 103 ____ Road\n" +
        "- Postcode: ____\n" +
        "- Occupation: ____\n" +
        "- Age: 27",
      items: [
        { a: "Fowler", ev: "Flat 12, 103 Fowler Road." },
        { a: "RO6 2LR|RO62LR", ev: "Oh yes, it's RO6 2LR." },
        { a: "waiter|a waiter", ev: "Actually, I am a waiter." }
      ] },
    { type: "matching", title: "Local community services",
      group: "What is the respondent’s opinion on the local community services? Write the correct letter, **A**, **B** or **C**, next to questions 4–6. (Example: the cleanness of the streets – **B**)",
      options: ["good","satisfactory","poor"],
      items: [
        { q: "the transport", a: "C", ev: "Actually, they hardly run on time, so I should say I am not totally impressed." },
        { q: "the health services", a: "C", ev: "She had waited for a week before she had a treatment, so I should say it's not that good for the health services." },
        { q: "the police", a: "B", ev: "I don't have much to say, but generally not bad. So I will put down satisfactory." }
      ] },
    { type: "notes", title: "Evaluation of the facilities",
      group: "Complete the notes below. Write **NO MORE THAN TWO WORDS** for each answer.",
      text: "- fresh air from ____\n" +
        "- the ____ are of high quality\n" +
        "## Suggestions\n" +
        "- for more detailed information, better to ask the ____\n" +
        "- the ____ needs to be improved",
      items: [
        { a: "national parks", ev: "That's because there are some national parks, and I can always take my wife for a walk there." },
        { a: "schools", ev: "You know, although my children are not old enough yet, I think the schools here are of high standards with nice facilities and qualified teachers." },
        { a: "local people", ev: "I think you should ask the local people here if you want to get more detailed information." },
        { a: "swimming pool", ev: "But the swimming pool is quite old, twenty years at least." }
      ] }
  ],
  transcript: [
    "Part 1. You will hear a woman carrying out a survey about the local community.",
    "Excuse me. I was trying to bother you, but I was wondering if you can help me to carrying out a survey about the community here. It won't take more than a couple of minutes. OK. No problem. First of all, can I take your full name? It's Alex Munali. How do you spell your surname? M-U-N-A-L-I. Where do you live? Flat 12, 103 Fowler Road. Is that F-A-U? No, F-O-W-L-E-R. All right. And that's road? Right.",
    "Do you know your postcode? Let me see if I can remember it. Oh yes, it's RO6 2LR. That's brilliant. Now, I will just ask you a few more questions. What do you do? Are you a student? Actually, I am a waiter. Fine. One more question. Can you help me fill in your age group? 15 to 19, 20 to 25, or 26 to 30? I am 27. Okay, thanks.",
    "Now, I'd like to ask you some questions about the local community services. For each question, you can say good, satisfactory or poor. And the first question is about how clean the streets are. Hmm, that's a good question. I suppose I should say all right for that one, you know, in the middle.",
    "What about buses, trams, etc.? Do they provide a good service? Actually, they hardly run on time, so I should say I am not totally impressed. Right. Have you had much contact with the health services? Not personally, but my friend had a serious operation recently. And how is that going? She had waited for a week before she had a treatment, so I should say it's not that good for the health services. OK, thank you. My next question. What about the police? Do you think they are doing a good job? I don't have much to say, but generally not bad. So I will put down satisfactory. Yeah, you can say that.",
    "OK, now there are some more open questions. What would you like to say about the facilities here? The air is quite fresh compared with other cities. That's because there are some national parks, and I can always take my wife for a walk there. Aha, that's very nice. What else? You know, although my children are not old enough yet, I think the schools here are of high standards with nice facilities and qualified teachers.",
    "OK. Now, any suggestions for improvements? Well, actually, I am also new here. My family and I just moved in recently. I think you should ask the local people here if you want to get more detailed information. Aha, that's a good idea. I will do that as well. There is something else I can mention. The football pitch here is great. I always spend a whole Saturday afternoon there. But the swimming pool is quite old, twenty years at least. I think it really needs renovating. OK. Thank you so much for your time. My pleasure."
  ].join('\n')
};
