/* Chatswood Art Centre — Listening Part 1 (Prediction tests). Format: listening-src/part/index.js */
module.exports = {
  key: "prediction-chatswood-art-centre",
  title: "Chatswood Art Centre",
  section: 1,
  plan: 'max',
  groups: [
    { type: "notes", title: "Chatswood Art Centre",
      group: "Complete the form below. Write **ONE WORD AND/OR A NUMBER** for each answer.",
      text: [
        "- The Centre is on the corner of Grey Street and Queens Road",
        "- Classes continue for a period of ____",
        "- Courses cost no more than $500 but sometimes there is a charge for ____",
        "- The Centre's bank account number is ____",
        "- The bus stop is next to the ____",
        "- Contact person for enrolments is Sally ____"
      ].join('\n'),
      items: [
        { a: "12 weeks|twelve weeks", ev: "So that's, let me see, 12 weeks." },
        { a: "materials", ev: "It covers all your tuition fees, but for some courses materials are extra." },
        { a: "1250 49800|125049800|1250-49800", ev: "Yes, it's 1250 49800." },
        { a: "supermarket", ev: "The number 10 bus from the city stops just by the supermarket." },
        { a: "Patterson", ev: "No, our enrolment officer's Sally Patterson." }
      ] },
    { type: "table", title: "Adult Art Classes",
      group: "Complete the table below. Write **ONE WORD ONLY** for each answer.",
      table: [
        ["Class and time","Description","Other information"],
        ["Drawing\nFriday evening","Learn to draw pictures of people's ____","Bring some ____"],
        ["Film\nWednesday morning","Learn how to make a short ____","There will be a ____ at the end of the course"],
        ["Painting\nTuesday afternoon","Learn to paint landscapes","Classes are held outside in the ____"]
      ],
      items: [
        { a: "faces", ev: "The focus is on faces." },
        { a: "pencils", ev: "you need to have your own pencils with you" },
        { a: "cartoon", ev: "In it, you learn how to turn your drawings into a cartoon of about five minutes." },
        { a: "competition", ev: "we have a competition for everyone that's taken part" },
        { a: "park", ev: "Oh, and by the way, you should know that the class takes place in the park just behind the studio." }
      ] }
  ],
  transcript: [
    "Liz: Good afternoon Chatswood Arts Centre. Liz speaking. How may I help you?",
    "Kevin: Hi, my name's Kevin. I'm calling for some information about the art classes your centre offers, but I want to check that you're the place I'm thinking of. Are you on the corner of Grey Street and Queens Road?",
    "Liz: Yes, that's us.",
    "Kevin: Great. So could you tell me when your next lot of art classes begins and how long they last?",
    "Liz: Our next session starts on the 5th of September and goes on until the 28th of November.",
    "Kevin: So that's, let me see, 12 weeks. And how much do the courses cost?",
    "Liz: Each course is priced differently, but the range is from $200 to $500 for the session.",
    "Kevin: Does that include everything?",
    "Liz: It covers all your tuition fees, but for some courses materials are extra.",
    "Kevin: That's fair enough. I thought that might be the case. And if I decide to do a course, how do I pay? Can I pay by credit card?",
    "Liz: No, I'm afraid not. It's internet banking only. Do you have the bank account number?",
    "Kevin: Yes, it's 1250 49800. Okay, now the other thing I need to know is about transport. How easy is it to get to the centre?",
    "Liz: The number 10 bus from the city stops just by the supermarket. Our building is just a five-minute walk from there, right by the hospital.",
    "Kevin: Great. And do I contact you to enrol?",
    "Liz: No, our enrolment officer's Sally Patterson. That's P-A-T-T-E-R-S-O-N. You can contact her on this number. Before you hear the rest of the conversation, you have some time to look at questions 6 to 10.",
    "Kevin: So, now I'd like some information about your courses.",
    "Liz: Well, there are four adult classes in the next session. There's a drawing class on Friday evenings.",
    "Kevin: That sounds interesting. And the time suits. I'm really interested in drawing landscapes.",
    "Liz: Well, it might not be for you. This class uses humans as its models. As it's an introductory class, you don't draw things like hands and feet. The focus is on faces. There's no extra fees for this class. We provide the paper, but you need to have your own pencils with you.",
    "Kevin: What else is there? I read something about a film class.",
    "Liz: Yes, Wednesday mornings film class is very popular. In it, you learn how to turn your drawings into a cartoon of about five minutes. At the end of the course, it's quite exciting because we like to show what you've produced, and so we have a competition for everyone that's taken part.",
    "Kevin: That sounds interesting. Are there extra fees for it?",
    "Liz: No, everything's included.",
    "Kevin: Okay. This class is a real possibility, but I was thinking about painting. Do you offer a painting class?",
    "Liz: Yes, on Tuesday afternoons. It focuses on different techniques for painting landscapes.",
    "Kevin: It sounds advanced.",
    "Liz: To enroll in this class, you'd need to have done the introductory class in painting. We provide paint, brushes and canvases. Oh, and by the way, you should know that the class takes place in the park just behind the studio.",
    "Kevin: Oh, interesting. Is that all you have?",
    "Liz: No, we also have a photography class."
  ].join('\n')
};
