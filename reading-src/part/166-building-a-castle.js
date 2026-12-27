'use strict';
/* Building a Castle — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'building-a-castle',
  title: 'Building a Castle',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Multiple Choice', 'Flow-chart Completion'],
  text: `
Guedelon is no ordinary building site. There is no rumble of diggers or shriek of circular saws. All is peaceful and quiet, save for the continual tapping of the small army of stonemasons, the quacking of the ducks or the occasional crow of the cockerel. Slowly but surely, a brand new medieval castle is rising from the woods of Guedelon, Yonne, home to the Burgundy vineyards in the heart of France. The year is 1229, that is, for the purposes of this project: to build a prince’s ‘chateau fort’ using only the techniques and tools of the 13th century.

‘The project has four main aims,’ explains Maryline Martin, managing director for Guedelon. ‘The first is experimental archaeology – to try and verify all the theories, based on documents of the time. There’s also a social aim, because this region is very poor, with high unemployment: so it provides jobs. Then there’s tourism: the project couldn’t work without visitors because a lot of money is needed to pay people working here and to run the site. And finally, we want to open experimental archaeology to everybody – because in France, history and architecture are still very much oriented to academics.’

The idea for the project emerged about five years ago. It was the brainchild of Michel Guyot, who bought and renovated the nearby castle of Saint-Fargeau, which was built and rebuilt between the 10th and 18th centuries. Beneath his castle were the original foundations of the 13th-century building. Guyot thought it would be fun to construct a chateau to the same plans, but this proved too big to attempt. So Jacques Moulin, managing director for the local historical monuments, drew up plans for a smaller castle that would still be ambitious, but realistic. Five months later, having managed to get together 600,000 Euros in funding, they began looking for a site that would provide all the materials they needed: stone, water, sand, wood, iron and clay. They found it at Guedelon.

The only major cheat so far was early on when a mechanical earthmover was brought in to raise the castle floor. Archaeologists know how it was done in the 13th century: by backbreaking, tedious work. ‘To do it by hand would have added ten years to the project,’ says Franck, one of the site’s guides. It’s still a long, painstaking task. Next to the beginnings of the east wall is the quarry, where masons extract the ferruginous limestone to build the thick castle walls. They bore lines of holes into the rocks and then they hammer metal wedges into them until the rock splits along the line. It is then hewn into bricks, and cemented together with a mortar of chalk, sand and quicklime.

Quicklime is made by heating limestone to 800°C – done off-site because of the poisonous gases that come from the process. Little wonder that 13th-century limeburners had a life expectancy of only 25–30 years. ‘The bricks are then laid horizontally for the first metre of the wall, and vertically thereafter,’ says Franck, ‘because if there was a shock from, say, a catapult, and the stones were all laid in the same way, the shockwave would shatter the wall.’

The scientists and craftspeople alike are learning on the job, as they don’t know exactly why or how things were done as the historical evidence suggests. One such discovery is the significance of the marks that masons carved into each finished stone. It was thought that these probably had superstitious meaning, but experience and archaeological research reveal three very practical uses: to establish how much each mason should be paid; to keep track of who made what, in case of any problems; and to specify where the stone should be placed in the castle reconstruction. Guedelon has a scientific committee of archaeologists that discusses ideas and problems as they emerge, and will approve works and practices only when its members are sure that they are true to the 13th century. Reaching unanimity is not always easy. ‘All the big plans for the castle itself are all done but the details aren’t settled,’ says Martin. ‘So, during the winter, the site manager and I visit other castles in the region. When we see something we want to do here, we draw a sketch, make plans and show this to the committee.’

The castle will take at least a decade longer to build than it would have in the 13th century. ‘With the same number of workers it would have taken 15 years then,’ says Franck. ‘But we could do this too if we had only professional workers, if the site wasn’t open to the public and if we worked harder – today it’s illegal to work more than 8 hours a day, as they did at the time.’

Workers come and go but at any one time about 40 people are working on the site. Some are students, others have ‘downshifted’ from other careers, others are local unemployed people learning skills they might use elsewhere – say, in chateau restorations around France. They are trained on the site as the need arises, and in the winter they may be trained in modern techniques as part of Guedelon’s educational remit. So, indeed, what will happen when Guedelon’s magical-looking castle is complete? They might build houses around it; perhaps villages may develop, testing out 13th century agricultural techniques. If they can build this castle, anything seems possible.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'One of the reasons for building the castle is to make history more accessible to the general public.', a: 'TRUE', ev: 'we want to open experimental archaeology to everybody', en: 'TRUE. Paragraph 2: “we want to open experimental archaeology to everybody”. History in France is “still very much oriented to academics”, and the project wants to change this.', uz: 'TRUE. 2-xatbosh: Loyiha maqsadlaridan biri – tarixni faqat olimlar uchun emas, hamma uchun ochish.' },
        { q: 'Guyot was reluctant to abandon his original idea in favour of a more realistic project.', a: 'NOT GIVEN', ev: 'Guyot thought it would be fun to construct a chateau to the same plans, but this proved too big to attempt', en: 'NOT GIVEN. Paragraph 3: “Guyot thought it would be fun to construct a chateau to the same plans, but this proved too big to attempt”. We know the first plan was too big, but not how Guyot felt about giving it up.', uz: 'NOT GIVEN. 3-xatbosh: Birinchi reja juda katta bo‘lgani aytilgan, Guyot undan voz kechishni istamagani haqida gap yo‘q.' },
        { q: 'The lime-burners did not live long because their bodies were damaged by the extreme heat.', a: 'FALSE', ev: 'because of the poisonous gases that come from the process', en: 'FALSE. Paragraph 5: “because of the poisonous gases that come from the process”. The danger was poisonous gas, not heat.', uz: 'FALSE. 5-xatbosh: Ohakchilarning umri issiqdan emas, zaharli gazlardan qisqa bo‘lgan.' },
        { q: 'The bricks used to be laid in different ways to lessen the impact of an attack.', a: 'TRUE', ev: 'if there was a shock from, say, a catapult, and the stones were all laid in the same way, the shockwave would shatter the wall', en: 'TRUE. Paragraph 5: “if there was a shock from, say, a catapult, and the stones were all laid in the same way, the shockwave would shatter the wall”. Laying the bricks horizontally and vertically protected the wall.', uz: 'TRUE. 5-xatbosh: G‘ishtlar ikki xil terilgani uchun hujum zarbasi devorni parchalab yubormagan.' }
      ] },
    { type: 'mcq-multi', p: 1,
      items: [
        { q: 'The list below gives reasons why the castle may be taking a long time to build. Which THREE reasons are mentioned by the writer of the text?', opts: ['The reluctance of workers to commit themselves to the project.', 'The lengthy training programmes the workers have to do.', 'Having to abide by modern employment regulations.', 'The inability of committee members to reach any decisions.', 'Tourists who come and visit the site.', 'The number of unskilled workers employed.', 'Having to do everything by hand.', 'The difficulty of finding authentic raw materials.'], a: 'C,E,F', ev: 'if we had only professional workers, if the site wasn’t open to the public and if we worked harder – today it’s illegal to work more than 8 hours a day', en: 'C,E,F. Paragraph 7: “if we had only professional workers, if the site wasn’t open to the public and if we worked harder – today it’s illegal to work more than 8 hours a day”. These three conditions match F (unskilled workers), E (visitors) and C (employment rules).', uz: 'C,E,F. 7-xatbosh: Uchta sabab: malakasiz ishchilar (F), sayyohlar (E) va kuniga 8 soatdan ortiq ishlashni taqiqlovchi qonun (C).' }
      ] },
    { type: 'flowchart', p: 1, title: 'How the limestone is extracted and used', limit: 2, boxes: ['The {{}} drill rows of {{}}', '{{}} are used', 'The result is that the rock eventually {{}}', 'Once extracted, the limestone is made into {{}}\nOr, through a {{}} process, can be used to make quicklime'],
      items: [
        { a: 'masons', ev: 'where masons extract the ferruginous limestone', en: 'masons. Paragraph 4: “where masons extract the ferruginous limestone”. The masons then bore lines of holes.', uz: 'masons. 4-xatbosh: Ohaktoshni konda toshtaroshlar (masons) qazib oladi.' },
        { a: 'holes', ev: 'They bore lines of holes into the rocks', en: 'holes. Paragraph 4: “They bore lines of holes into the rocks”. “Bore lines” = drill rows.', uz: 'holes. 4-xatbosh: Ular toshga qator teshiklar ochadi.' },
        { a: 'metal wedges', ev: 'they hammer metal wedges into them', en: 'metal wedges. Paragraph 4: “they hammer metal wedges into them”. The wedges are used to break the rock.', uz: 'metal wedges. 4-xatbosh: Teshiklarga metall ponalar qoqiladi.' },
        { a: 'splits', ev: 'until the rock splits along the line', en: 'splits. Paragraph 4: “until the rock splits along the line”. The verb after “eventually” is “splits”.', uz: 'splits. 4-xatbosh: Natijada tosh chiziq bo‘ylab yoriladi.' },
        { a: 'bricks', ev: 'It is then hewn into bricks', en: 'bricks. Paragraph 4: “It is then hewn into bricks”. “Hewn into” = cut to make.', uz: 'bricks. 4-xatbosh: Shundan so‘ng toshdan g‘ishtlar yo‘niladi.' },
        { a: 'heating', ev: 'Quicklime is made by heating limestone to 800°C', en: 'heating. Paragraph 5: “Quicklime is made by heating limestone to 800°C”. The process that makes quicklime is heating.', uz: 'heating. 5-xatbosh: So‘ndirilmagan ohak ohaktoshni 800°C gacha qizdirib olinadi.' }
      ] }
  ],
  vocab: `
rumble (n) | a long deep sound | gulduros
verify (v) | to check that something is true | tekshirib tasdiqlamoq
brainchild (n) | an idea or invention of one person | kimningdir g‘oyasi
renovate {renovated} (v) | to repair an old building | ta’mirlamoq
painstaking (adj) | needing a lot of care and effort | mashaqqatli, sinchkov
tedious (adj) | long and boring | zerikarli
shatter (v) | to break into many small pieces | parchalab tashlamoq
superstitious (adj) | based on belief in magic or luck | irimga asoslangan
emerge {emerged} (v) | to appear or become known | paydo bo‘lmoq
unanimity (n) | complete agreement | yakdillik
remit (n) | the area of responsibility | vazifa doirasi
`
};
