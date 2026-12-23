'use strict';
/* Shipwreck in the Forbidden Zone — Reading Passage 1, Questions 1–13. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'shipwreck-in-the-forbidden-zone',
  title: 'Shipwreck in the Forbidden Zone',
  passageLabel: 'Passage 1',
  cardTypes: ['Notes Completion', 'True False Not Given'],
  lettered: true,
  text: `
A On 7 March 1533, a fleet of large Portuguese trading ships left Lisbon and sailed down the River Tagus towards the Atlantic Ocean. Their destination was India, and the return journey was expected to take approximately fifteen months. The ships hoped to bring back valuable spices, particularly pepper, from Portugal’s expanding network of overseas trading ports. Among the vessels was the Bom Jesus, or "Good Jesus", a recently built ship owned by King João III. It was commanded by Dom Francisco de Noronha and carried around 300 sailors, soldiers, merchants, priests, nobles and enslaved people.

B The Bom Jesus never reached India, and for almost five centuries its fate remained uncertain. Investigating the loss was especially difficult because most of Portugal’s official maritime records had been destroyed in 1755. In that year, a powerful earthquake struck Lisbon and was followed by a tsunami and fire. The Casa da India, where maps, sailing charts and records of voyages had been stored, collapsed into the river. Consequently, historians attempting to identify lost Portuguese vessels have had to depend on scattered documents and archaeological evidence.

C One important clue came from the gold coins discovered in the wreck. A large number were Portuguese coins produced during the reign of King João III between 1525 and 1538. As these coins were later withdrawn and melted down, their presence helped researchers establish a relatively narrow date for the voyage. The cargo also included an enormous quantity of copper. Such metal was normally carried from Europe to India, where it could be exchanged for spices. This showed that the ship was probably travelling towards Asia rather than returning to Portugal. Researchers then examined the surviving narratives of Portuguese fleets. These documents listed 21 ships that had disappeared while sailing to India between 1525 and 1600. Of these, only the Bom Jesus, which left Portugal in 1533, was reported missing anywhere near Namibia. A surviving illustration from the 16th-century Memória das Armadas provided further evidence. It showed a ship from the 1533 fleet sinking beneath the waves and identified it with the single word perdido — lost.

D Although no complete account of the disaster survives, researchers have reconstructed a likely sequence of events. Approximately four months after leaving Portugal, the fleet encountered a violent storm near the Cape of Good Hope, and its ships became separated. The damaged Bom Jesus may then have been caught by the strong winds and currents running along the south-western African coast. These forces probably carried it hundreds of kilometres north before it struck rocks close to the Namib Desert. Part of the stern broke apart, and heavy copper ingots fell through the damaged hull as the ship sank.

E The wreck was finally discovered in April 2008, not by professional archaeologists but by workers at a diamond mine near the town of Oranjemund. Mining companies in this region construct enormous barriers to hold back the Atlantic Ocean and then remove the seawater so that diamonds can be extracted from the exposed seabed. During one such operation, a machine operator uncovered copper ingots and elephant tusks. Further investigation revealed timbers, cannons, swords, muskets, navigation equipment and thousands of coins. The mining company immediately stopped work around the site and invited specialists to conduct an emergency excavation. The location offered unusual protection from treasure hunters because it lay inside one of the world’s most closely guarded mining areas, formerly known as the Sperrgebiet, or "forbidden zone". Archaeologists described the discovery as exceptionally important, since very few Portuguese ships from this period had ever been scientifically excavated.

F Ironically, the copper that had contributed to the ship’s loss also helped preserve it. The ingots weighed down sections of the vessel and prevented them from being carried away by waves and storms. In addition, the presence of copper discouraged some marine organisms that would normally have consumed the wood. Archaeologists carefully measured and photographed the surviving structure and used three-dimensional scanning equipment to record the site. The remains rested below sea level, behind the temporary wall created by the mining operation. Maintaining a dry excavation area was both difficult and expensive, so the team had limited time to recover and document the objects before the ocean was allowed to return.

G The fate of the people aboard remains a mystery. A small number of human bones were found beneath the ship’s timbers, indicating that at least one person died during the wreck. However, these were the only human remains at the site, and relatively few personal possessions were discovered. Some archaeologists therefore believe that many of the passengers and crew may have reached land. Survival would nevertheless have been extremely difficult. The surrounding desert was cold in winter, almost uninhabited and far from normal shipping routes. No rescue party knew where to search for the missing vessel. However, the Orange River lay a short distance south of the wreck and could have provided fresh water. Shellfish, seabird eggs and desert snails were also available as food. Local hunter-gatherers sometimes travelled through the region during winter. Archaeologists have suggested that the Europeans might have survived if they met these groups and traded peacefully with them, although no historical record confirms that such an encounter occurred.

H There is a final irony in the story. The people aboard the Bom Jesus had left Europe in search of wealth, yet they were shipwrecked on one of the richest diamond-producing coastlines in the world. For millions of years, diamonds had travelled down the Orange River from deposits far inland. After reaching the Atlantic, the stones were carried north and deposited along the desert coast. The same cold current that transported this extraordinary wealth may also have helped drive the Bom Jesus towards its destruction.
`,
  groups: [
    { type: 'notes', limit: 1, title: 'The Final Voyage of the Bom Jesus', lines: ['- The ship departed from {{}} in March 1533.', '- The fleet intended to obtain pepper and other {{}} from Asia.', '- Gold {{}} helped researchers establish the approximate date of the wreck.', '- The presence of large amounts of {{}} indicated that the ship was travelling towards India.', '- Surviving records showed that the Bom Jesus was the only vessel of the period lost near {{}}.', '## The Discovery and Possible Survival of the Crew', '- The remains were uncovered during work at a {{}} mine.', '- People who reached land may have obtained fresh {{}} from the Orange River.'], p: 1, items: [
      { a: 'Lisbon', ev: 'a fleet of large Portuguese trading ships left Lisbon', en: '“Left” = departed from.', uz: 'Kemalar Lissabondan yo‘lga chiqqan.' },
      { a: 'spices', ev: 'The ships hoped to bring back valuable spices, particularly pepper', en: 'Pepper is one of the spices.', uz: 'Ular murch va boshqa ziravorlarni olib kelmoqchi edi.' },
      { a: 'coins', ev: 'One important clue came from the gold coins discovered in the wreck', en: 'The coins gave “a relatively narrow date for the voyage”.', uz: 'Oltin tangalar sayohat sanasini aniqlashga yordam bergan.' },
      { a: 'copper', ev: 'The cargo also included an enormous quantity of copper', en: 'Copper was carried from Europe to India, so the ship was going towards Asia.', uz: 'Mis Yevropadan Hindistonga olib borilgan.' },
      { a: 'Namibia', ev: 'was reported missing anywhere near Namibia', en: 'Of 21 lost ships only the Bom Jesus disappeared there.', uz: 'Faqat Bom Jesus Namibiya yaqinida yo‘qolgan.' },
      { a: 'diamond', ev: 'by workers at a diamond mine near the town of Oranjemund', en: 'Miners, not archaeologists, found the wreck.', uz: 'Qoldiqlarni olmos koni ishchilari topgan.' },
      { a: 'water', ev: 'the Orange River lay a short distance south of the wreck and could have provided fresh water', en: 'The river was a source of fresh water.', uz: 'Orange daryosi ichimlik suvi bergan bo‘lishi mumkin.' }
    ] },
    { type: 'tfng', p: 1, items: [
      { q: 'The Bom Jesus was owned by a group of private Portuguese traders.', a: 'FALSE', ev: 'a recently built ship owned by King João III', en: 'The owner was the king.', uz: 'Kema qirol João III ga tegishli edi.' },
      { q: 'Researchers identified the wreck by consulting the complete records formerly kept in the Casa da India.', a: 'FALSE', ev: 'historians attempting to identify lost Portuguese vessels have had to depend on scattered documents', en: 'The Casa da India records were destroyed in 1755.', uz: 'Casa da India hujjatlari 1755-yilda yo‘q bo‘lgan.' },
      { q: 'A surviving report written by the fleet commander provides a detailed account of how the ship sank.', a: 'FALSE', ev: 'no complete account of the disaster survives', en: 'Researchers only “reconstructed a likely sequence of events”.', uz: 'Halokat haqida to‘liq hisobot saqlanmagan.' },
      { q: 'The cargo of copper contributed to the preservation of parts of the vessel.', a: 'TRUE', ev: 'the copper that had contributed to the ship’s loss also helped preserve it', en: '“Helped preserve” = contributed to the preservation.', uz: 'Mis kema qismlarini saqlab qolishga yordam bergan.' },
      { q: 'The survivors used pieces of the damaged ship to construct shelters in the desert.', a: 'NOT GIVEN', ev: 'Survival would nevertheless have been extremely difficult', en: 'Water and food are mentioned, but not shelters.', uz: 'Boshpana qurilgani haqida ma’lumot yo‘q.' },
      { q: 'An ocean current associated with the movement of diamonds may also have influenced the route taken by the damaged ship.', a: 'TRUE', ev: 'The same cold current that transported this extraordinary wealth may also have helped drive the Bom Jesus towards its destruction', en: '“Extraordinary wealth” = the diamonds.', uz: 'Olmoslarni tashigan oqim kemani ham surgan bo‘lishi mumkin.' }
    ] }
  ],
  /* word (part of speech) | definition | o‘zbekcha   – the example sentence is found in the passage */
  vocab: `
fleet (n) | a group of ships sailing together | flot, kemalar guruhi
vessel (n) | a large ship or boat | kema
maritime (adj) | connected with the sea or ships | dengizga oid
scattered (adj) | spread over a wide area | tarqoq
withdraw {withdrawn} (v) | to take out of use | muomaladan chiqarmoq
narrative (n) | a description of events | bayon, hikoya
stern (n) | the back part of a ship | kema quyrug‘i
hull (n) | the main body of a ship | kema korpusi
excavation (n) | digging to find old objects | qazishma
timber {timbers} (n) | wood used for building | yog‘och
encounter (n) | an unexpected meeting | uchrashuv
deposit {deposited} (v) | to leave something in a place | cho‘ktirmoq, qoldirmoq
`
};
