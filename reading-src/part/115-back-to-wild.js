'use strict';
/* Back to Wild — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'back-to-wild',
  title: 'Back to Wild',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Notes Completion', 'Short Answer'],
  subtitle: 'The remarkable story of the world\'s last wild horse',
  text: `
The Przewalski Horse is the last wild horse. The horse is named after the Russian colonel Nikolai Przewalski (the name is of Polish origin and "Przewalski" is the Polish spelling). He was the explorer and naturalist who first described the horse in 1881, after having gone on an expedition to find it, based on rumors of its existence. Many of these horses were captured around 1900 by Carl Hagenbeck and placed in zoos. Many of these horses were captured, reproduced and formed today's population. As noted above, about twelve to fifteen formed today's population.

The World Wild Fund is supporting the Przewalski Horse project. Przewalski's horses, named after the Russian explorer who first described them scientifically, were once native to China and travelled freely across the wilds of the Eurasian steppe covering Russia, Mongolia, and Eurasia. But they were driven to the brink of extinction after Przewalski's 19th-century discovery of the species led to an increase in their appeal. Many were killed or captured and taken to zoos across the world, while others were displaced by human land use. Of the 2,000 Przewalski's horses left in the world today, only 300 live in the wild, having been part of reintroduction programmes first.

Colonel Nikolay Przewalski identified different kind of the horse by using the bones and skins of the horse. They are very difficult to catch and there are only a few that exist in the zoo.

A scientist named Feh first put the horse in a zoo, and then sent them back to the wild. The Causse Méjean landscape in France is quite similar from that in Mongolia where the horse used to live. He spent 6000 hours to do the experiment, to change the nature of the Przewalski horse to attack and fight other horse species. Then Feh took the horse to Mongolia to roam in an area of 13,000 hectares grassland once the horse used to live. Feh's project is also known as "Wild Horse Mesh".

There are 37 Przewalski Horse in the project, and they are served as genetic reservoir if their species is under threat of extinction. There are three groups of the Przewalski horse in the plan which has been reestablished by Feh.

If Przewalski's horses breed with domestic horses, they produce fertile hybrids, which has the potential to quickly adulterate the species and undo the work of the project. So, organisers have decided first to place the horses in a fenced-off area to stabilise the population and fend off the risk of losing their gene pool.

The native population declined in the 20th century due to a combination of factors, with the wild population in Mongolia dying out in the 1960s. The last herd was sighted in 1967 and the last individual horse in 1969. Expeditions after this failed to locate any horses, and the species had been designated "extinct in the wild" for over 30 years.

After 1945 only two captive populations in zoos remained, in Munich and in Prague. The most valuable groups, in Askania Nova, Ukraine, were shot by German soldiers during world war two occupation, and the group in the United States had died out. Competitions with livestock, hunting, capture of foals for zoological collections, military activities and harsh winters recorded in 1946, 1948 and 1956 are considered to be the main cause of the decline in the Przewalski's horse population. By the end of 1950s, only 12 individuals Przewalski's horses were left in the world.

The species is being introduced into their original habitats after 20 years of extinction in the wild, 20 years of the horse being extinct in the wild as the result of hunting, capture and habitat loss. The decline of pasture in Mongolia is mainly because of grazing pressure. The scientists are now discussing with local people about the horses and protect them together.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'The World Wildlife Fund is supporting a number of horse projects around the world.', a: 'FALSE', ev: 'The World Wild Fund is supporting the Przewalski Horse project', en: 'The passage names only \'the Przewalski Horse project\' (singular), not multiple projects — so it\'s false that WWF supports \'a number of\' horse projects.', uz: 'Matnda faqat bitta — \'Przhevalskiy oti loyihasi\' (birlik) tilga olinadi, ko\'plab loyihalar emas — shuning uchun bu FALSE.' },
        { q: 'Colonel Nikolai Przewalski identified the species from the examination of live specimens.', a: 'FALSE', ev: 'identified different kind of the horse by using the bones and skins of the horse', en: 'The passage says Przewalski identified the horse \'by using the bones and skins of the horse\', not live specimens.', uz: 'Matnda Przhevalskiy otni \'suyaklar va teri\' orqali aniqlagani aytiladi, tirik namunalar orqali emas.' },
        { q: 'Zoos had difficulty acquiring Przewalski horses.', a: 'TRUE', ev: 'very difficult to catch and there are only a few that exist in the zoo', en: 'The passage says the horses \'are very difficult to catch and there are only a few that exist in the zoo\', confirming zoos had difficulty acquiring them.', uz: 'Matnda otlarni \'tutish juda qiyin va faqat bir nechtasi hayvonot bog\'ida mavjud\' deyiladi, bu zooparklar qiynalganini tasdiqlaydi.' },
        { q: 'The Causse Méjean landscape is very different from the Mongolian home of the horses.', a: 'FALSE', ev: 'quite similar from that in Mongolia where the horse used to live', en: 'The passage says the Causse Méjean landscape is \'quite similar\' to Mongolia, not different.', uz: 'Matnda Causse Méjean landshafti Mongoliyaga \'juda o\'xshash\' ekanligi aytiladi, farqli emas.' }
      ] },
    { type: 'notes', p: 1, limit: '3n', lines: [
        '- Colonel Przewalski identifies last wild horse on visit to Mongolia.',
        '- From the year {{}} Przewalski horses found only in zoos.',
        '- The Przewalski horses became extinct in the wild in {{}}',
        '- It took only {{}} for the aggressive habits of Feh\'s horses in France to change.',
        '- Some of Feh\'s herd taken to Mongolia and allowed to run free across {{}} of land.',
        '- Przewalski horse release is part of Feh\'s broader plan, known as the {{}} to revive the Mongolian habitat and community.'
      ],
      items: [
        { a: '1945', ev: 'After 1945 only two captive populations in zoos remained', en: 'The passage states \'After 1945 only two captive populations in zoos remained\' — so 1945 is when horses became zoo-only.', uz: 'Matnda \'1945 yildan keyin faqat ikkita asirlikdagi populyatsiya qoldi\' deyiladi.' },
        { a: '1969', ev: 'the last individual horse in 1969', en: 'The passage says the last individual horse was sighted in 1969, marking its extinction in the wild.', uz: 'Matnda oxirgi ot 1969 yilda ko\'rilgani, bu yovvoyi tabiatda yo\'q bo\'lib ketishini bildiradi.' },
        { a: '6000 hours|6000', ev: 'He spent 6000 hours to do the experiment', en: 'The passage states Feh \'spent 6000 hours to do the experiment\' to change the horses\' aggressive nature.', uz: 'Matnda Fe \'tajriba o\'tkazish uchun 6000 soat sarflagani\' aytiladi.' },
        { a: '13000 hectares|13,000 hectares|13000', ev: 'roam in an area of 13,000 hectares grassland', en: 'The passage says the horses were allowed to roam \'in an area of 13,000 hectares grassland\'.', uz: 'Matnda otlar \'13 000 gektarlik yaylovda\' erkin yurishga ruxsat berilgani aytiladi.' },
        { a: 'Wild Horse Mesh', ev: 'Feh\'s project is also known as', en: 'The passage states Feh\'s project is \'also known as "Wild Horse Mesh"\'.', uz: 'Matnda Fening loyihasi \'Wild Horse Mesh\' nomi bilan ham tanilishi aytiladi.' }
      ] },
    { type: 'short', p: 1, limit: '3n',
      items: [
        { q: 'What would Feh\'s nucleus herd of 37 horses provide if there were any sort of disaster? ____', a: 'genetic reservoir|a genetic reservoir', ev: 'they are served as genetic reservoir if their species is under threat of extinction', en: 'The passage says the 37 horses \'are served as genetic reservoir if their species is under threat of extinction\'.', uz: 'Matnda 37 ta ot \'tur yo\'q bo\'lib ketish xavfi ostida bo\'lsa, genetik zaxira sifatida xizmat qilishi\' aytiladi.' },
        { q: 'According to the article, what is the principal cause of loss of pasture and subsequent reduction in animal numbers in Mongolia? ____', a: 'grazing pressure', ev: 'The decline of pasture in Mongolia is mainly because of grazing pressure', en: 'The passage states \'The decline of pasture in Mongolia is mainly because of grazing pressure\'.', uz: 'Matnda \'Mongoliyada yaylovning kamayishi asosan boqish bosimi tufayli\' ekanligi aytiladi.' },
        { q: 'How many groups of Przewalski horses have been re-established in Mongolia? ____', a: 'three|3|three groups', ev: 'There are three groups of the Przewalski horse in the plan', en: 'The passage states \'There are three groups of the Przewalski horse in the plan which has been reestablished by Feh\'.', uz: 'Matnda \'Fe tomonidan qayta tiklangan rejada uchta guruh ot\' borligi aytiladi.' },
        { q: 'According to the passage, what is the main aim of the reintroduction project in Mongolia? ____', a: 'revive the Mongolian habitat and community|revive the habitat and community|protect them together', ev: 'discussing with local people about the horses and protect them together', en: 'The passage says scientists are working with local people \'to protect them together\', reviving the habitat and community.', uz: 'Matnda olimlar mahalliy aholi bilan \'birgalikda ularni muhofaza qilish\' uchun ishlashi, hudud va jamiyatni tiklashi aytiladi.' }
      ] }
  ],
  vocab: `
naturalist | A person who studies plants and animals in nature | tabiatshunos
expedition | A journey undertaken for a specific purpose, such as exploration | ekspeditsiya, safar
reintroduction | Bringing a species back to a habitat where it once lived | qayta joriy etish
hybrids | Offspring produced by breeding two different species or varieties | duragaylar
adulterate | To make something impure by adding another substance | buzmoq, sifatini pasaytirmoq
designated | Officially given a particular status or name | belgilangan, deb e'lon qilingan
captive | Kept in confinement, not free to roam | asirlikdagi, qamoqdagi
`
};
