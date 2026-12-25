'use strict';
/* Skyscraper Farming — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'skyscraper-farming',
  title: 'Skyscraper Farming',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['Matching Headings', 'Sentence Completion', 'Matching Features'],
  subtitle: 'Could vertical farms in city towers feed the world?',
  lettered: true,
  text: `
A Today's environmental scientists are in no doubt that the world's resources of fertile soil are rapidly deteriorating, and new land for agriculture is becoming ever more sparse. Intensive farming, urbanization, desertification and sea-level rises are all putting growing pressure on the planet's agricultural land and therefore on food supplies. Currently 4 per cent of the world's 11.5 million hectares of cultivated land has already undergone human-induced soil degradation, particularly through erosion, according to a recent study by the UK Government Office for Science.

B The global population is expected to exceed nine billion by 2050 – up a third from today's level – and studies suggest that food production will have to go up by 70 per cent if we are to feed all of those new mouths. This means that scientists will have to develop new ways of growing crops if we are to avoid a humanitarian crisis. Indeed, UN Food and Agriculture Organization figures suggest that the number of undernourished people is already growing. And with escalating climate change, crop yields in many areas have been affected.

C With this in mind, some scientists and agricultural experts are advocating an innovative alternative to traditional farming whereby skyscrapers packed with shelf-based systems for growing vegetables on each storey – known as 'vertical farms' – could hold the key to revolutionizing agriculture. Columbia University professor Dickson Despommier claims that vertical farming could boost crop yields many times over. A single 20-storey vertical farm could theoretically feed 50,000 people, according to Despommier. And if the theory translates into reality as proposed, 160 skyscraper-sized vertical farms could feed the entire population of New York City, while 180 would be needed to feed London, 289 to feed Cairo and 302 to feed Kolkata.

D It's a compelling vision, and one that has already been put into practice in Asia, albeit on a smaller scale. "But there are problems such as initial investment and operating costs being too great," says a spokesman for Japan's Ministry of Agriculture, Forestry and Fisheries. Nevertheless, Tokyo-based mushroom producer Hokuto Corporation is a model example of how a vertical farm can be profitable. With 28 vertical mushroom farms operating across the country, it produces some 68,000 tons of mushrooms annually. "Vertical mushroom farms have more advantages than ground-level farms," says Hokuto's Ted Yamanoko, who goes on to highlight the relative cost-effectiveness of his organization's farming practices together with reduced emissions of greenhouse gases.

E And the impact of vertical farms could extend beyond feeding established urban populations. Despommier sees them as being capable of helping centres of displaced persons – such as refugee camps – in much the same way that Mobile Army Surgical Hospital (MASH) units are deployed in emergency situations. "Developing an emergency-response system for crop production inside specially constructed modular and highly transportable greenhouses would allow for humanitarian interventions, at least for refugees that are forced out of their countries by political turmoil," he says. "If you have three or four storeys of food already growing someplace, they could become mobile units that could be picked up by helicopters and dropped into the middle of a crisis zone. The food would be ready to pick and eat. It could be designed to supply people with all the nutrition they need to make it through the crisis."

F But it isn't only about increasing food production. Despommier is concerned about the harm which farming has done to the world's landscape over a relatively short time span, particularly the elimination of hardwood forests. "Farming is only 10,000 years old," he points out. "We have been a species for over 200,000 years. Producing food in tall buildings will allow us for the first time to feed everyone on earth and still return land to its original ecological function." Natalie Jeremijenko, associate professor at New York University, agrees. "The challenge that we have now is how we can design urban agriculture systems that not only reduce food miles, but also improve the world's ecosystems," she says. By significantly reducing the amount of land required for food production, vertical farms could help to enrich biodiversity. And according to Jeremijenko, this can, in turn, help to improve the productivity of conventional farms, as the health of agricultural land is often tied to the health of the surrounding ecosystems. Furthermore, vertical farming could dramatically cut the utilization of fossil fuels and also reduce geopolitical tensions in countries where poor farming conditions cause conflict and malnutrition.
`,
  groups: [
    { type: 'headings', p: 2, headings: [
        'Potential production capacities of vertical farms',
        'Opposition to new ideas about food production',
        'A successful application of vertical farming technology',
        'The potential to provide urgent relief',
        'The original inspiration for vertical farming',
        'Various environmental benefits of vertical farming',
        'An increasing problem for farmers worldwide',
        'A return to traditional farming methods',
        'A rising demand of food'
      ],
      items: [
        { para: 'A', a: 'vii', ev: 'human-induced soil', en: 'vii — Paragraph A is entirely about soil being lost: fertile soil \'rapidly deteriorating\', new land \'ever more sparse\', and 4% of cultivated land already degraded. That is a growing problem affecting farmers everywhere.', uz: 'vii — A paragrafi butunlay tuproq yo\'qolishi haqida: unumdor tuproq \'tez yomonlashmoqda\', yangi yer \'tobora kam\', ekin yerining 4% allaqachon buzilgan. Bu butun dunyo fermerlari uchun ortib borayotgan muammo.' },
        { para: 'B', a: 'ix', ev: 'up a third from today\'s level', en: 'ix — Paragraph B is about demand: population \'expected to exceed nine billion by 2050\' and food production must rise by 70 per cent. The focus is rising demand for food.', uz: 'ix — B paragrafi talab haqida: aholi \'2050 yilga borib to\'qqiz milliarddan oshadi\' va oziq-ovqat ishlab chiqarish 70 foizga oshishi kerak. Diqqat markazida oziq-ovqatga talabning o\'sishi.' },
        { para: 'C', a: 'i', ev: 'A single 20-storey vertical farm could theoretically feed 50,000 people', en: 'i — Paragraph C is full of production figures: a 20-storey farm could feed 50,000 people, 160 farms for New York, 180 for London. These are potential production capacities.', uz: 'i — C paragrafi ishlab chiqarish raqamlariga to\'la: 20 qavatli ferma 50 000 kishini boqishi mumkin, Nyu-York uchun 160 ta, London uchun 180 ta ferma. Bular potentsial ishlab chiqarish quvvatlari.' },
        { para: 'D', a: 'iii', ev: 'Hokuto Corporation is a model example of how a vertical farm can be', en: 'iii — Paragraph D gives a real, working case: Hokuto Corporation with 28 vertical mushroom farms producing 68,000 tons a year. That is a successful application of the technology.', uz: 'iii — D paragrafida haqiqiy ishlayotgan misol beriladi: Hokuto kompaniyasi 28 ta vertikal qo\'ziqorin fermasi bilan yiliga 68 000 tonna ishlab chiqaradi. Bu texnologiyaning muvaffaqiyatli qo\'llanilishi.' },
        { para: 'E', a: 'iv', ev: 'picked up by helicopters and dropped into the middle of a crisis zone', en: 'iv — Paragraph E is about emergency use: mobile units \'picked up by helicopters and dropped into the middle of a crisis zone\' for refugees. That is urgent relief.', uz: 'iv — E paragrafi favqulodda foydalanish haqida: qochqinlar uchun \'vertolyotlar ko\'tarib, inqiroz zonasi o\'rtasiga tashlaydigan\' mobil bloklar. Bu shoshilinch yordam.' },
        { para: 'F', a: 'vi', ev: 'return land to its original', en: 'vi — Paragraph F lists environmental gains: returning land to its ecological function, enriching biodiversity, cutting fossil fuel use and reducing food miles.', uz: 'vi — F paragrafida ekologik foydalar sanaladi: yerni ekologik vazifasiga qaytarish, biologik xilma-xillikni boyitish, qazib olinadigan yoqilg\'idan foydalanishni kamaytirish.' }
      ] },
    { type: 'sentence', p: 2, limit: 2,
      items: [
        { q: 'A UK government study found that ____ is a significant factor contributing to worldwide levels of soil degradation.', a: 'erosion', ev: 'particularly through', en: 'EROSION — Paragraph A: \'has already undergone human-induced soil degradation, particularly through erosion, according to a recent study by the UK Government Office for Science.\' \'particularly\' = the significant factor.', uz: 'EROSION — A paragrafi: \'inson keltirib chiqargan tuproq buzilishiga, ayniqsa eroziya orqali, uchragan — Buyuk Britaniya hukumati Fan Idorasining so\'nggi tadqiqotiga ko\'ra.\' \'Particularly\' = asosiy omil.' },
        { q: 'Disadvantages of vertical farming projects include the expense of setting them up, as well as their high ____.', a: 'operating costs|operating cost', ev: 'initial investment and operating costs being too great', en: 'OPERATING COSTS — Paragraph D: \'there are problems such as initial investment and operating costs being too great\'. \'Initial investment\' = the expense of setting them up, so the second problem is operating costs.', uz: 'OPERATING COSTS — D paragrafi: \'boshlang\'ich investitsiya va operatsion xarajatlar juda katta kabi muammolar bor\'. \'Initial investment\' = qurish xarajati, demak ikkinchi muammo — operatsion xarajatlar.' },
        { q: '____ could potentially be used to take vertical farming facilities to areas where there is a critical food shortage.', a: 'helicopters|helicopter', ev: 'they could become mobile units that could be picked up by helicopters', en: 'HELICOPTERS — Paragraph E: \'they could become mobile units that could be picked up by helicopters and dropped into the middle of a crisis zone.\'', uz: 'HELICOPTERS — E paragrafi: \'ular vertolyotlar ko\'tarib, inqiroz zonasi o\'rtasiga tashlab ketadigan mobil bloklarga aylanishi mumkin.\'' }
      ] },
    { type: 'matching-features', p: 2, listTitle: 'List of People', nb: true, options: ['Dickson Despommier', 'Ted Yamanoko', 'Natalie Jeremijenko'],
      items: [
        { q: 'Vertical farming can have financial benefits.', a: 'B', ev: 'the relative cost-effectiveness of his organization\'s farming practices', en: 'B — Ted Yamanoko of Hokuto \'highlights the relative cost-effectiveness of his organization\'s farming practices\'. Cost-effectiveness = financial benefits.', uz: 'B — Hokutodan Ted Yamanoko \'o\'z tashkiloti dehqonchiligining nisbatan tejamkorligini ta\'kidlaydi\'. Tejamkorlik = moliyaviy foyda.' },
        { q: 'Traditional farming has had a negative effect on the natural world.', a: 'A', ev: 'the harm which farming has done to the world\'s landscape', en: 'A — Despommier \'is concerned about the harm which farming has done to the world\'s landscape... particularly the elimination of hardwood forests.\'', uz: 'A — Despommye \'dehqonchilikning dunyo landshaftiga yetkazgan zarari, ayniqsa qattiq yog\'ochli o\'rmonlarning yo\'q qilinishi haqida xavotirda.\'' },
        { q: 'Vertical farming could dramatically increase world food production.', a: 'A', ev: 'crop yields many times over', en: 'A — Despommier \'claims that vertical farming could boost crop yields many times over\' and that one 20-storey farm could feed 50,000 people.', uz: 'A — Despommye \'vertikal dehqonchilik hosildorlikni ko\'p barobar oshirishi mumkinligini\' va bitta 20 qavatli ferma 50 000 kishini boqishini aytadi.' },
        { q: 'Traditional farms may benefit from wider use of vertical farming.', a: 'C', ev: 'help to improve the productivity of', en: 'C — Jeremijenko says richer biodiversity \'can, in turn, help to improve the productivity of conventional farms\'. Conventional farms = traditional farms.', uz: 'C — Yeremiyenko boyroq biologik xilma-xillik \'o\'z navbatida an\'anaviy fermalarning hosildorligini oshirishga yordam berishi mumkin\' deydi. Conventional = an\'anaviy.' }
      ] }
  ],
  vocab: `
deteriorate | To become progressively worse in quality | yomonlashmoq, buzilmoq
sparse | Present only in small amounts; thinly spread | kam, siyrak
intensive | Using a lot of effort or resources in a small area | jadal, intensiv
urbanization | The growth of towns and cities | urbanizatsiya, shaharlashuv
desertification | The process by which fertile land becomes desert | cho'llanish
cultivated | Prepared and used for growing crops | ekiladigan, ishlov berilgan
degradation | The process of something being damaged or made worse | buzilish, yemirilish
erosion | The gradual wearing away of soil by wind or water | eroziya, yemirilish
exceed | To be greater than a particular number or amount | oshib ketmoq
humanitarian | Concerned with reducing human suffering | insonparvarlik, gumanitar
undernourished | Not having enough food for good health | to'yib ovqatlanmagan
escalating | Increasing rapidly in intensity or seriousness | kuchayib borayotgan
yield | The amount of a crop produced | hosil; hosil bermoq
advocate | To publicly support an idea or course of action | yoqlab chiqmoq, targ'ib qilmoq
revolutionize | To change something completely and fundamentally | tubdan o'zgartirmoq
boost | To increase or improve something | oshirmoq, ko'tarmoq
compelling | Powerful and convincing; hard to argue against | ishonarli, jozibali
albeit | Although; even though | garchi, bo'lsa-da
profitable | Making money; producing a financial gain | foydali, daromadli
emissions | Gases released into the air, especially harmful ones | chiqindi gazlar
displaced | Forced to leave one's home or country | joyidan ko'chgan
refugee | A person who has been forced to leave their country | qochqin
deploy | To move resources into position for use | joylashtirmoq, safarbar qilmoq
modular | Made of separate parts that can be joined together | modulli, qismlardan iborat
turmoil | A state of great confusion or disorder | notinchlik, tartibsizlik
nutrition | The substances in food needed for health and growth | oziqlanish, ozuqa
elimination | The complete removal of something | yo'q qilish, bartaraf etish
hardwood | Wood from broad-leaved trees such as oak | qattiq yog'ochli daraxt
ecological | Relating to the relation of living things to their environment | ekologik
food miles | The distance food travels from producer to consumer | oziq-ovqat tashish masofasi
ecosystem | All the living things in an area and their environment | ekotizim
biodiversity | The variety of plant and animal life in a habitat | biologik xilma-xillik
conventional | Following what is traditional or usual | an'anaviy
fossil fuels | Fuels such as coal, oil and gas formed from ancient remains | qazib olinadigan yoqilg'i
geopolitical | Relating to politics influenced by geography | geosiyosiy
malnutrition | Poor health caused by not eating enough good food | to'yib ovqatlanmaslik
`
};
