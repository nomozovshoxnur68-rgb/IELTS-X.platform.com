'use strict';
/* New Zealand’s Endangered Sea-life — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'new-zealands-endangered-sea-life',
  title: 'New Zealand’s Endangered Sea-life',
  subtitle: 'The waters around New Zealand are expected to alter as a result of climate change, so scientists are looking at what the impacts will be',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['Matching Information', 'Matching Features', 'Sentence Completion'],
  lettered: true,
  text: `
A The extensive waters around New Zealand are home to 17,135 known species and, according to researchers, at least another 17,000 which have not yet been described. Half of those we do know about are found nowhere else in the world. Yet as Earth heats up, the marine environment will inevitably change. How that will affect these species is a question concerning scientists. National Institute of Water and Atmospheric Research scientist Carine Leadbetter says, “In New Zealand we’re quite good at knowing the current status of changes in sea-level rise and changes in temperature. We’ve got good data sets. But we’re not quite as good at knowing what will happen.”

B Recently Dr Leadbetter talked about the projections scientists do have at the International Conservation Biology conference, which was held in Auckland and attracted 1,500 scientists from around the world. She says scientific models suggest that increases in sea level and temperature will impact on ecosystems. By 2090, the average air temperature in New Zealand is expected to warm by about 2 °C, and this is predicted to result in marine life migrating south. Already, observations and reports from inshore fishermen show tropical creatures suddenly appearing in places where they normally wouldn’t, in warmer-than-usual years, she says.

C Scientists are also seeing the consequences which an increase in unusual climatic occurrences could bring. In instances where exceptionally low February tides have coincided with very high temperatures, mass mortalities have been recorded. Urchins are one kind of ocean creature to have been affected. Says Dr Leadbetter, “We see whole groups dead on the surface because they can’t survive warmer conditions.” Climate change will also bring with it a change in storm conditions, meaning the frequency and magnitude of storm tides, and wave and swell conditions will be altered. This, too, will affect the marine environment. We have already seen large storms resulting in flooding and the erosion of soil from hillsides, which is transported into estuaries, where it can smother marine plant and animal life.

D New Zealand’s marine territory is more than 3.5 million square kilometres, which is about 15 times the size of its land mass. It has complex water-circulation patterns, resulting from the interaction of sub-tropical and sub-Antarctic seas, and its proximity to the Antarctic circumpolar current. Changes in sea-surface temperature, location of winds and sea-level rise will all interact, with the potential to change circulation patterns. However, just how great the impact will be is not yet clear. “No one knows exactly what will happen to these patterns following substantial changes in temperature,” says Dr Leadbetter.

E What is known is that the world’s oceans are expected to become more acidic, and New Zealand waters will be no exception. As a result, marine animals and plants that have rigid, carbon-based skeletons will find it increasingly difficult to form these. According to the New Zealand Oceanographic Institute (NZOI), ocean acidification is widely expected to cause declines in coral, with cold-water communities predicted to decline first. It is not just an issue for coral either, as New Zealand’s shellfish are also likely to be affected.

F The Intergovernmental Panel on Climate Change predicts that sea levels will rise between 0.18 m and 0.59 m by the 2090s, but rises of more than one metre cannot be ruled out. Dr Leadbetter says these rises will probably impact on coastal and estuary plant and animal life, reducing coastal habitats and increasing vulnerability to freak waves and king tides. “In some areas of New Zealand, our coastlines are so built up and developed that, as the sea level goes up, there is nowhere inland for native mangrove swamps and other plant life that only grows in shallow habitats to move.”

G A major new review of the impact of climate change on biodiversity, written by more than 30 scientists from Australia, New Zealand and the Pacific Islands, has recently been published. One of its two main editors, New South Wales University professor Robin Keating, says eight different articles focused on climate change in the Southern Hemisphere, and all identified temperature rise and sea-level rise as having considerable impacts. “Biodiversity in our region is already severely impacted by habitat loss, pollution, wild animals and weeds, and over-harvesting. Climate-change impacts just make these problems much worse.”

H Professor Keating says the effects of climate change are inevitable given the lack of successful global limits on greenhouse gases. Yet some obvious things can be done. “If we stopped unsustainable practices such as clearing vegetation around rivers, we would make for much more resilient environments.” The other editor, and president of the Oceania Board of the Society for Conservation Biology, Jeremy Wilson, warns that climate change will affect the seas and also freshwater environments, such as rivers and streams, in different ways, yet there are strategies for effective planning. “We should be increasing our national park areas for iconic wildlife, such as the kiwi; we may even have to translocate them from places where they face challenges to survival.” Professor Keating says the biodiversity challenges ahead are pressing. “There are opportunities to soften some of these impacts, but it requires planning now, not when later generations inherit the problem.”
`,
  groups: [
    { type: 'matching-info', p: 1, count: 8, nb: true,
      items: [
        { q: 'the claim that rising ocean levels will result in the loss of particular vegetation on the New Zealand coastline', a: 'F', ev: 'there is nowhere inland for native mangrove swamps and other plant life that only grows in shallow habitats to move', en: 'F. Paragraph F: “there is nowhere inland for native mangrove swamps and other plant life that only grows in shallow habitats to move”. “Nowhere to move” = the plants will be lost.', uz: 'F. F-xatbosh: Suv ko‘tarilsa, mangrovzorlar va boshqa o‘simliklar yo‘qoladi.' },
        { q: 'a suggestion that some animal species might need to be moved', a: 'H', ev: 'we may even have to translocate them from places where they face challenges to survival', en: 'H. Paragraph H: “we may even have to translocate them from places where they face challenges to survival”. “Translocate” = move.', uz: 'H. H-xatbosh: Hayvonlarni boshqa joyga ko‘chirish kerak bo‘lishi mumkin.' },
        { q: 'an estimation of the number of marine species in New Zealand that are yet to be scientifically recognised', a: 'A', ev: 'at least another 17,000 which have not yet been described', en: 'A. Paragraph A: “at least another 17,000 which have not yet been described”. “Not yet described” = yet to be recognised.', uz: 'A. A-xatbosh: Hali fanga noma’lum turlar soni taxminan 17 000.' },
        { q: 'a probable change in the chemical composition of seawater', a: 'E', ev: 'the world’s oceans are expected to become more acidic, and New Zealand waters will be no exception', en: 'E. Paragraph E: “the world’s oceans are expected to become more acidic, and New Zealand waters will be no exception”. “More acidic” = a chemical change.', uz: 'E. E-xatbosh: Dengiz suvining kislotaliligi oshishi kutilmoqda.' },
        { q: 'unexpected findings made by people working at sea', a: 'B', ev: 'inshore fishermen show tropical creatures suddenly appearing in places where they normally wouldn’t', en: 'B. Paragraph B: “inshore fishermen show tropical creatures suddenly appearing in places where they normally wouldn’t”. Fishermen work at sea.', uz: 'B. B-xatbosh: Baliqchilar kutilmagan joyda tropik jonzotlarni uchratgan.' },
        { q: 'an official estimate of the extent to which sea levels will rise by the end of the century', a: 'F', ev: 'The Intergovernmental Panel on Climate Change predicts that sea levels will rise between', en: 'F. Paragraph F: “The Intergovernmental Panel on Climate Change predicts that sea levels will rise between”. An official body gives the estimate for the 2090s.', uz: 'F. F-xatbosh: Rasmiy tashkilot asr oxirigacha suv qancha ko‘tarilishini baholagan.' }
      ] },
    { type: 'matching-features', p: 1, nb: true, listTitle: 'List of Researchers', options: ['Carine Leadbetter', 'Robin Keating', 'Jeremy Wilson'],
      items: [
        { q: 'International failure to control harmful emissions means that now we cannot avoid their consequences.', a: 'B', ev: 'the effects of climate change are inevitable given the lack of successful global limits on greenhouse gases', en: 'B. Paragraph H: “the effects of climate change are inevitable given the lack of successful global limits on greenhouse gases”. “Inevitable” = we cannot avoid them.', uz: 'B. H-xatbosh: Keating: chiqindilar cheklanmagani uchun oqibatlar muqarrar.' },
        { q: 'We cannot leave the problems for people in the future to deal with.', a: 'B', ev: 'it requires planning now, not when later generations inherit the problem', en: 'B. Paragraph H: “it requires planning now, not when later generations inherit the problem”. “Later generations” = people in the future.', uz: 'B. H-xatbosh: Keating muammoni kelajak avlodga qoldirmaslik kerak deydi.' },
        { q: 'The effect of global warming on the movement of ocean currents around New Zealand is unknown.', a: 'A', ev: 'No one knows exactly what will happen to these patterns following substantial changes in temperature', en: 'A. Paragraph D: “No one knows exactly what will happen to these patterns following substantial changes in temperature”. The “patterns” are water-circulation patterns.', uz: 'A. D-xatbosh: Leadbetter: suv oqimlari qanday o‘zgarishini hech kim bilmaydi.' },
        { q: 'The effects of global warming will not be the same for oceans and for inland waterways.', a: 'C', ev: 'climate change will affect the seas and also freshwater environments, such as rivers and streams, in different ways', en: 'C. Paragraph H: “climate change will affect the seas and also freshwater environments, such as rivers and streams, in different ways”. “In different ways” = not the same.', uz: 'C. H-xatbosh: Wilson: dengiz va daryolarga ta’sir turlicha bo‘ladi.' }
      ] },
    { type: 'sentence', p: 1, limit: 1,
      items: [
        { q: 'According to Leadbetter, ____ are a type of sea animal which sometimes die from overheating.', a: 'urchins', ev: ['Urchins are one kind of ocean creature to have been affected', 'because they can’t survive warmer conditions'], en: 'urchins. Paragraph C: “Urchins are one kind of ocean creature to have been affected” … “because they can’t survive warmer conditions”. They die when it is too hot.', uz: 'urchins. C-xatbosh: Dengiz tipratikanlari (urchins) issiqdan nobud bo‘lgan.' },
        { q: 'Hard-structured sea-life will have trouble forming their ____ in acidic water.', a: 'skeletons', ev: 'marine animals and plants that have rigid, carbon-based skeletons will find it increasingly difficult to form these', en: 'skeletons. Paragraph E: “marine animals and plants that have rigid, carbon-based skeletons will find it increasingly difficult to form these”. “Rigid” = hard.', uz: 'skeletons. E-xatbosh: Kislotali suvda qattiq skelet (skeletons) hosil bo‘lishi qiyinlashadi.' },
        { q: 'The NZOI believes that coral and ____ are at risk.', a: 'shellfish', ev: 'New Zealand’s shellfish are also likely to be affected', en: 'shellfish. Paragraph E: “New Zealand’s shellfish are also likely to be affected”. “Also” = as well as coral.', uz: 'shellfish. E-xatbosh: Marjondan tashqari chig‘anoqlilar (shellfish) ham xavf ostida.' }
      ] }
  ],
  vocab: `
inevitably (adv) | in a way that cannot be avoided | muqarrar
projection {projections} (n) | an estimate of the future | bashorat
exceptionally (adv) | unusually | juda, favqulodda
coincide {coincided} (v) | to happen at the same time | bir vaqtga to‘g‘ri kelmoq
magnitude (n) | the great size of something | ko‘lam
erosion (n) | the gradual wearing away of land | yemirilish
estuary {estuaries} (n) | the wide mouth of a river | daryo quyilish joyi
smother (v) | to cover and kill by lack of air | bo‘g‘ib qo‘ymoq
rigid (adj) | hard, not bending | qattiq
vulnerability (n) | the state of being easily harmed | zaiflik
resilient (adj) | able to recover quickly | chidamli
iconic (adj) | famous as a symbol | ramziy
pressing (adj) | needing attention at once | dolzarb, shoshilinch
`
};
