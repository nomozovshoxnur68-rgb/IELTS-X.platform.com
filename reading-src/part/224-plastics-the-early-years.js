'use strict';
/* Plastics: The Early Years — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'plastics-the-early-years',
  title: 'Plastics: The Early Years',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['Sentence Endings', 'Summary Completion'],
  text: `
Plastics affect our lives - from packaging to cutting-edge technologies in cars and computers, from new textiles to replacements for worn-out parts of our bodies. But none of the applications and innovations we take for granted would have been possible if it weren't for the early scientists who developed and refined the material.

The first man-made plastic, Parkesine, was unveiled in London in 1862. This was an organic material derived from cellulose that once heated could be moulded, and on cooling retained its shape until it was reheated. But because of the high cost of raw materials, production soon came to an end.

During the 19th century, the game of billiards became so popular that thousands of elephants were killed for their ivory – used to make billiard balls. A replacement, celluloid, was found by an American, Hyatt, in 1866. On spilling a bottle of collodion, he discovered that the material congealed into a tough, flexible film. He then used it to produce billiard balls, but they shattered once they hit each other, a problem subsequently solved by the addition of camphor. Celluloid was the first thermoplastic: a substance that can be moulded under heat and pressure. Celluloid was later used in the first flexible photographic film for still and motion pictures.

Rayon, another modified cellulose, was first developed in 1891 by Frenchman Bernigaut, while searching for a way to produce man-made silk. Bernigaut noticed that silkworms secrete a liquid that hardens upon exposure to air and turns into silk. He produced a liquid with similar characteristics, which could then be processed to form fibres that could be spun and would feel like silk. The only problem with his new invention was that it was highly flammable. This problem was later solved by another scientist.

The first completely synthetic man-made substance was discovered in 1907, when Baekeland, a New York chemist, developed a liquid resin that he named Bakelite. All previous plastics could be melted down innumerable times and reformed. Bakelite, however, had the advantage that once shaped, it would never melt or burn. It could also be added to almost any material - such as softwood - and would instantly make it more durable and effective. This new material began to be used for a wide range of products.

Cellophane was discovered by Brandenberger, a Swiss textile engineer. He wanted to apply a clear flexible film to fabrics, such as tablecloths, so that they could be cleaned easily. In 1913 he succeeded by using Viscose (now known as Rayon), but this made the material too stiff to be of any use.

Brandenberger saw another potential use, though. He produced sheets of it, which he marketed as Cellophane. This could be used as a clear layer of packaging for any product - the first fully flexible, waterproof wrap.

The 1920s witnessed a 'plastics craze', as the use of cellophane spread throughout the world. Nylon, initially discovered in Germany, was developed in the USA. Its toughness made it a suitable replacement for animal hair in toothbrushes, and when nylon stockings were launched in 1939, they gained great public acceptance.

In 1933 Fawcett and Gibson, two British organic chemists working for the company ICI, discovered polyethylene while testing various chemicals. An attempt to trigger a reaction between ethylene and benzaldehyde under high pressure went wrong when the testing seemed to spring a leak. Upon opening the tube the scientists found a waxy, plastic-like substance, polyethylene. After further experimentation and analysis, they discovered that while the process did have a small leak, the main cause of pressure loss was a polymerization process that combined elements. In 1936, ICI developed a compressor that made possible the production of vast quantities of polyethylene. Polyethylene played a key role during World War II in the 1940s - first as an underwater cable coating and then as insulation for radar. As polyethylene was very much lighter than the materials traditionally used for the latter purpose, it was now possible for the first time to place radar on planes. This helped in the detection of enemy bombers at night.

After the war the material became very popular with consumers, and it is currently the largest volume plastic in the world, used to make a wide range of common items, such as plastic food storage containers.
`,
  groups: [
    { type: 'endings', p: 1, endings: ['was developed as a substitute for a natural fibre.', 'became very popular when a product made of it was launched.', 'was too expensive to manufacture.', 'combined animal and synthetic products.', 'was initially intended to protect cloth.', 'was regarded with suspicion by the general public.', 'broke when first used for its intended purpose.', 'was the first plastic that permanently retained its shape after being moulded.'],
      items: [
        { q: 'Parkesine', a: 'C', ev: 'because of the high cost of raw materials, production soon came to an end', en: 'C. Paragraph 2: “because of the high cost of raw materials, production soon came to an end”. “High cost” = too expensive.', uz: 'C. 2-xatbosh: Xomashyo qimmat bo‘lgani uchun ishlab chiqarish to‘xtagan.' },
        { q: 'Celluloid', a: 'G', ev: 'He then used it to produce billiard balls, but they shattered once they hit each other', en: 'G. Paragraph 3: “He then used it to produce billiard balls, but they shattered once they hit each other”. “Shattered” = broke.', uz: 'G. 3-xatbosh: Bilyard sharlari birinchi urilishdayoq singan.' },
        { q: 'Rayon', a: 'A', ev: 'while searching for a way to produce man-made silk', en: 'A. Paragraph 4: “while searching for a way to produce man-made silk”. Silk is a natural fibre.', uz: 'A. 4-xatbosh: U tabiiy ipak o‘rniga yaratilgan.' },
        { q: 'Bakelite', a: 'H', ev: 'had the advantage that once shaped, it would never melt or burn', en: 'H. Paragraph 5: “had the advantage that once shaped, it would never melt or burn”. “All previous plastics could be melted down”.', uz: 'H. 5-xatbosh: Bakelit shaklini doimiy saqlagan birinchi plastik.' },
        { q: 'Cellophane', a: 'E', ev: 'He wanted to apply a clear flexible film to fabrics, such as tablecloths, so that they could be cleaned easily', en: 'E. Paragraph 6: “He wanted to apply a clear flexible film to fabrics, such as tablecloths, so that they could be cleaned easily”. “Fabrics” = cloth.', uz: 'E. 6-xatbosh: Dastlab maqsad matoni himoya qilish bo‘lgan.' },
        { q: 'Nylon', a: 'B', ev: 'when nylon stockings were launched in 1939, they gained great public acceptance', en: 'B. Paragraph 8: “when nylon stockings were launched in 1939, they gained great public acceptance”. Stockings are the product.', uz: 'B. 8-xatbosh: Neylon paypoqlar chiqqach, juda ommalashgan.' }
      ] },
    { type: 'summary', p: 1, title: 'Polyethylene', limit: 1, prose: 'In 1933, two organic chemists applied extreme {{}} to ethylene and benzaldehyde, to discover what {{}} would occur. The experiment was spoiled by a minor {{}} during the test process, but the scientists found that polyethylene had been created. A {{}} was built to manufacture polyethylene on a large scale. The material was later used as a {{}} for submarine cables and to provide {{}} in radar systems, allowing them to be carried on {{}}',
      items: [
        { a: 'pressure', ev: 'An attempt to trigger a reaction between ethylene and benzaldehyde under high pressure', en: 'pressure. Paragraph 9: “An attempt to trigger a reaction between ethylene and benzaldehyde under high pressure”. “High” = extreme.', uz: 'pressure. 9-xatbosh: Tajriba yuqori bosimda (pressure) o‘tkazilgan.' },
        { a: 'reaction', ev: 'An attempt to trigger a reaction between ethylene and benzaldehyde', en: 'reaction. Paragraph 9: “An attempt to trigger a reaction between ethylene and benzaldehyde”. They tested what would happen.', uz: 'reaction. 9-xatbosh: Ular qanday reaksiya (reaction) bo‘lishini sinagan.' },
        { a: 'leak', ev: 'the process did have a small leak', en: 'leak. Paragraph 9: “the process did have a small leak”. “Small” = minor.', uz: 'leak. 9-xatbosh: Tajribada kichik sizib chiqish (leak) bo‘lgan.' },
        { a: 'compressor', ev: 'ICI developed a compressor that made possible the production of vast quantities of polyethylene', en: 'compressor. Paragraph 9: “ICI developed a compressor that made possible the production of vast quantities of polyethylene”. “Vast quantities” = large scale.', uz: 'compressor. 9-xatbosh: Ko‘p miqdorda ishlab chiqarish uchun kompressor (compressor) yasalgan.' },
        { a: 'coating', ev: 'first as an underwater cable coating', en: 'coating. Paragraph 9: “first as an underwater cable coating”. “Underwater” = submarine.', uz: 'coating. 9-xatbosh: Suv osti kabellari uchun qoplama (coating) bo‘lgan.' },
        { a: 'insulation', ev: 'then as insulation for radar', en: 'insulation. Paragraph 9: “then as insulation for radar”. It was the second use.', uz: 'insulation. 9-xatbosh: Radar uchun izolyatsiya (insulation) sifatida ishlatilgan.' },
        { a: 'planes', ev: 'it was now possible for the first time to place radar on planes', en: 'planes. Paragraph 9: “it was now possible for the first time to place radar on planes”. Polyethylene was very light.', uz: 'planes. 9-xatbosh: Yengil bo‘lgani uchun radarni samolyotlarga (planes) o‘rnatish mumkin bo‘lgan.' }
      ] }
  ],
  vocab: `
refine {refined} (v) | to improve by small changes | takomillashtirmoq
unveil {unveiled} (v) | to show for the first time | ilk bor namoyish qilmoq
mould {moulded} (v) | to shape a soft substance | qolipga solmoq
congeal {congealed} (v) | to become thick or solid | quyuqlashib qotmoq
shatter {shattered} (v) | to break into many pieces | chil-chil sinmoq
secrete (v) | to produce a liquid (of an animal) | ajratib chiqarmoq
flammable (adj) | that burns easily | tez yonuvchan
synthetic (adj) | made by chemical processes | sun’iy
innumerable (adj) | too many to count | sanoqsiz
durable (adj) | lasting a long time | chidamli
stiff (adj) | difficult to bend | qattiq
trigger (v) | to cause to start | qo‘zg‘atmoq
leak (n) | a small hole that lets liquid or gas out | sizib chiqish
insulation (n) | material that stops heat or electricity passing | izolyatsiya
`
};
