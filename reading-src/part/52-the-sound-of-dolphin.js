/* The Sound of Dolphin — Reading Passage 1, Questions 1–13 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'the-sound-of-dolphin',
  title: 'The Sound of Dolphin',
  passageLabel: 'Passage 1',
  cardTypes: ['True False Not Given', 'Multiple Choice', 'Summary Completion'],
  images: ['/assets/img/reading-part/the-sound-of-dolphin.jpg'],
  passage: `
A Each and every dolphin has a different sound just like you and me, a sound that other dolphins recognize as a particular individual. Even a new baby dolphin, (calf), can detect its mother's whistle within the pod soon after birth. Utilizing their blowholes, air sacks and valves, dolphins can emit a very wide variety of sounds. In fact, the frequency levels range 10 times beyond what humans can hear.

B This system is called 'Echolocation', or 'Sonar', just like what a submarine uses to navigate while underwater. Yet the dolphin's sonar is much more advanced than human technology and can pinpoint exact information about its surroundings ranging from size, distance and even the nature of the object.

C Millions of years ago, toothed whales developed echolocation, a sensory faculty that enabled them to survive in often murky and dark aquatic environments. It is a process in which an organism probes its environment by emitting sounds and listening to echoes as the sounds bounce off objects in the environment. With sound traveling better in water than electromagnetic, thermal, chemical, or light signals, it was advantageous for dolphins to evolve echolocation, a capability in which acoustic energy is used, in a sense, to see underwater. Synonymous with the term 'sonar' (sound navigation and ranging) and used interchangeably, dolphin echolocation is considered to be the most advanced sonar capability, unrivaled by any sonar system on Earth, man-made or natural.

D Dolphins identify themselves with signature whistles. However, scientists have found no evidence of a dolphin language. For example, a mother dolphin may whistle to her calf almost continually for several days after giving birth. This acoustic imprinting helps the calf learn to identify its mother. Besides whistles, dolphins produce clicks and sounds that resemble moans, trills, grunts and squeaks. They make these sounds at any time and at considerable depths. Sounds vary in volume, wavelength, frequency and pattern. Dolphins produce sounds ranging from 0.25 to 150kHz. The lower frequency vocalizations (0.25 to 50 kHz) are likely used in social communication. Higher frequency clicks (40 to 150 kHz) are primarily used in echolocation. Dolphins rely heavily on sound production and reception to navigate, communicate, and hunt in dark or murky waters. Under these conditions, sight is of little use. Dolphins can produce clicks and whistles at the same time.

E As with all toothed whales, a dolphin's larynx does not possess vocal cords, but researchers have theorized that at least some sound production originates from the larynx. Early studies suggested that "whistles" were generated in the larynx while 'clicks' were produced in the nasal sac region. Technological advances in bio-acoustic research enable scientists to better explore the nasal region. Studies suggest that a tissue complex in the nasal region is most likely the site of all sound production. Movements of air in the trachea and nasal sacs probably produce sounds.

F The process of echolocation begins when dolphins emit very short sonar pulses called clicks, which are typically less than 50-70 millionth of a second long. The clicks are emitted from the melon of the dolphin in a narrow beam. A special fat in the melon called lipid helps to focus the clicks into a beam. The echoes that are reflected off the object are then received by the lower jaws. They enter through certain parts of the lower jaw and are directed to ear bones by lipid fat channels. The characteristics of the echoes are then transmitted directly to the brain.

G The short echolocation clicks used by dolphins can encode a considerable amount of information on an ensonified object – much more information than is possible from signals of longer duration that are emitted by manned sonar. Underwater sounds can penetrate objects, producing echoes from the portion of the object as well as from other surfaces within the object. This provides dolphins with a way to gain more information than if only a simple reflection occurred at the front of the object.

H Dolphins are extremely mobile creatures and can therefore direct their sonar signals on an object from many different orientations, with slightly different bits of information being returned at each orientation; and since the echolocation clicks are so brief and numerous, the multiple reflections from internal surfaces return to the animal as distinct entities and are used by the dolphin to distinguish between different types of objects. Since they possess extremely good auditory-spatial memory, it seems that they are able to 'remember' all the important information received from the echoes taken from different positions and orientations as they navigate and scan their environment. Dolphins' extremely high mobility and good auditory spatial memory are capabilities that enhance their use of echolocation. With much of the dolphin's large brain (which is slightly larger than the human brain) devoted to acoustic signal processing, we can better understand the evolutionary importance of this extraordinary sensory faculty. Yet no one feature in the process of echolocation is more important than the other. Dolphin sonar must be considered as a complete system, well adapted to the dolphin's overall objective: finding prey, avoiding predators, and avoiding dangerous environments.

I This ideal evolutionary adaptation has contributed to the success of cetacean hunting and feeding and their survival as a species overall. As a result, dolphins are especially good in finding and identifying prey in shallow and noisy coastal waters containing rocks and other objects. By using their sonar ability, dolphins are able to detect and recognize prey that have burrowed up to 1½ feet into sandy ocean or river bottoms – a talent that has stirred the imagination (and envy) of designers of manmade sonar.

J Researchers, documenting the behavior of Atlantic dolphins foraging for buried prey along the banks of Grand Bahama Island, have found that these dolphins, while swimming close to the bottom searching for prey, typically move their heads in a scanning motion, either swinging their snout back and forth or moving their heads in a circular motion as they emit sonar sounds. They have been observed digging as deep as 18 inches into the sand to secure a prey. Such a capability is unparalleled in the annals of human sonar development.
`,
  groups: [
    { type: 'tfng',
      group: 'Do the following statements agree with the information given in Reading Passage 1? In boxes 1–5 on your answer sheet, write',
      items: [
        { q: 'Every single dolphin is labeled by a specific sound.', a: 'TRUE', ev: 'a sound that other dolphins recognize as a particular individual',
          en: 'Paragraph A: "Each and every dolphin has a different sound", which others "recognize as a particular individual".' },
        { q: 'The system a dolphin uses as the detector could give a whole picture of the observed objects.', a: 'NOT GIVEN', ev: 'can pinpoint exact information about its surroundings ranging from size, distance and even the nature of the object',
          en: 'The passage mentions exact information about "size, distance and even the nature of the object", but it does not say whether this makes a whole picture of the object.' },
        { q: 'Echolocation is a specific system evolving only for animals living in a dim environment.', a: 'NOT GIVEN', ev: 'enabled them to survive in often murky and dark aquatic environments',
          en: 'It says that echolocation helped toothed whales in "murky and dark aquatic environments", but not whether only animals in dim places have it.' },
        { q: 'The sounds are made only in the area related to the nose.', a: 'FALSE', ev: 'researchers have theorized that at least some sound production originates from the larynx',
          en: 'Paragraph E: researchers have theorized that "at least some sound production originates from the larynx", so the nasal area is not given as the only place.' },
        { q: 'When producing various forms of sounds, dolphins have asynchronism as one characteristic.', a: 'FALSE', ev: 'Dolphins can produce clicks and whistles at the same time',
          en: 'Asynchronism means "not at the same time". Paragraph D says the opposite: they "can produce clicks and whistles at the same time".' }
      ] },
    { type: 'mcq',
      group: 'Choose the correct letter, A, B, C or D. Write your answers in boxes 6–8 on your answer sheet.',
      items: [
        { q: 'What feature do the sounds emitted by dolphins deep in the water possess?', a: 'C', opts: ['A. diverging', 'B. tri-dimensional', 'C. piercing', 'D. striking'],
          ev: 'Underwater sounds can penetrate objects', en: 'Paragraph G: "Underwater sounds can penetrate objects" – "penetrate" = "piercing".' },
        { q: 'Which makes the difference between dolphins and man when it comes to the treating of vocal messages?', a: 'B', opts: ['A. an acute sense of smell', 'B. a bigger brain', 'C. a flexible positioning system', 'D. a unique organ'],
          ev: "With much of the dolphin's large brain (which is slightly larger than the human brain) devoted to acoustic signal processing", en: 'Paragraph H: the dolphin\'s brain is "slightly larger than the human brain" and much of it is "devoted to acoustic signal processing".' },
        { q: 'Which is the undefeatable characteristic of the sonar system owned by dolphins compared with the one humans have?', a: 'B', opts: ['A. making more accurate analysis', 'B. finding hidden prey', 'C. having the wider range in frequencies', 'D. comprising more components'],
          ev: ['digging as deep as 18 inches into the sand to secure a prey', 'Such a capability is unparalleled in the annals of human sonar development'], en: 'Paragraph J: dolphins find prey buried up to 18 inches in the sand, and "such a capability is unparalleled in the annals of human sonar development".' }
      ] },
    { type: 'completion', title: 'Summary',
      group: 'Complete the following summary of the paragraphs of Reading Passage 1, using NO MORE THAN THREE WORDS from the passage for each answer. Write your answers in boxes 9–13 on your answer sheet.',
      items: [
        { q: 'Whether ____ exists or not has not been confirmed yet.', a: 'a dolphin language|dolphin language', ev: 'scientists have found no evidence of a dolphin language',
          en: 'Paragraph D: "scientists have found no evidence of a dolphin language".' },
        { q: '____ is the bond between the baby dolphin and its mother.', a: 'whistle|signature whistle|signature whistles|whistles|a whistle|the whistle', ev: 'a mother dolphin may whistle to her calf almost continually for several days after giving birth',
          en: 'Paragraph D: the mother whistles to her calf after birth, which "helps the calf learn to identify its mother".' },
        { q: 'What\'s more, ____ which are like different sounds made by humans are also used by dolphins. The sounds are made at a certain level of depth within a specific scope, from a lower frequency aimed at communicating to a higher one to echolocate.', a: 'clicks and sounds', ev: 'dolphins produce clicks and sounds that resemble moans, trills, grunts and squeaks',
          en: 'Paragraph D: "Besides whistles, dolphins produce clicks and sounds that resemble moans, trills, grunts and squeaks" – "resemble" = "are like".' },
        { q: 'Sounds are vital to dolphins living in deep waters while ____ is not that imperative.', a: 'sight', ev: 'Under these conditions, sight is of little use',
          en: 'Paragraph D: in dark or murky water "sight is of little use".' },
        { q: 'Similar to all toothed whales, vocal cords do not exist in ____ , but it produces some sound. The tissue in the nasal area has perhaps much to do with the sound production.', a: "a dolphin's larynx|dolphin's larynx|the dolphin's larynx|larynx|the larynx", ev: "a dolphin's larynx does not possess vocal cords",
          en: 'Paragraph E: "a dolphin\'s larynx does not possess vocal cords".' }
      ] }
  ]
};
