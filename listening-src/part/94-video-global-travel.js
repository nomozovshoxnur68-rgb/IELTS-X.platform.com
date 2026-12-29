/* Global Travel — Listening Part 2 (from the channel's videos). Format: listening-src/part/index.js */
module.exports = {
  key: "video-global-travel",
  title: "Global Travel",
  section: 2,
  plan: 'ultra',
  cardTypes: ["Sentence Completion","Matching"],
  groups: [
    { type: "sentence", title: "Global Travel",
      group: "Complete the sentences below. Write **ONE WORD ONLY** for each answer.",
      text: "Global Travel is unusual because it offers people the chance to make ____ while travelling.\n" +
        "Global Travel is most useful for people who have just left ____\n" +
        "Global Travel will generally provide at least two offers of employment in a range of countries.",
      items: [
        { a: "money", ev: "we also arrange for you to earn money while you’re travelling" },
        { a: "school", ev: "those that really gain from it are school leavers" }
      ] },
    { type: "matching", title: "Applicants",
      group: "What does the speaker say about the applicants for the countries below? Choose **FOUR** answers from the box, **A–G**.",
      options: ["can stay with a local family","can do a language course","must work in two locations","must be available by a particular date","must be good at sports","must stay in a job for a minimum period","will work in agriculture"],
      items: [
        { q: "USA", a: "D", ev: "you’re available for travel by the 27th of June" },
        { q: "Australia", a: "F", ev: "you have to agree to do each job for at least three months" },
        { q: "South Africa", a: "G", ev: "people are needed to work on fruit farms" },
        { q: "India", a: "A", ev: "If you want to live with a family, we can arrange that" }
      ] }
  ],
  transcript: [
    "Speaker: I’m here today to tell you a bit more about the company I work for, Global Travel, and what we can offer you.",
    "Speaker: If you want to travel around the world, there are lots of companies and internet sites that can help you to organise it: buy the tickets, decide what to see, where to stay, etc.",
    "Speaker: We do all of that, but something we do that’s unique to us is that we also arrange for you to earn money while you’re travelling. Of course, only you can make the trip worthwhile.",
    "Speaker: We get feedback from people who have organised trips with us. It can be rewarding for university graduates and people in jobs, but those that really gain from it are school leavers, so that’s why I’ve come to talk to you today.",
    "Speaker: Our programme offers an ideal transition from school to university or the working world.",
    "Speaker: So what do we offer you? Apart from fixing up all the travel arrangements, we provide a choice of job offers, usually two or three, which might be in India, the US, Australia or South Africa, and we arrange somewhere for you to live.",
    "Speaker: Now for more detail. The USA: summer camps there cater for children and teenagers of all ages. There are jobs such as helping with sports or working behind the scenes in the kitchens.",
    "Speaker: Whatever you do, you don’t need experience, or even need to be good at sport. What matters is that you’re available for travel by the 27th of June.",
    "Speaker: In Australia there’s a range of jobs on offer in hotels, restaurants and shops. There’s the chance to do two different jobs if you wish.",
    "Speaker: You can work for a total of 12 months, so you could do six months in two different places. Whether you do one job or two, you have to agree to do each job for at least three months.",
    "Speaker: In South Africa people are needed to work on fruit farms, and there’ll be opportunities for you to see some of the wonderful countryside at the weekends, or try the sports like surfing or climbing that South Africa has to offer.",
    "Speaker: In India we offer positions in hospitals. If you want to live with a family, we can arrange that, and that’s a good way to absorb the local culture and learn the local language too, if you wish."
  ].join('\n')
};
