'use strict';
/* Conquering the South Pole — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'conquering-the-south-pole',
  title: 'Conquering the South Pole',
  subtitle: 'An explorer in the early 20th century',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  text: `
Roald Amundsen, the Norwegian explorer celebrated for navigating the Arctic's Northwest Passage from Atlantic to Pacific in 1906, turned his sights southward in 1911 to claim the ultimate exploratory prize: the South Pole. His September 12 diary captured the harsh realities: "Limited visibility. Harsh southern wind. -52°C. Dogs evidently suffering from the cold... warmer weather prospects uncertain."

This expedition, though meticulously planned, pivoted on chance. In 1909, while preparing for the North Pole, Amundsen learned of American Robert Peary's disputed claim there, prompting an immediate shift south to secure fame and future funding.

Yet rivalry intensified the challenge. Captain Robert Falcon Scott's well-publicized British team was also advancing. Anxious to outpace Scott, Amundsen started prematurely in September, before spring's milder conditions, resulting in frostbitten feet that demanded a month's healing. Objectively assessing the risks four days in, he retreated to save lives, a prudent move underscoring the unpredictability of polar exploration. Amundsen's ambition was tempered by mastery over impulses, knowing when to withdraw, unlike the British emphasis on character prevailing through struggle over skill.

Restarting on October 20, his party traversed uncharted terrain: navigating crevasses, skirting Queen Maud Mountains' abysses and ice, and enduring the Polar Plateau's volatile weather. On schedule, they reached the geographic South Pole on December 14, 1911.

Before departing, Amundsen left a letter for Norway's King Haakon VII, including a note for Scott ensuring proof of victory if disaster struck, while subtly asserting triumph. Scott honorably preserved it. Returning January 26, 1912, they discarded surplus food that later aided Scott's malnourished group, weakened by vitamin-deficient rations and underestimated caloric needs.

Amundsen's efficiency shone in contrast: four dog-pulled sleds with expert skiers trailing, versus Scott's ponies, unreliable motor sleds, and men walking or dragging loads due to poor skiing skills. Amundsen's flagged depots, stocked triple Scott's supplies, ensured survival, reflecting Norway's intolerance for failure: depart and return whole, prioritizing expertise over mere grit.

Amundsen’s success rested on precision and adaptation rather than sheer endurance. During his Arctic years, he had learned from Inuit communities how to dress, travel, and conserve strength in freezing climates. He adopted their fur clothing, lightweight sleds, and reliance on dogs, choices some European explorers dismissed as primitive. Yet these decisions became the foundation of his triumph. Dogs offered speed, endurance, and, if necessary, food for others, reflecting the harsh pragmatism essential for survival in Antarctica. Scott’s team, by contrast, embodied Edwardian ideals of moral heroism. They wore heavy wool clothing that absorbed moisture, rejected dogs in favor of ponies unsuited to the cold, and relied on human effort to haul supplies. This approach, guided by pride rather than practicality, ultimately doomed them. Where Amundsen valued efficiency, Scott trusted courage alone.

Amundsen’s five-man team, Olav Bjaaland, Helmer Hanssen, Sverre Hassel, Oscar Wisting, and Amundsen, functioned with remarkable discipline. Every member had a specific role: navigation, dog-handling, carpentry, and record-keeping. Camps were organized identically each night, and observations on temperature, pressure, and altitude were logged with scientific precision. These records later helped map unknown regions of the Antarctic interior and remain valuable to researchers today.

Conditions were brutal. Temperatures plunged to -50°C, and blizzards could erase visibility in moments. The men endured frostbite and snow blindness but maintained morale through routine and leadership. Amundsen’s journal rarely revealed emotion, each entry a brief note of progress and weather. Only at the Pole did he write, “We have achieved our goal. The journey has been successful, though not without suffering.”

At 90° South, they planted the Norwegian flag and built a small tent, Polheim, “Home at the Pole.” Inside, Amundsen placed letters for King Haakon VII and for Scott. After verifying their coordinates over several days, they began the return journey. Despite strong headwinds and exhaustion, all five men and eleven dogs returned safely to base camp after ninety-nine days, a logistical perfection unmatched in polar history.

When Scott’s group arrived over a month later, they found the Norwegian flag already standing. In his diary, Scott wrote bitterly, “The worst has happened. All the daydreams must go.” The British party’s return was marked by starvation and extreme weather. Scott and his remaining companions perished on the Ross Ice Shelf, their bodies found months later with Amundsen’s letter among their belongings.

Public reaction was divided. In Norway, Amundsen was celebrated as a national hero. In Britain, Scott’s death was transformed into a symbol of noble failure and patriotic endurance. For years, British media favored Scott’s moral courage over Amundsen’s technical superiority. Only later did historians recognize Amundsen’s expedition as not merely a race but a scientific achievement in logistics and meteorology.

Amundsen continued exploring for over a decade, applying the same disciplined methods in the Arctic and attempting the North Pole by air. His final flight in 1928, to rescue a stranded explorer, ended in disappearance, his body never recovered. In that sense, his life both began and ended in the frozen frontiers he had devoted himself to mastering. Modern scientists still rely on the meteorological records his team collected in 1911–1912, which provide early climate data for the Antarctic plateau. His methods, careful planning, small teams, reliance on local knowledge, remain foundational principles of extreme-environment expeditions today. Historians often interpret Amundsen’s and Scott’s journeys as reflections of national character. Amundsen embodied Norway’s seafaring pragmatism and respect for nature’s limits. Scott, by contrast, symbolized Britain’s romantic ideal of courage through adversity. Both shared ambition and devotion, yet only Amundsen’s realism aligned with the conditions of the Antarctic.

The conquest of the South Pole ultimately represented more than a national victory. It was a turning point in exploration itself, a shift from heroic adventure to calculated science. Amundsen’s success demonstrated that survival in the planet’s harshest regions depended not on strength of will alone but on humility, precision, and respect for the environment’s unforgiving logic.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'Amundsen’s decision to delay his journey in September helped prevent possible deaths.', a: 'TRUE', ev: 'he retreated to save lives, a prudent move', en: 'TRUE. Paragraph 3: “he retreated to save lives, a prudent move”. He started too early, turned back after four days and waited for better weather.', uz: 'TRUE. 3-xatbosh: U erta yo‘lga chiqib, to‘rt kundan keyin odamlar hayotini saqlash uchun ortga qaytgan.' },
        { q: 'Scott’s team used dogs for transportation just like Amundsen’s did.', a: 'FALSE', ev: 'versus Scott\'s ponies, unreliable motor sleds, and men walking or dragging loads', en: 'FALSE. Paragraph 6: “versus Scott\'s ponies, unreliable motor sleds, and men walking or dragging loads”. Scott\'s team “rejected dogs in favor of ponies”.', uz: 'FALSE. 6-xatbosh: Scott jamoasi itlardan emas, ponilar va motorli chanalardan foydalangan.' },
        { q: 'Amundsen’s expedition benefited from techniques learned from the Inuit people.', a: 'TRUE', ev: 'he had learned from Inuit communities how to dress, travel, and conserve strength in freezing climates', en: 'TRUE. Paragraph 7: “he had learned from Inuit communities how to dress, travel, and conserve strength in freezing climates”. These techniques “became the foundation of his triumph”.', uz: 'TRUE. 7-xatbosh: Inuitlardan o‘rgangan kiyim va sayohat usullari uning g‘alabasiga asos bo‘lgan.' },
        { q: 'Scott’s team reached the South Pole before Amundsen’s party.', a: 'FALSE', ev: 'When Scott’s group arrived over a month later, they found the Norwegian flag already standing', en: 'FALSE. Paragraph 11: “When Scott’s group arrived over a month later, they found the Norwegian flag already standing”. Scott arrived after Amundsen, not before.', uz: 'FALSE. 11-xatbosh: Scott guruhi bir oydan ko‘proq keyin yetib kelgan.' },
        { q: 'All members of Amundsen’s group were trained in skiing and dog-handling.', a: 'NOT GIVEN', ev: 'Every member had a specific role: navigation, dog-handling, carpentry, and record-keeping', en: 'NOT GIVEN. Paragraph 8: “Every member had a specific role: navigation, dog-handling, carpentry, and record-keeping”. We read about separate roles; whether everyone was trained in both skiing and dog-handling is not stated.', uz: 'NOT GIVEN. 8-xatbosh: Har kimning o‘z vazifasi bo‘lgan, lekin hamma chang‘i va it boshqarishga o‘rgatilgani aytilmagan.' },
        { q: 'Amundsen’s achievements were immediately recognized as scientifically significant.', a: 'FALSE', ev: 'Only later did historians recognize Amundsen’s expedition as not merely a race but a scientific achievement', en: 'FALSE. Paragraph 12: “Only later did historians recognize Amundsen’s expedition as not merely a race but a scientific achievement”. “Only later” means it was not immediate.', uz: 'FALSE. 12-xatbosh: Uning ilmiy ahamiyati darhol emas, faqat keyinroq tan olingan.' },
        { q: 'Records from Amundsen’s expedition continue to assist modern climate research.', a: 'TRUE', ev: 'Modern scientists still rely on the meteorological records his team collected in 1911–1912', en: 'TRUE. Paragraph 13: “Modern scientists still rely on the meteorological records his team collected in 1911–1912”. The records give early climate data for Antarctica.', uz: 'TRUE. 13-xatbosh: Zamonaviy olimlar hamon uning jamoasi yig‘gan ob-havo ma’lumotlariga tayanadi.' }
      ] },
    { type: 'notes', p: 1, title: 'Roald Amundsen’s Journey to the South Pole', limit: '1n', lines: ['## Early motivation', '- Initially planned an expedition to the {{}} Pole', '- Changed plans after hearing about Robert Peary’s disputed {{}}', '## First attempt and retreat', '- Started too early and suffered from {{}} feet.', '- Decided to return to base to protect his men’s {{}}', '## Final expedition and success', '- Reached the South Pole on December 14, 1911.', '- Left letters for King Haakon VII and for {{}}', '- Returned safely to base after {{}} days.'],
      items: [
        { a: 'North Pole|North', ev: 'while preparing for the North Pole', en: 'North Pole. Paragraph 2: “while preparing for the North Pole”. His first plan in 1909 was the North Pole.', uz: 'North Pole. 2-xatbosh: 1909-yilda u avval Shimoliy qutbga tayyorlanayotgan edi.' },
        { a: 'claim', ev: 'American Robert Peary\'s disputed claim there', en: 'claim. Paragraph 2: “American Robert Peary\'s disputed claim there”. Peary\'s claim made him change direction.', uz: 'claim. 2-xatbosh: Pirining bahsli da’vosi (claim) rejani o‘zgartirishga undagan.' },
        { a: 'frostbitten', ev: 'resulting in frostbitten feet that demanded a month\'s healing', en: 'frostbitten. Paragraph 3: “resulting in frostbitten feet that demanded a month\'s healing”. The early start caused the injury.', uz: 'frostbitten. 3-xatbosh: Erta yo‘lga chiqish oyoqlarni sovuq urishiga (frostbitten) olib kelgan.' },
        { a: 'lives', ev: 'he retreated to save lives', en: 'lives. Paragraph 3: “he retreated to save lives”. “Protect his men\'s lives” = save lives.', uz: 'lives. 3-xatbosh: U odamlarining hayotini (lives) saqlash uchun qaytgan.' },
        { a: 'Scott', ev: 'Amundsen placed letters for King Haakon VII and for Scott', en: 'Scott. Paragraph 10: “Amundsen placed letters for King Haakon VII and for Scott”. The two letters were left in the tent at the Pole.', uz: 'Scott. 10-xatbosh: Chodirda qirol Haakon VII va Scott uchun xat qoldirgan.' },
        { a: 'ninety-nine|99', ev: 'returned safely to base camp after ninety-nine days', en: 'ninety-nine. Paragraph 10: “returned safely to base camp after ninety-nine days”. All five men came back.', uz: 'ninety-nine. 10-xatbosh: Jamoa 99 kundan keyin bazaga eson-omon qaytgan.' }
      ] }
  ],
  vocab: `
meticulously (adv) | very carefully, with attention to detail | juda puxta
disputed (adj) | that people do not agree about | bahsli
prudent (adj) | sensible and careful | oqilona, ehtiyotkor
traverse {traversed} (v) | to cross an area | kesib o‘tmoq
volatile (adj) | likely to change suddenly | o‘zgaruvchan
surplus (adj) | more than is needed | ortiqcha
grit (n) | courage and determination | matonat
pragmatism (n) | thinking in a practical way | amaliy yondashuv
morale (n) | the confidence and spirit of a group | ruhiyat
exhaustion (n) | the state of being very tired | holdan toyish
adversity (n) | a difficult situation | mashaqqat
foundational (adj) | forming the base of something | asos bo‘ladigan
`
};
