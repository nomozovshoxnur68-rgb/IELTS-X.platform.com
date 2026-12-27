/* Makeover shopping — Listening Part 2 (Prediction tests). Format: listening-src/part/index.js */
module.exports = {
  key: "prediction-makeover-shopping",
  title: "Makeover shopping",
  section: 2,
  plan: 'max',
  groups: [
    { type: "mcq-multi", title: "Makeover shopping",
      group: "Choose **TWO** letters, **A–E**.",
      items: [
        { q: "Which TWO things did the speaker's personal make-over include?", options: ["a review of her wardrobe","a booklet on fashion","advice on hairstyling","a day shopping with a stylist","photos of her in new clothes"], a: "B,D", ev: "Penny also gave me an information booklet || I had a brilliant day" }
      ] },
    { type: "mcq-multi", title: "",
      group: "Choose **TWO** letters, **A–E**.",
      items: [
        { q: "Which TWO things did the speaker appreciate about the make-over service?", options: ["It saved her a lot of time.","It saved her a lot of money.","It made her more self-confident.","It improved her image at work.","It made her more adventurous."], a: "A,C", ev: "no need to waste endless hours shopping online || I feel good about myself again" }
      ] },
    { type: "matching", title: "Information",
      group: "What information is given about the personal shopping services at each of the following stores? Choose **SIX** answers from the box and write the correct letter, **A–H**, next to questions 15–20.",
      options: ["charges a fee","necessary to book in advance","time is limited","available in larger stores only","advice on furniture also available","now offers a service for men","free alteration service provided","showers available"],
      items: [
        { q: "Holbury", a: "A", ev: "it does cost £15 per hour" },
        { q: "Rivero", a: "C", ev: "restrict people to appointments of just one hour" },
        { q: "Justine's", a: "G", ev: "will get them shortened for you at no extra charge" },
        { q: "Blank and White", a: "H", ev: "contains two luxury shower rooms" },
        { q: "Wave", a: "F", ev: "send their husbands along for a makeover" },
        { q: "Dizzy's", a: "B", ev: "you'll need to make your appointment at least one month before" }
      ] }
  ],
  transcript: [
    "I'd never have considered getting a personal shopper to help me shop for new clothes, until I was shown some photos of myself at the office party. I was wearing a dress I'd had for nearly a decade, and compared to my colleagues, I looked stuck in a time warp.",
    "Time for some professional advice. I contacted Miriam Hayes, who runs The Silver Slipper, one of the largest personal shopping services in the country.",
    "Miriam advised me to go for the standard personal makeover service. I had no idea what to expect.",
    "I wasn't sure if a bossy stylist was going to arrive at my house and demand to see inside my wardrobe, which would have been awful. But thankfully, I just had to fill in a questionnaire and send in a few photos ahead of the shopping day.",
    "Penny, my stylist, was really helpful and I had a brilliant day. The first shopping experience I've ever enjoyed.",
    "I came back with a whole new look and lots of sensible advice. As part of the deal, Penny also gave me an information booklet which explains how to make fashion work for you.",
    "Now I just need to do something about my hair. For me, this service was a more useful experience than I could have imagined.",
    "Miriam claims that one of the greatest benefits is that it's a cost-effective way of shopping because you don't waste money on things you'll never wear, especially on expensive work clothes. But the great thing for me was that I feel good about myself again and I don't worry about my clothes like I used to.",
    "I don't think I'll ever be the sort of person who follows every new fashion, but now at least I know what works for me.",
    "The other thing is that I bought everything I needed for the next six months in one day, so no need to waste endless hours shopping online. But these days, you don't have to hire your own personal shopper.",
    "You can just use an in-store personal shopping service, which most of the large stores now provide for free. Holbury provides an exclusive service for its high-end customers.",
    "Although there's no obligation to buy anything, it does cost £15 per hour, but that includes refreshments in a luxurious private room. You can book in advance, but there's usually appointments free on the day so you can take a chance.",
    "Rivero's service is so popular that they've had to restrict people to appointments of just one hour, so you need to know the kind of thing you're looking for in advance. And if you use one of their smaller stores, you'll find there isn't the same range on offer as in the big city stores.",
    "Justine's is a good place to go if you need a suit for the office. And if, like me, you always find the trousers are too long, don't worry.",
    "The personal shopper at Justine's will get them shortened for you at no extra charge. Blank & White can help you choose the right dress for that special occasion.",
    "The great thing about their service is that you can get ready for your night out in-store as the personal shopping suite contains two luxury shower rooms with all the facilities you'd expect. When they move to their new, larger store, they'll also have a hairdresser and make-up artist on site.",
    "Wave found that their personal shopping service was so popular that female customers were frequently asking if they could send their husbands along for a makeover, so this is something they've recently introduced. What surprised the personal shopping team was how popular this has been.",
    "Dizzy's caters mainly for teenagers and young adults of both sexes. You can get the services of a personal shopper from 1 to 3 hours, but you'll need to make your appointment at least one month before"
  ].join('\n')
};
