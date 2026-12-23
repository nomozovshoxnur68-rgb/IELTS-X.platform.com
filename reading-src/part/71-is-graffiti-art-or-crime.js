'use strict';
/* Is Graffiti Art or Crime? — Reading Passage 2, Questions 14–27. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'is-graffiti-art-or-crime',
  title: 'Is Graffiti Art or Crime?',
  passageLabel: 'Passage 2',
  cardTypes: ['Matching Information', 'Multiple Choice', 'Sentence Completion'],
  lettered: true,
  text: `
A The term graffiti derives from the Italian graffito meaning ‘scratching’ and can be defined as uninvited marking or writing scratched or applied to objects, built structures and natural features. It is not a new phenomenon: examples can be found on ancient structures around the world, in some cases predating the Greeks and Romans. In such circumstances it has acquired invaluable historical and archaeological significance, providing a social history of life and events at that time. Graffiti is now a problem that has become pervasive, as a result of the availability of cheap and quick means of mark-making.

B It is usually considered a priority to remove graffiti as quickly as possible after it appears. This is for several reasons. The first is to prevent ‘copy-cat’ emulation which can occur rapidly once a clean surface is defaced. It may also be of a racist or otherwise offensive nature and many companies and councils have a policy of removing this type of graffiti within an hour or two of it being reported. Also, as paints, glues and inks dry out over time they can become increasingly difficult to remove and are usually best dealt with as soon as possible after the incident. Graffiti can also lead to more serious forms of vandalism and, ultimately, the deterioration of an area, contributing to social decline.

C Although graffiti may be regarded as an eyesore, any proposal to remove it from sensitive historic surfaces should be carefully considered: techniques designed for more robust or utilitarian surfaces may result in considerable damage. In the event of graffiti incidents, it is important that the owners of buildings or other structures and their consultants are aware of the approach they should take in dealing with the problem. The police should be informed as there may be other related attacks occurring locally. An incidence pattern can identify possible culprits, as can stylised signatures or nicknames, known as ‘tags’, which may already be familiar to local police. Photographs are useful to record graffiti incidents and may assist the police in bringing a prosecution. Such images are also required for insurance claims, and can be helpful to cleaning operatives, allowing them to see the problem area before arriving on site.

D There are a variety of methods that are used to remove graffiti. Broadly these divide between chemical and mechanical systems. Chemical preparations are based on dissolving the media; these solvents can range from water to potentially hazardous chemical ‘cocktails’. Mechanical systems such as wire-brushing and grit-blasting attempt to abrade or chip the media from the surface. Care should be taken to comply with health and safety legislation with regard to the protection of both passers-by and any person carrying out the cleaning. Operatives should follow product guidelines in terms of application and removal, and wear the appropriate protective equipment. Measures must be taken to ensure that run-off, aerial mists, drips and splashes do not threaten unprotected members of the public. When examining a graffiti incident it is important to assess the ability of the substrate to withstand the prescribed treatment. If there is any doubt regarding this, then small trial areas should be undertaken to assess the impact of more extensive treatment.

E A variety of preventive strategies can be adopted to combat a recurring problem of graffiti at a given site. As no two sites are the same, no one set of protection measures will be suitable for all situations. Each site must be looked at individually. Surveillance systems such as closed circuit television may also help. In cities and towns around the country, prominently placed cameras have been shown to reduce anti-social behavior of all types including graffiti. Security patrols will also act as a deterrent to prevent recurring attacks. However, the cost of this may be too high for most situations. Physical barriers such as a wall, railings, doors or gates can be introduced to discourage unauthorized access to a vulnerable site. However, consideration has to be given to the impact measures have on the structure being protected. In the worst cases, they can be almost as damaging to the quality of the environment as the graffiti they prevent. In others, they might simply provide a new surface for graffiti.

F One of the most significant problems associated with graffiti removal is the need to remove it from surfaces that are repeatedly attacked. Under these circumstances the repeated removal of graffiti using even the most gentle methods will ultimately cause damage to the surface material. There may be situations where the preventive strategies mentioned above do not work or are not a viable proposition at a given site. Anti-graffiti coatings are usually applied by brush or spray leaving a thin veneer that essentially serves to isolate the graffiti from the surface.

G Removal of graffiti from a surface that has been treated in this way is much easier, usually using low-pressure water which reduces the possibility of damage. Depending on the type of barrier selected it may be necessary to reapply the coating after each graffiti removal exercise.
`,
  groups: [
    { type: 'matching-info', count: 7, nb: true, p: 2, items: [
      { q: 'why chemically cleaning graffiti may cause damage', a: 'D', ev: 'these solvents can range from water to potentially hazardous chemical ‘cocktails’', en: 'Chemical solvents may be “hazardous”.', uz: 'Kimyoviy tozalash vositalari xavfli bo‘lishi mumkin.' },
      { q: 'the benefit of a precautionary strategy on gentle removal', a: 'G', ev: 'using low-pressure water which reduces the possibility of damage', en: 'A coating applied beforehand makes gentle removal possible.', uz: 'Oldindan qoplama surilsa, yuzani shikastlamay tozalash mumkin.' },
      { q: 'the damaging and accumulative impact of graffiti on the community', a: 'B', ev: 'the deterioration of an area, contributing to social decline', en: '“Social decline” = damage to the community.', uz: 'Graffiti hududning yomonlashuviga olib keladi.' },
      { q: 'the need for different preventive measures being taken to cope with graffiti', a: 'E', ev: 'no one set of protection measures will be suitable for all situations', en: 'Every site needs its own measures.', uz: 'Har bir joy uchun alohida himoya choralari kerak.' },
      { q: 'a legal proposal made to the owner of a building against graffiti', a: 'C', ev: 'may assist the police in bringing a prosecution', en: 'Owners are advised to inform the police and take photographs for a prosecution.', uz: 'Bino egasiga politsiyaga xabar berish maslahat berilgan.' },
      { q: 'the reasons for removing graffiti as soon as possible', a: 'B', ev: 'It is usually considered a priority to remove graffiti as quickly as possible after it appears', en: '“This is for several reasons” follows.', uz: 'Graffitini tez o‘chirish sabablari keltirilgan.' }
    ] },
    { type: 'mcq-multi', p: 2, items: [
      { q: 'Which TWO statements are true concerning the removal of graffiti?', a: 'B,D', ev: ['small trial areas should be undertaken to assess the impact of more extensive treatment', 'Care should be taken to comply with health and safety legislation'], en: 'B: small trial areas = a small patch trial. D: both chemical and mechanical systems need protection for people and for the surface.', uz: 'B – avval kichik joyda sinab ko‘riladi; D – kimyoviy usulda ham, mexanik usulda ham xavf bor.', opts: ['Cocktail removal can be safer than water treatment.', 'A small patch trial should be done before large-scale removal.', 'Chemical treatments are the most expensive way of removing graffiti.', 'There are risks in both the chemical and the mechanical method.', 'Mechanical removals are much more applicable than chemical treatments.'] }
    ] },
    { type: 'mcq-multi', p: 2, items: [
      { q: 'Which TWO of the following preventive measures against graffiti are mentioned as effective in the passage?', a: 'B,D', ev: ['Security patrols will also act as a deterrent to prevent recurring attacks', 'prominently placed cameras have been shown to reduce anti-social behavior of all types including graffiti'], en: 'B: patrols are a deterrent. D: “prominently placed cameras” = visible security cameras.', uz: 'B – patrullar to‘xtatib turadi; D – ko‘rinarli joydagi kameralar graffitini kamaytiradi.', opts: ['organising more anti-graffiti movements in city communities', 'increasing the police patrols on the street', 'constructing a new building with material that repels water', 'installing more visible security cameras', 'providing a whole new surface with a chemical coat'] }
    ] },
    { type: 'sentence', limit: 2, p: 2, items: [
      { q: 'Ancient graffiti is of significance and records the ____ of the details of life in that period.', a: 'social history', ev: 'providing a social history of life and events at that time', en: 'It provides “a social history of life”.', uz: 'Qadimgi graffiti o‘sha davrning ijtimoiy tarixini beradi.' },
      { q: 'The police can recognise newly committed incidents of graffiti by the signature called a ____ that they are familiar with.', a: 'tag|tags', ev: 'stylised signatures or nicknames, known as ‘tags’', en: 'Tags “may already be familiar to local police”.', uz: '“Tag” – politsiyaga tanish bo‘lgan imzo.' },
      { q: 'Operatives ought to comply with relevant rules during the operation, and put on suitable ____.', a: 'protective equipment', ev: 'wear the appropriate protective equipment', en: '“Wear” = put on.', uz: 'Ishchilar himoya vositalarini kiyishi kerak.' },
      { q: 'Removal of graffiti from a surface with a new type of coating can be much more convenient using ____.', a: 'low-pressure water|low pressure water|water', ev: 'usually using low-pressure water', en: 'Removal from a coated surface “is much easier”.', uz: 'Qoplamali yuzadan graffiti past bosimli suv bilan oson ketadi.' }
    ] }
  ],
  /* word (part of speech) | definition | o‘zbekcha   – the example sentence is found in the passage */
  vocab: `
pervasive (adj) | spreading everywhere | keng tarqalgan
emulation (n) | copying what others do | taqlid qilish
deface {defaced} (v) | to damage the surface of something | ko‘rinishini buzmoq
deterioration (n) | becoming worse | yomonlashuv
eyesore (n) | something ugly to look at | ko‘zga xunuk narsa
culprit (n) | a person who has done something wrong | aybdor
prosecution (n) | taking somebody to court | sudga tortish
solvent (n) | a liquid that dissolves things | erituvchi
abrade (v) | to rub the surface off | ishqalab yo‘qotmoq
substrate (n) | the surface under a layer | asos yuza
deterrent (n) | something that stops people doing something | to‘xtatib turuvchi omil
viable (adj) | that will work | amalga oshsa bo‘ladigan
veneer (n) | a thin layer on a surface | yupqa qoplama
`
};
