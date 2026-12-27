'use strict';
/* How the First Trans-Atlantic Telegraph Cable Was Laid — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'how-the-first-trans-atlantic-telegraph-cable-was-laid',
  title: 'How the First Trans-Atlantic Telegraph Cable Was Laid',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
On August 16, 1858, the first telegraphic message crossed the Atlantic Ocean. Travelling along a recently laid cable, the message from Britain’s Queen Victoria to US President James Buchanan took just 16 hours. Prior to this, communication across the Atlantic would have been by ship – and taken around 10 days.

People had been communicating via overland telegraph since 1844 and messages had been passing between Britain and France since 1850 when the first submarine cable was laid in the English Channel. But the attempt to span the Atlantic Ocean was the most daring attempt yet – and was the talk of the age, the 19th-century equivalent of the Apollo space mission. The idea that one could seemingly cheat time and space was inspiring and it changed the way people thought about the world and their place in it.

The driving force behind the trans-Atlantic telegraph cable was an American businessman called Cyrus Field. In 1856, he and Englishmen John Watkins Brett and Charles Tilson Bright formed the Atlantic Telegraph company. They raised £350,000 mostly from businessmen in London, Liverpool, Manchester and Glasgow. They also secured £14,000 annually from the British government plus the loan of ships and a similar amount from the US government.

Getting the cable made proved to be difficult. The distance between the west coast of Ireland and Newfoundland is over 3,700km, and Field was unable to find a company that was capable of supplying the required cable in the desired time frame. As a result, two companies were engaged to fulfil the order. The cable had a core of seven copper wires down which the signal would pass. These were insulated with several layers of gutta-percha (a natural plastic made from tree sap) and then armoured with iron wire. When it was complete, the weight of the cable proved too great for any single ship. It was therefore loaded onto two: the British ship, HMS Agamemnon and the American ship, USS Niagara.

The first attempt to lay the cable began on August 5 1857 with both ships departing from the west coast of Ireland, near Ballycarbery Castle. The venture did not go according to plan. The cable snapped on the first day, but was recovered from the bottom and repaired. A few days later, mid-Atlantic, the cable snapped again, this time in water 3km deep. It was lost and the expedition abandoned.

The next summer in 1858 they tried again. On this expedition, the two great ships met mid-Atlantic, each carrying half the cable. The two ends were joined together and the ships sailed away from each other. The cable broke three times and each time they were forced to start again. On July 29, with little hope of success, the cable was joined for the fourth time and the ships sailed for home. This time they succeeded. The cable was landed in Newfoundland on August 4 and in Ireland the following day. And a week or so later Queen Victoria sent that first trans-Atlantic message to President Buchanan.

The celebrations were tremendous. One US newspaper proclaimed: New York has seldom seen a more complete holiday than that on September 1 1858, in celebration of the successful laying of the Atlantic cable. The enthusiasm of an entire nation was expressed in this jubilee of its metropolis, and the era of a closer connection with Europe was well ushered in by a day of genuine rejoicing and gaiety.

Celebrations were, however, short-lived: the cable performed badly and failed after just three weeks. The project was put on hold, but the concept had been proved possible. By 1865, further research had been carried out into the problems which had plagued the earlier cables. In addition, cables had been successfully laid in the Mediterranean and in the Persian Gulf. The cables that were used were better engineered, with thicker cores and better insulation allowing faster transmission speeds.

In 1865, Field incorporated a second company to raise enough funds to try again. He chartered the largest ship in the world at the time, the SS Great Eastern, which could carry the entire Atlantic cable. Huge salt-water tanks and other state-of-the-art machinery were fitted to ensure it remained in mint condition during its journey. All went well until, in heavy winds 1000km off the coast of Newfoundland, the cable rubbed on the side of the ship, snapped and plunged to the deep ocean floor. Not one to quit, Field vowed to return the following year. This final 1866 expedition proved to be successful and the cable was put into commercial service on July 28. One month later, the 1865 cable was brought to the surface and repaired, providing a second Atlantic telegraph link.

The service had obvious and immediate impact. People in government were able to respond more swiftly to evolving situations. News travelled more quickly, which boosted trade on both sides of the Atlantic. It also had a profound effect on things such as family life and cultural ties. For example, it was no longer so difficult for immigrants in America to keep in touch with their families back home.

The roller-coaster of cable-laying highs and lows between 1857 and 1866 caught the imaginations of a generation the way the space race did in the 20th century. There was immense public interest in the endeavour and in telegraphy more generally. At the time, telegraphic science was reported widely in the newspapers and the fortunes of the telegraph companies were followed closely. Discussions of the pitfalls and solutions to spanning the Atlantic with cable became everyday topics of conversation, and endless articles in the newspapers ensured that the project stayed in people’s thoughts.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Field failed to find a company that could produce all of the cable needed by the specified date.', a: 'TRUE', ev: 'Field was unable to find a company that was capable of supplying the required cable in the desired time frame', en: 'TRUE. Paragraph 4: “Field was unable to find a company that was capable of supplying the required cable in the desired time frame”. Two companies had to share the order.', uz: 'TRUE. 4-xatbosh: Field belgilangan muddatda barcha kabelni yetkaza oladigan bitta kompaniya topa olmagan.' },
        { q: 'HMS Agamemnon and USS Niagara set sail from different locations on August 5, 1857.', a: 'FALSE', ev: 'with both ships departing from the west coast of Ireland, near Ballycarbery Castle', en: 'FALSE. Paragraph 5: “with both ships departing from the west coast of Ireland, near Ballycarbery Castle”. Both ships left from the same place.', uz: 'FALSE. 5-xatbosh: Ikkala kema ham bir joydan – Irlandiyaning g‘arbiy sohilidan yo‘lga chiqqan.' },
        { q: 'On the 1858 expedition, the cable broke three times because of a manufacturing fault.', a: 'NOT GIVEN', ev: 'The cable broke three times and each time they were forced to start again', en: 'NOT GIVEN. Paragraph 6: “The cable broke three times and each time they were forced to start again”. The reason for the breaks is not given.', uz: 'NOT GIVEN. 6-xatbosh: Kabel uch marta uzilgani aytilgan, sababi ko‘rsatilmagan.' },
        { q: 'The newspaper quoted in the passage disapproved of the enthusiasm that met the 1858 expedition.', a: 'FALSE', ev: 'The enthusiasm of an entire nation was expressed in this jubilee', en: 'FALSE. Paragraph 7: “The enthusiasm of an entire nation was expressed in this jubilee”. The newspaper praised the “genuine rejoicing and gaiety”.', uz: 'FALSE. 7-xatbosh: Gazeta xursandchilikni qoralamagan, aksincha olqishlagan.' },
        { q: 'Many articles appeared in the press between 1857 and 1866 about the science behind the telegraph.', a: 'TRUE', ev: 'telegraphic science was reported widely in the newspapers', en: 'TRUE. Paragraph 11: “telegraphic science was reported widely in the newspapers”. “Reported widely” = many articles.', uz: 'TRUE. 11-xatbosh: Telegraf ilmi haqida gazetalar ko‘p yozgan.' },
        { q: 'Between 1857 and 1866, people talked about the problems related to the telegraph project on a regular basis.', a: 'TRUE', ev: 'Discussions of the pitfalls and solutions to spanning the Atlantic with cable became everyday topics of conversation', en: 'TRUE. Paragraph 11: “Discussions of the pitfalls and solutions to spanning the Atlantic with cable became everyday topics of conversation”. “Pitfalls” = problems; “everyday” = on a regular basis.', uz: 'TRUE. 11-xatbosh: Muammolar va yechimlar odamlarning kundalik suhbat mavzusiga aylangan.' }
      ] },
    { type: 'notes', p: 1, title: 'The history of the trans-Atlantic telegraph', limit: 1, lines: ['## The first attempts to lay cable', '- the Atlantic Telegraph company was set up by Field, Brett and Bright in 1856', '- the central wires of the cable were made of {{}}', '- the cable was put onto two ships due to its {{}}', '- the 1857 attempt failed', '- the cable was successfully laid in 1858', '## Events between 1858 and 1866', '- celebrations were brief since problems emerged', '- further research led to the cable’s thickness and {{}} being improved', '- Field set up another company to get the {{}} for another attempt', '- the strong winds experienced by the SS Great Eastern led to the cable being lost', '- the 1866 expedition was successful', '## The changes the trans-Atlantic telegraph brought about', '- members of the {{}} could react more quickly to events', '- news could be relayed faster, thus improving {{}}', '- it became easier for US {{}} to maintain contact with their families'],
      items: [
        { a: 'copper', ev: 'The cable had a core of seven copper wires', en: 'copper. Paragraph 4: “The cable had a core of seven copper wires”. “Core” = the central part.', uz: 'copper. 4-xatbosh: Kabel o‘zagi yettita mis (copper) simdan iborat bo‘lgan.' },
        { a: 'weight', ev: 'the weight of the cable proved too great for any single ship', en: 'weight. Paragraph 4: “the weight of the cable proved too great for any single ship”. So it was loaded onto two ships.', uz: 'weight. 4-xatbosh: Kabel og‘irligi (weight) bitta kema uchun ortiqcha bo‘lgan.' },
        { a: 'insulation', ev: 'with thicker cores and better insulation allowing faster transmission speeds', en: 'insulation. Paragraph 8: “with thicker cores and better insulation allowing faster transmission speeds”. Thickness and insulation were both improved.', uz: 'insulation. 8-xatbosh: Kabel qalinligi va izolyatsiyasi (insulation) yaxshilangan.' },
        { a: 'funds', ev: 'Field incorporated a second company to raise enough funds to try again', en: 'funds. Paragraph 9: “Field incorporated a second company to raise enough funds to try again”. “Incorporated” = set up; “raise” = get.', uz: 'funds. 9-xatbosh: Field yangi urinishga mablag‘ (funds) yig‘ish uchun ikkinchi kompaniya ochgan.' },
        { a: 'government', ev: 'People in government were able to respond more swiftly to evolving situations', en: 'government. Paragraph 10: “People in government were able to respond more swiftly to evolving situations”. “Respond more swiftly” = react more quickly.', uz: 'government. 10-xatbosh: Hukumat (government) a’zolari voqealarga tezroq javob bera olgan.' },
        { a: 'trade', ev: 'News travelled more quickly, which boosted trade on both sides of the Atlantic', en: 'trade. Paragraph 10: “News travelled more quickly, which boosted trade on both sides of the Atlantic”. “Boosted” = improved.', uz: 'trade. 10-xatbosh: Yangiliklar tez yetib, savdoni (trade) jonlantirgan.' },
        { a: 'immigrants', ev: 'it was no longer so difficult for immigrants in America to keep in touch with their families back home', en: 'immigrants. Paragraph 10: “it was no longer so difficult for immigrants in America to keep in touch with their families back home”. “Keep in touch” = maintain contact.', uz: 'immigrants. 10-xatbosh: Amerikadagi muhojirlar (immigrants) oilasi bilan osonroq bog‘lana olgan.' }
      ] }
  ],
  vocab: `
prior to (phr) | before | …dan oldin
span (v) | to stretch across | kesib o‘tmoq, bog‘lamoq
daring (adj) | brave and willing to take risks | dadil
insulate {insulated} (v) | to cover so that electricity cannot escape | izolyatsiya qilmoq
venture (n) | a new and risky project | tavakkal ish
snap {snapped} (v) | to break suddenly | uzilib ketmoq
abandon {abandoned} (v) | to stop doing something | tark etmoq
jubilee (n) | a special celebration | tantana
usher in {ushered in} (phr) | to mark the start of something | boshlab bermoq
plague {plagued} (v) | to cause continuing problems | azob bermoq
charter {chartered} (v) | to hire a ship or plane | ijaraga olmoq
profound (adj) | very great | chuqur
pitfall {pitfalls} (n) | a hidden problem | yashirin qiyinchilik
`
};
