'use strict';
/* Tulip Mania — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'tulip-mania',
  title: 'Tulip Mania',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['Matching Information', 'Multiple Choice', 'Summary Completion'],
  lettered: true,
  text: `
A Centuries before anyone ever heard of high-tech stocks such as Qualcomm, CMGI, or Cisco Systems, a tulip in 17th century Holland caused quite the stir. The Semper Augustus was a tulip of extraordinary grandeur, with midnight blue petals topped by a pure white band and highlighted with crimson flares. For the Dutch, there were few things more valuable than the Semper Augustus tulips.

B Around 1624, there were only a dozen specimens of the Semper Augustus. A man from Amsterdam owned all of the specimens. The man was offered 3,000 guilders in Dutch currency for just one bulb of the specimen. At the time, that was an absurd amount. The well-known Dutch painter Rembrandt Harmenszoon van Rijn received only about half of that amount a few years later for his The Night Watch painting. Despite the apparently exorbitant offer for just one of his tulip bulbs, the Dutch man, whose name has been lost in history, declined the offer.

C At that time, people wondered who was wackier, the man who refused to sell a tulip bulb for a fortune or the man who had offered to pay a fortune for just one bulb. This question was explored extensively by British journalist Mike Dash in his book, The Story of the World's Most Coveted Flower and the Extraordinary Passions It Aroused. In his account of tulip mania, Dash details the history behind the buzzword and, in doing so, he presents a cautionary tale for modern-day investors, who are often inclined to load up on unproven and yet-to-be-profitable stocks, similar to the tulip mania that raged in Holland in the 17th century.

D It should be pointed out that the Dutch were not the first people to go bonkers over tulips. Long before the first tulips ever bloomed in Europe, the Persians had already fallen in love with the beauty of the flower, and the rulers of the Ottoman Empire held it in the highest regard, dating back to a time around 1559. However, when the tulip finally arrived in Holland, the flower seemed to find an even more fertile ground, and not just from a horticultural standpoint.

E In the early 17th century, Holland was entering its Golden Age. Time, energy, and financial resources that had previously been used in fighting for Holland's independence from Spain were now available to be used for commerce. The city of Amsterdam was the hub of lucrative trade with the East Indies and a single voyage to the East Indies could result in substantial profits for the merchants involved in those activities. Those merchants often flaunted their success by building great estates, many landscaped with magnificent flower gardens.

F Then along came the tulip. 'It is impossible to comprehend the tulip mania without understanding just how different tulips were from every other flower known to horticulturists in the 17th century: The colours they exhibited were brighter than those of ordinary plants,’ Dash explains. Although the rarer tulips sometimes commanded higher prices, the bulbs for most ordinary tulips were sold by the pound for a modest price. Then, around 1630, a different type of tulip fancier appeared on the scene. Motivated by thoughts of great profits, these 'florists' or professional tulip traders set out to find flower enthusiasts and speculators alike. But even as the number of tulip buyers grew quickly, the supply of tulip bulbs remained stagnant. It seems that the tulip became a foil in the supply squeeze: there was no quick fix to increase the quantity of available bulbs, as it takes seven years for a tulip to grow from a seed. Even though bulbs can produce two or three offshoots annually, the mother bulb lasts only a few years.

G Tulip bulb prices continued to soar throughout the 1630s, as more speculators wedged into the market. Even people in other occupations wanted in on the tulip trading business. Weavers and farmers mortgaged their assets in order to get into the tulip market. In 1633, a farmhouse in Hoorn was sold in exchange for three rare bulbs. By 1636, the tulip trading business was flourishing so much that even 'garbage' bulbs were being sold for hundreds of guilders. Eventually, a futures market for bulbs was even established. Tulip mania reached its zenith during the winter of 1636-1637, when some bulbs were known to be bought and sold up to ten times a day. Exemplifying this mania is the story of an auction that was held to benefit seven orphans whose only asset was 70 fine tulips left by their father. One of those bulbs, a rare Violetten Admirael van Enkhuizen bulb, sold for 5,200 guilders, an all-time record. All told, the 70 flowers from that auction brought in nearly 53,000 guilders.

H There is a saying that goes, 'All good things must come to an end.’ That was certainly the case with the tulip market, which crashed quickly and spectacularly. It wasn't long after the above-mentioned orphan auction, when buyers refused to pay high asking prices at a routine bulb auction in Haarlem. In just a matter of days, the word of this auction spread all over the country, creating widespread panic among tulip traders and speculators. And, sure enough, the market for tulips crashed quickly thereafter. Tulips that had sold for 5,000 guilders only a few weeks before now fetched only 50 guilders.

I In comparing the tulip mania of the 17th century with the recent dot-com craze, there is one major difference: even at its height, the Amsterdam Stock Exchange never touched tulips. 'The speculation in tulip bulbs always existed at the margins of Dutch economic life,’ Dash points out. As tulip trading was at the periphery of the Dutch economy, the fallout had little effect on the Dutch economy. Will we be able to say the same when Wall Street's current obsession with the dot-com craze finally runs its course?
`,
  groups: [
    { type: 'matching-info', p: 1, count: 9,
      items: [
        { q: 'a reference to an individual who warned of the dangers of investing', a: 'C', ev: 'he presents a cautionary tale for modern-day investors', en: 'C. Paragraph C: “he presents a cautionary tale for modern-day investors”. “Cautionary” = warning.', uz: 'C. C-xatbosh: Dash sarmoyadorlarni ogohlantiradi.' },
        { q: 'a description of the outstanding appearance of a famous tulip', a: 'A', ev: 'with midnight blue petals topped by a pure white band and highlighted with crimson flares', en: 'A. Paragraph A: “with midnight blue petals topped by a pure white band and highlighted with crimson flares”. “Extraordinary grandeur” = outstanding appearance.', uz: 'A. A-xatbosh: Semper Augustus lolasining ko‘rinishi tasvirlangan.' },
        { q: 'a reference to another society fascinated by tulips', a: 'D', ev: 'the Persians had already fallen in love with the beauty of the flower', en: 'D. Paragraph D: “the Persians had already fallen in love with the beauty of the flower”. “Fallen in love” = fascinated.', uz: 'D. D-xatbosh: Forslar ham lolani sevgan.' },
        { q: 'a reference to the highest price offered at an auction', a: 'G', ev: 'sold for 5,200 guilders, an all-time record', en: 'G. Paragraph G: “sold for 5,200 guilders, an all-time record”. “All-time record” = the highest price.', uz: 'G. G-xatbosh: Kim oshdi savdosidagi eng baland narx aytilgan.' },
        { q: 'an incident related to the ending of \'tulip mania\'', a: 'H', ev: 'buyers refused to pay high asking prices at a routine bulb auction in Haarlem', en: 'H. Paragraph H: “buyers refused to pay high asking prices at a routine bulb auction in Haarlem”. The market crashed after this.', uz: 'H. H-xatbosh: Harlemdagi savdo “lola jinniligi”ga chek qo‘ygan.' }
      ] },
    { type: 'mcq', p: 1,
      items: [
        { q: 'What made the Semper Augustus tulip so remarkable in 17th-century Holland?', opts: ['It was owned by the most famous Dutch painter.', 'It had striking colours and was extremely rare.', 'It could grow faster than other types of tulips.', 'It was imported directly from the Ottoman Empire.'], a: 'B', ev: ['there were only a dozen specimens of the Semper Augustus', 'with midnight blue petals topped by a pure white band'], en: 'B. Paragraph B: “there were only a dozen specimens of the Semper Augustus” … “with midnight blue petals topped by a pure white band”. “Only a dozen” = extremely rare; the colours are striking.', uz: 'B. B-xatbosh: Rangi ajoyib va juda kam bo‘lgan.' },
        { q: 'What does the writer suggest about the man from Amsterdam who owned all the Semper Augustus bulbs?', opts: ['He sold them for a record-high price.', 'He used them to decorate his estate gardens.', 'He rejected an enormous offer for one bulb.', 'He painted a picture inspired by their beauty.'], a: 'C', ev: 'Despite the apparently exorbitant offer for just one of his tulip bulbs, the Dutch man, whose name has been lost in history, declined the offer', en: 'C. Paragraph B: “Despite the apparently exorbitant offer for just one of his tulip bulbs, the Dutch man, whose name has been lost in history, declined the offer”. “Declined” = rejected; “exorbitant” = enormous.', uz: 'C. B-xatbosh: U juda katta taklifni rad etgan.' },
        { q: 'According to Mike Dash, what lesson can modern investors learn from the tulip mania?', opts: ['Economic speculation often brings long-term prosperity.', 'Overconfidence in unproven assets can lead to disaster.', 'The tulip market was supported by government policies.', 'The tulip trade was central to the Dutch economy.'], a: 'B', ev: 'who are often inclined to load up on unproven and yet-to-be-profitable stocks, similar to the tulip mania', en: 'B. Paragraph C: “who are often inclined to load up on unproven and yet-to-be-profitable stocks, similar to the tulip mania”. “Cautionary tale” = it can end badly.', uz: 'B. C-xatbosh: Sinalmagan aktivlarga ishonish xavfli.' },
        { q: 'What did many weavers and farmers do during the height of tulip mania?', opts: ['They refused to take part in the trade.', 'They mortgaged their property to buy bulbs.', 'They moved abroad to grow tulips for export.', 'They worked for merchants in Amsterdam.'], a: 'B', ev: 'Weavers and farmers mortgaged their assets in order to get into the tulip market', en: 'B. Paragraph G: “Weavers and farmers mortgaged their assets in order to get into the tulip market”. “Assets” = property.', uz: 'B. G-xatbosh: Ular mulkini garovga qo‘ygan.' }
      ] },
    { type: 'summary', p: 1, title: 'The rise and fall of tulip mania', limit: 2, prose: 'In the early 17th century, the Dutch Republic entered its {{}}, a time of commercial prosperity. The arrival of the tulip coincided with this period, and its bright colours made it unlike any other {{}}. As more traders joined the market, demand grew while the supply remained limited, leading prices to rise dramatically. However, the market eventually {{}}, and bulbs that once sold for thousands of guilders fetched only {{}} guilders.', instruction: 'Complete the summary below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.',
      items: [
        { a: 'Golden Age', ev: 'In the early 17th century, Holland was entering its Golden Age', en: 'Golden Age. Paragraph E: “In the early 17th century, Holland was entering its Golden Age”. It was a time of commerce.', uz: 'Golden Age. E-xatbosh: Gollandiyaning “Oltin asri” (Golden Age) boshlangan.' },
        { a: 'flower', ev: 'how different tulips were from every other flower known to horticulturists in the 17th century', en: 'flower. Paragraph F: “how different tulips were from every other flower known to horticulturists in the 17th century”. “Different from” = unlike.', uz: 'flower. F-xatbosh: Lola boshqa har qanday guldan (flower) farq qilgan.' },
        { a: 'crashed|crashed quickly', ev: 'the market for tulips crashed quickly thereafter', en: 'crashed. Paragraph H: “the market for tulips crashed quickly thereafter”. The same verb is used.', uz: 'crashed. H-xatbosh: Bozor qulagan (crashed).' },
        { a: '50', ev: 'Tulips that had sold for 5,000 guilders only a few weeks before now fetched only 50 guilders', en: '50. Paragraph H: “Tulips that had sold for 5,000 guilders only a few weeks before now fetched only 50 guilders”. “Fetched” = were sold for.', uz: '50. H-xatbosh: Narx 50 guldenga tushgan.' }
      ] }
  ],
  vocab: `
stir (n) | excitement or shock | shov-shuv
grandeur (n) | impressive beauty | ulug‘vorlik
specimen {specimens} (n) | a single example of something | nusxa, namuna
exorbitant (adj) | much too high (of a price) | haddan ortiq qimmat
coveted {Coveted} (adj) | wanted very much | orzu qilingan
inclined (adj) | likely to do something | moyil
lucrative (adj) | producing a lot of money | serdaromad
flaunt {flaunted} (v) | to show off | ko‘z-ko‘z qilmoq
speculator {speculators} (n) | a person who buys hoping prices will rise | chayqovchi
stagnant (adj) | not growing or changing | o‘zgarmay turgan
soar (v) | to rise very quickly | keskin oshmoq
mortgage {mortgaged} (v) | to use property to get a loan | garovga qo‘ymoq
zenith (n) | the highest point | cho‘qqi
periphery (n) | the outer edge | chekka
fallout (n) | the bad results of something | salbiy oqibat
`
};
