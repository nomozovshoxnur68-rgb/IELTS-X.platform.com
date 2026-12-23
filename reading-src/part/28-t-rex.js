/* T-rex: Hunter or Scavenger — Reading Passage 1, Questions 1–13 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 't-rex-hunter-or-scavenger',
  title: 'T-rex: Hunter or Scavenger',
  passageLabel: 'Passage 1',
  cardTypes: ['True False Not Given', 'Summary Completion'],
  images: ['/assets/img/reading-part/t-rex.jpg'],
  passage: `
Jack Horner is an unlikely academic: his dyslexia is so bad that he has trouble reading a book. But he can read the imprint of life in sandstone or muddy shale across a distance of 100 million years, and it is this gift that has made him curator of palaeontology at Montana State University's Museum of the Rockies, the leader of a multi-million dollar scientific project to expose a complete slice of life 68 million years ago, and a consultant to Steven Spielberg and other Hollywood figures. His father had a sand and gravel quarry in Montana, and the young Horner was a collector of stones and bones, complete with notes about when and where he found them. "My father had owned a ranch when he was younger, in Montana," he says. "He was enough of a geologist, being a sand and gravel man, to have a pretty good notion that they were dinosaur bones. So when I was eight years old he took me back to the area that had been his ranch, to where he had seen these big old bones. I picked up one. I am pretty sure it was the upper arm bone of a duckbilled dinosaur: it probably wasn't a duckbilled dinosaur but closely related to that. I catalogued it, and took good care of it, and then later when I was in high school, excavated my first dinosaur skeleton. It obviously started earlier than eight and I literally have been driven ever since. I feel like I was born this way."

Horner spent seven years at university, but never graduated. "I have a learning disability, I would call it a learning difference – dyslexia, they call it – and I just had a terrible time with English and foreign languages and things like that. For a degree in geology or biology they required two years of a foreign language. There was no way in the world I could do that. In fact, I didn't really pass English. So I couldn't get a degree, I just wasn't capable of it. But I took all of the courses required and I wrote a thesis and I did all sorts of things. So I have the education, I just don't have the piece of paper," he says.

"We definitely know we are working on a very broad coastal plain with the streams and rivers bordered by conifers and hardwood plants, and the areas in between these rivers were probably fern-covered. There were no grasses at all: just ferns and bushes – an unusual landscape, kind of taking the south-eastern United States – Georgia, Florida – and mixing it with the moors of England and flattening it out," he says. "Triceratops is very common: they are the cows of the Cretaceous, they are everywhere. Duckbilled dinosaurs are relatively common but not as common as triceratops and T-rex, for a meat-eating dinosaur, is very common. What we would consider the predator-prey ratio seems really off the scale. What is interesting is the little dromaeosaurs, the ones we know for sure were good predators, haven't been found."

That is why he sees T-rex not as the lion of the Cretaceous savannah but its vulture. "Look at the wildebeest that migrate in the Serengeti of Africa, a million individuals lose about 200,000 individuals in that annual migration. There is a tremendous carrion base there. And so you have hyenas, you have tremendous numbers of vultures that are scavenging, you don't have all that many animals that are good predators. If T-rex was a top predator, especially considering how big it is, you'd expect it to be extremely rare, much rarer than the little dromaeosaurs, and yet they are everywhere, they are a dime a dozen," he says. A 12-tonne T-rex is a lot of vulture, but he doesn't see the monster as clumsy. He insisted on his theory and findings, and dedicated himself to further research on it; of course, he would like to re-evaluate it if additional evidence is found or explanations are raised by others in the future.

He examined the leg bones of the T-rex, and compared the length of the thigh bone (upper leg) to the shin bone (lower leg). He found that the thigh bone was equal in length or slightly longer than the shin bone, and much thicker and heavier, which proves that the animal was built to be a slow walker rather than fast running. On the other hand, the fossils of fast hunting dinosaurs always showed that the shin bone was longer than the thigh bone. This same truth can be observed in many animals of today which are designed to run fast: the ostrich, cheetah, etc.

He also studied the fossil teeth of the T-rex, and compared them with the teeth of the Velociraptor, and put the nail in the coffin of the "hunter T-rex theory". The Velociraptor's teeth were like steak knives: sharp, razor-edged, and capable of tearing through flesh with ease. The T-rex's teeth were huge, sharp at their tip, but blunt, propelled by enormous jaw muscles, which enabled them to only crush bones.

With the evidence presented in his documentary, Horner was able to prove that the idea of the T-rex as being a hunting and ruthless killing machine is probably just a myth. In light of the scientific clues he was able to unearth, the T-rex was a slow, sluggish animal which had poor vision, an extraordinary sense of smell, that often reached its "prey" after the real hunters were done feeding, and sometimes it had to scare the hunters away from a corpse. In order to do that, the T-rex had to have been ugly, nasty-looking, and stinky. This is actually true of nearly all scavenger animals. They are usually vile and nasty looking.
`,
  groups: [
    { type: 'tfng',
      group: 'Do the following statements agree with the information given in Reading Passage 1? In boxes 1–7 on your answer sheet, write',
      items: [
        { q: 'Jack Horner knew exactly that the bone picked up in his father\'s ranch belonged to a certain dinosaur when he was at the age of 8.', a: 'TRUE',
          ev: 'I am pretty sure it was the upper arm bone of a duckbilled dinosaur',
          en: 'At the age of eight he picked up a bone and says "I am pretty sure it was the upper arm bone of a duckbilled dinosaur"; he "catalogued it", so he knew which kind of dinosaur it came from.' },
        { q: 'Jack Horner achieved a distinctive degree in university when he graduated.', a: 'FALSE',
          ev: 'Horner spent seven years at university, but never graduated',
          en: '"Horner spent seven years at university, but never graduated" – "I just don\'t have the piece of paper."' },
        { q: 'Jack Horner believes that the number of prey should be more than that of predators.', a: 'TRUE',
          ev: 'What we would consider the predator-prey ratio seems really off the scale',
          en: 'He says the "predator-prey ratio seems really off the scale" because T-rex is so common: a top predator should be "extremely rare", so prey should be far more numerous than predators.' },
        { q: 'T-rex\'s number is equivalent to the number of vulture in the Serengeti.', a: 'NOT GIVEN',
          en: 'Vultures in the Serengeti are only an example of a scavenger ("tremendous numbers of vultures"); the passage never compares the number of T-rex with the number of vultures.' },
        { q: 'The hypothesis that T-rex is the top predator conflicts with the fact of predator-prey ratio which Jack found.', a: 'TRUE',
          ev: "If T-rex was a top predator, especially considering how big it is, you'd expect it to be extremely rare",
          en: '"If T-rex was a top predator ... you\'d expect it to be extremely rare ... and yet they are everywhere" – the ratio he found does not fit the top-predator idea.' },
        { q: 'Jack Horner refused to accept any other viewpoints about T-rex\'s theory.', a: 'FALSE',
          ev: 'he would like to re-evaluate it if additional evidence is found or explanations are raised by others in the future',
          en: 'He is open to other views: "he would like to re-evaluate it if additional evidence is found or explanations are raised by others".' },
        { q: 'Jack Horner is the first man that discovered T-rex\'s bones in the world.', a: 'NOT GIVEN',
          en: 'The passage says he "excavated my first dinosaur skeleton" in high school, but nothing about who first discovered T-rex bones.' }
      ] },
    { type: 'completion', title: 'Horner\'s evidence',
      group: 'Complete the summary below. Choose NO MORE THAN TWO WORDS from the passage for each answer. Write your answers in boxes 8–13 on your answer sheet.',
      items: [
        { q: 'Jack Horner found that T-rex\'s ____ is shorter than the thigh bone,', a: 'shin bone|shinbone|shin',
          ev: 'the thigh bone was equal in length or slightly longer than the shin bone',
          en: '"The thigh bone was equal in length or slightly longer than the shin bone", so the shin bone is shorter.' },
        { q: 'which demonstrates that it was actually a ____,', a: 'slow walker',
          ev: 'built to be a slow walker rather than fast running',
          en: 'The leg bones prove "that the animal was built to be a slow walker rather than fast running".' },
        { q: 'unlike other swift animals such as ostrich or ____', a: 'cheetah|cheetahs',
          ev: 'the ostrich, cheetah',
          en: 'Animals "designed to run fast" are "the ostrich, cheetah, etc."' },
        { q: 'that was built to ____.', a: 'run fast',
          ev: 'many animals of today which are designed to run fast',
          en: 'Ostriches and cheetahs are "designed to run fast": their shin bone is longer than the thigh bone.' },
        { q: 'Another explanation that supports his idea is that T-rex\'s teeth were rather ____,', a: 'blunt',
          ev: 'sharp at their tip, but blunt',
          en: 'The T-rex\'s teeth were "huge, sharp at their tip, but blunt".' },
        { q: 'which only allowed T-rex to ____ hard bones instead of tearing flesh like Velociraptor.', a: 'crush',
          ev: 'which enabled them to only crush bones',
          en: 'The blunt teeth and jaw muscles "enabled them to only crush bones", while Velociraptor\'s teeth were for "tearing through flesh".' }
      ] }
  ]
};
