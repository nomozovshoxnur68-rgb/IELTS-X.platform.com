/* Leaf-Cutting Ants and Fungus — Reading Passage 2, Questions 14–26 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'leaf-cutting-ants-and-fungus',
  title: 'Leaf-Cutting Ants and Fungus',
  passageLabel: 'Passage 2',
  cardTypes: ['Matching Features', 'Matching Information', 'Multiple Choice'],
  images: ['/assets/img/reading-part/leaf-cutting-ants-and-fungus.jpg'],
  passage: `
A The ants and their agriculture have been extensively studied over the years, but the recent research has uncovered intriguing new findings about the fungus they cultivate, how they domesticated it and how they cultivate it and preserve it from pathogens. For example, the fungus farms, which the ants were thought to keep free of pathogens, turn out to be vulnerable to a devastating mold, found nowhere else but in ants' nests. To keep the mold in check, the ants long ago made a discovery that would do credit to any pharmaceutical laboratory.

B Leaf-cutting ants and their fungus farms are a marvel of nature and perhaps the best known example of symbiosis, the mutual dependence of two species. The ants' achievement is remarkable – the biologist Edward O. Wilson has called it 'one of the major breakthroughs in animal evolution' – because it allows them to eat, courtesy of their mushroom's digestive powers, the otherwise poisoned harvest of tropical forests whose leaves are laden with terpenoids, alkaloids and other chemicals designed to sicken browsers.

C Fungus growing seems to have originated only once in evolution, because all gardening ants belong to a single tribe, the descendants of the first fungus farmer. There are more than 200 known species of the attine ant tribe, divided into 12 groups, or genera. The leaf-cutters use fresh vegetation; the other groups, known as the lower attines because their nests are smaller and their techniques more primitive, feed their gardens with detritus like dead leaves, insects and feces.

D The leaf-cutters' fungus was indeed descended from a single strain, propagated clonally, or just by budding, for at least 23 million years. But the lower attine ants used different varieties of the fungus, and in one case a quite separate species, the four biologists discovered. The pure strain of fungus grown by the leaf-cutters, it seemed to Mr. Currie, resembled the monocultures of various human crops, that are very productive for a while and then succumb to some disastrous pathogen, such as the Irish potato blight. Monocultures, which lack the genetic diversity to respond to changing environmental threats, are sitting ducks for parasites. Mr. Currie felt there had to be a parasite in the ant-fungus system. But a century of ant research offered no support for the idea. Textbooks describe how leaf-cutter ants scrupulously weed their gardens of all foreign organisms. People kept telling me, 'You know the ants keep their gardens free of parasites, don't you?' Mr. Currie said of his efforts to find a hidden interloper.

E But after three years of sifting through attine ant gardens, Mr. Currie discovered they are far from free of infections. In last month's issue of the Proceedings of the National Academy of Sciences, he and two colleagues, Dr. Mueller and David Mairoch, isolated several alien organisms, particularly a family of parasitic molds called Escovopsis.

F Escovopsis turns out to be a highly virulent pathogen that can devastate a fungus garden in a couple of days. It blooms like a white cloud, with the garden dimly visible underneath. In a day or two the whole garden is enveloped. 'Other ants won't go near it and the ants associated with the garden just starve to death,' Dr. Rehner said. 'They just seem to give up, except for those that have rescued their larvae.' The deadly mold then turns greenish-brown as it enters its spore-forming stage.

G Evidently the ants usually manage to keep Escovopsis and other parasites under control. But with any lapse in control, or if the ants are removed, Escovopsis will quickly burst forth. Although new leaf-cutter gardens start off free of Escovopsis, within two years some 60 percent become infected. The discovery of Escovopsis's role brings a new level of understanding to the evolution of the attine ants. 'In the last decade, evolutionary biologists have been increasingly aware of the role of parasites as driving forces in evolution,' Dr. Schultz said. There is now a possible reason to explain why the lower attine species keep changing the variety of fungus in their mushroom gardens, and occasionally domesticating new ones – to stay one step ahead of the relentless Escovopsis.

H Interestingly, Mr. Currie found that the leaf-cutters had in general fewer alien molds in their gardens than the lower attines, yet they had more Escovopsis infections. It seems that the price they pay for cultivating a pure variety of fungus is a higher risk from Escovopsis. But the leaf-cutters may have little alternative: they cultivate a special variety of fungus which, unlike those grown by the lower attines, produces nutritious swollen tips for the ants to eat.

I Discovery of a third partner in the ant-fungus symbiosis raises the question of how the attine ants, especially the leaf-cutters, keep this dangerous interloper under control. Amazingly enough, Mr. Currie has again provided the answer. 'People have known for a hundred years that ants have a whitish growth on the cuticle,' said Dr. Mueller, referring to the insects' body surface. 'People would say this is like a cuticular wax. But Cameron was the first one in a hundred years to put these things under a microscope. He saw it was not inert wax. It is alive.' Mr. Currie discovered a specialized patch on the ants' cuticle that harbors a particular kind of bacterium, one well known to the pharmaceutical industry, because it is the source of half the antibiotics used in medicine. From each of 22 species of attine ant studied, Mr. Cameron and colleagues isolated a species of Streptomyces bacterium, they reported in Nature in April. The Streptomyces does not have much effect on ordinary laboratory funguses. But it is a potent poisoner of Escovopsis, inhibiting its growth and suppressing spore formation. It also stimulates growth of the ants' mushroom fungus. The bacterium is carried by virgin queens when they leave to establish new nests, but is not found on male ants, playboys who take no responsibility in nest-making or gardening.

J Because both the leaf-cutters and the lower attines use Streptomyces, the bacterium may have been part of their symbiosis for almost as long as the Escovopsis mold. If so, some Alexander Fleming of an ant discovered antibiotics millions of years before people did. Even now, the ants are accomplishing two feats beyond the powers of human technology. The leaf-cutters are growing a monocultural crop year after year without disaster, and they are using an antibiotic apparently so wisely and prudently that, unlike people, they are not provoking antibiotic resistance in the target pathogen.
`,
  groups: [
    { type: 'matching', title: 'Types of ants',
      group: 'Use the information in the passage to match the options (listed A–C) with the activities or features of ants below. Write the appropriate letters, A–C, in boxes 14–19 on your answer sheet. NB You may use any letter more than once.',
      options: ['A. Leaf-cutting ants', 'B. Lower attines', 'C. Both'],
      items: [
        { q: 'Build small nests and live with different foreign fungus.', a: 'B', ev: ['known as the lower attines because their nests are smaller and their techniques more primitive', 'the lower attine ants used different varieties of the fungus'],
          en: 'Paragraph C: the lower attines\' "nests are smaller"; paragraph D: they "used different varieties of the fungus".' },
        { q: 'Use toxic leaves to feed the fungus.', a: 'A', ev: 'the otherwise poisoned harvest of tropical forests whose leaves are laden with terpenoids, alkaloids and other chemicals',
          en: 'Paragraph B is about leaf-cutting ants: they use the "poisoned harvest of tropical forests", and paragraph C adds that "the leaf-cutters use fresh vegetation".' },
        { q: "Raise fungus which doesn't live with other foreigners.", a: 'A', ev: "The leaf-cutters' fungus was indeed descended from a single strain",
          en: 'Paragraph D: the leaf-cutters\' fungus came "from a single strain" – it is a pure variety.' },
        { q: 'Use a substance to fight against Escovopsis.', a: 'C', ev: 'both the leaf-cutters and the lower attines use Streptomyces',
          en: 'Paragraph J: "both the leaf-cutters and the lower attines use Streptomyces", which is "a potent poisoner of Escovopsis".' },
        { q: 'Use dead vegetable matter to feed the fungus.', a: 'B', ev: 'feed their gardens with detritus like dead leaves, insects and feces',
          en: 'Paragraph C: the lower attines "feed their gardens with detritus like dead leaves, insects and feces".' },
        { q: 'Were previously explained as being free of parasites.', a: 'A', ev: 'Textbooks describe how leaf-cutter ants scrupulously weed their gardens of all foreign organisms',
          en: 'Paragraph D: "Textbooks describe how leaf-cutter ants scrupulously weed their gardens of all foreign organisms."' }
      ] },
    { type: 'matching',
      group: 'The Reading Passage has ten paragraphs, A–J. Which paragraph contains the following information? Write the correct letter, A–J, in boxes 20–24 on your answer sheet.',
      options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'],
      items: [
        { q: 'Dangerous outcome of Escovopsis.', a: 'F', ev: 'a highly virulent pathogen that can devastate a fungus garden in a couple of days',
          en: 'Paragraph F: Escovopsis "can devastate a fungus garden in a couple of days" and the ants "just starve to death".' },
        { q: 'The disadvantage of growing a single fungus.', a: 'H', ev: 'the price they pay for cultivating a pure variety of fungus is a higher risk from Escovopsis',
          en: 'Paragraph H: "the price they pay for cultivating a pure variety of fungus is a higher risk from Escovopsis".' },
        { q: 'Comparison of the features of two different nests.', a: 'C', ev: 'because their nests are smaller and their techniques more primitive',
          en: 'Paragraph C compares the leaf-cutters with the lower attines, whose "nests are smaller and their techniques more primitive".' },
        { q: 'Two achievements made by ants earlier than humans.', a: 'J', ev: 'the ants are accomplishing two feats beyond the powers of human technology',
          en: 'Paragraph J: "the ants are accomplishing two feats beyond the powers of human technology".' },
        { q: 'Advantage of growing a new breed of fungus.', a: 'G', ev: 'occasionally domesticating new ones – to stay one step ahead of the relentless Escovopsis',
          en: 'Paragraph G: the lower attines change varieties and domesticate new ones "to stay one step ahead of the relentless Escovopsis".' }
      ] },
    { type: 'mcq',
      group: 'Choose the correct letter, A, B, C or D. Write your answers in boxes 25–26 on your answer sheet.',
      items: [
        { q: "How does the author think of Currie's opinion?", a: 'A', opts: ['A. His viewpoint was verified later.', 'B. Earlier study has sufficient evidence.', 'C. No details are mentioned in the article.', 'D. His opinion was proved to be wrong.'],
          ev: ['Mr. Currie felt there had to be a parasite in the ant-fungus system', 'Mr. Currie discovered they are far from free of infections'],
          en: 'Currie "felt there had to be a parasite" (paragraph D), and after three years he "discovered they are far from free of infections" (paragraph E).' },
        { q: 'What did scientists find on the skin of ants under a microscope?', a: 'C', opts: ['A. Some white cloud mold embedded in their skin.', 'B. That wax is all over their skin.', 'C. A substance which is useful to humans.', 'D. A substance which suppresses the growth of fungus.'],
          ev: 'it is the source of half the antibiotics used in medicine',
          en: 'Paragraph I: they found a living bacterium that "is the source of half the antibiotics used in medicine". It is "not inert wax" (B), and it "stimulates growth of the ants\' mushroom fungus" (so not D).' }
      ] }
  ]
};
