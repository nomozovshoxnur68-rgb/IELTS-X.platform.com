'use strict';
/* The Whale Goes to Court — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-whale-goes-to-court',
  title: 'The Whale Goes to Court',
  subtitle: 'A remarkable legal drama in the U.S.A.',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
In 1818, a whale became the subject of a controversial court case in New York City. The case involved an old law requiring those who sold fish oil to pay a fee in order to have their barrels inspected by city officials and certified. However, an oil merchant named Samuel Judd refused to pay the inspection fee on three barrels of oil, claiming that no inspection was necessary because it was whale oil, and whales were not fish. The state disagreed, and so a date was set for a court to decide not a point of law, but the answer to a more fundamental question: Is a whale a fish?

As simple as that question may appear today, the answer was far from obvious in the early nineteenth century. Indeed, the public debate in New York sparked off by the trial was sensational. At stake was nothing less than what most regarded as the order of nature. According to the commonly accepted scheme of things, if an animal was not a beast or a bird, it was a fish, regardless of whether it breathed air or suckled its young. For as long as anyone could remember, all non-human creatures had been organized according to the categories of birds, beasts, or fish. For the average person, the answer seemed perfectly obvious: whales swam in the sea and therefore they were fish.

Against this traditional framework stood the new Linnaean system of classification, which sought to introduce more scientific values into the classification of living things. Barely half a century old in 1818, the Linnaean system controversially classified whales as mammals because they shared two mammalian characteristics: they were warm-blooded and breathed air.

So the trial began in December 1818. Judd's defense lawyers chose as their star witness one of New York's most prominent figures, the congressman Samuel Mitchill. Referred to as a "living encyclopedia" and a "walking library", Mitchill was a renowned natural history lecturer at the College of Physicians and Surgeons who liked to dare his students to test his knowledge of the natural world. "Show me the fin, and I will name the fish," he boasted. Scientifically, it was an open-and-shut case, and Judd's defense lawyers believed they had only one simple thing to win the trial: insist that it be decided by biology alone. Mitchill seemed fully qualified for this role.

But this is where the case becomes interesting, and is the reason why the trial of the whale is not some dusty nineteenth-century obscurity. For rather than debate Mitchill on his area of expertise, lawyers for the New York City fish-oil inspectors chose a different tack. Lead counsel William Sampson turned the trial into a contest between scientific learning and common sense, by asking plain-spoken whalers to make their case before the jury.

The crux of Sampson's case was the trial's implication with regard to humans: should Judd be found not guilty? Sampson told jury members that if they accepted Mitchill's testimony on whales, they were obliged to accept a lower place for their own kind in the natural order. As a result, Mitchill's day in court did not go smoothly, not least because he was forced to acknowledge disputes among biologists.

Sampson then took aim at Mitchill himself and what he represented: privileged aristocrats from the scientific community who had lost touch with reality. The smooth-talking Sampson claimed Mitchill's beliefs had their origin in Europe - something he rightly judged would infuriate the citizens of always-independent New York. This revolutionary new thinking, Sampson claimed, was something that honest working New Yorkers could do without. No longer was this a case about barrels of oil; but the proper place of scientific knowledge in the U.S.A. Ultimately, what won the case for Samuel Judd were not Mitchill's scientific arguments, but testimony from a different sphere altogether.

In New York's markets, the merchants implicitly understood that whale oil and fish oil were not the same: whale oil could be used as a fuel for lamps because it could be burned without giving off smoke; fish oil, on the other hand, was nasty, impure stuff used primarily in tanning leather. In the end, it was this that led to Judd's victory.

The trial of the whale still has relevance today, when the court of public opinion remains easily swayed by skeptics. The trial of the whale was about this question: who gets to decide on the place of scientific expertise or public opinion? Whether the issue today is the effects of human activity on the climate of this planet, or one of many other contemporary topics, the legacy of Judd's case continues to be of relevance.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'An inspection fee for fish oil was introduced in New York in 1818.', a: 'FALSE', ev: 'The case involved an old law requiring those who sold fish oil to pay a fee', en: 'FALSE. Paragraph 1: “The case involved an old law requiring those who sold fish oil to pay a fee”. The law was old in 1818.', uz: 'FALSE. 1-xatbosh: Qonun eski bo‘lgan, 1818-yilda kiritilmagan.' },
        { q: 'Samuel Judd argued that the inspection fee should exclude whale oil.', a: 'TRUE', ev: 'claiming that no inspection was necessary because it was whale oil, and whales were not fish', en: 'TRUE. Paragraph 1: “claiming that no inspection was necessary because it was whale oil, and whales were not fish”. He thought the fee was only for fish oil.', uz: 'TRUE. 1-xatbosh: Judd kit yog‘i uchun to‘lov kerak emas degan.' },
        { q: 'Judd had been in trouble with city officials before the inspection fee disagreement.', a: 'NOT GIVEN', ev: 'Samuel Judd refused to pay the inspection fee on three barrels of oil', en: 'NOT GIVEN. Paragraph 1: “Samuel Judd refused to pay the inspection fee on three barrels of oil”. His earlier relations with officials are not mentioned.', uz: 'NOT GIVEN. 1-xatbosh: Uning avvalgi muammolari haqida aytilmagan.' },
        { q: 'Many New Yorkers were interested in the court case at the time.', a: 'TRUE', ev: 'the public debate in New York sparked off by the trial was sensational', en: 'TRUE. Paragraph 2: “the public debate in New York sparked off by the trial was sensational”. “Sensational” = causing great interest.', uz: 'TRUE. 2-xatbosh: Sud jamoatchilikda katta qiziqish uyg‘otgan.' },
        { q: 'Traditionally, non-human creatures had been classified in one of three groups.', a: 'TRUE', ev: 'all non-human creatures had been organized according to the categories of birds, beasts, or fish', en: 'TRUE. Paragraph 2: “all non-human creatures had been organized according to the categories of birds, beasts, or fish”. These are the three groups.', uz: 'TRUE. 2-xatbosh: Uch guruh: qushlar, hayvonlar, baliqlar.' },
        { q: 'Generally speaking, ordinary people thought fish were the lowest form of life.', a: 'NOT GIVEN', ev: 'whales swam in the sea and therefore they were fish', en: 'NOT GIVEN. Paragraph 2: “whales swam in the sea and therefore they were fish”. Whether fish were “the lowest” is not said.', uz: 'NOT GIVEN. 2-xatbosh: Baliqlar eng past mavjudot deb hisoblangani aytilmagan.' },
        { q: 'Whales were excluded from the Linnaean system in 1818.', a: 'FALSE', ev: 'the Linnaean system controversially classified whales as mammals', en: 'FALSE. Paragraph 3: “the Linnaean system controversially classified whales as mammals”. Whales were included, as mammals.', uz: 'FALSE. 3-xatbosh: Kitlar tizimga sutemizuvchi sifatida kiritilgan.' }
      ] },
    { type: 'notes', p: 1, title: 'The Trial of December 1818', limit: 1, lines: ['## The Personalities', '- Samuel Mitchill worked as a congressman and a {{}}.', '- The defense wanted Mitchill to present the biology of the case.', '- William Sampson called {{}} as a witness to appeal to the common sense of the jury.', '## The Arguments', '- Sampson’s case was based on the consequences for humans if Judd won.', '- Mitchill admitted that scientists had disputes about classification.', '- New Yorkers disliked Mitchill because his ideas came from {{}}.', '## The Conclusions', '- In the end, it was statements from local {{}}, not Mitchill’s testimony, which helped Judd win.', '- Whale oil made a good {{}} because it was clean.', '- Judd’s case is relevant today, e.g. in the debate about Earth’s {{}}.'],
      items: [
        { a: 'lecturer', ev: 'Mitchill was a renowned natural history lecturer', en: 'lecturer. Paragraph 4: “Mitchill was a renowned natural history lecturer”. He taught at the College of Physicians and Surgeons.', uz: 'lecturer. 4-xatbosh: U kongressmen va ma’ruzachi (lecturer) bo‘lgan.' },
        { a: 'whalers', ev: 'by asking plain-spoken whalers to make their case before the jury', en: 'whalers. Paragraph 5: “by asking plain-spoken whalers to make their case before the jury”. “Contest between scientific learning and common sense”.', uz: 'whalers. 5-xatbosh: Sampson kit ovchilarini (whalers) guvohlikka chaqirgan.' },
        { a: 'Europe', ev: 'Mitchill\'s beliefs had their origin in Europe - something he rightly judged would infuriate the citizens', en: 'Europe. Paragraph 7: “Mitchill\'s beliefs had their origin in Europe - something he rightly judged would infuriate the citizens”. “Had their origin in” = came from.', uz: 'Europe. 7-xatbosh: Uning g‘oyalari Yevropadan (Europe) kelgani odamlarni g‘azablantirgan.' },
        { a: 'merchants', ev: 'the merchants implicitly understood that whale oil and fish oil were not the same', en: 'merchants. Paragraph 8: “the merchants implicitly understood that whale oil and fish oil were not the same”. “Testimony from a different sphere” won the case.', uz: 'merchants. 8-xatbosh: Savdogarlarning (merchants) so‘zi Juddga yordam bergan.' },
        { a: 'fuel', ev: 'whale oil could be used as a fuel for lamps because it could be burned without giving off smoke', en: 'fuel. Paragraph 8: “whale oil could be used as a fuel for lamps because it could be burned without giving off smoke”. “Without smoke” = clean.', uz: 'fuel. 8-xatbosh: Kit yog‘i tutun chiqarmaydigan yoqilg‘i (fuel) bo‘lgan.' },
        { a: 'climate', ev: 'the effects of human activity on the climate of this planet', en: 'climate. Paragraph 9: “the effects of human activity on the climate of this planet”. “This planet” = Earth.', uz: 'climate. 9-xatbosh: Bugungi misol – sayyora iqlimi (climate) haqidagi bahs.' }
      ] }
  ],
  vocab: `
controversial (adj) | causing public disagreement | bahsli
certify {certified} (v) | to state officially that something is correct | tasdiqlamoq
spark off {sparked off} (phr v) | to cause to start | keltirib chiqarmoq
at stake {At stake} (phr) | in danger of being lost | xavf ostida
renowned (adj) | famous and respected | mashhur
open-and-shut (adj) | very easy to decide | oson hal bo‘ladigan
tack (n) | a way of dealing with something | yo‘l, taktika
crux (n) | the most important part | mohiyat
testimony (n) | a formal statement in court | guvohlik
infuriate (v) | to make very angry | qattiq g‘azablantirmoq
implicitly (adv) | without saying it directly | so‘zsiz, o‘z-o‘zidan
sway {swayed} (v) | to influence | ta’sir o‘tkazmoq
legacy (n) | something left from the past | meros
`
};
