'use strict';
/* Tikopia — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'tikopia',
  title: 'Tikopia',
  subtitle: 'The art of traditional tattooing',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Diagram Labelling', 'Table Completion'],
  text: `
Tikopia is one of the smallest and most remote islands in the South Pacific – a region where neither characteristic is unusual. Just three kilometres long and supporting a 1,200-strong Polynesian population, there is no harbour or airport, no telephones, shops or hotels. Although originally uninhabited, Tikopia has a long human history, which is still being unraveled. Fragments of pottery unearthed by archaeologists indicate that the first visitors were Polynesian explorers who arrived around 2,000 years ago, but that no permanent settlement was made until the ancestors of the present Tikopians reached the island around the 7th century AD.

Because of its tiny size and extreme isolation, Tikopia has had very little contact with the outside world – and for these exact same reasons, anthropologists have long considered it their most desired destination in the South Pacific. Here and here alone, it is possible to study a traditional Polynesian culture which has changed little for hundreds of years. The most influential of the many scientists who have worked on Tikopia was Professor Raymond Firth, whose pioneering methodology involved living among the Islanders, perhaps for years at a time, adopting their lifestyle and learning their language so as to observe their culture as an ‘insider’. The resulting data were infinitely more detailed than any previously gathered, and were based exclusively on Tikopia, although Firth was the first to admit his lengthy sojourns on the island resulted partly from the difficulties of organising a ship to pick him up from such a remote place.

One aspect of Tikopian life which Firth studied was the art of tattooing, a cultural institution in all Polynesian societies. Tattoos were thought to beautify the body and contribute to social cohesion. In the Tikopian language they are called te tau and a similar term is used throughout the thousands of Pacific Islands, whose languages are closely related. When European sailors first arrived in the Pacific, they adopted these skin decorations themselves, though they misheard the local name and called them tattoos. The sailors then carried the art of tattooing across the oceans and today, in some parts of the world, young people consider tattoos the height of fashion.

Modern tattoos in places like America and Europe are made with machines and ink but on Tikopia all the equipment used must be made from naturally occurring resources. Essentially, two items are required. Pigment is the dye used to stain the skin a black colour, and it is made of the sap from inside the vola tree, a liquid which hardens once it is exposed to the air to form balls. These are subsequently heated on a fire laid in a shallow hole. The fire consists of only smouldering embers because the sap is placed in a coconut shell, which will be destroyed if the fire is too hot. As the sap burns it gives off soot, which settles on a stone above the fire. Once the soot is scraped off and mixed with sea water it is ready for use. The other item is a ‘chisel’, used to push the pigment into the skin. The blade is fabricated from the wing bone of a seabird – the kotoko is preferred, as those of the frigate bird are too fragile and tend to break off. This is attached to a long, thin handle, which must be sufficiently heavy to give the tool momentum, so the heartwood of a bush called te ora is chosen to meet this requirement. The two are bound together using fau tree bark torn into strips.

Most adult Tikopians wear tattoos and there are strict rules laid down by custom dictating the designs that may appear on various parts of the body. Some men’s tattoos reflect the islander’s spiritual links with the vast ocean that dominates their lives, while women’s tattoos are considered more decorative. Men’s facial tattoos are worn by all age groups and consist of small fish shapes. From one to seven may be placed vertically, head downwards, on the forehead, while at the corner of the eye there is usually a single horizontal fish always facing inwards so it appears to be swimming towards the centre-line of the face. Women rarely wear fish shapes on their faces because fishing is a man’s job on the island. Usually, they have bare foreheads and wear the image of a bird at the corner of the eye. But the most common women’s tattoo, just worn by mothers, commences on the chin, below the bottom lip, and extends up the jaw bone as far as the earlobe.

The large pattern which covers the chests of men on Tikopia is the most spiritually significant of all the island’s tattoo designs, for within lie the body’s vital organs, the heart, and lungs, so the exterior surface is covered with the most time-consuming and precious tattoos. Only older men will be marked with a full chest tattoo. The most common shapes are triangles, which are arranged on a grid of vertical and horizontal lines. Almost as common are the back tattoos worn by middle-aged men. The entire back is covered by vertical lines beginning just below the shoulder blades and terminating at the waistline. The verticals are decorated with short cross lines at intervals of about 100 mm and symbolize te rou mei – sticks of great length – which Tikopian men use to pick the fruit out of the huge breadfruit trees, which, together with fish, form the staples of the Islanders’ diet.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Anthropologists like working on Tikopia because it is small and difficult to get to.', a: 'TRUE', ev: ['Because of its tiny size and extreme isolation', 'anthropologists have long considered it their most desired destination in the South Pacific'], en: 'TRUE. Paragraph 2: “Because of its tiny size and extreme isolation” … “anthropologists have long considered it their most desired destination in the South Pacific”. “For these exact same reasons” links the two facts.', uz: 'TRUE. 2-xatbosh: Kichik va chekka ekani olimlarni o‘ziga tortadi.' },
        { q: 'Raymond Firth was the first scientist to work on Tikopia.', a: 'NOT GIVEN', ev: 'The most influential of the many scientists who have worked on Tikopia was Professor Raymond Firth', en: 'NOT GIVEN. Paragraph 2: “The most influential of the many scientists who have worked on Tikopia was Professor Raymond Firth”. “Most influential” does not mean first.', uz: 'NOT GIVEN. 2-xatbosh: U eng ta’sirli bo‘lgan, birinchi ekani aytilmagan.' },
        { q: 'Raymond Firth’s work included data from other Polynesian islands as well as Tikopia.', a: 'FALSE', ev: 'were based exclusively on Tikopia', en: 'FALSE. Paragraph 2: “were based exclusively on Tikopia”. “Exclusively” = no other islands.', uz: 'FALSE. 2-xatbosh: Ma’lumotlar faqat Tikopiyadan olingan.' },
        { q: 'The English word tattoo has its origins in Polynesian languages.', a: 'TRUE', ev: 'though they misheard the local name and called them tattoos', en: 'TRUE. Paragraph 3: “though they misheard the local name and called them tattoos”. The Polynesian word is te tau.', uz: 'TRUE. 3-xatbosh: “Tattoo” so‘zi Polineziya tilidan kelgan.' }
      ] },
    { type: 'diagram', p: 1, title: 'Pigment production and the chisel', limit: 2, instruction: 'Label the diagrams below. Choose NO MORE THAN TWO WORDS from the passage for each answer.', diagram: { img: '/assets/img/reading-part/tikopia-pigment-diagram.svg', alt: 'Drawing of pigment production over a fire and of a tattooing chisel', iw: 900, ih: 760, pad: [0, 0, 0, 0], labels: [{ x: 2, y: 6, w: 24, t: '____ is collected from here', line: [26, 12, 46, 20] }, { x: 2, y: 28, w: 24, t: 'hard ____ of sap', line: [26, 32, 47, 34] }, { x: 74, y: 26, w: 24, t: 'bowl made from a ____', line: [74, 34, 57, 38] }, { x: 74, y: 66, w: 24, t: 'blade made from kotoko’s ____', line: [74, 72, 63, 75] }, { x: 2, y: 82, w: 24, t: 'made from the ____ of a small tree', line: [26, 88, 42, 88] }] },
      items: [
        { q: '____ is collected from here', a: 'soot', ev: 'it gives off soot, which settles on a stone above the fire', en: 'soot. Paragraph 4: “it gives off soot, which settles on a stone above the fire”. The soot is then “scraped off”.', uz: 'soot. 4-xatbosh: Olov ustidagi toshga qurum (soot) o‘tiradi.' },
        { q: 'hard ____ of sap', a: 'balls', ev: 'a liquid which hardens once it is exposed to the air to form balls', en: 'balls. Paragraph 4: “a liquid which hardens once it is exposed to the air to form balls”. “Hardens” = hard.', uz: 'balls. 4-xatbosh: Shira qotib, sharchalar (balls) hosil qiladi.' },
        { q: 'bowl made from a ____', a: 'coconut shell', ev: 'the sap is placed in a coconut shell', en: 'coconut shell. Paragraph 4: “the sap is placed in a coconut shell”. The shell is the bowl.', uz: 'coconut shell. 4-xatbosh: Shira kokos po‘chog‘iga (coconut shell) solinadi.' },
        { q: 'blade made from kotoko’s ____', a: 'bone|wing bone', ev: 'The blade is fabricated from the wing bone of a seabird – the kotoko is preferred', en: 'bone. Paragraph 4: “The blade is fabricated from the wing bone of a seabird – the kotoko is preferred”. “Fabricated” = made.', uz: 'bone. 4-xatbosh: Tig‘ dengiz qushi suyagidan (bone) yasaladi.' },
        { q: 'made from the ____ of a small tree', a: 'heartwood', ev: 'the heartwood of a bush called te ora is chosen to meet this requirement', en: 'heartwood. Paragraph 4: “the heartwood of a bush called te ora is chosen to meet this requirement”. It is used for the handle; a bush = a small tree.', uz: 'heartwood. 4-xatbosh: Dasta buta o‘zagidan (heartwood) qilinadi.' }
      ] },
    { type: 'table', p: 1, title: 'Tattoos on the face', limit: 2, headers: ['Location of tattoo', 'Design of tattoo', 'Ages/Types of adults who wear it', 'Meaning of tattoo'], rows: [['men’s {{}}', 'small fish shapes', 'all ages', 'showing that fishing is their job'], ['at the corner of the men’s eye', 'a {{}} facing inwards', 'all ages', 'showing that fishing is their job'], ['at the corner of the woman’s eye', 'image of a {{}}', 'all ages', 'decorative'], ['woman’s face', 'starts from the chin and extends to the earlobe', 'only by {{}}', 'decorative']], instruction: 'Complete the table below. Choose NO MORE THAN TWO WORDS from the passage for each answer.',
      items: [
        { a: 'forehead', ev: 'From one to seven may be placed vertically, head downwards, on the forehead', en: 'forehead. Paragraph 5: “From one to seven may be placed vertically, head downwards, on the forehead”. “They” are small fish shapes.', uz: 'forehead. 5-xatbosh: Kichik baliqlar peshonada (forehead) bo‘ladi.' },
        { a: 'horizontal fish|single fish|fish', ev: 'at the corner of the eye there is usually a single horizontal fish always facing inwards', en: 'horizontal fish. Paragraph 5: “at the corner of the eye there is usually a single horizontal fish always facing inwards”. “Facing inwards” is the same phrase.', uz: 'horizontal fish. 5-xatbosh: Ko‘z chetida gorizontal baliq (horizontal fish) tasviri.' },
        { a: 'bird', ev: 'wear the image of a bird at the corner of the eye', en: 'bird. Paragraph 5: “wear the image of a bird at the corner of the eye”. The sentence is about women.', uz: 'bird. 5-xatbosh: Ayollar ko‘zi chetida qush (bird) tasviri.' },
        { a: 'mothers', ev: 'the most common women’s tattoo, just worn by mothers, commences on the chin', en: 'mothers. Paragraph 5: “the most common women’s tattoo, just worn by mothers, commences on the chin”. “Just” = only; “commences” = starts.', uz: 'mothers. 5-xatbosh: Bu tatuirovkani faqat onalar (mothers) qiladi.' }
      ] }
  ],
  vocab: `
remote (adj) | far away from other places | chekka
uninhabited (adj) | with no people living there | odam yashamaydigan
unravel {unraveled} (v) | to explain something difficult | oydinlashtirmoq
fragment {Fragments} (n) | a small broken piece | parcha
unearth {unearthed} (v) | to find by digging | qazib topmoq
pioneering (adj) | done for the first time | ilk, yetakchi
infinitely (adv) | very much | cheksiz darajada
sojourn {sojourns} (n) | a short stay in a place | vaqtincha turish
cohesion (n) | the state of being united | birdamlik
smouldering (adj) | burning slowly without flame | tutab yonayotgan
ember {embers} (n) | a piece of hot coal in a dying fire | cho‘g‘
fabricate {fabricated} (v) | to make | yasamoq
fragile (adj) | easily broken | mo‘rt
momentum (n) | the force of a moving object | harakat kuchi
commence {commences} (v) | to begin | boshlanmoq
staple {staples} (n) | a main food | asosiy oziq-ovqat
`
};
