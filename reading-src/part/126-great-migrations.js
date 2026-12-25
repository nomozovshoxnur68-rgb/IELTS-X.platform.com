'use strict';
/* Great Migrations — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'great-migrations',
  title: 'Great Migrations',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Sentence Endings', 'Summary Completion'],
  subtitle: 'What counts as migration — and why one American mammal\'s route is running out of room',
  text: `
Animal migration, however it is defined, is far more than just the movement of animals. It can loosely be described as travel that takes place at regular intervals – often in an annual cycle – that may involve many members of a species, and is rewarded only after a long journey. It suggests inherited instinct. The biologist Hugh Dingle has identified five characteristics that apply, in varying degrees and combinations, to all migrations. They are prolonged movements that carry animals outside familiar habitats; they tend to be linear, not zigzaggy; they involve special behaviours concerning preparation (such as overfeeding) and arrival; they demand special allocations of energy. And one more: migrating animals maintain an intense attentiveness to the greater mission, which keeps them undistracted by temptations and undeterred by challenges that would turn other animals aside.

An arctic tern, on its 20,000 km flight from the extreme south of South America to the Arctic circle, will take no notice of a nice smelly herring offered from a bird-watcher's boat along the way. While local gulls will dive voraciously for such handouts, the tern flies on. Why? The arctic tern resists distraction because it is driven at that moment by an instinctive sense of something we humans find admirable: larger purpose. In other words, it is determined to reach its destination. The bird senses that it can eat, rest and mate later. Right now it is totally focused on the journey; its undivided intent is arrival. Reaching some gravelly coastline in the Arctic, upon which other arctic terns have converged, will serve its larger purpose as shaped by evolution: finding a place, a time, and a set of circumstances in which it can successfully hatch and rear offspring.

But migration is a complex issue, and biologists define it differently, depending in part on what sorts of animals they study. Joel Berger, of the University of Montana, who works on the American pronghorn and other large terrestrial mammals, prefers what he calls a simple, practical definition suited to his beasts: 'movements from a seasonal home area away to another home area and back again'. Generally the reason for such seasonal back-and-forth movement is to seek resources that aren't available within a single area year-round.

But daily vertical movements by zooplankton in the ocean – upward by night to seek food, downward by day to escape predators – can also be considered migration. So can the movement of aphids when, having depleted the young leaves on one food plant, their offspring then fly onward to a different host plant, with no one aphid ever returning to where it started.

Dingle is an evolutionary biologist who studies insects. His definition is more intricate than Berger's, citing those five features that distinguish migration from other forms of movement. They allow for the fact that, for example, aphids will become sensitive to blue light (from the sky) when it's time for takeoff on their big journey, and sensitive to yellow light (reflected from tender young leaves) when it's appropriate to land. Birds will fatten themselves with heavy feeding in advance of a long migrational flight. The value of his definition, Dingle argues, is that it focuses attention on what the phenomenon of wildebeest migration shares with the phenomenon of the aphids, and therefore helps guide researchers towards understanding how evolution has produced them all.

Human behaviour, however, is having a detrimental impact on animal migration. The pronghorn, which resembles an antelope, though they are unrelated, is the fastest land mammal of the New World. One population, which spends the summer in the mountainous Grand Teton National Park of the western USA, follows a narrow route from its summer range in the mountains, across a river, and down onto the plains. Here they wait out the frozen months, feeding mainly on sagebrush blown clear of snow. These pronghorn are notable for the invariance of their migration route and the severity of its constriction at three bottlenecks. If they can't pass through each of the three during their spring migration, they can't reach their bounty of summer grazing; if they can't pass through again in autumn, escaping south onto those windblown plains, they are likely to die trying to overwinter in the deep snow. Pronghorn, dependent on distance vision and speed to keep safe from predators, traverse high, open shoulders of land, where they can see and run. At one of the bottlenecks, forested hills rise to form a V, leaving a corridor of open ground only about 150 metres wide, filled with private homes. Increasing development is leading toward a crisis for the pronghorn, threatening to choke off their passageway.

Conservation scientists, along with some biologists and land managers within the USA's National Park Service and other agencies, are now working to preserve migrational behaviours, not just species and habitats. A National Forest has recognised the path of the pronghorn, much of which passes across its land, as a protected migration corridor. But neither the Forest Service nor the Park Service can control what happens on private land at a bottleneck. And with certain other migrating species, the challenge is complicated further – by vastly greater distances traversed, more jurisdictions, more borders, more dangers along the way. We will require wisdom and resoluteness to ensure that migrating species can continue their journeying a while longer.
`,
  groups: [
    { type: 'tfng', p: 2,
      items: [
        { q: 'Local gulls and migrating arctic terns behave in the same way when offered food.', a: 'FALSE', ev: 'the tern flies on', en: 'FALSE — Paragraph 2: \'While local gulls will dive voraciously for such handouts, the tern flies on.\' Their behaviour is directly contrasted, not the same.', uz: 'FALSE — 2-paragraf: \'Mahalliy chag\'alaylar bunday yemga ochko\'zlik bilan sho\'ng\'iydi, krachka esa uchib ketaveradi.\' Ularning xatti-harakati bir xil emas, aksincha.' },
        { q: 'Experts\' definitions of migration tend to vary according to their area of study.', a: 'TRUE', ev: 'biologists define it differently, depending in part on what sorts of animals they study', en: 'TRUE — Paragraph 3: \'biologists define it differently, depending in part on what sorts of animals they study.\'', uz: 'TRUE — 3-paragraf: \'biologlar uni har xil ta\'riflaydi, qisman qanday hayvonlarni o\'rganishiga qarab.\'' },
        { q: 'Very few experts agree that the movement of aphids can be considered migration.', a: 'NOT GIVEN', ev: 'can also be considered migration', en: 'NOT GIVEN — Paragraph 4 says aphid movement \'can also be considered migration\', but the writer never says how many experts agree or disagree with this.', uz: 'NOT GIVEN — 4-paragrafda shiralar harakati \'ham migratsiya deb hisoblanishi mumkin\' deyiladi, lekin qancha mutaxassis rozi ekani aytilmagan.' },
        { q: 'Aphids\' journeys are affected by changes in the light that they perceive.', a: 'TRUE', ev: 'will become sensitive to blue light', en: 'TRUE — Paragraph 5: \'aphids will become sensitive to blue light... when it\'s time for takeoff... and sensitive to yellow light... when it\'s appropriate to land.\'', uz: 'TRUE — 5-paragraf: \'shiralar uchish vaqti kelganda ko\'k nurga, qo\'nish vaqti kelganda sariq nurga sezgir bo\'ladi.\'' },
        { q: 'Dingle\'s aim is to distinguish between the migratory behaviours of different species.', a: 'FALSE', ev: 'shares with the phenomenon of the', en: 'FALSE — Paragraph 5: the value of Dingle\'s definition \'is that it focuses attention on what the phenomenon of wildebeest migration SHARES with the phenomenon of the aphids\'. He looks for similarities, not distinctions between species.', uz: 'FALSE — 5-paragraf: Dingl ta\'rifining qimmati \'antilopa migratsiyasi hodisasi shiralar hodisasi bilan nimani BAHAM KO\'RISHIGA e\'tibor qaratishida\'. U turlar orasidagi farqni emas, o\'xshashlikni qidiradi.' }
      ] },
    { type: 'endings', p: 2, endings: [
        'be discouraged by difficulties',
        'travel on open land where they can look out for predators',
        'eat more than they need for immediate purposes',
        'be repeated daily',
        'ignore distractions',
        'be governed by the availability of water',
        'follow a straight line'
      ],
      items: [
        { q: 'According to Dingle, migratory routes are likely to', a: 'G', ev: 'they tend to be linear, not', en: 'G — Paragraph 1: migrations \'tend to be linear, not zigzaggy\'. Linear = follow a straight line.', uz: 'G — 1-paragraf: migratsiyalar \'chiziqli bo\'ladi, zig-zag emas\'. Chiziqli = to\'g\'ri chiziq bo\'ylab.' },
        { q: 'To prepare for migration, animals are likely to', a: 'C', ev: 'concerning preparation (such as', en: 'C — Paragraph 1: migrations \'involve special behaviours concerning preparation (such as overfeeding)\'. Overfeeding = eating more than immediately needed.', uz: 'C — 1-paragraf: migratsiyalar \'tayyorgarlikka oid maxsus xatti-harakatlarni (masalan, ortiqcha ovqatlanishni) o\'z ichiga oladi\'.' },
        { q: 'During migration, animals are unlikely to', a: 'A', ev: 'by challenges that would turn other animals aside', en: 'A — Paragraph 1: migrating animals are \'undeterred by challenges that would turn other animals aside\'. Undeterred = NOT discouraged by difficulties.', uz: 'A — 1-paragraf: migratsiya qiluvchi hayvonlar \'boshqa hayvonlarni chetga burib yuboradigan qiyinchiliklardan cho\'chimaydi\'. Undeterred = qiyinchilikdan tushkunlikka tushmaydi.' },
        { q: 'Arctic terns illustrate migrating animals\' ability to', a: 'E', ev: 'will take no notice of a nice smelly herring', en: 'E — Paragraph 2: the arctic tern \'will take no notice of a nice smelly herring\' and \'resists distraction\'. That illustrates the ability to ignore distractions.', uz: 'E — 2-paragraf: arktika krachkasi \'mazali seldga e\'tibor bermaydi\' va \'chalg\'ishga qarshi turadi\'. Bu chalg\'ituvchi narsalarga e\'tibor bermaslik qobiliyati.' }
      ] },
    { type: 'summary', p: 2, title: 'The migration of pronghorns', limit: 1, prose: 'Pronghorns rely on their eyesight and {{}} to avoid predators. One particular population\'s summer habitat is a national park, and their winter home is on the {{}}, where they go to avoid the danger presented by the snow at that time of year. However, their route between these two areas contains three {{}}. One problem is the construction of new homes in a narrow {{}} of land on the pronghorns\' route.',
      items: [
        { a: 'speed', ev: 'dependent on distance vision and speed to keep safe from', en: 'SPEED — Paragraph 6: \'Pronghorn, dependent on distance vision and speed to keep safe from predators.\' Distance vision = eyesight, so the gap is speed.', uz: 'SPEED — 6-paragraf: \'Vilkashoxlar yirtqichlardan himoyalanish uchun uzoqni ko\'rish va tezlikka tayanadi.\' Uzoqni ko\'rish = ko\'rish qobiliyati, demak bo\'sh joy — tezlik.' },
        { a: 'plains', ev: 'and down onto the plains', en: 'PLAINS — Paragraph 6: they come \'down onto the plains. Here they wait out the frozen months.\' The plains are the winter home.', uz: 'PLAINS — 6-paragraf: ular \'pastga, tekisliklarga tushadi. Bu yerda muzli oylarni o\'tkazadi.\' Tekisliklar — qishki makon.' },
        { a: 'bottlenecks', ev: 'at three bottlenecks', en: 'BOTTLENECKS — Paragraph 6: notable for \'the severity of its constriction at three bottlenecks\'.', uz: 'BOTTLENECKS — 6-paragraf: \'uchta tor joydagi torayishning keskinligi\' bilan ajralib turadi.' },
        { a: 'corridor', ev: 'leaving a corridor of open ground only about 150 metres wide', en: 'CORRIDOR — Paragraph 6: \'leaving a corridor of open ground only about 150 metres wide, filled with private homes.\'', uz: 'CORRIDOR — 6-paragraf: \'atigi 150 metr kenglikdagi ochiq yer koridori qolgan, u xususiy uylar bilan to\'lgan.\'' }
      ] }
  ],
  vocab: `
interval | A period of time between two events | oraliq, davr
inherited | Passed down genetically from parents | irsiy, meros qilib olingan
instinct | A natural tendency to behave in a certain way | instinkt, tug'ma sezgi
prolonged | Continuing for a long time | uzoq davom etadigan
habitat | The natural home of an animal or plant | yashash muhiti
zigzaggy | Moving in sharp turns from side to side | zig-zag, egri-bugri
overfeeding | Eating much more than is normally needed | ortiqcha ovqatlanish
allocation | An amount of something set aside for a purpose | taqsimlash, ajratish
attentiveness | The quality of paying careful attention | diqqat, e'tibor
undistracted | Not having one's attention drawn away | chalg'imagan
temptation | Something that makes you want to do or have it | vasvasa, jozibali narsa
undeterred | Not discouraged by difficulty or danger | to'xtatilmagan, cho'chimagan
voraciously | Eating in a very eager and greedy way | ochko'zlik bilan
handout | Something given free, especially food | tekin berilgan narsa
destination | The place someone is travelling to | manzil
undivided | Complete; not shared with anything else | bo'linmagan, to'liq
gravelly | Covered with small stones | shag'alli
converge | To come together from different directions | bir joyga to'planmoq
offspring | The young of an animal or person | nasl, bola
pronghorn | A fast North American mammal resembling an antelope | vilkashox (Amerika kiyigi)
terrestrial | Living on land rather than in water or air | quruqlikda yashovchi
zooplankton | Tiny animals that drift in the sea | zooplankton
predator | An animal that hunts and eats other animals | yirtqich
aphid | A tiny insect that feeds on plant sap | shira (o'simlik biti)
deplete | To use up the supply of something | tugatmoq, kamaytirmoq
host plant | A plant that an insect or parasite lives on | xo'jayin o'simlik
intricate | Very detailed and complicated | murakkab, batafsil
fatten | To make or become fatter | semirmoq, semirtirmoq
migrational | Relating to migration | migratsiyaga oid
phenomenon | A fact or event that can be observed | hodisa
wildebeest | A large African antelope, also called a gnu | antilopa gnu
detrimental | Causing harm or damage | zararli
antelope | A fast deer-like animal with horns | antilopa
sagebrush | A small silvery shrub of dry western North America | shuvoq buta
invariance | The quality of never changing | o'zgarmaslik
severity | How serious or extreme something is | qattiqlik, jiddiylik
constriction | A narrowing that restricts movement | torayish, siqilish
bounty | A large or generous supply of something | mo'l-ko'lchilik
grazing | Grass and land available for animals to feed on | o'tloq, yaylov
overwinter | To spend the winter in a particular place | qishlamoq
traverse | To travel across an area | kesib o'tmoq
traversed | Travelled across | bosib o'tilgan
choke off | To block or stop something completely | to'sib qo'ymoq
jurisdiction | An area over which an authority has legal power | yurisdiksiya, hokimiyat hududi
resoluteness | Firm determination | qat'iyat
`
};
