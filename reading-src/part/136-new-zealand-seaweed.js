'use strict';
/* New Zealand Seaweed — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'new-zealand-seaweed',
  title: 'New Zealand Seaweed',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['Matching Headings', 'Flow-chart Completion', 'Matching Features'],
  subtitle: 'Call us not weeds; we are flowers of the sea',
  lettered: true,
  text: `
A Seaweed is a particularly nutritious food, which absorbs and concentrates traces of a wide variety of minerals necessary to the body's health. Many elements may occur in seaweed – aluminium, barium, calcium, chlorine, copper, iodine and iron, to name but a few – traces normally produced by erosion and carried to the seaweed beds by river and sea currents. Seaweeds are also rich in vitamins: indeed, Eskimos obtain a high proportion of their bodily requirements of vitamin C from the seaweeds they eat.

The nutritive value of seaweed has long been recognised. For instance, there is a remarkably low incidence of goitre amongst the Japanese, and for that matter, amongst our own Maori people, who have always eaten seaweeds, and this may well be attributed to the high iodine content of this food. Research into old Maori eating customs shows that jellies were made using seaweeds, fresh fruit and nuts, fuchsia and tutu berries, cape gooseberries, and many other fruits which either grew here naturally or were sown from seeds brought by settlers and explorers.

B New Zealand lays claim to approximately 700 species of seaweed, some of which have no representation outside this country. Of several species grown worldwide, New Zealand also has a particularly large share. For example, it is estimated that New Zealand has some 30 species of Gigartina, a close relative of carrageen or Irish moss. These are often referred to as the New Zealand carrageens. The gel-forming substance called agar which can be extracted from this species gives them great commercial application in seameal, from which seameal custard is made, and in cough mixture, confectionery, cosmetics, the canning, paint and leather industries, the manufacture of duplicating pads, and in toothpaste. In fact, during World War II, New Zealand Gigartina were sent to Australia to be used in toothpaste.

C Yet although New Zealand has so much of the commercially profitable red seaweeds, several of which are a source of agar (Pterocladia, Gelidium, Chondrus, Gigartina), before 1940 relatively little use was made of them. New Zealand used to import the Northern Hemisphere Irish moss (Chondrus crispus) from England and ready-made agar from Japan. Although distribution of the Gigartina is confined to certain areas according to species, it is only on the east coast of the North Island that its occurrence is rare. And even then, the east coast, and the area around Hokianga, have a considerable supply of the two species of Pterocladia from which agar is also available. Happily, New Zealand-made agar is now obtainable in health food shops.

D Seaweeds are divided into three classes determined by colour – red, brown and green – and each tends to live in a specific location. However, except for the unmistakable sea lettuce (Ulva), few are totally one colour; and especially when dry, some species can change colour quite significantly – a brown one may turn quite black, or a red one appear black, brown, pink or purple.

Identification is nevertheless facilitated by the fact that the factors which determine where a seaweed will grow are quite precise, and they therefore tend to occur in very well-defined zones. Although there are exceptions, the green seaweeds are mainly shallow-water algae; the browns belong to medium depths, and the reds are plants of the deeper water. Flat rock surfaces near mid-level tides are the most usual habitat of sea bombs, Venus' necklace and most brown seaweeds. This is also the location of the purple laver or Maori karengo, which looks rather like a reddish-purple lettuce. Deep-water rocks on open coasts, exposed only at very low tide, are usually the site of bull kelp, strap weeds and similar tough specimens. Those species able to resist long periods of exposure to the sun and air are usually found on the upper shore, while those less able to stand such exposure occur nearer to or below the low-water mark. Radiation from the sun, the temperature level, and the length of time immersed all play a part in the zoning of seaweeds.

E Propagation of seaweeds occurs by spores, or by fertilisation of egg cells. None have roots in the usual sense; few have leaves, and none have flowers, fruits or seeds. The plants absorb their nourishment through their fronds when they are surrounded by water: the base or "holdfast" of seaweeds is purely an attaching organ, not an absorbing one.

F Some of the large seaweeds maintain buoyancy with air-filled floats; others, such as bull kelp, have large cells filled with air. Some, which spend a good part of their time exposed to the air, often reduce dehydration either by having swollen stems that contain water, or they may (like Venus' necklace) have swollen nodules, or they may have a distinctive shape like a sea bomb. Others, like the sea cactus, are filled with slimy fluid or have a coating of mucilage on the surface. In some of the larger kelps, this coating is not only to keep the plant moist but also to protect it from the violent action of waves.
`,
  groups: [
    { type: 'headings', p: 1, headings: [
        'Locations and features of different seaweeds',
        'Various products of seaweeds',
        'Use of seaweeds in Japan',
        'Seaweed species around the globe',
        'Nutritious value of seaweeds',
        'Why it doesn\'t dry or sink',
        'Where to find red seaweeds',
        'Underuse of native species',
        'Mystery solved',
        'How seaweeds reproduce and grow'
      ],
      items: [
        { para: 'A', a: 'v', ev: 'The nutritive value of seaweed has long been recognised', en: 'v — Section A is entirely about food value: seaweed \'absorbs and concentrates traces of a wide variety of minerals necessary to the body\'s health\', is \'rich in vitamins\', and \'The nutritive value of seaweed has long been recognised.\' (iii is a trap — Japan is only one example inside the section.)', uz: 'v — A bo\'limi to\'liq oziqaviy qiymat haqida: dengiz o\'ti \'tanaga zarur turli minerallarni o\'ziga singdiradi\', \'vitaminlarga boy\', va \'dengiz o\'tining oziqaviy qiymati anchadan beri tan olingan\'. (iii — tuzoq: Yaponiya faqat bitta misol.)' },
        { para: 'B', a: 'ii', ev: 'cough mixture, confectionery, cosmetics, the canning, paint and leather industries', en: 'ii — Section B lists what agar from Gigartina is used for: \'seameal … cough mixture, confectionery, cosmetics, the canning, paint and leather industries, the manufacture of duplicating pads, and in toothpaste\'. That is a list of products.', uz: 'ii — B bo\'limida Gigartinadan olingan agar nimalarda ishlatilishi sanaladi: \'seameal … yo\'talga qarshi dori, qandolat, kosmetika, konserva, bo\'yoq va charm sanoati, nusxa olish yostiqchalari va tish pastasi\'. Ya\'ni mahsulotlar ro\'yxati.' },
        { para: 'C', a: 'viii', ev: 'before 1940 relatively little use was made of them', en: 'viii — Section C says that although New Zealand has plenty of profitable red seaweeds, \'before 1940 relatively little use was made of them\' and the country imported from England and Japan instead. Own species not used enough = underuse of native species.', uz: 'viii — C bo\'limida Yangi Zelandiyada foydali qizil dengiz o\'tlari ko\'p bo\'lsa-da, \'1940-yilgacha ulardan nisbatan kam foydalanilgani\' va mamlakat Angliya va Yaponiyadan import qilgani aytiladi. O\'z turlaridan yetarli foydalanmaslik = mahalliy turlarning kam ishlatilishi.' },
        { para: 'D', a: 'i', ev: 'the green seaweeds are mainly shallow-water algae; the browns belong to medium depths', en: 'i — Section D describes the three colour classes and exactly where each grows: \'the green seaweeds are mainly shallow-water algae; the browns belong to medium depths, and the reds are plants of the deeper water\', plus the factors that create these zones.', uz: 'i — D bo\'limida uch rang sinfi va ularning qayerda o\'sishi tasvirlanadi: \'yashillar asosan sayoz suv suvo\'tlari; jigarranglar o\'rta chuqurlikda, qizillar chuqurroq suv o\'simliklari\', hamda bu zonalarni belgilovchi omillar.' },
        { para: 'E', a: 'x', ev: 'Propagation of seaweeds occurs by spores, or by fertilisation of egg cells', en: 'x — Section E: \'Propagation of seaweeds occurs by spores, or by fertilisation of egg cells… The plants absorb their nourishment through their fronds.\' That is reproduction plus how they grow/feed.', uz: 'x — E bo\'limi: \'Dengiz o\'tlari sporalar yoki tuxum hujayralarining urug\'lanishi orqali ko\'payadi… O\'simliklar oziqni bargsimon qismlari orqali oladi.\' Ya\'ni ko\'payish va o\'sish.' },
        { para: 'F', a: 'vi', ev: 'maintain buoyancy with air-filled floats', en: 'vi — Section F explains flotation (\'maintain buoyancy with air-filled floats\') and protection from drying out (\'reduce dehydration\', \'coating of mucilage… to keep the plant moist\'). Not sinking + not drying.', uz: 'vi — F bo\'limi suzib turishni (\'havo bilan to\'lgan suzgichlar orqali suzuvchanlikni saqlaydi\') va qurib qolishdan himoyani (\'suvsizlanishni kamaytiradi\', \'shilimshiq qoplama… o\'simlikni nam saqlaydi\') tushuntiradi. Ya\'ni cho\'kmaydi va qurimaydi.' }
      ] },
    { type: 'flowchart', p: 1, title: 'Products made from Gigartina', limit: 3, boxes: [
        'Gigartina (also called {{}})',
        'is made into {{}}',
        'which is used to make {{}}',
        'canned or bottled food (e.g. {{}}), toothpaste, medicine and others'
      ],
      items: [
        { a: 'New Zealand carrageens|New Zealand carrageen|the New Zealand carrageens|carrageens', ev: 'These are often referred to as the New Zealand carrageens', en: 'New Zealand carrageens — \'it is estimated that New Zealand has some 30 species of Gigartina… These are often referred to as the New Zealand carrageens.\'', uz: 'New Zealand carrageens — \'Yangi Zelandiyada Gigartinaning taxminan 30 turi bor deb hisoblanadi… Ular ko\'pincha New Zealand carrageens deb ataladi.\'' },
        { a: 'agar', ev: 'The gel-forming substance called agar', en: 'agar — \'The gel-forming substance called agar which can be extracted from this species…\' Gigartina is made into agar.', uz: 'agar — \'Bu turdan ajratib olinadigan, gel hosil qiluvchi modda agar deb ataladi…\' Gigartinadan agar olinadi.' },
        { a: 'seameal', ev: 'great commercial application in seameal', en: 'seameal — agar \'gives them great commercial application in seameal, from which seameal custard is made\'. Agar → seameal → the food products below.', uz: 'seameal — agar \'seameal ishlab chiqarishda katta tijorat qo\'llanmasiga ega, undan seameal custard tayyorlanadi\'. Agar → seameal → quyidagi oziq-ovqat mahsulotlari.' },
        { a: 'seameal custard|cough mixture', ev: 'from which seameal custard is made', en: 'seameal custard — the flow chart\'s last box is canned or bottled food, and the passage gives \'seameal custard\' as what is made from seameal. (\'cough mixture\' is also accepted, as it appears in the same product list.)', uz: 'seameal custard — sxemaning oxirgi katagi konserva yoki shishadagi oziq-ovqat; matnda seamealdan \'seameal custard\' tayyorlanishi aytiladi. (\'cough mixture\' ham qabul qilinadi, chunki u ham shu ro\'yxatda.)' }
      ] },
    { type: 'matching-features', instruction: 'Classify the following descriptions as relating to green, brown or red seaweeds. Write the correct letter, A, B or C.', p: 1, listTitle: 'Types of Seaweed', options: ['Green seaweeds', 'Brown seaweeds', 'Red seaweeds'],
      items: [
        { q: 'Can resist exposure to sunlight at high-water mark', a: 'A', ev: 'Those species able to resist long periods of exposure to the sun and air are usually found on the upper shore', en: 'A — \'Those species able to resist long periods of exposure to the sun and air are usually found on the upper shore\', and \'the green seaweeds are mainly shallow-water algae\'. Upper shore / shallow water = green.', uz: 'A — \'Quyosh va havoga uzoq muddat chiday oladigan turlar odatda yuqori qirg\'oqda uchraydi\' va \'yashil dengiz o\'tlari asosan sayoz suv suvo\'tlari\'. Yuqori qirg\'oq / sayoz suv = yashil.' },
        { q: 'Grow in far open sea water', a: 'C', ev: 'the reds are plants of the deeper water', en: 'C — \'the reds are plants of the deeper water\', and \'Deep-water rocks on open coasts… \' Deeper, open water = red seaweeds.', uz: 'C — \'qizillar chuqurroq suv o\'simliklari\' va \'ochiq qirg\'oqlardagi chuqur suv toshlari…\' Chuqur, ochiq suv = qizil dengiz o\'tlari.' },
        { q: 'Share their habitat with karengo', a: 'B', ev: 'This is also the location of the purple laver or Maori karengo', en: 'B — \'Flat rock surfaces near mid-level tides are the most usual habitat of sea bombs, Venus\' necklace and most brown seaweeds. This is also the location of the purple laver or Maori karengo.\' \'This is also the location\' means karengo shares the habitat of the brown seaweeds.', uz: 'B — \'O\'rta suv sathidagi yassi tosh yuzalari — sea bombs, Venus\' necklace va aksariyat jigarrang dengiz o\'tlarining odatiy yashash joyi. Bu shuningdek karengo joylashgan joy.\' Ya\'ni karengo jigarranglar bilan bir muhitni bo\'lishadi.' }
      ] }
  ]
};
