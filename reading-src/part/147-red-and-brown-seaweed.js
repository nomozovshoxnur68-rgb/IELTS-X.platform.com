'use strict';
/* Red and Brown Seaweed — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'red-and-brown-seaweed',
  title: 'Red and Brown Seaweed',
  passageLabel: 'Passage 2',
  plan: 'ultra',
  cardTypes: ['Matching Headings', 'Multiple Choice', 'Sentence Completion'],
  images: ['/assets/img/reading-part/red-brown-seaweed.jpg'],
  lettered: true,
  text: `
A Red and brown seaweeds are highly successful marine organisms that can be found in many shallow seas. Although they have many plant-like features, red and brown seaweeds are not true plants. Like plants, they obtain food by photosynthesis using solar energy, converting this energy into organic matter. But unlike plants, they use pigments other than chlorophyll to trap the sunlight, hence their red and brown colours. There is disagreement among scientists on how to classify them. Some regard red and brown seaweeds as algae (simple photosynthetic organisms) and green seaweeds as plants, others view all seaweeds as algae, there are even some who classify all seaweeds as types of plants.

B Red and brown seaweeds live in and are supported by water, so they have no need for strong skeletal supports or moisture-retaining tissues. Some seaweeds have stiff stalks, and others have chambers filled with gas, called pneumatophores, that hold up their long leaves towards the light and away from grazing sea-bed animals. Unlike most plants, red and brown seaweeds do not need roots to absorb water and nutrients – they absorb nutrients directly from the water and photosynthesise over their entire surface. Instead of roots, seaweeds have an anchor called a holdfast. Red and brown seaweeds vary enormously in form from a minute single cell to kelp which can grow to more than 100m long. Depending on the species, red and brown seaweeds can reproduce asexually by fragmenting or division – where parts of the plant break off and grow into new individuals – and sexually by producing spores.

C Red and brown seaweeds have evolved to adapt to environments which are often challenging. As well as having to protect themselves from animals hunting for food, seashore and rock pool species need to cope with daily and seasonal extremes of moisture, temperature and salt levels. This is particularly the case on tidal shorelines, where the sea comes in and out on a daily basis. One such adaptation is the fact that certain varieties of brown seaweed have developed a resistance to drying out, so they can live higher up the beach than many other varieties. Although they may dry out at low tide, these species can rapidly absorb seawater and resume photosynthesis as soon as the tide returns. Other seashore brown seaweeds produce mucus, both to protect them from drying out and to deter animals from grazing on them. Some seaweeds are annuals, growing, reproducing and dying within a year. Others have parts which produce new leaves or fronds every year. Some red seaweeds that colonise disturbed areas have even developed two distinct phases during the year. During the calm season they produce long leaves which disappear when the weather turns stormy, leaving a dried-out substance which is resistant to wind but which protects the seaweed, thereby enabling it to grow the following year.

D Red and brown seaweeds thrive in fast-moving water on exposed coasts or on current-swept sea beds. In cooler places, they often dominate rocky seashores. There are other varieties which are not attached to the ocean floor. Some of these grow in sheltered lagoons, while others grow in soft mud, anchoring themselves into the mud. Because of light limitations, seaweeds do not usually grow below 30m deep. However, in the clearest waters, such as the Mediterranean, they can grow below 100m. The red seaweeds are better suited to these conditions as they have pigments that enable them to grow in deeper water and cope with darker, shadier conditions. Although most red seaweeds are more suited to cooler conditions, there is one variety, the coralline, which is found in shallow sunny waters with temperatures ranging between 23 and 29 degrees Celsius. Although it grows only 10-30mm a year, it is instrumental in cementing coral reefs and in building other carbonate reefs.

E The most unusual unattached variety is the brown sargassum or gulfweed, found mainly in the Sargasso Sea in the North Atlantic Ocean. This species floats at the surface of the open ocean, forming the basis for a unique ecosystem. Due to the specific ocean currents in this region, large mats of yellow-brown sargassum seaweed float on its surface, offering shelter and food for communities of small crustaceans and fish, including freshwater eels. A very specialised organism which relies on the sargassum is the Sargassumfish. This frog-like creature has evolved fins on its chest which can grasp clumps of weed and enable it to scramble around the seaweed mats and hunt for prey. It is also thought that the seaweed mats have an important role in long-distance transport of marine life to isolated islands.

F Seaweed not only affects marine life, but also impacts on human lives in many ways. It plays a vital role in economies around the world, particularly in places such as Zanzibar, a series of islands close to Tanzania in Africa. Harvesting the seaweed provides much-needed jobs for the local women here, making them financially independent. The uses of seaweed worldwide are far-reaching - from food production as a fertiliser in farming to its use in gels, cosmetics and pharmaceutical products.
`,
  groups: [
    { type: 'headings', p: 2, headings: [
        'Anatomy of seaweed',
        'Survival strategies of seaweed',
        'Providing a unique habitat for other species',
        'Conflict of opinions',
        'Effects of climate change on seaweed',
        'Varied habitats and distribution',
        'The commercial importance of seaweed'
      ],
      items: [
        { para: 'A', a: 'iv', ev: 'There is disagreement among scientists on how to classify them', en: 'iv. Paragraph A: “There is disagreement among scientists on how to classify them”.', uz: 'iv. A xatbosh: olimlar ularni qanday tasniflash borasida «kelisha olmaydi» — fikrlar to‘qnashuvi.' },
        { para: 'B', a: 'i', ev: [
          'Some seaweeds have stiff stalks, and others have chambers filled with gas, called pneumatophores',
          'Instead of roots, seaweeds have an anchor called a holdfast'
        ], en: 'i. Paragraph B: “Instead of roots, seaweeds have an anchor called a holdfast” — B describes stalks, gas-filled chambers and holdfasts — the body structure.', uz: 'i. B xatbosh: B xatbosh suvo‘tining «tuzilishi»: poya, gazli kameralar, holdfast.' },
        { para: 'C', a: 'ii', ev: 'Red and brown seaweeds have evolved to adapt to environments which are often challenging', en: 'ii. Paragraph C: “Red and brown seaweeds have evolved to adapt to environments which are often challenging”.', uz: 'ii. C xatbosh: qiyin sharoitga «moslashish» usullari — omon qolish strategiyalari.' },
        { para: 'D', a: 'vi', ev: 'Red and brown seaweeds thrive in fast-moving water on exposed coasts or on current-swept sea beds', en: 'vi. Paragraph D: “Red and brown seaweeds thrive in fast-moving water on exposed coasts or on current-swept sea beds” — various places and depths.', uz: 'vi. D xatbosh: D xatbosh turli «yashash joylari» va chuqurliklar haqida.' },
        { para: 'E', a: 'iii', ev: 'forming the basis for a unique ecosystem', en: 'iii. Paragraph E: “forming the basis for a unique ecosystem”.', uz: 'iii. E xatbosh: sargassum boshqa jonzotlar uchun «noyob ekotizim» asosini tashkil qiladi.' },
        { para: 'F', a: 'vii', ev: 'It plays a vital role in economies around the world', en: 'vii. Paragraph F: “It plays a vital role in economies around the world”.', uz: 'vii. F xatbosh: suvo‘tlar dunyo «iqtisodiyotida» muhim rol o‘ynaydi.' }
      ] },
    { type: 'mcq-multi', p: 2,
      items: [
        { q: 'Which TWO of the following are features of brown seaweed which help them cope with changing conditions on a tidal beach?', opts: [
          'They have internal cells which store moisture.',
          'They grow close together in certain areas of the beach.',
          'They react quickly to changing water levels.',
          'They can survive in a dry environment for several days at a time.',
          'They discourage other wildlife from feeding on them.'
        ], a: 'C,E', ev: ['these species can rapidly absorb seawater and resume photosynthesis as soon as the tide returns', 'to deter animals from grazing on them'], en: 'C. Paragraph C: “these species can rapidly absorb seawater and resume photosynthesis as soon as the tide returns”. E. Paragraph C: “to deter animals from grazing on them”.', uz: 'C. C xatbosh: suv qaytishi bilan ular dengiz suvini «tez» shimadi. E. C xatbosh: shilliq hayvonlarni ularni «yeyishdan qaytaradi».' }
      ] },
    { type: 'mcq-multi', p: 2,
      items: [
        { q: 'Which TWO of the following statements are true of the red seaweed called coralline?', opts: [
          'It is found in warm waters.',
          'It grows at a rapid rate.',
          'It tends to grow in deep parts of the ocean.',
          'It survives best in shady conditions.',
          'It plays a part in the construction of various reefs.'
        ], a: 'A,E', ev: [
          'found in shallow sunny waters with temperatures ranging between 23 and 29 degrees Celsius',
          'it is instrumental in cementing coral reefs and in building other carbonate reefs'
        ], en: 'A. Paragraph D: “found in shallow sunny waters with temperatures ranging between 23 and 29 degrees Celsius”. E. Paragraph D: “it is instrumental in cementing coral reefs and in building other carbonate reefs”.', uz: 'A. D xatbosh: coralline 23–29 °C li «iliq» sayoz suvlarda o‘sadi. E. D xatbosh: u marjon va karbonat «riflarni qurishda» muhim rol o‘ynaydi.' }
      ] },
    { type: 'sentence', p: 2, limit: 1,
      items: [
        { q: 'Red and brown seaweeds range from 100m-long giant kelp to tiny organisms consisting of only one ____.', a: 'cell', ev: 'from a minute single cell to kelp which can grow to more than 100m long', en: 'cell. Paragraph B: “from a minute single cell to kelp which can grow to more than 100m long”.', uz: 'cell. B xatbosh: eng kichigi bitta «hujayra»dan iborat.' },
        { q: 'The clear waters of the ____ are one of the few places where seaweeds grow at depths of more than 30 metres.', a: 'Mediterranean|the Mediterranean', ev: 'in the clearest waters, such as the Mediterranean, they can grow below 100m', en: 'Mediterranean. Paragraph D: “in the clearest waters, such as the Mediterranean, they can grow below 100m”.', uz: 'Mediterranean. D xatbosh: «O‘rta yer dengizi» kabi tiniq suvlarda 100 m dan chuqurroqda o‘sadi.' },
        { q: 'The Sargassum fish has developed special ____ which help it to climb onto the seaweed to search for food.', a: 'fins', ev: 'This frog-like creature has evolved fins on its chest which can grasp clumps of weed and enable it to scramble around the seaweed mats and hunt for prey', en: 'fins. Paragraph E: “This frog-like creature has evolved fins on its chest which can grasp clumps of weed and enable it to scramble around the seaweed mats and hunt for prey”.', uz: 'fins. E xatbosh: baliqning ko‘kragida suvo‘tni ushlaydigan «suzgichlar» rivojlangan.' }
      ] }
  ]
};
