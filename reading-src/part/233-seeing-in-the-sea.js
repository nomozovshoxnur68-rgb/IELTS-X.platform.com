'use strict';
/* Seeing in the Sea — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'seeing-in-the-sea',
  title: 'Seeing in the Sea',
  subtitle: 'Beneath the waves, ocean animals with bizarre and exotic ways of seeing create new understandings of vision',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['Matching Information', 'Multiple Choice', 'Summary Completion'],
  lettered: true,
  text: `
A Of all the human senses, the visual system — the network that turns light into neural signals that create the perception of sight — is the most studied and best understood. Our intense curiosity about sight is no coincidence; we are animals who judge the world mostly by appearances rather than, say, by aromas. But our eyes allow us only one view out of a multitude of possibilities. In the depths of the ocean — a world we are beginning to learn about in detail — marine species have developed visual systems drastically different from our own. The majority of eyes, whether on land or in the sea, share two basic components: something to focus light as it hits the eye, for humans, a cornea and lens, and something to absorb and detect the light, a retina. Then the divergences begin.

B Ocean creatures' eyes have evolved a bewildering array of structures suited to each animal's place in the natural order and the depth at which it lives. Some amphipods, deep-sea crustaceans, rely on biological fiber-optic cables to send light to their retina. Sight-dependent, nomadic predators have excellent vision, whereas many creatures that live at great depths can make only simple distinctions between light and dark. Light is abundant in the sunny shallows, but 50 feet below the surface, only the shorter wavelengths are able to penetrate, eliminating all discernable colors except blue. By about 1 mile down, the last traces of sunlight disappear. In this realm of perpetual night, the only illumination is manufactured, provided by the many creatures that generate their own light in a process known as bioluminescence.

C As they search for prey, swordfish swim through cold, deep water, occasionally diving as far as 3,000 feet below the surface. But even in the chilly depths, the swordfish keeps its eyes and brain 10 to 15 degrees Celsius warmer than the surrounding water by means of an unusual heat-generating muscle near the fish's eye. Vision researcher Kerstin Fritsches, of the University of Queensland in Australia, along with colleagues there and in the United States and Sweden, found that keeping warm improves the swordfish's vision. At 20°C, the scientists found, a swordfish retina can detect objects moving five times as quickly as the objects it can spot at 10°C. Since swordfish hunt speedy prey like squid, the ability to see fast-moving swimmers is crucial for finding dinner.

D The box jellyfish has surprisingly sophisticated eyes. It possesses a total of 24, divided among four eyestalks at the corners of its body. Four of the eyes on each stalk are simply groups of light-sensing cells that help it distinguish between bright and dark. The other two are complex, with lenses that produce high-quality images — but those lenses focus light well below the retina, meaning that the images are out of focus when they hit the light receptors. 'They're not really interested in fine details,' says biologist Dan Nilsson, of the University of Lund in Sweden. Once the jellyfish can see the outlines of its environment, signals from its four simple brains, one in each eyestalk, steer it home to the shallow coastal waters of Australia, all the way from Puerto Rico on the other side of the world.

E The mantis shrimp, an inhabitant of tropical waters, leads a particularly vibrant life. University of Queensland neurobiologist Justin Marshall found that this crustacean has 12 different color receptors — cells in the retina that are sensitive to different wavelengths of light — whereas humans have only three. These shrimp behold a world we cannot begin to imagine: in addition to seeing a much richer light spectrum, they perceive linear and circular polarized light. Marshall suspects the ability to see polarized light 'probably has something to do with reproduction'. A flash of polarized light reflected off a female shrimp, for example, could catch the eye of a potential mate without drawing unwanted attention from predators.

F In the deep-sea darkness, beyond the reach of the sun's rays, some creatures make their own light. Organically created light, or bioluminescence, is so useful that it has evolved independently about 40 times across a range of creatures during the course of life on Earth, says bioluminescence expert Edith Widder, founder and CEO of the Ocean Research and Conservation Association in Fort Pierce, Florida, in the United States. Female anglerfish let someone else do the work, relying on colonies of light-emitting bacteria to give their lure its distinctive glow. The visual systems of male anglerfish are attuned to this light source; they can tell whether a female belongs to their species just by the silhouette of her lure, thus making it easy to find a mate in the dark.

G The atolla jellyfish, found in oceans across the globe, is high on beauty but low on brains. Looking beyond the scarlet tentacles will reveal that the creature has no central nervous system. Since it lacks the neural architecture to interpret complex visual information, the jellyfish must rely on its simple but numerous pigment cups. When attacked, as part of its defence the atolla launches a stunning blue bioluminescent display visible for hundreds of feet through the dusky mid-depth waters where it lives. Blue hues are the only colors of light able to penetrate that far below the surface, so the atolla's red pigmentation normally makes it largely invisible.
`,
  groups: [
    { type: 'matching-info', p: 1, count: 7, nb: true,
      items: [
        { q: 'an example of an ocean animal which can see colour differently from humans', a: 'E', ev: 'this crustacean has 12 different color receptors — cells in the retina that are sensitive to different wavelengths of light — whereas humans have only three', en: 'E. Paragraph E: “this crustacean has 12 different color receptors — cells in the retina that are sensitive to different wavelengths of light — whereas humans have only three”. “Whereas” shows the difference.', uz: 'E. E-xatbosh: Mantis qisqichbaqasi odamga qaraganda ancha ko‘p rang ko‘radi.' },
        { q: 'a simple description of how most eyes work', a: 'A', ev: 'The majority of eyes, whether on land or in the sea, share two basic components', en: 'A. Paragraph A: “The majority of eyes, whether on land or in the sea, share two basic components”. “Majority” = most; the two parts are explained.', uz: 'A. A-xatbosh: Ko‘zlarning asosiy ikki qismi oddiy tushuntirilgan.' },
        { q: 'a reference to the frequency with which one biological trait has developed in different species', a: 'F', ev: 'has evolved independently about 40 times across a range of creatures', en: 'F. Paragraph F: “has evolved independently about 40 times across a range of creatures”. “About 40 times” = frequency.', uz: 'F. F-xatbosh: Bioluminessensiya turli turlarda 40 marta paydo bo‘lgan.' },
        { q: 'a description of a sea creature which travels huge distances', a: 'D', ev: 'all the way from Puerto Rico on the other side of the world', en: 'D. Paragraph D: “all the way from Puerto Rico on the other side of the world”. The jellyfish swims round the world.', uz: 'D. D-xatbosh: Quti meduza juda uzoq masofani bosib o‘tadi.' },
        { q: 'details of a creature that protects itself by means of light', a: 'G', ev: 'When attacked, as part of its defence the atolla launches a stunning blue bioluminescent display', en: 'G. Paragraph G: “When attacked, as part of its defence the atolla launches a stunning blue bioluminescent display”. “Defence” = protects itself.', uz: 'G. G-xatbosh: Atolla hujumda ko‘k nur chiqarib himoyalanadi.' },
        { q: 'a description of a creature with multiple eyes', a: 'D', ev: 'It possesses a total of 24, divided among four eyestalks', en: 'D. Paragraph D: “It possesses a total of 24, divided among four eyestalks”. It has 24 eyes.', uz: 'D. D-xatbosh: Quti meduzaning 24 ta ko‘zi bor.' }
      ] },
    { type: 'mcq-multi', p: 1,
      items: [
        { q: 'In which TWO of the following sea creatures does one gender attract the other using light?', opts: ['Swordfish', 'Box jellyfish', 'Mantis shrimp', 'Anglerfish', 'Atolla jellyfish'], a: 'C,D', ev: ['A flash of polarized light reflected off a female shrimp, for example, could catch the eye of a potential mate', 'they can tell whether a female belongs to their species just by the silhouette of her lure'], en: 'C,D. Paragraph E: “A flash of polarized light reflected off a female shrimp, for example, could catch the eye of a potential mate” … “they can tell whether a female belongs to their species just by the silhouette of her lure”. C: the female mantis shrimp attracts a mate with light; D: the male anglerfish finds the female by her light.', uz: 'C,D. E-xatbosh: C – urg‘ochi mantis qisqichbaqasi, D – urg‘ochi angler baliq erkagini nur bilan jalb qiladi.' }
      ] },
    { type: 'summary', p: 1, title: 'How the eyes of ocean creatures have developed differently from those of land creatures', limit: '1n', prose: 'Ocean creatures\' eyes have developed many different {{}} according to the depth of the water where they live. Ocean-roaming predators have well developed eyesight because they hunt where there is plenty of light. However, light only reaches the {{}} of some sea creatures of the deep via fibre-optic cables, and by 50 feet deep, {{}} is the only colour which is visible. At a depth of around {{}}, no light from the sun can get through. At this level, the only source of light is that which is produced through {{}}.',
      items: [
        { a: 'structures', ev: 'Ocean creatures\' eyes have evolved a bewildering array of structures suited to each animal\'s place in the natural order and the depth at which it lives', en: 'structures. Paragraph B: “Ocean creatures\' eyes have evolved a bewildering array of structures suited to each animal\'s place in the natural order and the depth at which it lives”. “Array” = many different.', uz: 'structures. B-xatbosh: Ko‘zlar turli tuzilishlarga (structures) ega bo‘lgan.' },
        { a: 'retina', ev: 'rely on biological fiber-optic cables to send light to their retina', en: 'retina. Paragraph B: “rely on biological fiber-optic cables to send light to their retina”. Light is sent to the retina.', uz: 'retina. B-xatbosh: Yorug‘lik to‘r pardaga (retina) yetkaziladi.' },
        { a: 'blue', ev: 'eliminating all discernable colors except blue', en: 'blue. Paragraph B: “eliminating all discernable colors except blue”. “Except” = only blue is left.', uz: 'blue. B-xatbosh: 50 futda faqat ko‘k (blue) rang ko‘rinadi.' },
        { a: '1 mile', ev: 'By about 1 mile down, the last traces of sunlight disappear', en: '1 mile. Paragraph B: “By about 1 mile down, the last traces of sunlight disappear”. “Disappear” = no light gets through.', uz: '1 mile. B-xatbosh: Taxminan 1 mil chuqurlikda quyosh nuri butunlay yo‘qoladi.' },
        { a: 'bioluminescence', ev: 'generate their own light in a process known as bioluminescence', en: 'bioluminescence. Paragraph B: “generate their own light in a process known as bioluminescence”. It is the only illumination there.', uz: 'bioluminescence. B-xatbosh: Bu jarayon bioluminessensiya deb ataladi.' }
      ] }
  ],
  vocab: `
bizarre (adj) | very strange | g‘alati
perception (n) | the way you notice things with the senses | idrok
multitude (n) | a very large number | ko‘plik
divergence {divergences} (n) | a difference that develops | tafovut
bewildering (adj) | confusing because there is so much | gangituvchi
nomadic (adj) | moving from place to place | ko‘chmanchi
abundant (adj) | existing in large amounts | mo‘l
penetrate (v) | to go through | kirib bormoq
realm (n) | an area or kingdom | olam, saltanat
prey (n) | an animal hunted by another | o‘lja
vibrant (adj) | full of life and colour | jo‘shqin, yorqin
behold (v) | to see | ko‘rmoq
lure (n) | something that attracts | xo‘rak, aldagich
silhouette (n) | a dark outline | siluet
dusky (adj) | not very bright | g‘ira-shira
`
};
