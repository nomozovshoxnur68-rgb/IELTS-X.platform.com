'use strict';
/* Ambergris: The Mysterious Substance of the Sea — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'ambergris-the-mysterious-substance-of-the-sea',
  title: 'Ambergris: The Mysterious Substance of the Sea',
  subtitle: 'What is it and where does it come from?',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['Matching Features', 'Sentence Completion', 'True False Not Given'],
  text: `
Ambergris was used to perfume cosmetics in the days of ancient Mesopotamia and almost every civilization on the earth has a brush with Ambergris. Before 1,000 AD, the Chinese named ambergris lung sien hiang, “dragon’s spittle perfume,” as they think that it was produced from the drooling of dragons sleeping on rocks at the edge of a sea. The Arabs knew ambergris as anbar who believed that it is produced from springs near seas. It also gets its name from here. For centuries, this substance has also been used as a flavouring for food.

During the Middle Ages, Europeans used ambergris as a remedy for headaches, colds, epilepsy, and other ailments. In the 1851 whaling novel Moby-Dick, Herman Melville claimed that ambergris was “largely used in perfumery.” But nobody ever knew where it really came from. Experts were still guessing its origin thousands of years later, until the long ages of guesswork ended in the 1720’s, when Nantucket whalers found gobs of the costly material inside the stomachs of sperm whales. Industrial whaling quickly burgeoned. By 20th century ambergris is mainly recovered from inside the carcasses of sperm whales.

Through countless ages, people have found pieces of ambergris on sandy beaches. It was named grey amber to distinguish it from golden amber, another rare treasure. Both of them were among the most sought-after substances in the world, almost as valuable as gold. (Ambergris sells for roughly $20 a gram, slightly less than gold at $30 a gram.) Amber floats in salt water, and in old times the origin of both these substances was mysterious. But it turned out that amber and ambergris have little in common. Amber is a fossilized resin from trees that was quite familiar to Europeans long before the discovery of the New World, and prized for jewelry. Although considered a gem, amber is a hard, transparent, wholly-organic material derived from the resin of extinct species of trees, mainly pines.

To the earliest Western chroniclers, ambergris was variously thought to come from the same bituminous sea founts as amber, from the sperm of fishes or whales, from the droppings of strange sea birds (probably because of confusion over the included beaks of squid) or from the large hives of bees living near the sea. Marco Polo was the first Western chronicler who correctly attributed ambergris to sperm whales and its vomit.

As sperm whales navigate in the oceans, they often dive down to 2 km or more below the sea level to prey on squid, most famously the Giant Squid. It’s commonly accepted that ambergris forms in the whale’s gut or intestines as the creature attempts to “deal” with squid beaks. Sperm whales are rather partial to squid, but seemingly struggle to digest the hard, sharp, parrot-like beaks. It is thought their stomach juices become hyper-active trying to process the irritants, and eventually hard, resinous lumps are formed around the beaks, and then expelled from their innards by vomiting. When a whale initially vomits up ambergris, it is soft and has a terrible smell. Some marine biologists compare it to the unpleasant smell of cow dung. But after floating on the salty ocean for about a decade, the substance hardens with air and sun into a smooth, waxy, usually rounded piece of nostril heaven. The dung smell is gone, replaced by a sweet, smooth, musky and pleasant earthy aroma.

Since ambergris is derived from animals, naturally a question of ethics arises, and in the case of ambergris, it is very important to consider. Sperm whales are an endangered species, whose populations started to decline as far back as the 19th century due to the high demand for their highly emollient oil, and today their stocks still have not recovered. During the 1970’s, the Save the Whales movement brought the plight of whales to international recognition. Many people now believe that whales are “saved”. This couldn’t be further from the truth. All around the world, whaling still exists. Many countries continue to hunt whales, in spite of international treaties to protect them. Many marine researchers are concerned that even the trade in naturally found ambergris can be harmful by creating further incentives to hunt whales for this valuable substance.

One of the forms ambergris is used today is as a valuable fixative in perfumes to enhance and prolong the scent.

But nowadays, since ambergris is rare and expensive, and big fragrance suppliers that make most of the fragrances on the market today do not deal in it for reasons of cost, availability and murky legal issues, most perfumeries prefer to add a chemical derivative which mimics the properties of ambergris. As a fragrance consumer, you can assume that there is no natural ambergris in your perfume bottle, unless the company advertises this fact and unless you own vintage fragrances created before the 1980s. If you are wondering if you have been wearing a perfume with this legendary ingredient, you may want to review your scent collection. Here are a few of the top ambergris-containing perfumes: Givenchy Amarige, Chanel No. 5, and Gucci Guilty.
`,
  groups: [
    { type: 'matching-features', p: 1, listTitle: 'Categories', options: ['ambergris only', 'amber only', 'both ambergris and amber', 'neither ambergris nor amber'], instruction: 'Classify the following information as referring to one of the categories below. Write the correct letter, A, B, C or D.',
      items: [
        { q: 'being expensive', a: 'C', ev: 'Both of them were among the most sought-after substances in the world, almost as valuable as gold', en: 'C. Paragraph 3: “Both of them were among the most sought-after substances in the world, almost as valuable as gold”. “Both” = ambergris and amber.', uz: 'C. 3-xatbosh: Ikkalasi ham oltindek qimmat bo‘lgan.' },
        { q: 'adding flavor to food', a: 'A', ev: 'this substance has also been used as a flavouring for food', en: 'A. Paragraph 1: “this substance has also been used as a flavouring for food”. “This substance” = ambergris.', uz: 'A. 1-xatbosh: Ambergris ovqatga ta’m berish uchun ishlatilgan.' },
        { q: 'being used as currency', a: 'D', ev: 'almost as valuable as gold', en: 'D. Paragraph 3: “almost as valuable as gold”. They are compared with gold, but never used as money.', uz: 'D. 3-xatbosh: Hech biri pul sifatida ishlatilgani aytilmagan.' },
        { q: 'being see-through', a: 'B', ev: 'amber is a hard, transparent, wholly-organic material', en: 'B. Paragraph 3: “amber is a hard, transparent, wholly-organic material”. “Transparent” = see-through.', uz: 'B. 3-xatbosh: Faqat qahrabo (amber) shaffof.' },
        { q: 'being referred to by Herman Melville', a: 'A', ev: 'Herman Melville claimed that ambergris was “largely used in perfumery.”', en: 'A. Paragraph 2: “Herman Melville claimed that ambergris was \'largely used in perfumery.\'”. He wrote about it in Moby-Dick.', uz: 'A. 2-xatbosh: Melvill ambergris haqida yozgan.' },
        { q: 'producing a sweet smell', a: 'A', ev: 'replaced by a sweet, smooth, musky and pleasant earthy aroma', en: 'A. Paragraph 5: “replaced by a sweet, smooth, musky and pleasant earthy aroma”. “Aroma” = smell.', uz: 'A. 5-xatbosh: Ambergrisdan vaqt o‘tishi bilan yoqimli hid keladi.' }
      ] },
    { type: 'sentence', p: 1, limit: 1,
      items: [
        { q: 'Sperm whales can’t digest the ____ of the squids.', a: 'beaks', ev: 'Sperm whales are rather partial to squid, but seemingly struggle to digest the hard, sharp, parrot-like beaks', en: 'beaks. Paragraph 5: “Sperm whales are rather partial to squid, but seemingly struggle to digest the hard, sharp, parrot-like beaks”. “Struggle to digest” = can\'t digest.', uz: 'beaks. 5-xatbosh: Kitlar kalmar tumshug‘ini (beaks) hazm qila olmaydi.' },
        { q: 'Sperm whales drive the irritants out of their intestines by ____.', a: 'vomiting', ev: 'then expelled from their innards by vomiting', en: 'vomiting. Paragraph 5: “then expelled from their innards by vomiting”. “Expelled” = driven out.', uz: 'vomiting. 5-xatbosh: Kit ularni qusish (vomiting) orqali chiqaradi.' },
        { q: 'The vomit of sperm whales gradually ____ on contact with air before it has a pleasant smell.', a: 'hardens', ev: 'the substance hardens with air and sun into a smooth, waxy, usually rounded piece', en: 'hardens. Paragraph 5: “the substance hardens with air and sun into a smooth, waxy, usually rounded piece”. “With air” = on contact with air.', uz: 'hardens. 5-xatbosh: Modda havoda qotadi (hardens).' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'Most ambergris comes from the dead whales today.', a: 'NOT GIVEN', ev: 'By 20th century ambergris is mainly recovered from inside the carcasses of sperm whales', en: 'NOT GIVEN. Paragraph 2: “By 20th century ambergris is mainly recovered from inside the carcasses of sperm whales”. This is about the 20th century, not today.', uz: 'NOT GIVEN. 2-xatbosh: Hozirgi kundagi asosiy manba aytilmagan.' },
        { q: 'Ambergris is becoming more expensive than before.', a: 'NOT GIVEN', ev: 'Ambergris sells for roughly $20 a gram', en: 'NOT GIVEN. Paragraph 3: “Ambergris sells for roughly $20 a gram”. The price is not compared with the past.', uz: 'NOT GIVEN. 3-xatbosh: Narx avvalgisi bilan solishtirilmagan.' },
        { q: 'Ambergris is still a popular ingredient in perfume production today.', a: 'FALSE', ev: 'most perfumeries prefer to add a chemical derivative which mimics the properties of ambergris', en: 'FALSE. Paragraph 8: “most perfumeries prefer to add a chemical derivative which mimics the properties of ambergris”. Natural ambergris is rarely used now.', uz: 'FALSE. 8-xatbosh: Hozir parfyumeriyada uning o‘rniga kimyoviy modda ishlatiladi.' },
        { q: 'New uses of ambergris have been discovered recently.', a: 'NOT GIVEN', ev: 'One of the forms ambergris is used today is as a valuable fixative in perfumes', en: 'NOT GIVEN. Paragraph 7: “One of the forms ambergris is used today is as a valuable fixative in perfumes”. No new use is mentioned.', uz: 'NOT GIVEN. 7-xatbosh: Yangi qo‘llanish usullari haqida gap yo‘q.' }
      ] }
  ],
  vocab: `
spittle (n) | liquid in the mouth | so‘lak
remedy (n) | a cure | davo
ailment {ailments} (n) | an illness that is not serious | xastalik
burgeon {burgeoned} (v) | to grow quickly | tez rivojlanmoq
carcass {carcasses} (n) | the body of a dead animal | o‘lik hayvon tanasi
sought-after (adj) | wanted by many people | talab yuqori bo‘lgan
resin (n) | a sticky substance from trees | smola
extinct (adj) | no longer existing | yo‘q bo‘lib ketgan
attribute {attributed} (v) | to say that something comes from | nisbat bermoq
expel {expelled} (v) | to force out | chiqarib yubormoq
ethics (n) | moral principles | axloq
plight (n) | a difficult situation | og‘ir ahvol
incentive {incentives} (n) | something that encourages action | rag‘bat
enhance (v) | to improve | kuchaytirmoq
murky (adj) | not clear | noaniq, xira
`
};
