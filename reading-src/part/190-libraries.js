'use strict';
/* Libraries — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'libraries',
  title: 'Libraries',
  subtitle: 'What is the role of libraries in today\'s world of mass media and the internet?',
  passageLabel: 'Passage 2',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
Libraries have been in existence for thousands of years, but what is their role in today’s world of mass media and the internet?

Libraries are collections of materials containing information, ideas and works of imagination that are organised for public use and staffed by people trained to provide a service. They take many physical forms ranging from large purpose-built buildings to rooms in parent institutions and small temporary structures. They are a vital resource in an age in which people and communities desperately need to consider alternative points of view and information in order to challenge the mass media and make up their own minds.

Despite a popular misconception, libraries have never confined themselves to the collection of books. Traditionally, they have acquired a range of print-based materials, including newspapers, maps, pamphlets, illustrations and many other items. Indeed, libraries pre-dated the invention of the book. For example, the original library in Alexandria, the capital of ancient Egypt, collected papyrus scrolls, and mediaeval monasteries collected manuscripts. It was therefore widely regarded as a logical step for libraries to collect every new medium that contained information as it emerged. All forms of sound and visual recording (for example, gramophone records, cassettes, videos, CDs, and DVDs) joined the collections in many libraries as they became available. Digital formats were also quickly added to collections and there are now countless libraries around the world which have substantial collections of material in an electronic form. Many publications, such as journals, are now ‘born digital’, and a good proportion never appear in print form. Given the growth of conversion to electronic data, there are some libraries today which, to the first-time visitor, do not look like the conventional idea of a ‘library’ at all.

Although the content of the media is more important than the medium itself, an advantage of digital formats is that they allow for differential pricing, which favours libraries in the developing world. However, there is substantial cause for concern in the growing concentration of media ownership into fewer, larger corporations. It is increasingly important that libraries collect and make available the output of specialist publishers.

The services that a library provides vary according to the kind of library it is and the client groups it serves. National libraries, for example, are usually required to collect and preserve the national publishing output of the countries they serve, ensuring that it is available not only for current users, but also for future generations. Typically, they also compile a national bibliography of publications, and act as the library of last resort for items that other libraries cannot provide. They are usually assisted in their task of collecting the nation’s published output by a system called legal deposit, whereby publishers have to make copies of their publications available to the national library free of charge. Although national libraries frequently have sophisticated preservation and conservation programmes, the growth of electronic publishing has brought new challenges to this task.

Despite the fact that the services offered by libraries vary, all libraries, whether large or small, have a long tradition of working together both within countries and across national boundaries. For example, most countries have inter-library lending, whereby books and other documents not in stock at a particular library may be borrowed from another to satisfy the needs of a local user. Libraries also collaborate in areas such as collection development, so as to avoid the duplication of expensive publications and material, and to ensure comprehensive collections in a region. Digital formats have revolutionised the processes required to deliver services, and have made it easier for libraries to collaborate on a number of projects. Examples include shared electronic cataloguing, whereby many libraries share the task of preparing electronic catalogue records so that duplication of effort is avoided.

An important service that all libraries offer is access to skilled staff. Although a great deal of information is available to anyone via the internet, it can be time-consuming to locate and may also be unreliable. Much of the information that comes from an authoritative source is available only to subscribers. Library staff are able to help people identify reliable sites and can provide them with free access to paid-for sources through a licence the library holds for the site.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Libraries are essential if people today are to make informed decisions.', a: 'TRUE', ev: 'They are a vital resource in an age in which people and communities desperately need to consider alternative points of view', en: 'TRUE. Paragraph 2: “They are a vital resource in an age in which people and communities desperately need to consider alternative points of view”. “Vital” = essential; “make up their own minds” = make informed decisions.', uz: 'TRUE. 2-xatbosh: Odamlar o‘z fikrini shakllantirishi uchun kutubxonalar juda muhim manba.' },
        { q: 'Before books were invented, only the wealthy used libraries.', a: 'NOT GIVEN', ev: 'libraries pre-dated the invention of the book', en: 'NOT GIVEN. Paragraph 3: “libraries pre-dated the invention of the book”. The text does not say who used these early libraries.', uz: 'NOT GIVEN. 3-xatbosh: Kitobdan oldin ham kutubxona bo‘lgan, lekin undan kimlar foydalangani aytilmagan.' },
        { q: 'People entering a modern library for the first time may be surprised by what they see.', a: 'TRUE', ev: 'to the first-time visitor, do not look like the conventional idea of a ‘library’ at all', en: 'TRUE. Paragraph 3: “to the first-time visitor, do not look like the conventional idea of a ‘library’ at all”. A new visitor may not expect this appearance.', uz: 'TRUE. 3-xatbosh: Birinchi marta kirgan odam odatdagi kutubxonani ko‘rmaydi, bu uni hayron qoldirishi mumkin.' },
        { q: 'Many libraries receive complaints about the inter-library lending service.', a: 'NOT GIVEN', ev: 'most countries have inter-library lending', en: 'NOT GIVEN. Paragraph 6: “most countries have inter-library lending”. The service is described, but complaints are not mentioned.', uz: 'NOT GIVEN. 6-xatbosh: Xizmat tushuntirilgan, shikoyatlar haqida gap yo‘q.' },
        { q: 'Digital formats have made it more difficult for libraries to collaborate on cataloguing.', a: 'FALSE', ev: 'have made it easier for libraries to collaborate on a number of projects', en: 'FALSE. Paragraph 6: “have made it easier for libraries to collaborate on a number of projects”. Shared electronic cataloguing is given as an example.', uz: 'FALSE. 6-xatbosh: Raqamli formatlar hamkorlikni qiyinlashtirmagan, aksincha osonlashtirgan.' }
      ] },
    { type: 'notes', p: 1, title: 'The role of libraries', limit: 2, lines: ['## Library collections', 'Libraries have always collected a range of materials:', '- {{}} were kept at the library in Alexandria', '- {{}} were held at monasteries', '- sound and visual material was added to collections as it became available', '- material is now held in digital form – {{}} are an example of a ‘born digital’ publication', '## Growth of global multi-media corporations', '- conversion to digital formats makes it easier to offer {{}} to help developing countries', '- it is important for libraries to collect from {{}}', '## National libraries', '- their role is to collect a nation’s publishing output for future generations', '- they are helped in their role by the process known as {{}}', '- this means that no {{}} is made for publications received', '## Services offered by all libraries', '- books are shared between libraries through inter-library lending', '- staff provide access to paid-for internet sites that the library has a {{}} for'],
      items: [
        { a: 'papyrus scrolls|scrolls', ev: 'the original library in Alexandria, the capital of ancient Egypt, collected papyrus scrolls', en: 'papyrus scrolls. Paragraph 3: “the original library in Alexandria, the capital of ancient Egypt, collected papyrus scrolls”. These were collected before books existed.', uz: 'papyrus scrolls. 3-xatbosh: Iskandariya kutubxonasida papirus o‘ramlari saqlangan.' },
        { a: 'manuscripts', ev: 'mediaeval monasteries collected manuscripts', en: 'manuscripts. Paragraph 3: “mediaeval monasteries collected manuscripts”. “Held” = collected and kept.', uz: 'manuscripts. 3-xatbosh: O‘rta asr monastirlarida qo‘lyozmalar (manuscripts) saqlangan.' },
        { a: 'journals', ev: 'Many publications, such as journals, are now ‘born digital’', en: 'journals. Paragraph 3: “Many publications, such as journals, are now ‘born digital’”. “Such as” introduces the example.', uz: 'journals. 3-xatbosh: “Born digital” nashrlarga jurnallar (journals) misol qilingan.' },
        { a: 'differential pricing', ev: 'they allow for differential pricing, which favours libraries in the developing world', en: 'differential pricing. Paragraph 4: “they allow for differential pricing, which favours libraries in the developing world”. “Favours” = helps.', uz: 'differential pricing. 4-xatbosh: Turlicha narx (differential pricing) rivojlanayotgan mamlakatlarga qulay.' },
        { a: 'specialist publishers', ev: 'It is increasingly important that libraries collect and make available the output of specialist publishers', en: 'specialist publishers. Paragraph 4: “It is increasingly important that libraries collect and make available the output of specialist publishers”. Large corporations own more and more of the media.', uz: 'specialist publishers. 4-xatbosh: Ixtisoslashgan nashriyotlar (specialist publishers) mahsulotini yig‘ish muhim.' },
        { a: 'legal deposit', ev: 'a system called legal deposit', en: 'legal deposit. Paragraph 5: “a system called legal deposit”. “Called” = known as.', uz: 'legal deposit. 5-xatbosh: Bu tizim “legal deposit” (majburiy nusxa) deb ataladi.' },
        { a: 'charge', ev: 'publishers have to make copies of their publications available to the national library free of charge', en: 'charge. Paragraph 5: “publishers have to make copies of their publications available to the national library free of charge”. “Free of charge” = no charge is made.', uz: 'charge. 5-xatbosh: Nashriyotlar nusxani bepul (free of charge) beradi.' },
        { a: 'licence', ev: 'can provide them with free access to paid-for sources through a licence the library holds for the site', en: 'licence. Paragraph 7: “can provide them with free access to paid-for sources through a licence the library holds for the site”. The library holds a licence for the site.', uz: 'licence. 7-xatbosh: Kutubxonada pulli saytlar uchun litsenziya (licence) bor.' }
      ] }
  ],
  vocab: `
vital (adj) | extremely important | hayotiy muhim
misconception (n) | a wrong belief | noto‘g‘ri tushuncha
confine {confined} (v) | to keep within limits | cheklamoq
acquire {acquired} (v) | to get | qo‘lga kiritmoq
scroll {scrolls} (n) | a long roll of paper with writing | o‘rama qo‘lyozma
substantial (adj) | large in amount | katta, salmoqli
conventional (adj) | usual, traditional | odatiy
preserve (v) | to keep safe from damage | asrab qolmoq
compile (v) | to put together from many sources | tuzmoq, jamlamoq
sophisticated (adj) | advanced and complex | murakkab, mukammal
collaborate (v) | to work together | hamkorlik qilmoq
duplication (n) | doing or making the same thing twice | takrorlash
authoritative (adj) | that can be trusted | ishonchli, nufuzli
`
};
