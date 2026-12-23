'use strict';
/* Pluto Seen Up Close for the First Time — Reading Passage 1, Questions 1–13. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'pluto-seen-up-close',
  title: 'Pluto Seen Up Close for the First Time',
  passageLabel: 'Passage 1',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  images: ['/assets/img/reading-part/pluto-seen-up-close.jpg'],
  subtitle: 'NASA’s New Horizons flyby takes pictures of Pluto and its moons',
  text: `
NASA has released images taken when a space probe, a small rocket equipped with a camera, passed closely by Pluto, a planet in the outer reaches of the solar system. Pluto is often referred to as a ‘dwarf planet’ because of its small size. Until this mission, it had never been seen so close-up and with such precision, and little was known about it. The space probe, New Horizons, passed within 8,000 miles of the frozen world.

The images include a high-resolution view of a small area near Pluto’s equator, in which mountains made of water ice rise 11,000 feet above what appears to be a young, active surface. Charon, Pluto’s largest moon, has also emerged in surprising detail. And then there’s the first image of Hydra, one of the system’s four small moons. Already, these images are challenging views about how small, icy worlds work. ‘I think the whole system is amazing,’ said New Horizons principal investigator Alan Stern. ‘This system is something wonderful.’

As data taken in deep space was sent back to Earth, which took a total of 16 months, the team began to dig through this. The first observations included information about both Pluto’s atmosphere and what the planet is made of, as well as the system’s four small moons.

## A New World

Initial data showed that Pluto is a spotty world that doesn’t resemble anything else in the solar system – even if its reddish hue does somewhat suggest Mars. New Horizons also found that Pluto is bigger than we thought.

Pluto’s surface, little understood for 85 years, is unique. The world is covered in dramatically different terrains, some smooth, some with large craters, deep depressions in the ground. The new Pluto images reveal a portion of the planet with large mountains looming over a surface that looks relatively young – so young, in fact, that it suggests the planet is still geologically active.

‘We have not yet found a single impact crater on this image,’ said team member John Spencer. ‘Pluto has been bombarded by other objects in the Kuiper Belt. Craters happen. We think it has to be probably less than 100 million years old... it might be active right now.’

Pluto also varies in brightness. Near the planet’s equator is an extremely bright, heart-shaped region the team is now informally calling Tombaugh Region, after the man who discovered Pluto in 1930.

‘We could see the heart very far from Pluto,’ Stern said. ‘You could see that shining like a beacon, and because it’s the brightest and most prominent feature on the planet, that’s why we want to call it Tombaugh Region.’ The heart’s halves appear to be made from different ingredients, with one side being very smooth and the other more mountainous. Studying its boundaries should provide more information about what’s going on, and whether the smoother terrains are elevated or sunken. Around the heart on either side are spots that are about as dark as anything can get. Images from the New Horizons probe have not given good clues as to the make-up of the surrounding area.

## Pluto’s Many Moons

Charon, Pluto’s largest moon, is just over half the size of the planet it orbits. This is large enough that some would consider it another dwarf planet, in a two-planet, or binary, system orbiting each other. They spin around a point in the space between them, continuously floating opposite each other. Charon looks dramatically different from Pluto. While scientists expected Charon to be intriguing, they weren’t prepared for the image that came back.

‘It’s a small world with deep canyons, cliffs, and dark regions that are still slightly mysterious to us,’ said deputy project scientist Cathy Olkin. ‘There is so much interesting science going on in this image alone.’

Charon has a mysterious dark pole that could be made of materials that escaped from Pluto. Team members are informally referring to that area as Mordor.

The moon is also cracked – and some of those cracks are enormous, as much as five or six miles deep. What’s more, Charon’s surface is not ancient and completely cratered, as scientists had anticipated. Instead, it contains few craters, suggesting that it might also be an active world.

Scientists think Charon formed from a giant collision with Pluto while it was itself forming, and that debris from this eventually created the pair’s four smaller moons, called Nix, Hydra, Kerberos, and Styx.

Hydra has now been seen for the first time, though the photos are dim and blurry. But team members figured out that the moon is 27 miles long. ‘The surface of Hydra is surprisingly large,’ says project scientist Hal Weaver. ‘That can only mean that Hydra’s surface is probably composed primarily of water ice.’

Altogether, the Pluto system is like a tiny, complex planetary system, and scientists hope that by unlocking Pluto’s secrets, they’ll learn more about how planetary systems form and evolve.

* NASA – National Aeronautics and Space Administration: an agency of the United States Federal Government responsible for the civilian space program, aeronautics and aerospace research

* Kuiper Belt: a ring-shaped area of the solar system, beyond Neptune
`,
  groups: [
    { type: 'tfng', instruction: 'Do the following statements agree with the information given in the text?', p: 1, items: [
      { q: 'The New Horizons project has provided the clearest pictures of Pluto ever seen.', a: 'TRUE', ev: 'it had never been seen so close-up and with such precision', en: '“Never … so close-up” = the clearest ever.', uz: 'Pluton hech qachon bunchalik yaqin va aniq ko‘rinmagan.' },
      { q: 'Most of Pluto’s mountains are near its equator.', a: 'NOT GIVEN', ev: 'a high-resolution view of a small area near Pluto’s equator, in which mountains made of water ice rise 11,000 feet', en: 'Some mountains are there, but nothing is said about most of them.', uz: 'Ekvator yaqinida tog‘lar bor, lekin “ko‘pi” o‘sha yerda deyilmagan.' },
      { q: 'Early information from space shows that Pluto looks much like other planets.', a: 'FALSE', ev: 'Pluto is a spotty world that doesn’t resemble anything else in the solar system', en: 'It is unlike anything else.', uz: 'Pluton Quyosh tizimidagi hech narsaga o‘xshamaydi.' },
      { q: 'Every region of Pluto’s exterior looks similar.', a: 'FALSE', ev: 'The world is covered in dramatically different terrains', en: '“Dramatically different” is the opposite of similar.', uz: 'Yuzasi turli joyda butunlay har xil.' },
      { q: 'The Kuiper Belt will be studied for a future project near Pluto.', a: 'NOT GIVEN', ev: 'Pluto has been bombarded by other objects in the Kuiper Belt', en: 'Future projects are not mentioned.', uz: 'Kelajakdagi loyiha haqida aytilmagan.' },
      { q: 'The Tombaugh region was easily visible.', a: 'TRUE', ev: 'You could see that shining like a beacon', en: 'It could be seen “very far from Pluto”.', uz: 'Bu hudud mayoqdek yorqin ko‘ringan.' },
      { q: 'The dark areas around the heart-shaped region are poorly understood.', a: 'TRUE', ev: 'have not given good clues as to the make-up of the surrounding area', en: 'No good clues = poorly understood.', uz: 'Atrofdagi qorong‘i joylar nimadan iboratligi noma’lum.' }
    ] },
    { type: 'notes', instruction: 'Complete the notes below. Write NO MORE THAN TWO WORDS from the text for each answer.', title: 'Pluto’s Moons', lines: ['## Charon', '- because of its size, it is sometimes called a dwarf planet', '- matter from Pluto could have formed Charon’s {{}}', '- its {{}} does not appear to be very old', '- the lack of craters indicates it could still be {{}}', '- may have been created by a large {{}} with Pluto', '## Hydra', '- more details are now known, despite the lack of clarity of the photos', '- its exterior is most likely made of {{}}, because of its size', '## Pluto and its moons', '- can be compared to a small {{}}'], p: 1, items: [
      { a: 'dark pole', ev: 'Charon has a mysterious dark pole that could be made of materials that escaped from Pluto', en: '“Materials” = matter.', uz: 'Xaronning qorong‘i qutbi Plutondan chiqqan moddadan bo‘lishi mumkin.' },
      { a: 'surface', ev: 'Charon’s surface is not ancient and completely cratered', en: '“Not ancient” = not very old.', uz: 'Xaron yuzasi unchalik qadimiy emas.' },
      { a: 'active', ev: 'it contains few craters, suggesting that it might also be an active world', en: 'Few craters = lack of craters.', uz: 'Kraterlar kamligi u hali faol ekanini ko‘rsatadi.' },
      { a: 'collision', ev: 'Charon formed from a giant collision with Pluto', en: '“Giant” = large.', uz: 'Xaron Pluton bilan ulkan to‘qnashuvdan paydo bo‘lgan.' },
      { a: 'water ice', ev: 'Hydra’s surface is probably composed primarily of water ice', en: '“Probably” = most likely.', uz: 'Gidra yuzasi asosan suv muzidan iborat.' },
      { a: 'planetary system', ev: 'the Pluto system is like a tiny, complex planetary system', en: '“Tiny” = small.', uz: 'Pluton tizimi kichik sayyoralar tizimiga o‘xshaydi.' }
    ] }
  ],
  /* word (part of speech) | definition | o‘zbekcha   – the example sentence is found in the passage */
  vocab: `
probe (n) | a spacecraft without people that collects information | zond
dwarf (adj) | much smaller than usual | mitti
resemble (v) | to look like | o‘xshamoq
hue (n) | a colour or shade | tus, rang
terrain {terrains} (n) | an area of land | yer yuzasi, relyef
crater (n) | a large hole made by an impact | krater
loom {looming} (v) | to appear large above something | baland ko‘rinib turmoq
bombard {bombarded} (v) | to hit again and again | ketma-ket urmoq
beacon (n) | a bright guiding light | mayoq
prominent (adj) | easily seen | ko‘zga tashlanadigan
elevated (adj) | higher than the area around | ko‘tarilgan
debris (n) | pieces left after something is destroyed | parchalar, qoldiqlar
evolve (v) | to develop gradually | rivojlanmoq
`
};
