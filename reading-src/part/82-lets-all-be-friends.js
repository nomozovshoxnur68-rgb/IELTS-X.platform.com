'use strict';
/* Let’s All Be Friends — Reading Passage 3, Questions 27–40. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'lets-all-be-friends',
  title: 'Let’s All Be Friends',
  passageLabel: 'Passage 3',
  cardTypes: ['Summary Completion', 'Yes No Not Given', 'Notes Completion'],
  subtitle: 'New research shows how the people we are in social contact with can influence us for better – and worse. Governments should take heed',
  text: `
From healthcare to climate change, governments today face a range of problems in which they must persuade people to change their behaviour. But maybe instead of relying on their powers of persuasion, governments should consider using the science of social networks as a tool to do this. True, many claims for the power of these are based on the hype surrounding major social networking websites. But the basic idea is simple: people can join together in groups with particular patterns of social links, and these patterns then have important effects on the way they behave.

The shape of these networks has surprising effects. Take an unlikely example: stage musicals. Brian Uzzi is a sociologist at Northwestern University in Chicago. He is also a big fan of musicals. Musicals have been big business for decades, but investors have to guess which shows will be a hit. Bye Bye Birdie, a profitable 1960 production, ran for 607 nights. Bring Back Birdie, its 1981 sequel, closed after just four. Intrigued, Uzzi used network science to find out why.

He investigated 321 American musicals that were launched between 1945 and 1989, paying particular attention to whether the team of director, producers, choreographers and writers had worked together before. After crunching the statistics, he discovered something remarkable. Teams who had never worked together, perhaps unsurprisingly, fared poorly: their ‘weak’ networks meant a lack of creative vision, and lots of failures. And at the other extreme, teams that had worked together successfully also tended to produce flops. Sometimes, lacking outside creative input, the team just rehashed the same ideas that worked the last time; sometimes, lacking newcomers, they ‘developed’ their vision in unwise ways. Either way, lightning rarely struck twice. But, in between, Uzzi found a point of balance. Groups with exactly the right mix of new and old participants reliably produced hits. This variation in the ‘density’ of the ties allowed easy communication and fostered greater creativity; new ideas from the outsiders meshed with the experience of the insiders. It made no difference whether a musical was about cats or roller-skating, or who starred in it – what mattered was the nature of the network binding its team together.

These insights have some fascinating consequences for policymaking – particularly in the area of health. According to network science, teenagers are more likely to adopt unhealthy eating habits if their friends’ friends consume junk food, even if they don’t personally know those individuals. Conversely, they may be encouraged to eat more healthily if their immediate friends do. This opens up opportunities for governments to reduce spending. For example, suppose a health authority has £100 and wants to improve the diets of ten people. If it invests £10 in each individual separately, it might only influence one or two. However, by investing the entire sum in persuading one or two key individuals who are central to a social network, the authority could trigger a cascade effect, influencing the entire group for a fraction of the cost. The same principle could be applied to other areas, such as encouraging physical exercise or quitting smoking.

However, the influence of networks is not always positive. The same mechanisms that can spread healthy behaviours can also amplify harmful ones. Financial panic, political extremism, and the rapid proliferation of unhealthy fads can all be accelerated by tightly-knit social networks. This presents a significant challenge for policymakers: how to harness the power of social connectivity for good while mitigating its potential for harm. Understanding the precise structure of these networks – identifying the key influencers and the strength of the connections between people – is therefore critical. Without this map of human relationships, any intervention risks being inefficient or could even produce unintended negative consequences.
`,
  groups: [
    { type: 'summary', limit: 2, prose: 'Brian Uzzi’s research into Broadway musicals revealed that the success of a production was not determined by its subject matter or cast, but by the {{}} of its creative team. He found that groups composed entirely of newcomers were often unsuccessful due to a lack of {{}}. Conversely, teams that had a history of working together also frequently produced {{}} because they tended to reuse old ideas. The most successful teams had a {{}} of experienced and new members. This balance in network {{}} promoted effective communication and creativity.', p: 3, items: [
      { a: 'nature', ev: 'what mattered was the nature of the network binding its team together', en: '“What mattered” = what determined success.', uz: 'Muhimi – jamoani bog‘lab turgan tarmoqning tabiati.' },
      { a: 'vision|creative vision', ev: 'their ‘weak’ networks meant a lack of creative vision, and lots of failures', en: 'Teams that had never worked together lacked creative vision.', uz: 'Yangi jamoalarda ijodiy qarash yetishmagan.' },
      { a: 'flops', ev: 'teams that had worked together successfully also tended to produce flops', en: 'A flop is a failure.', uz: 'Eski jamoalar ham ko‘pincha muvaffaqiyatsiz asar chiqargan.' },
      { a: 'mix', ev: 'Groups with exactly the right mix of new and old participants reliably produced hits', en: '“Hits” = the most successful.', uz: 'Yangi va tajribali a’zolar aralashmasi eng yaxshi natija bergan.' },
      { a: 'density', ev: 'This variation in the ‘density’ of the ties allowed easy communication and fostered greater creativity', en: '“Fostered” = promoted.', uz: 'Aloqalar zichligi muloqot va ijodga yordam bergan.' }
    ] },
    { type: 'ynng', p: 3, items: [
      { q: 'Governments are currently very effective at using social network science.', a: 'NO', ev: 'governments should consider using the science of social networks as a tool to do this', en: 'They “should consider” it, so they do not use it well now.', uz: 'Hukumatlar buni endi ko‘rib chiqishi kerak, demak hozir samarali ishlatmayapti.' },
      { q: 'Bring Back Birdie was financially successful.', a: 'NO', ev: 'Bring Back Birdie, its 1981 sequel, closed after just four', en: 'It closed after four nights.', uz: 'U atigi to‘rt kechadan keyin yopilgan.' },
      { q: 'Uzzi’s study analysed musicals from the first half of the 20th century.', a: 'NO', ev: 'He investigated 321 American musicals that were launched between 1945 and 1989', en: 'Almost all of this period is in the second half.', uz: 'U 1945–1989-yillardagi myuzikllarni o‘rgangan.' },
      { q: 'The eating habits of a teenager can be affected by someone they have never met.', a: 'YES', ev: 'even if they don’t personally know those individuals', en: 'Friends’ friends can influence them.', uz: 'Do‘stining do‘sti ham ta’sir qilishi mumkin.' },
      { q: 'Investing money in central figures is guaranteed to be more cost-effective.', a: 'NOT GIVEN', ev: 'the authority could trigger a cascade effect, influencing the entire group for a fraction of the cost', en: 'It “could” work; a guarantee is not mentioned.', uz: 'Matnda “mumkin” deyilgan, kafolat haqida gap yo‘q.' }
    ] },
    { type: 'notes', limit: 1, title: 'The Implications of Network Science', lines: ['## Positive use for governments', '- Can be used to improve public health initiatives, e.g. diet and {{}}.', '- Targeting key people in a network can create a {{}} effect, influencing many others.', '## Risks and challenges', '- Networks can also spread {{}} behaviours, like financial panic or extreme views.', '- To use networks effectively, policymakers must understand their {{}}.'], p: 3, items: [
      { a: 'exercise', ev: 'encouraging physical exercise or quitting smoking', en: 'Exercise is another health area.', uz: 'Jismoniy mashqqa undashda ham qo‘llash mumkin.' },
      { a: 'cascade', ev: 'the authority could trigger a cascade effect', en: '“Trigger” = create.', uz: 'Zanjirsimon (cascade) ta’sir yuzaga keladi.' },
      { a: 'harmful', ev: 'The same mechanisms that can spread healthy behaviours can also amplify harmful ones', en: '“Ones” = behaviours.', uz: 'Tarmoq zararli odatlarni ham kuchaytiradi.' },
      { a: 'structure', ev: 'Understanding the precise structure of these networks', en: 'This understanding is “critical” for policymakers.', uz: 'Tarmoq tuzilishini aniq bilish muhim.' }
    ] }
  ],
  /* word (part of speech) | definition | o‘zbekcha   – the example sentence is found in the passage */
  vocab: `
heed (n) | careful attention | e’tibor
persuasion (n) | making somebody agree to do something | ko‘ndirish
hype (n) | too much advertising and talk | shov-shuv
sequel (n) | a film or show that continues an earlier one | davomi
crunch {crunching} (v) | to process a lot of numbers | hisoblab chiqmoq
flop {flops} (n) | a complete failure | muvaffaqiyatsiz asar
rehash {rehashed} (v) | to use old ideas again | eskisini takrorlamoq
foster {fostered} (v) | to encourage development | rivojlantirmoq
mesh {meshed} (v) | to fit together well | uyg‘unlashmoq
conversely (adv) | in the opposite way | aksincha
trigger (v) | to make something start | sabab bo‘lmoq, ishga tushirmoq
amplify (v) | to make stronger | kuchaytirmoq
harness (v) | to control and use | jilovlab foydalanmoq
mitigate {mitigating} (v) | to make less harmful | yumshatmoq
`
};
