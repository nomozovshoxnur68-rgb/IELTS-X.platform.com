'use strict';
/* Removing Unwanted Noise — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'removing-unwanted-noise',
  title: 'Removing Unwanted Noise',
  subtitle: 'A new approach to helping people with hearing difficulties',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['Matching Headings', 'Summary Completion', 'Multiple Choice'],
  lettered: true,
  text: `
A A noisy restaurant, a busy road, or a windy day are all situations that can be intensely frustrating for the hearing impaired when trying to understand what other people are saying. Some 10 million people in the UK suffer from hearing difficulties and, helpful as hearing aids are, those who wear them often complain that background noise continues to interfere with their understanding. But what if hearing aid wearers could choose to filter out all the troublesome sounds and focus just on the voices they want to hear?

Engineer Dr Richard Turner believes that this is fast becoming a possibility. He is developing a system that identifies the distracting noise and 'rubs it out'. 'The poor performance in noise of current hearing devices is a major reason why six million people in the UK who would benefit from hearing aids do not use them,' he said. Moreover, as the population ages, a greater number of people will be hindered by the inability to hear clearly. In addition, hearing-impaired patients who have been fitted with cochlear implants - devices implanted to help those whose auditory hair cells have died - suffer from similar limitations.

B The solution lies in the statistics of sound, as Turner explained: 'Many interfering noises are immediately recognisable. Raindrops patter on a surface, a fire crackles, talkers babble at a party and the wind howls. But what makes these different noises sound the way they do? No two rain sounds are identical because the precise arrangement of falling water droplets is never repeated. Nonetheless, there must be statistical similarities in the sounds of these raindrops compared with, say, the crackle of a fire.' He believes that for this reason, the brain may be able to group similar types of sounds together based on their specific characteristics.

Turner and his colleagues have analysed this process mathematically and then developed algorithms that mimic what the brain is doing. The mathematical system that they have developed is capable of being 'trained' - a process that uses new methods from the field of machine learning - so that it can recognise new sounds. 'Rather surprisingly, it seems that a relatively small set of statistics is sufficient to describe a large number of sounds' he says. Crucially, the system that Turner and his team have come up with is capable of telling the difference between speech and other types of sound.

C 'What we can now do is to erase background noise and pass these cleaned-up sounds to a listener to improve their perception in difficult surroundings,' said Turner. The idea is that future devices will have several different modes in which they can operate. These might include a mode for travelling in a car or on a train, a mode for places like a noisy party or a busy restaurant, a mode that can be used outdoors in windy weather, and so on. The device might intelligently select an appropriate mode based on the characteristics of the incoming sound.

D 'In a sense we are developing the technology to underpin intelligent hearing devices,' said Turner. An additional possibility would be for users to override the selection made by the device and select a processing mode based upon what sorts of noise they wish to erase. They could even guide the processing on their device using an interface on a mobile phone through wireless communication. Turner anticipates that his team will need two more years of simulating the effect of modifications that clean up sound before they start to work with device specialists. 'If these preliminary tests go well, then we'll be looking to work with hearing device companies to try to adapt their processing in order to incorporate these machine learning techniques.'

E Tinnitus sufferers, who are plagued by a constant ringing in their ears, could also benefit from the technology. At present, people with tinnitus sometimes use environmental sound generators as a distraction from the ringing in their ears. But such generators offer only a limited selection of sounds - a gently flowing stream, waves lapping on the seashore, or leaves rustling. With the new technology, individual patients could select the best sound to distract them from their tinnitus.

F The technology not only holds promise for helping the hearing impaired, but it also has the potential to improve phone calls - anyone who has ever tried to hold a conversation with someone phoning from a crowded room will recognise the possible benefits of such a facility. Systems that can deal with unwanted audio content would also be welcomed by the increasing numbers of people using video-sharing websites. For example, a video containing a conversation that takes place by a busy roadside on a windy day could be made more intelligible by isolating the speech from the noises - users could even be offered the chance to de-noise their video during the upload process.
`,
  groups: [
    { type: 'headings', p: 1, headings: ['How hearing loss may be caused by certain types of sounds', 'Uses for Turner’s research in media and communications', 'Creating a model for the classification of sounds', 'Potential developments that still require further research', 'A drawback in the help currently available to those with hearing problems', 'Providing the hearing-impaired with training in new technology', 'A more effective way to take attention away from a hearing problem', 'Analysing the sounds produced in the process of speaking', 'The possibility of a hearing aid that can adjust itself to different environments'],
      items: [
        { para: 'A', a: 'v', ev: 'those who wear them often complain that background noise continues to interfere with their understanding', en: 'v. Paragraph A: “those who wear them often complain that background noise continues to interfere with their understanding”. A complaint shows a drawback.', uz: 'v. A-xatbosh: Hozirgi eshitish apparatlarining kamchiligi – fon shovqini.' },
        { para: 'B', a: 'iii', ev: 'developed algorithms that mimic what the brain is doing', en: 'iii. Paragraph B: “developed algorithms that mimic what the brain is doing”. The brain “group[s] similar types of sounds together”.', uz: 'iii. B-xatbosh: Tovushlarni turlarga ajratadigan model yaratilgan.' },
        { para: 'C', a: 'ix', ev: 'The device might intelligently select an appropriate mode based on the characteristics of the incoming sound', en: 'ix. Paragraph C: “The device might intelligently select an appropriate mode based on the characteristics of the incoming sound”. “Select a mode” = adjust itself.', uz: 'ix. C-xatbosh: Qurilma muhitga qarab o‘zi moslashishi mumkin.' },
        { para: 'D', a: 'iv', ev: 'his team will need two more years of simulating the effect of modifications', en: 'iv. Paragraph D: “his team will need two more years of simulating the effect of modifications”. More work is needed first.', uz: 'iv. D-xatbosh: Yana ikki yil tadqiqot kerak.' },
        { para: 'E', a: 'vii', ev: 'individual patients could select the best sound to distract them from their tinnitus', en: 'vii. Paragraph E: “individual patients could select the best sound to distract them from their tinnitus”. “Distract” = take attention away.', uz: 'vii. E-xatbosh: Bemor quloqdagi shang‘illashdan chalg‘itadigan tovushni o‘zi tanlaydi.' },
        { para: 'F', a: 'ii', ev: ['it also has the potential to improve phone calls', 'video-sharing websites'], en: 'ii. Paragraph F: “it also has the potential to improve phone calls” … “video-sharing websites”. Phones and videos are communications and media.', uz: 'ii. F-xatbosh: Telefon va videolarda qo‘llash imkoniyati.' }
      ] },
    { type: 'summary', p: 1, title: 'Improving the performance of hearing aids', limit: 2, prose: 'At present, many people find their hearing aids do not work well when there is background noise. This also applies to people without hearing aids who have had implants fitted to help with hearing loss. Dr Richard Turner is looking for a solution to this problem. Although sounds are never {{}}, he believes they do share some similarities. He and his colleagues have worked on a mathematical system using {{}} which replicate how we hear sounds. To allow this system to be ‘trained’, they have applied procedures used in machine learning and found that many different sounds can be described using a limited number of {{}}. They have now developed a system that can distinguish {{}} from other sounds.',
      items: [
        { a: 'repeated', ev: 'the precise arrangement of falling water droplets is never repeated', en: 'repeated. Paragraph B: “the precise arrangement of falling water droplets is never repeated”. No two sounds are identical.', uz: 'repeated. B-xatbosh: Tomchilar tartibi hech qachon takrorlanmaydi (repeated).' },
        { a: 'algorithms', ev: 'developed algorithms that mimic what the brain is doing', en: 'algorithms. Paragraph B: “developed algorithms that mimic what the brain is doing”. “Mimic” = replicate.', uz: 'algorithms. B-xatbosh: Algoritmlar (algorithms) miya ishini taqlid qiladi.' },
        { a: 'statistics', ev: 'a relatively small set of statistics is sufficient to describe a large number of sounds', en: 'statistics. Paragraph B: “a relatively small set of statistics is sufficient to describe a large number of sounds”. “Small set” = limited number.', uz: 'statistics. B-xatbosh: Ozgina statistika (statistics) ko‘p tovushni tasvirlashga yetadi.' },
        { a: 'speech', ev: 'is capable of telling the difference between speech and other types of sound', en: 'speech. Paragraph B: “is capable of telling the difference between speech and other types of sound”. “Telling the difference” = distinguish.', uz: 'speech. B-xatbosh: Tizim nutqni (speech) boshqa tovushlardan ajratadi.' }
      ] },
    { type: 'mcq', p: 1,
      items: [
        { q: 'Turner’s team are now planning a new development involving a device which could', opts: ['allow sound to be heard at a greater distance.', 'adapt itself to different kinds of background noise.', 'allow a user to remove all types of sound completely.', 'adapt itself to disorders involving other senses.'], a: 'B', ev: 'future devices will have several different modes in which they can operate', en: 'B. Paragraph C: “future devices will have several different modes in which they can operate”. Modes suit a car, a party or windy weather.', uz: 'B. C-xatbosh: Yangi qurilma turli shovqinga moslashadi.' },
        { q: 'In section E, a stream, waves and leaves are examples of the sounds that tinnitus sufferers', opts: ['can currently use to help their condition.', 'might choose to use if they were available.', 'hear in their ears as a result of their condition.', 'find to be the most natural solutions to their problem.'], a: 'A', ev: 'people with tinnitus sometimes use environmental sound generators as a distraction', en: 'A. Paragraph E: “people with tinnitus sometimes use environmental sound generators as a distraction”. “At present” = currently.', uz: 'A. E-xatbosh: Bemorlar bu tovushlardan hozir ham foydalanadi.' },
        { q: 'The writer refers to ‘a busy roadside on a windy day’ in section F to illustrate that', opts: ['unwanted noise could be erased from video recordings.', 'some environments are difficult for the hearing-impaired.', 'when noises are combined in a video they are difficult to erase.', 'people must cooperate in order to learn how to apply the technology.'], a: 'A', ev: 'could be made more intelligible by isolating the speech from the noises', en: 'A. Paragraph F: “could be made more intelligible by isolating the speech from the noises”. The video could be “de-noised”.', uz: 'A. F-xatbosh: Videodagi keraksiz shovqinni o‘chirish mumkinligiga misol.' }
      ] }
  ],
  vocab: `
impaired (adj) | damaged or weakened | zaiflashgan
interfere (v) | to prevent from working well | xalaqit bermoq
hinder {hindered} (v) | to make difficult | to‘sqinlik qilmoq
auditory (adj) | connected with hearing | eshitishga oid
babble (v) | to talk quickly and unclearly | g‘o‘ng‘illamoq
mimic (v) | to copy | taqlid qilmoq
crucially (adv) | very importantly | eng muhimi
erase (v) | to remove completely | o‘chirmoq
underpin (v) | to support, to be the basis of | asos bo‘lmoq
override (v) | to cancel an automatic choice | bekor qilib o‘zgartirmoq
anticipate {anticipates} (v) | to expect | kutmoq
incorporate (v) | to include as a part | qo‘shmoq
plague {plagued} (v) | to cause continual trouble | azob bermoq
intelligible (adj) | clear enough to understand | tushunarli
`
};
