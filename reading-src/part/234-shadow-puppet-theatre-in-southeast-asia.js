'use strict';
/* Shadow Puppet Theatre in Southeast Asia — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'shadow-puppet-theatre-in-southeast-asia',
  title: 'Shadow Puppet Theatre in Southeast Asia',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Flow-chart Completion', 'Notes Completion'],
  text: `
In many cultures today, people view puppets as simply toys for children. In Southeast Asia, however, shadow-puppet theatre and shadow-puppet imagery, which date back some 1200 years, fulfil many roles – from ceremonial and ritual purposes to entertainment. Performances are usually held at night, and people of all ages and from all walks of life watch as a puppeteer creates shadow-plots by manipulating puppets between a light source and a white cloth screen, while simultaneously conducting the orchestra. The music highlights the action and dramatic moments, accompanies the singing and evokes appropriate moods.

Shadow puppets are flat objects traditionally created from the skin of an animal that has been cleaned, stretched and dried. This usually comes from the skin of a buffalo or cow, but bear, deer and other animals are sometimes used too. The shape of the puppet is first drawn onto the skin and then cut out. Holes are punched all over the puppet to create the appearance and textures of the character's clothes. Finally these features are painted in and they are fitted with the rods the puppeteers use to move them. Puppeteers can have 200 or more puppets in their collections.

While many of these puppets are generic, playing different roles as necessary, others represent specific characters, some of which have special status. These are treated accordingly, often being separately wrapped in cloth or thread, or kept with offerings such as flowers or money.

Maintaining hierarchy and social organisation, and thus harmony, has always formed part of the conventions of shadow-puppet theatre. This is established through the performance itself, as well as through the stage set-up. For example, puppets are arranged with the honourable characters on the right of the screen, and more negative characters on the left; noble characters are placed close to the screen, and more mundane ones further away and so less clear to the audience. When placed in a travelling case, Thai puppets are traditionally organised with the animals and scenery on the bottom, and the sacred and royal figures on the top. Shadow-puppet theatre thus represents the surrounding universe, presenting its struggles between harmony and chaos in the performance and striving to achieve a balance between them. Individuals and communities still commission shadow-puppet theatre performances, often for major life transitions, such as marriage, as well as to celebrate the harvest and to fulfil vows.

The plays performed today include stories that originated in India and travelled to Southeast Asia via trade routes, as well as locally developed stories based on characters from these narratives. More recently, completely original stories based on local events have emerged, in which the conventional balance between chaos and harmony is not necessarily established during the course of the performance. Stories are primarily performed orally, and puppeteers usually do not use a written script when performing. They rely instead on memorising basic stories, and often improvise during shows, inventing extra material as they go along. Electricity is now widely used to illuminate the screens, replacing candles or oil lamps in many performances. In some instances, electric instruments are played alongside earlier musical forms. While in Java and southern Burma, the theatre has successfully adapted to modern-day needs and interests, in Malaysia public performances have declined dramatically since the 1930s.

Reinterpretations of stories and puppet imagery have resulted in the creation of interesting new forms. Thai puppets from the late 20th century are a particularly interesting example. Some of these present traditional forms, but are made of plastic instead of animal skin. Others obviously reflect the fashion of the era – for example Thai puppets, made of animal skin and with traditional body shapes, yet dressed in 1970s-type flared trousers and high-heeled shoes, are still to be found performing today.

Shadow-theatre's popularity in Southeast Asian society has also led to its imagery and characters being adopted outside their original context. For instance, the legendary warrior figure known as Bima, which originated in India as a character in the epic poem Mahabharata, came to be widely revered beyond the world of puppet theatre as a symbol of strength, courage and righteousness over a thousand miles away in Java. Imagery related to the shadow-puppet form of Bima can still be found there on stone reliefs dating to the 1400s. Shadow-puppet characters and images have also appeared in many other settings. Coins and medallions with shadow-puppet figures on them were once worn in Malaysia and Indonesia as talismans.

Today, shadow-puppet-theatre imagery and puppets form such an integral part of local culture that they are often used commercially. In Thailand, famous clown puppets have become part of local identity and are used in advertising campaigns. Mass media has made some puppeteers celebrities, and performances are now broadcast online. The use and reuse of shadow-theatre elements have a long history and continues to the present day.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'In Southeast Asia, shadow puppet theatre attracts a wide audience.', a: 'TRUE', ev: 'people of all ages and from all walks of life watch', en: 'TRUE. Paragraph 1: “people of all ages and from all walks of life watch”. “All ages, all walks of life” = a wide audience.', uz: 'TRUE. 1-xatbosh: Har xil yosh va tabaqadagi odamlar tomosha qiladi.' },
        { q: 'Audiences can learn something about the character of each shadow puppet from its relative position on the screen.', a: 'TRUE', ev: 'puppets are arranged with the honourable characters on the right of the screen, and more negative characters on the left', en: 'TRUE. Paragraph 4: “puppets are arranged with the honourable characters on the right of the screen, and more negative characters on the left”. The position shows the character.', uz: 'TRUE. 4-xatbosh: Ijobiy qahramonlar o‘ngda, salbiylari chapda turadi.' },
        { q: 'There are certain customs about the correct storage of Thai shadow puppets between performances.', a: 'TRUE', ev: 'Thai puppets are traditionally organised with the animals and scenery on the bottom, and the sacred and royal figures on the top', en: 'TRUE. Paragraph 4: “Thai puppets are traditionally organised with the animals and scenery on the bottom, and the sacred and royal figures on the top”. “Traditionally” = by custom.', uz: 'TRUE. 4-xatbosh: Tailand qo‘g‘irchoqlarini qutiga joylash tartibi bor.' },
        { q: 'Weddings are an area of growing success for shadow puppet theatre.', a: 'NOT GIVEN', ev: 'often for major life transitions, such as marriage', en: 'NOT GIVEN. Paragraph 4: “often for major life transitions, such as marriage”. Growth in this area is not mentioned.', uz: 'NOT GIVEN. 4-xatbosh: To‘ylar aytilgan, ammo talab o‘sayotgani aytilmagan.' },
        { q: 'Puppet performers follow a fixed storyline during their shows.', a: 'FALSE', ev: 'often improvise during shows, inventing extra material as they go along', en: 'FALSE. Paragraph 5: “often improvise during shows, inventing extra material as they go along”. “Improvise” = not fixed.', uz: 'FALSE. 5-xatbosh: Ijrochilar qat’iy matnga amal qilmaydi, yo‘l-yo‘lakay qo‘shadi.' }
      ] },
    { type: 'flowchart', p: 1, title: 'Making shadow puppets', limit: 1, boxes: ['Prepare the chosen type of animal skin for use', 'Create the puppet’s basic {{}} before cutting it out', 'Make a series of {{}} to add detail', 'Paint the shadow puppet', 'Add {{}} to the puppet'],
      items: [
        { a: 'shape', ev: 'The shape of the puppet is first drawn onto the skin and then cut out', en: 'shape. Paragraph 2: “The shape of the puppet is first drawn onto the skin and then cut out”. “First … then” shows the order.', uz: 'shape. 2-xatbosh: Avval shakli (shape) chiziladi, keyin qirqiladi.' },
        { a: 'holes', ev: 'Holes are punched all over the puppet to create the appearance and textures of the character\'s clothes', en: 'holes. Paragraph 2: “Holes are punched all over the puppet to create the appearance and textures of the character\'s clothes”. “Textures” = detail.', uz: 'holes. 2-xatbosh: Kiyimni ko‘rsatish uchun teshiklar (holes) ochiladi.' },
        { a: 'rods', ev: 'they are fitted with the rods the puppeteers use to move them', en: 'rods. Paragraph 2: “they are fitted with the rods the puppeteers use to move them”. “Fitted with” = added.', uz: 'rods. 2-xatbosh: Harakatlantirish uchun tayoqchalar (rods) o‘rnatiladi.' }
      ] },
    { type: 'notes', p: 1, title: '20th-century developments in shadow puppet theatre', limit: 1, lines: ['## Technical changes', '- {{}} is widely used as a source of light in puppet theatre', '## Regional popularity', '- notable decline in audiences in {{}}', '## Costumes', '- clear influence of the {{}} of the time', '## Commercial use', '- shadow-puppet imagery is used in {{}} in Thailand', '## New media', '- puppet theatre can now be watched {{}}'], instruction: 'Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.',
      items: [
        { a: 'electricity', ev: 'Electricity is now widely used to illuminate the screens', en: 'electricity. Paragraph 5: “Electricity is now widely used to illuminate the screens”. “Illuminate” = give light.', uz: 'electricity. 5-xatbosh: Sham o‘rniga elektr (electricity) ishlatiladi.' },
        { a: 'Malaysia', ev: 'in Malaysia public performances have declined dramatically since the 1930s', en: 'Malaysia. Paragraph 5: “in Malaysia public performances have declined dramatically since the 1930s”. “Dramatically” = notably.', uz: 'Malaysia. 5-xatbosh: Malayziyada tomoshalar keskin kamaygan.' },
        { a: 'fashion', ev: 'Others obviously reflect the fashion of the era', en: 'fashion. Paragraph 6: “Others obviously reflect the fashion of the era”. “Era” = time.', uz: 'fashion. 6-xatbosh: Kiyimlar davr modasini (fashion) aks ettiradi.' },
        { a: 'advertising', ev: 'famous clown puppets have become part of local identity and are used in advertising campaigns', en: 'advertising. Paragraph 8: “famous clown puppets have become part of local identity and are used in advertising campaigns”. This is a commercial use.', uz: 'advertising. 8-xatbosh: Qo‘g‘irchoqlar reklamada (advertising) ishlatiladi.' },
        { a: 'online', ev: 'performances are now broadcast online', en: 'online. Paragraph 8: “performances are now broadcast online”. “Broadcast” = can be watched.', uz: 'online. 8-xatbosh: Tomoshalar internetda (online) ko‘rsatiladi.' }
      ] }
  ],
  vocab: `
puppeteer (n) | a person who works puppets | qo‘g‘irchoqboz
manipulate {manipulating} (v) | to move with skill | mohirona boshqarmoq
evoke {evokes} (v) | to bring a feeling to mind | uyg‘otmoq
generic (adj) | not specific, general | umumiy
hierarchy (n) | a system of levels of importance | ierarxiya
convention {conventions} (n) | a traditional way of doing something | an’ana, qoida
mundane (adj) | ordinary, not special | oddiy
strive {striving} (v) | to try very hard | intilmoq
commission (v) | to order a piece of work | buyurtma bermoq
vow {vows} (n) | a serious promise | qasam, nazr
improvise (v) | to perform without preparation | badiha qilmoq
revered (adj) | deeply respected | e’zozlangan
righteousness (n) | being morally right | adolatparvarlik
integral (adj) | necessary as part of a whole | ajralmas
`
};
