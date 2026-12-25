'use strict';
/* King Croc — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'king-croc',
  title: 'King Croc',
  passageLabel: 'Passage 2',
  plan: 'ultra',
  cardTypes: ['Matching Headings', 'Summary Completion'],
  subtitle: 'Crocodiles have existed for more than 200 million years – and they are obviously not primitive. Karen P finds out the secret of their survival as the king of the reptiles',
  lettered: true,
  text: `
A Crocodiles have gone through difficult times in history and witnessed the disappearance of huge species and the emergence of new ones. Dinosaurs disappeared about 65 million years ago, yet today crocodile populations are growing, and some types are no longer endangered. Thanks to changes in their body shape and their ability to adapt to different climates, they survived when most reptiles of their period became extinct. During their time on Earth, they have endured the impacts of meteor strikes, planetary cooling, extreme shifts in the Earth's tectonic surface, and profound climate changes. They were present for both the rise and the fall of the dinosaurs. This long survival record shows that crocodiles have not only adapted to countless environmental pressures but also outlived creatures that once dominated the Earth. Fossil records indicate their remarkable resilience, demonstrating a pattern of survival where other reptiles failed, proving that crocodiles are among the most successful survivors in evolutionary history.

B The first crocodile-like ancestors appeared about 230 million years ago, already possessing many of the features that make crocodiles such successful stealth hunters: a streamlined body, a long tail, protective armour, and long jaws. They have long heads and tails that help them change direction easily while moving through water. Over millions of years, these characteristics have remained largely unchanged because they work so well in helping crocodiles catch prey and avoid predators. The protective armour shields them from attacks, while their powerful tails and muscular limbs allow swift movement both in water and on land. Even the positioning of their eyes and nostrils on the top of their heads enables them to see and breathe while most of their bodies remain hidden underwater, making them expert ambush predators.

C Crocodiles possess a special heat-regulation system that allows them to maintain their body temperature, enabling them to function effectively in a variety of environmental conditions. This system involves both behavioural and physiological strategies. For instance, they may bask in the sun to warm up after a cool night, or retreat to shaded areas or water to avoid overheating during the hottest part of the day. Unlike mammals, which generate most of their heat internally, crocodiles rely heavily on external sources to regulate their body temperature, yet their adaptations are so effective that they can live in a wide range of climates. These methods ensure they can remain active for hunting or territorial defence without suffering from extreme temperature stress.

D Crocodiles can eat almost anything — plant or animal. If the environment changes or they are forced to move to a new area, they can consume whatever food is available. They can also survive for extremely long periods, up to a year, without eating. This dietary flexibility is one of their greatest survival tools, allowing them to adapt quickly when prey becomes scarce. In times of abundance, they may feast on fish, birds, or small mammals, while in harder times they can survive on carrion or even plant material. Such adaptability ensures they can maintain their strength and health even when their habitat undergoes significant changes, such as seasonal flooding or drought.

E Crocodiles face drought every year. During the summer, they retreat into dry caverns, remain still with their heads lowered, and stop eating. This process is known as aestivation. It is a survival strategy that helps them conserve energy and avoid harsh environmental conditions when water is unavailable. By entering this dormant state, crocodiles can endure periods when food and water sources are severely limited. Similar to hibernation in mammals, aestivation allows them to 'wait out' unfavourable seasons until conditions improve, ensuring their survival through the toughest months of the year.

F Six years ago, Kennett and Christian performed an extensive project examining the aestivation patterns of Australian freshwater crocodiles. One set of these animals inhabits an area that experiences a dry season lasting up to four months each year. Over this interval, the crocodiles withdraw from the creeks, settle in underground refuges, and no loss of body mass was recorded. In contrast, another population living by the Mackline River benefits from uninterrupted access to water. Every summer, the crocodiles from the arid region make their way from the waterways into sheltered caves.

G During aestivation, crocodiles show stable levels of bodily waste, indicating that their metabolism remains steady. Even after enduring this state for months, they exhibit no evidence of dehydration or other harmful health effects. This extended capacity to survive challenging conditions does not affect their growth rate or general physical state. Such durability is a crucial factor in explaining how crocodiles have persisted through millions of years of environmental change.
`,
  groups: [
    { type: 'headings', p: 2, headings: [
        'The effect of water scarcity on crocodile behaviour',
        'What recent crocodile data has revealed',
        'How active crocodiles control body temperature',
        'Crocodile features and their evolution',
        'Looking for suitable prey',
        'The opportunity for a unique project',
        'Internal organs of the crocodile',
        'An aid to underwater movement',
        'Events in the history of the crocodile',
        'Matching food to habitat'
      ],
      items: [
        { para: 'A', a: 'ix', ev: 'Dinosaurs disappeared about 65 million years ago, yet today crocodile populations are growing', en: 'A → ix. Paragraph A lists events in crocodile history: dinosaurs vanishing, meteor strikes and climate change that crocodiles survived.', uz: 'A xatboshi timsohlar tarixidagi voqealarni sanaydi: dinozavrlar yo‘qolishi, meteorit va iqlim o‘zgarishlari.' },
        { para: 'B', a: 'iv', ev: 'The first crocodile-like ancestors appeared about 230 million years ago', en: 'B → iv. Paragraph B describes the first ancestors and the body features (tail, armour, jaws) that have stayed largely unchanged.', uz: 'B xatboshi ilk ajdodlar va tana xususiyatlari (dum, qalqon, jag‘) haqida. (viii noto‘g‘ri: faqat suvda harakat emas.)' },
        { para: 'C', a: 'iii', ev: 'they may bask in the sun to warm up after a cool night', en: 'C → iii. Paragraph C explains the heat-regulation system: basking and retreating to shade or water.', uz: 'C xatboshi tana haroratini boshqarish tizimi: quyoshda isinish yoki soya/suvga yashirinish.' },
        { para: 'D', a: 'x', ev: 'they can consume whatever food is available', en: 'D → x. Paragraph D says crocodiles eat whatever food the environment offers, adapting diet to habitat.', uz: 'D xatboshi timsohlar muhitdagi mavjud ovqat bilan oziqlana olishini, ya’ni ovqatni yashash joyiga moslashini aytadi.' },
        { para: 'E', a: 'i', ev: 'Crocodiles face drought every year', en: 'E → i. Paragraph E shows how drought changes behaviour: they retreat into caverns, stay still and stop eating (aestivation).', uz: 'E xatboshi qurg‘oqchilik xulqini qanday o‘zgartirishini ko‘rsatadi (g‘orga kirish, yeyishni to‘xtatish).' },
        { para: 'F', a: 'vi', ev: 'Kennett and Christian performed an extensive project examining the aestivation patterns', en: 'F → vi. Paragraph F describes the Kennett and Christian study, a unique chance to observe two crocodile populations.', uz: 'F xatboshi Kennett va Kristian tadqiqotini, ya’ni noyob loyiha imkoniyatini tasvirlaydi.' },
        { para: 'G', a: 'ii', ev: 'they exhibit no evidence of dehydration or other harmful health effects', en: 'G → ii. Paragraph G reports what the data revealed: steady metabolism, no dehydration and no effect on growth.', uz: 'G xatboshi ma’lumotlar nimani ko‘rsatganini aytadi: moddalar almashinuvi barqaror, suvsizlanish yo‘q.' }
      ] },
    { type: 'summary', p: 2, title: 'Aestivation', limit: 2, prose: 'A six-year study of Australian freshwater crocodiles was conducted by Kennett and Christian. During the {{}} of the year, crocodiles move away from the creeks; they live underground and spend up to {{}} there, and a reduction in {{}} wasn’t observed. Other crocodiles at the Mackline site have access to {{}} all the time. After coming back to the creeks there were no signs of {{}}. This prolonged endurance did not influence the {{}} or body state of the crocodiles.',
      items: [
        { a: 'dry season|the dry season', ev: 'an area that experiences a dry season lasting up to four months each year', en: 'One group lives where there is a dry season of up to four months a year.', uz: 'Bir guruh yiliga to‘rt oygacha davom etadigan quruq mavsumli hududda yashaydi.' },
        { a: 'four months|4 months', ev: 'a dry season lasting up to four months each year', en: 'The dry season lasts up to four months, the time they spend underground.', uz: 'Quruq mavsum to‘rt oygacha davom etadi, shu vaqt ular yer ostida bo‘ladi.' },
        { a: 'body mass|body weight', ev: 'no loss of body mass was recorded', en: 'No loss of body mass was recorded, which matches ‘a reduction in body mass wasn’t observed’.', uz: 'Tana massasining kamayishi qayd etilmagan (no loss = reduction wasn’t observed).' },
        { a: 'water', ev: 'benefits from uninterrupted access to water', en: 'The Mackline River crocodiles benefit from uninterrupted (all-the-time) access to water.', uz: 'Mackline daryosidagi timsohlar suvga to‘xtovsiz kirish imkoniyatiga ega.' },
        { a: 'dehydration', ev: 'they exhibit no evidence of dehydration or other harmful health effects', en: 'After aestivation they show no evidence of dehydration.', uz: 'Aestivatsiyadan keyin suvsizlanish belgilari yo‘q.' },
        { a: 'growth rate', ev: 'does not affect their growth rate or general physical state', en: 'Surviving long periods does not affect their growth rate or general physical state.', uz: 'Uzoq muddatli chidamlilik ularning o‘sish sur’atiga ta’sir qilmaydi.' }
      ] }
  ]
};
