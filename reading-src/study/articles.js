'use strict';
/*
 * IELTSX — articles on the same subjects as the Reading passages. Every text is our own: written from the facts of the sources
 * named under it, never copied from them. They are added to the Articles page once (server.js, BUILTIN_SETS).
 *   words    [word as it stands in the text, English meaning, O‘zbekcha, по-русски, synonyms]
 *   grammar  [name, the words in the text, pattern, English note, O‘zbekcha]
 * The example of a word or a grammar point is the sentence of the article it stands in.
 */
const IMG = '/assets/img/reading-part/';
const LIST = [
  { key: 'dunes', title: 'How Sand Dunes Walk and Sing', topic: 'Nature', level: 'Passage 3', free: true, img: IMG + 'sand-dunes.jpg',
    lead: 'A dune looks as solid as a hill, yet the wind can carry it across a desert, and a few dunes even make music.',
    source: 'NASA Earth Observatory, “Racing Dunes in Namibia” (science.nasa.gov); N. Vriend, “Booming Sand Dunes”, California Institute of Technology (thesis.library.caltech.edu)',
    body: `From a distance a sand dune seems as permanent as a mountain. In fact it is closer to a slow wave. Wind pushes grains up the gentle side of the dune until they reach the top, where they pile up and become unstable. Sooner or later they tumble down the steep side, which is called the slip face. Because sand is always being removed from one side and added to the other, the whole dune moves forward.

## A race that small dunes win

The dunes that travel best are barchans, crescent-shaped hills with two horns pointing in the direction of the wind. Satellite pictures have allowed scientists to measure how far they go. In one part of the Namib Desert in southern Africa, large dunes were found to move about nine metres a year on average, whereas some of the smaller ones covered as much as 83 metres. The explanation is simple: the smaller the dune, the less sand the wind has to shift.

When a fast dune catches up with a slow one, the two may merge, or a new small dune may break away from the front. Such movement matters to people as well as to scientists. Roads, railways and fields lying in the path of a dune can be buried, so engineers need to predict where the sand will go next.

## Music from the desert

Travellers have described strange sounds in the desert for centuries. Some heard drums, others a low hum like that of an aircraft. These “booming” dunes are not a myth. The sound begins when a layer of sand slides down the slip face, either naturally or because somebody has walked on it, and its main note usually lies between about 70 and 110 hertz, which is roughly the range of a low male voice.

What produces such a clear note is still debated. It was once assumed that the size of the grains decided the pitch. Researchers from the California Institute of Technology, who worked on dunes in the deserts of the western United States, reached a different conclusion. Their measurements suggest that a layer of dry, loose sand near the surface traps the sound and strengthens one particular note, much as the body of a musical instrument does. If the sand is damp, the dune remains silent.

Dunes, then, are far from lifeless. They are born, they travel, they collide, and under the right conditions they sing.`,
    words: [['permanent', 'lasting for a very long time or for ever', 'doimiy, abadiy', 'постоянный', ['lasting', 'enduring']], ['unstable', 'likely to move, fall or change suddenly', 'beqaror', 'неустойчивый', ['unsteady', 'insecure']], ['tumble', 'to fall quickly and without control', 'dumalab tushmoq', 'падать, скатываться', ['fall', 'roll']], ['crescent-shaped', 'curved like a new moon', 'yarim oy shaklidagi', 'в форме полумесяца', ['curved']], ['merge', 'to join together and become one', 'birlashib ketmoq', 'сливаться', ['combine', 'join']], ['predict', 'to say what will happen in the future', 'oldindan aytmoq', 'предсказывать', ['forecast', 'foresee']], ['assumed', 'believed to be true without proof', 'taxmin qilingan', 'предполагалось', ['supposed', 'presumed']], ['collide', 'to hit each other while moving', 'to‘qnashmoq', 'сталкиваться', ['crash', 'bump']]],
    grammar: [['The + comparative, the + comparative', 'the smaller the dune, the less sand', 'the + comparative …, the + comparative …', 'Two things change together: when one changes, the other changes too.', 'Ikki narsa birga o‘zgaradi: “qanchalik … bo‘lsa, shunchalik …”.'], ['Present continuous passive', 'is always being removed', 'am / is / are + being + past participle', 'An action in progress, seen from the side of the thing it happens to.', 'Hozir davom etayotgan ish majhul nisbatda: “olib ketilmoqda”.'], ['Contrast with whereas', 'whereas some of the smaller ones', 'clause, whereas + clause', 'Joins two facts that are different.', 'Ikki farqli faktni bog‘laydi: “… bo‘lsa, … esa”.']] },

  { key: 'dolphins', title: 'The Dolphins That Wear Sponges', topic: 'Nature', level: 'Passage 2', free: true, img: IMG + 'the-sound-of-dolphin.jpg',
    lead: 'In one Australian bay, some dolphins protect their noses with a tool, and they appear to have learned the trick from their mothers.',
    source: 'M. Krützen et al., “Cultural transmission of tool use in bottlenose dolphins”, PNAS, 2005 (PMC1157020); UNSW Sydney newsroom, “Keeping it in the family”, 2012; Biology Letters, 2019 (PMC6685002)',
    body: `Shark Bay, on the coast of Western Australia, is home to a large population of bottlenose dolphins. Most of them hunt in the usual way. A small number, however, do something very unusual. They search the sea floor for a sponge, break it off and carry it on the tip of the beak like a glove.

## A tool for a rough job

The sponge has a clear purpose. Some fish hide in the sand at the bottom of deep channels, where sharp stones and broken shells can injure a dolphin’s skin. By wearing a sponge, the animal can push through the rubble without being hurt. When a fish is disturbed and swims out, the dolphin drops the sponge, catches its meal and then often picks the sponge up again.

Not every dolphin in the bay behaves like this. Estimates vary according to who is counted, but one study reported the habit in only about 11 per cent of adult females. This raises an obvious question. If the method is so useful, why do so few animals use it?

## Mother knows best

Scientists first considered two simple explanations. The behaviour might be controlled by genes, or it might be a natural response to a particular place. Neither fitted the evidence well. A study published in 2005 compared the DNA of the animals and found that nearly all the sponge users belonged to the same maternal line. Yet the pattern did not match any likely form of genetic inheritance. Other dolphins, moreover, fed in the same deep channels without using sponges at all.

The researchers concluded that the skill was probably passed on by learning. A calf stays close to its mother for several years, which gives it plenty of time to watch her work. Daughters are more likely than sons to take up the habit. Later research has supported this view, and one estimate suggests that the tradition has existed for at least 180 years.

## Is this culture?

The word “culture” used to be reserved for human beings. If it simply means knowledge that is shared within a group and handed down from one generation to the next, the dolphins of Shark Bay seem to qualify. Not all of their skills travel in the same way, however. Some dolphins there trap fish inside large empty shells and shake them out at the surface, and this trick appears to spread mainly between companions rather than from parent to child.

Such discoveries do not prove that dolphins think as we do. They do show that a good idea, once found, need not be lost.`,
    words: [['purpose', 'the reason why something is done or used', 'maqsad', 'цель', ['aim', 'function']], ['rubble', 'broken pieces of stone or shell', 'mayda tosh va siniq bo‘laklar', 'обломки', ['debris']], ['disturbed', 'made to move from a quiet position', 'bezovta qilingan', 'потревоженный', ['bothered', 'startled']], ['estimates', 'calculations that are not exact', 'taxminiy hisoblar', 'оценки, подсчёты', ['calculations', 'approximations']], ['maternal', 'connected with a mother', 'ona tomonidan', 'материнский', ['motherly']], ['inheritance', 'the passing of features from parents to children', 'irsiyat', 'наследование', ['heredity']], ['handed down', 'given to younger people of the same group', 'avloddan avlodga o‘tkazilgan', 'передаваемый по наследству', ['passed on']], ['companions', 'animals or people that spend time together', 'hamrohlar', 'товарищи', ['partners', 'associates']]],
    grammar: [['By + -ing', 'By wearing a sponge', 'by + verb-ing', 'Shows the way in which something is done.', 'Ish qanday usulda qilinishini bildiradi: “kiyish orqali”.'], ['Used to + passive', 'used to be reserved', 'used to be + past participle', 'Something was true in the past but is not true now.', 'Ilgari shunday bo‘lgan, hozir esa unday emas.'], ['Might for possibility', 'might be controlled by genes', 'might + verb', 'The writer names a possible explanation, not a fact.', 'Aniq fakt emas, ehtimol: “bo‘lishi mumkin”.']] },

  { key: 'babies', title: 'Do Newborn Babies Cry with an Accent?', topic: 'Science', level: 'Passage 2', free: true, img: IMG + 'what-do-babies-know.jpg',
    lead: 'Long before their first word, babies seem to copy the melody of the language they heard before they were born.',
    source: 'B. Mampe, A. Friederici, A. Christophe, K. Wermke, “Newborns’ Cry Melody Is Shaped by Their Native Language”, Current Biology, 2009 (pubmed.ncbi.nlm.nih.gov/19896378); NPR, “Babies May Pick Up Language Cues in Womb”, 2009',
    body: `To tired parents, one cry sounds much like another. To a scientist with a microphone, however, the cries of newborn babies contain surprising information. According to a study published in 2009, they may even reveal which language the baby’s mother speaks.

## Sixty small voices

The research team recorded the cries of 60 healthy babies, all of them only a few days old. Half had been born into French-speaking families and half into German-speaking families. The scientists did not listen for words, of course. Instead, they examined the melody of each cry: how high or low it was, and at what point it became loudest.

A clear difference emerged. The French babies tended to produce cries that rose towards the end, while the cries of the German babies usually began high and then fell. These patterns resemble the music of the two languages. In French, the voice often rises at the end of a phrase, whereas in German it commonly falls.

## Lessons before birth

How could a child of three days know anything about French or German? The answer probably lies in the last months of pregnancy, when an unborn baby is already able to hear. The body of the mother blocks many of the details of speech, but rhythm and melody pass through it fairly well. Earlier experiments had shown that newborns prefer their mother’s voice to that of a stranger, and that they can tell some languages apart by their melody.

What the 2009 study added was the idea that babies do not merely recognise these patterns but can also reproduce them. Until then, the influence of the surrounding language on a baby’s own sounds was thought to begin much later, when the child starts to babble.

## Handle with care

The results attracted a great deal of attention, and some newspapers claimed that babies “cry in French” or “cry in German”. This goes too far. The researchers themselves pointed out that both groups produced every type of cry. The difference was one of tendency, and it was visible only when many cries were compared. The sample was also fairly small.

Why would a baby copy its mother’s melody at all? One suggestion is that it helps to create a bond. A newborn has little control over its mouth and tongue, but it can already control the rise and fall of its voice. Imitating a familiar tune may be the only way in which it can say, “I am one of you.”`,
    words: [['reveal', 'to make something known', 'oshkor qilmoq', 'раскрывать', ['show', 'disclose']], ['emerged', 'became known or appeared', 'yuzaga chiqdi', 'проявился', ['appeared', 'arose']], ['resemble', 'to look or sound like something else', 'o‘xshamoq', 'напоминать, быть похожим', ['look like', 'be similar to']], ['pregnancy', 'the time before a baby is born', 'homiladorlik', 'беременность', []], ['reproduce', 'to make a copy of something', 'qayta hosil qilmoq', 'воспроизводить', ['copy', 'repeat']], ['babble', 'to make sounds like speech, but without words', 'bijirlamoq', 'лепетать', ['chatter']], ['tendency', 'a likely way of behaving', 'moyillik', 'склонность', ['inclination', 'trend']], ['bond', 'a close connection between people', 'yaqin aloqa, mehr rishtasi', 'связь, узы', ['tie', 'link']]],
    grammar: [['Past perfect passive', 'had been born', 'had been + past participle', 'An event that was finished before another moment in the past.', 'O‘tgan zamondagi boshqa ishdan oldin sodir bo‘lgan ish.'], ['Not merely … but also', 'do not merely recognise these patterns but can also reproduce them', 'not merely + A + but also + B', 'Adds a second, more surprising fact.', '“Nafaqat …, balki … ham”.'], ['Tend to', 'tended to produce', 'tend to + verb', 'Describes what usually happens, not what always happens.', '“Odatda shunday qiladi” — har doim emas.']] },

  { key: 'jellyfish', title: 'When Jellyfish Stop a Power Station', topic: 'Nature', level: 'Passage 2', img: IMG + 'marine-diversity.jpg',
    lead: 'They have no brain and no bones, but in large numbers jellyfish can shut down a nuclear reactor. Are there more of them than before?',
    source: 'Live Science, “Jellyfish Invasions Force Shutdowns at 3 Separate Nuclear Plants”; National Geographic, “Jellyfish Invasion Shuts Down Nuclear Plant”, 2013; Sun Sentinel, “Jellyfish jamming up power plants”, 2015',
    body: `In 2013 a nuclear reactor at Oskarshamn, on the coast of Sweden, had to be stopped. The cause was neither an accident nor a technical fault. A huge group of moon jellyfish had drifted into the pipes that bring in cold sea water, and the filters could no longer cope.

## A soft but serious enemy

Oskarshamn was not alone. Power stations in Scotland, Israel and California have been affected in similar ways. Many are built beside the sea because they need enormous quantities of water for cooling. Screens keep out seaweed, fish and rubbish, but thousands of jellyfish arriving at once can block them within a short time. Operators then reduce power or switch the reactor off as a precaution. There is usually no danger to the public, although the cost can be considerable.

## Are the numbers really rising?

A sudden increase in jellyfish is known as a bloom. Blooms are natural, and they were recorded long before there were any power stations. Even so, many scientists suspect that they are becoming more common. A study published in 2012 looked at 45 large areas of sea and estimated that jellyfish had increased since the 1950s in 62 per cent of them.

Several human activities may be to blame. Overfishing removes both the animals that eat jellyfish and those that compete with them for food. Fertilisers washed from farmland cause tiny plants to multiply and then decay, which uses up the oxygen in the water. Most fish cannot survive in such places, but jellyfish often can. Harbours, platforms and other structures offer young jellyfish hard surfaces to which they can attach themselves. Warmer seas may help some species too.

## Reasons for doubt

Not everybody is convinced. Reliable records from earlier times are scarce, since few people bothered to count jellyfish. Populations also rise and fall naturally as conditions in the ocean change. Moreover, there are more power stations on the coast today than in the past, and so more places where a bloom will be noticed.

What is certain is that jellyfish are remarkable survivors. Without a brain, a heart or bones, they live in every ocean. Whether or not they are taking over the seas, engineers have already had to learn to respect them.`,
    words: [['drifted', 'moved slowly with the water or wind', 'oqim bilan suzib kelgan', 'дрейфовал', ['floated']], ['cope', 'to deal successfully with something difficult', 'uddalamoq', 'справляться', ['manage', 'handle']], ['precaution', 'something done to prevent danger', 'ehtiyot chorasi', 'мера предосторожности', ['safeguard']], ['considerable', 'large in amount', 'ancha katta', 'значительный', ['substantial', 'significant']], ['suspect', 'to think that something is probably true', 'gumon qilmoq', 'подозревать', ['believe', 'suppose']], ['decay', 'to be slowly destroyed by natural processes', 'chirimoq', 'разлагаться', ['rot', 'decompose']], ['scarce', 'existing only in small amounts', 'kam, tanqis', 'редкий, скудный', ['rare', 'limited']], ['remarkable', 'unusual in a way that people notice', 'ajoyib, e’tiborga loyiq', 'замечательный', ['extraordinary', 'striking']]],
    grammar: [['Neither … nor', 'neither an accident nor a technical fault', 'neither + A + nor + B', 'Says no to two things at once.', 'Ikkalasini ham inkor qiladi: “na …, na …”.'], ['Reduced relative clause', 'Fertilisers washed from farmland', 'noun + past participle', 'Short for “fertilisers which are washed from farmland”.', '“Which are” tushib qolgan: dalalardan yuvilib kelgan o‘g‘itlar.'], ['Whether or not', 'Whether or not they are taking over the seas', 'whether or not + clause', 'The main sentence is true in both cases.', '“… bo‘lsa ham, bo‘lmasa ham”.']] },

  { key: 'pluto', title: 'What New Horizons Found at Pluto', topic: 'Science', level: 'Passage 1', img: IMG + 'pluto-seen-up-close.jpg',
    lead: 'For 85 years Pluto was little more than a dot. Then one spacecraft flew past it and showed a world that is still active.',
    source: 'NASA, “One Year Later: New Horizons’ Top 10 Discoveries at Pluto” (nasa.gov); Johns Hopkins University Hub, “10 things we learned about Pluto”, 2020; Scientific American, “New Horizons Finds Nitrogen Glaciers and Hazy Air on Pluto”, 2015',
    body: `Pluto was discovered in 1930, but for decades nobody knew what it looked like. It is so small and so far away that even the best telescopes showed only a blurred spot. That changed on 14 July 2015, when a spacecraft called New Horizons flew past it after a journey of more than nine years.

## A frozen heart

Many astronomers had expected a dead ball of ice covered with old craters. Instead, the pictures showed a surprisingly varied landscape. The most famous feature is a pale area in the shape of a heart. Its western half, now named Sputnik Planitia, is a vast plain of frozen nitrogen, and it is considered the largest known glacier in the solar system.

The plain has almost no craters, which means that its surface must be young. Scientists believe that the ice is slowly turning over. Slightly warmer nitrogen rises from below, spreads out, cools and sinks again, forming a pattern of cells that are between about 16 and 40 kilometres wide. In this way the surface is constantly renewed.

## Mountains of ice

At the edge of the plain stand mountains as high as some of the great ranges on Earth. They cannot be made of nitrogen ice, which is too soft to support such a height. They consist of water ice, which behaves like rock at Pluto’s extremely low temperatures. Farther south are two broad mountains with deep holes in the centre. They may be ice volcanoes, although this has not been proved.

## Blue air

Pluto also has a thin atmosphere. Looking back towards the Sun, New Horizons photographed a delicate blue haze arranged in many layers. It forms when sunlight breaks up methane gas. The tiny particles that result join together, fall to the ground and help to give parts of Pluto their reddish-brown colour.

Another surprise was that Pluto is losing its atmosphere far more slowly than had been calculated before the visit. Some researchers even suspect that an ocean of liquid water lies hidden under the ice, but more evidence is needed.

## A small world with a long story

The flyby itself lasted only a matter of hours, yet the spacecraft had collected so much information that it took more than a year to send it all home. In 2006, while New Horizons was already on its way, Pluto had been reclassified as a dwarf planet. The mission showed that a small world need not be a simple one.`,
    words: [['blurred', 'not clear in shape', 'xira, noaniq', 'размытый', ['unclear', 'fuzzy']], ['craters', 'round holes made by falling rocks', 'kraterlar', 'кратеры', ['hollows']], ['vast', 'extremely large', 'juda keng, ulkan', 'огромный', ['huge', 'immense']], ['glacier', 'a large mass of slowly moving ice', 'muzlik', 'ледник', []], ['renewed', 'made new again', 'yangilangan', 'обновлённый', ['refreshed', 'restored']], ['consist of', 'to be made of', '… dan iborat bo‘lmoq', 'состоять из', ['be made up of', 'comprise']], ['haze', 'air that is hard to see through', 'tuman, g‘ubor', 'дымка', ['mist']], ['reclassified', 'put into a different group', 'boshqa turga o‘tkazilgan', 'переклассифицирован', ['regrouped']]],
    grammar: [['Must for logical conclusions', 'must be young', 'must + verb', 'The writer is almost sure because of the evidence.', 'Dalilga tayangan xulosa: “… bo‘lsa kerak”.'], ['So … that', 'so small and so far away that', 'so + adjective + that + result', 'Shows the result of a strong quality.', '“Shu qadar …ki, …”.'], ['Comparative with far', 'far more slowly than', 'far + comparative + than', '“Far” makes the comparison stronger.', '“Far” farqni kuchaytiradi: “ancha sekinroq”.']] },

  { key: 'silk', title: 'Silk: A Secret That Travelled West', topic: 'History', level: 'Passage 1', img: IMG + 'development-of-the-silk-industry.jpg',
    lead: 'China guarded the secret of silk for a very long time. How it finally reached the West is a good story, but is it true?',
    source: 'History.com, “Silk: origins in ancient China”; NC State University, General Entomology, “Sericulture” (genent.cals.ncsu.edu); Encyclopedia.com, “Silk”; Greek Reporter on Procopius, 2026',
    body: `Few materials have shaped history as much as silk. It has been used as clothing, as a gift for foreign rulers and even as money. The great network of trade routes between China and the Mediterranean is named after it.

## The insect behind the cloth

Silk is made by the caterpillar of a moth, Bombyx mori. The animal feeds on the leaves of the mulberry tree and, when it is fully grown, spins a cocoon around itself. The cocoon is formed from a single fine thread that can be several hundred metres long. To obtain it, workers place the cocoons in hot water, which loosens the thread so that it can be unwound. As one thread is too thin to be woven, several are twisted together. Even a small piece of cloth requires a great many cocoons.

After thousands of years of breeding, Bombyx mori depends entirely on human beings. The adult moth can hardly fly and would not survive in the wild.

## A Chinese invention

According to legend, silk was discovered by a Chinese empress when a cocoon fell into her tea. Archaeology suggests that its real history is much older. Traces of silk protein that may be as much as 8,500 years old have been identified in graves in central China. For centuries only the Chinese knew how the cloth was produced. Roman buyers paid high prices for it, although they had little idea where it came from, and some believed that it grew on trees.

## Monks with hollow sticks?

The most famous episode is said to have taken place around the year 552. The writer Procopius reports that some monks came to the emperor Justinian in Constantinople and offered to bring him the secret of silk. They returned with silkworm eggs, from which an industry later developed. Other versions add that the eggs were hidden inside hollow walking sticks.

The tale is attractive, but some modern experts doubt it. They ask whether the eggs could have stayed alive on such a long journey, and they consider it more likely that silkworms spread gradually through ordinary trade. The knowledge had, in any case, already reached Korea, Japan and parts of Central Asia.

Whatever the truth may be, the monopoly was eventually broken. Silk was produced in the Byzantine Empire, then in Italy and France. Today China is once again the world’s leading producer, and the thread still comes from the same small insect.`,
    words: [['cocoon', 'the case that a caterpillar makes around itself', 'pilla', 'кокон', ['case', 'covering']], ['unwound', 'pulled out from a round shape into a line', 'yechib olingan, tortilgan', 'размотанный', ['unrolled']], ['breeding', 'keeping animals to produce young ones', 'urchitish, naslchilik', 'разведение', ['rearing']], ['traces', 'very small amounts that remain', 'izlar, qoldiqlar', 'следы', ['remains', 'signs']], ['episode', 'one event in a longer story', 'voqea, epizod', 'эпизод', ['event', 'incident']], ['hollow', 'empty inside', 'ichi bo‘sh', 'полый', ['empty']], ['gradually', 'slowly, over a long time', 'asta-sekin', 'постепенно', ['slowly', 'little by little']], ['monopoly', 'complete control of a trade by one group', 'monopoliya, yakka hukmronlik', 'монополия', ['control', 'dominance']]],
    grammar: [['Is said to have + past participle', 'is said to have taken place', 'is said to have + past participle', 'Reports an old story without saying that it is certainly true.', 'O‘tmish haqidagi gap: “… bo‘lgan deyishadi”.'], ['Too … to', 'too thin to be woven', 'too + adjective + to + verb', 'The quality makes something impossible.', '“Shu qadar ingichkaki, to‘qib bo‘lmaydi”.'], ['Whatever', 'Whatever the truth may be', 'whatever + noun + may be', 'It is not important which answer is right.', '“Haqiqat qanday bo‘lmasin”.']] },

  { key: 'elephants', title: 'Elephants: Talking Through the Ground', topic: 'Nature', level: 'Passage 2', img: IMG + 'elephant-communication.jpg',
    lead: 'Much of what elephants say to each other is too low for us to hear. New research suggests that they may even use names.',
    source: 'Stanford University, reports on C. O’Connell-Rodwell’s research, 2001 and 2007 (stanford.edu); Mongabay, 2018; M. Pardo et al., Nature Ecology & Evolution, 2024, and reports by NPR and PBS NewsHour',
    body: `The trumpet of an angry elephant is hard to miss. Yet most elephant conversation is much quieter, at least to our ears. The animals communicate mainly through deep rumbles, and part of this sound is infrasound, which is too low for human beings to hear.

## Messages that travel far

Low sounds have an advantage: they lose their strength more slowly than high ones. Under good conditions, an elephant’s rumble can be detected by other elephants several kilometres away. This is important for animals that live in family groups but may be scattered over a wide area while feeding.

Air is not the only path. Loud calls and heavy footsteps also send vibrations through the ground. The biologist Caitlin O’Connell-Rodwell noticed that elephants sometimes stood completely still, leaned forward and pressed their feet to the earth, as if they were listening with them. Her team later played recorded alarm calls through the soil. The elephants reacted by moving closer together, and they responded more strongly to calls from animals they knew than to those of strangers.

Exactly how the signals are received is not fully understood. Sensitive cells in the feet and the trunk probably play a part. Vibrations may also pass through the bones of the legs to the ear.

## Calling by name

A study published in 2024 went a step further. Its authors analysed 469 rumbles which had been recorded in Kenya over more than three decades. With the help of a computer program they examined whether a call contained information about the elephant it was meant for. The program identified the correct receiver more often than would be expected by chance.

The scientists then played some of the recordings to 17 wild elephants. The animals approached the loudspeaker sooner and answered more readily when they heard a call that had originally been addressed to them. The researchers found no sign that the callers were simply imitating the receiver, as dolphins and parrots do. If this is correct, elephants may be using something close to a real name.

## Not the last word

The authors themselves are cautious. The number of recordings was limited, and nobody has yet been able to point to the part of the rumble that acts as the name. It is also unclear whether all the members of a family use the same one. Nevertheless, the work supports what those who study elephants have long believed: these animals know one another as individuals, and they have a good deal to say.`,
    words: [['detected', 'noticed, although it is not easy to notice', 'payqalgan, aniqlangan', 'обнаружен', ['noticed', 'sensed']], ['scattered', 'spread over a wide area', 'sochilgan, tarqalgan', 'рассеянный', ['spread', 'dispersed']], ['vibrations', 'quick, small shaking movements', 'tebranishlar', 'вибрации', ['tremors']], ['reacted', 'behaved in a certain way because of something', 'ta’sirlandi, javob qildi', 'отреагировали', ['responded']], ['sensitive', 'able to feel very small changes', 'sezgir', 'чувствительный', ['responsive']], ['readily', 'quickly and willingly', 'bajonidil, tez', 'охотно', ['willingly', 'quickly']], ['imitating', 'copying the way someone sounds or behaves', 'taqlid qilayotgan', 'подражающий', ['copying', 'mimicking']], ['cautious', 'careful not to say or do too much', 'ehtiyotkor', 'осторожный', ['careful', 'guarded']]],
    grammar: [['As if + past', 'as if they were listening', 'as if + past form', 'Compares the action with something that is not certain or not real.', '“Go‘yo … kabi”: xuddi oyoqlari bilan tinglayotgandek.'], ['Than would be expected', 'more often than would be expected by chance', 'comparative + than + would be expected', 'A formal way to compare a result with an ordinary guess.', 'Natijani kutilgan holat bilan solishtiradi: “tasodifdan ko‘ra ko‘proq”.'], ['Past perfect in a relative clause', 'which had been recorded', 'which + had been + past participle', 'The recording happened before the analysis.', 'Tahlildan oldin sodir bo‘lgan ish.']] },

  { key: 'ants', title: 'The First Farmers Were Ants', topic: 'Nature', level: 'Passage 2', img: IMG + 'leaf-cutting-ants-and-fungus.jpg',
    lead: 'Leafcutter ants do not eat the leaves they carry. They use them to grow a crop, and they even protect it with a kind of medicine.',
    source: 'PMC3609840, PMC3418327 and PMC7763482 (National Library of Medicine) on fungus-growing ants, Escovopsis and Pseudonocardia; San Diego Zoo Wildlife Alliance Library, “Leafcutter Ant” fact sheet',
    body: `Human beings have been growing crops for roughly twelve thousand years. Compared with certain ants, we are beginners. The ancestors of today’s leafcutter ants took up farming more than fifty million years ago, and their descendants are still at work in the forests of Central and South America.

## A garden under the ground

Lines of leafcutters carrying pieces of green leaf above their heads are a familiar sight in these regions. It is often supposed that the ants eat the leaves. In fact, they take them to underground chambers, where smaller workers clean them, chew them into a soft pulp and add them to a spongy grey mass. This mass is a fungus, and it is the real food of the colony. The ants cannot live without the fungus, and the fungus is no longer found growing without the ants.

## The right size for the job

Work in the nest is carefully divided. In the genus Atta, the heaviest workers may weigh over 300 times as much as the lightest. The largest defend the colony. Those of medium size cut and transport the leaves, while the smallest look after the garden, where their size allows them to reach every corner. A mature colony may contain millions of ants, nearly all of them daughters of a single queen.

## Pests and pesticides

Any farmer who grows only one crop faces the danger of disease, and the ants are no exception. Their greatest enemy is another fungus, called Escovopsis, which attacks the garden and can destroy it. The ants fight back in several ways. They remove infected pieces and carry them away, and they spread cleaning substances produced by their own bodies.

They also have an ally. Many species carry bacteria on their skin which produce chemicals that slow the growth of Escovopsis. In some of these ants, the bacteria live in tiny hollows and are fed by glands beneath them. In other words, the ants were using natural antibiotics long before people discovered penicillin.

## A lesson for us?

Scientists are interested in this partnership for practical reasons. In hospitals and on farms, many harmful organisms have become resistant to the products designed to kill them. The ants seem to have kept their defence working for millions of years. If researchers can find out how, the answer may be useful far beyond the forest floor.`,
    words: [['descendants', 'those who come later in a family line', 'avlodlar', 'потомки', ['offspring', 'successors']], ['chambers', 'closed spaces or rooms', 'bo‘lmalar, xonachalar', 'камеры', ['rooms', 'cavities']], ['colony', 'a group of animals that live together', 'koloniya, to‘da', 'колония', ['community', 'group']], ['mature', 'fully grown', 'yetuk, voyaga yetgan', 'зрелый', ['adult', 'developed']], ['infected', 'having a disease', 'kasallangan, zararlangan', 'заражённый', ['contaminated']], ['ally', 'someone who helps you against an enemy', 'ittifoqchi', 'союзник', ['partner', 'supporter']], ['partnership', 'a relationship in which both sides work together', 'hamkorlik', 'партнёрство', ['alliance', 'cooperation']], ['resistant', 'not harmed by something', 'chidamli', 'устойчивый', ['immune']]],
    grammar: [['Present perfect continuous', 'have been growing crops', 'have / has been + verb-ing', 'An activity that began in the past and still continues.', 'O‘tmishda boshlanib, hozir ham davom etayotgan ish.'], ['Times as much as', '300 times as much as', 'number + times as much as', 'Shows how many times bigger one amount is.', '“… dan necha baravar ko‘p”.'], ['No longer', 'is no longer found', 'be + no longer + past participle', 'It was true before, but it has stopped.', '“Endi … emas”.']] },

  { key: 'trex', title: 'Tyrannosaurus Rex: Killer or Thief?', topic: 'Science', level: 'Passage 2', img: IMG + 't-rex.jpg',
    lead: 'Was the most famous dinosaur a hunter, or did it live on animals that were already dead? A broken tooth helped to answer the question.',
    source: 'NPR, “T. Rex Was Indeed a Voracious Hunter”, 2013; CBC News, “T. rex tooth found lodged in escaped prey”, 2013; Smithsonian Magazine, “For T. rex, Scavenging Was a Tough Gig”, 2011',
    body: `Films present Tyrannosaurus rex as a terrifying hunter. For years, however, some scientists asked whether it deserved this reputation. Perhaps the giant was really a scavenger, an animal that feeds on bodies it has not killed itself.

## The case for a scavenger

Those who supported this idea pointed to several features. The arms of T. rex were so short that they seemed useless for seizing prey. Its sense of smell was apparently excellent, which would have helped it to find rotting meat from a distance. Its teeth, moreover, were strong enough to crush bone, a useful ability for an animal that arrives when the best parts have been eaten. Marks on fossils prove that T. rex did feed on dead animals, including members of its own species.

## A tooth in a tail

The trouble with most bite marks is that they do not show whether the victim was alive at the time. In 2013 researchers described a rare exception. They had been studying the tail of a hadrosaur, a large plant-eating dinosaur, found in rocks of the Hell Creek Formation in the United States. Two of its bones had grown together, and between them was the broken tip of a tooth. Its shape matched that of T. rex.

The crucial point was that the bone had healed around the tooth. Dead animals do not heal. The hadrosaur must therefore have been attacked, escaped and lived on, probably for months or years. The position of the wound is also suggestive, because modern predators often strike at the back of an animal that is running away.

## Doing the sums

Another team approached the question in a different way. They calculated how many dead animals would have been available and how many smaller meat-eaters would have been searching for them. Their conclusion, published in 2011, was that an adult T. rex could not have survived on carcasses alone. Smaller dinosaurs, which were far more numerous, would usually have reached them first.

## Both, not either

Even now, not all experts regard the matter as closed. One tooth records one attack, and an attack is not the same as a successful hunt. Many researchers think the question itself is misleading. Lions hunt, but they also steal food from other animals, and hyenas, which are often thought of as scavengers, kill much of what they eat. T. rex probably did the same: it hunted when it had to and took a free meal whenever it could.`,
    words: [['reputation', 'the opinion that people have of someone', 'obro‘, nom', 'репутация', ['name', 'standing']], ['scavenger', 'an animal that eats dead animals', 'o‘laksaxo‘r', 'падальщик', []], ['seizing', 'taking hold of something suddenly', 'changallab ushlash', 'хватание', ['grabbing', 'catching']], ['prey', 'an animal that is hunted for food', 'o‘lja', 'добыча', ['victim', 'quarry']], ['exception', 'something that does not follow the rule', 'istisno', 'исключение', ['special case']], ['crucial', 'extremely important', 'hal qiluvchi, juda muhim', 'решающий', ['vital', 'key']], ['numerous', 'existing in large numbers', 'ko‘p sonli', 'многочисленный', ['many', 'plentiful']], ['misleading', 'giving the wrong idea', 'chalg‘ituvchi', 'вводящий в заблуждение', ['deceptive', 'confusing']]],
    grammar: [['Must have + past participle', 'must therefore have been attacked', 'must have (been) + past participle', 'A logical conclusion about the past.', 'O‘tmish haqida dalilga tayangan xulosa: “hujumga uchragan bo‘lsa kerak”.'], ['Could not have + past participle', 'could not have survived', 'could not have + past participle', 'It was impossible in the past.', '“Yashab qola olmagan bo‘lardi”: o‘tmishda imkonsiz ish.'], ['Whenever', 'whenever it could', 'whenever + clause', 'Every time that something is possible.', '“Har safar imkon bo‘lganda”.']] },

  { key: 'antikythera', title: 'The Antikythera Mechanism: A Computer from the Sea', topic: 'History', level: 'Passage 3', img: '/assets/img/articles/antikythera-gears.webp',
    lead: 'A lump of green metal found by sponge divers turned out to be the most complex machine known from the ancient world.',
    source: 'UCL News, “Experts recreate a mechanical Cosmos for the world’s first computer”, 2021 (ucl.ac.uk); Scientific American, “Decoding an Ancient Computer”; Science Museum Blog, “Ancient Greek computing”',
    body: `In 1901 divers were bringing up treasures from an ancient ship that had sunk near the small Greek island of Antikythera. Among the statues and jars was a lump of corroded bronze that attracted little interest. Only later, when it had broken apart, did anyone notice that there were toothed wheels inside.

## A machine out of its time

The object is about two thousand years old. Before it was found, historians had believed that the Greeks used gears only for simple, heavy tasks. Nothing of similar complexity is known from the following thousand years. No wonder that some people at first refused to accept that the device was really so old.

Understanding it was a slow process, since only about a third of it has survived, in 82 fragments. In the second half of the twentieth century Derek de Solla Price studied the pieces with the help of X-rays. In a work published in 1974 he described 27 gears in the main fragment and argued that the machine had been used to calculate the movements of the Sun and the Moon.

## Reading what cannot be seen

A real breakthrough came in 2005, when a new team examined the fragments with a powerful scanner similar to those used in hospitals. The images showed the hidden gears one layer at a time. They also revealed thousands of tiny letters that nobody had read for almost two thousand years, a kind of user’s guide engraved on the machine itself.

It became clear that Price had been right about the purpose but wrong about many details. By turning a handle, the user could move pointers on several dials. The front showed the positions of the Sun and the Moon in the sky. Dials on the back followed long cycles of time. One of them indicated the months in which eclipses were possible, and another even kept track of athletic games such as those at Olympia.

## Completing the puzzle

Most of the gears at the front are missing, and how that part worked has long been a mystery. In 2021 researchers at University College London proposed a new solution. Their model, which follows the surviving inscriptions closely, shows the five planets known to the Greeks as well as the Sun and the Moon. Whether it could have been built with ancient tools is a question the team set out to test.

Nor do we know who made the machine, or whether there were others like it. Bronze was valuable and was usually melted down and used again. Had the ship not sunk, this one would probably have been lost as well.`,
    words: [['corroded', 'slowly destroyed by water or chemicals', 'zanglagan, yemirilgan', 'корродированный', ['rusted', 'worn']], ['gears', 'wheels with teeth that turn one another', 'tishli g‘ildiraklar', 'шестерни', ['cogs']], ['complexity', 'the state of having many connected parts', 'murakkablik', 'сложность', ['intricacy']], ['fragments', 'small pieces of something broken', 'parchalar', 'фрагменты', ['pieces', 'bits']], ['breakthrough', 'an important new discovery', 'katta yutuq, burilish', 'прорыв', ['advance', 'leap']], ['engraved', 'cut into metal or stone', 'o‘yib yozilgan', 'выгравированный', ['carved', 'inscribed']], ['eclipses', 'times when the Sun or the Moon becomes dark', 'tutilishlar', 'затмения', []], ['inscriptions', 'words cut into metal or stone', 'bitiklar, yozuvlar', 'надписи', ['engravings']]],
    grammar: [['Inversion after only', 'Only later, when it had broken apart, did anyone notice', 'only later + did + subject + verb', 'After “only later” at the beginning, the word order is like a question.', 'Gap “only later” bilan boshlansa, so‘z tartibi so‘roq gapdagidek bo‘ladi.'], ['Third conditional without if', 'Had the ship not sunk', 'had + subject + (not) + past participle', 'The same as “If the ship had not sunk”.', '“If” o‘rniga inversiya: “agar kema cho‘kmaganida”.'], ['Nor + inversion', 'Nor do we know', 'nor + do + subject + verb', 'Adds one more negative statement.', 'Yana bir inkor gapni qo‘shadi: “… ham bilmaymiz”.']] },

  { key: 'potato', title: 'The Vegetable That Fed the Cities', topic: 'History', level: 'Passage 1', img: '/assets/img/articles/potato-plant.webp',
    lead: 'The potato began as a small mountain plant in South America. Some economists believe that it changed the population of the world.',
    source: 'N. Nunn and N. Qian, “The Potato’s Contribution to Population and Urbanization”, Quarterly Journal of Economics, 2011 (nber.org/papers/w15157); PNAS, 2005 (PMC1253605) and 2016 (PMC5137686); Smithsonian Magazine, 2026',
    body: `It is cheap, plain and found in almost every kitchen. After rice and wheat, the potato is the third most important food crop for human beings. Yet five hundred years ago nobody outside the Americas had ever tasted one.

## Born in the mountains

Potatoes were first grown in the Andes, the high mountains of South America. Estimates of the date vary, but it was probably between six and ten thousand years ago. At the ancient village of Jiskairumoko, near Lake Titicaca, archaeologists have found grains of potato starch on tools that were used for grinding.

The people of the Andes made excellent use of the climate. They left potatoes outside on freezing nights, pressed out the water and dried them in the strong sun. The result, known as chuño, was light to carry and could be stored for years. It protected families against bad harvests.

## A slow welcome

Spanish ships brought the plant to Europe in the sixteenth century, but it was not an immediate success. European summer days were longer than those of the Andes, and the first plants produced their crop late in the year. Many people also distrusted a food that grew under the ground. It took time for farmers to develop plants that suited the new conditions, and for hungry people to change their minds.

Once accepted, the potato had clear advantages. It produced more energy from a small field than wheat did, it contained vitamin C, and it could remain safely in the ground until it was needed.

## Counting the effect

How great was the difference? Two economists, Nathan Nunn and Nancy Qian, compared regions that were suitable for growing potatoes with regions that were not. They looked at what happened before and after the plant arrived. According to their estimate, the potato was responsible for about a quarter of the growth in population and in cities in the Old World between 1700 and 1900. Better-fed families had more children who survived, and fewer workers were needed on the land.

## The danger of a single crop

Dependence on one plant carried a risk. In the 1840s a disease destroyed the potato harvest in Ireland several years in succession. Around a million people died, and at least as many left the country. The disaster had political causes too, but it showed what can happen when a population relies on one crop, and above all on one variety of it. In the Andes, by contrast, farmers had always planted many different kinds side by side.`,
    words: [['grinding', 'breaking something into powder', 'maydalash, yanchish', 'измельчение', ['crushing']], ['harvests', 'crops that are gathered', 'hosillar', 'урожаи', ['crops', 'yields']], ['immediate', 'happening at once', 'darhol, bir zumda', 'немедленный', ['instant']], ['distrusted', 'did not trust', 'ishonmagan', 'не доверяли', ['doubted', 'suspected']], ['suitable', 'right for a purpose', 'mos, yaroqli', 'подходящий', ['appropriate', 'fit']], ['dependence', 'the state of needing something to live', 'qaramlik', 'зависимость', ['reliance']], ['in succession', 'one after another', 'ketma-ket', 'подряд', ['in a row']], ['variety', 'one type of a plant or thing', 'nav, tur', 'сорт', ['type', 'kind']]],
    grammar: [['Once + past participle', 'Once accepted', 'once + past participle', 'Short for “once it had been accepted”.', '“Qabul qilingach”: ega va yordamchi fe’l tushib qolgan.'], ['It takes time for … to …', 'It took time for farmers to develop', 'it takes time for + noun + to + verb', 'Says that something does not happen quickly.', '“… uchun vaqt kerak bo‘ldi”.'], ['Those of', 'longer than those of the Andes', 'comparative + than those of', '“Those” stands for “summer days”, so the noun is not repeated.', '“Those” takrorlanmaslik uchun “summer days” o‘rnida kelgan.']] },

  { key: 'faces', title: 'Can We Read a Face?', topic: 'Science', level: 'Passage 3', img: '/assets/img/articles/five-faces.webp',
    lead: 'For half a century, students learned that a smile or a frown means the same thing everywhere. Many researchers are no longer so sure.',
    source: 'L. F. Barrett et al., Psychological Science in the Public Interest, 2019 (PMC6675572); M. Gendron, C. Crivelli, L. F. Barrett, 2018 (PMC6099968); Nature news feature, 2020; Discover Magazine, “Are Facial Expressions Universal?”',
    body: `Show someone a photograph of a person with wide eyes and an open mouth, and you will probably hear the word “fear”. It feels obvious that faces speak a language everyone understands. Whether they really do is one of the liveliest debates in psychology.

## A journey to New Guinea

In the 1960s the American psychologist Paul Ekman set out to test the idea. He needed people who had seen few foreigners, films or magazines, since they could not have learned the expressions from outside. He found them in the highlands of Papua New Guinea. Ekman told short stories, for example about a person whose child had died, and asked the listeners to choose the photograph that fitted best.

Their choices largely agreed with those of people in other countries. Ekman concluded that at least six emotions have universal expressions: happiness, sadness, anger, fear, surprise and disgust. The theory became extremely influential. It has been taught to generations of students, and it has been used in training for police and security staff.

## A different answer

Critics have long argued that the method made the task too easy. If you are given a short list of emotions, you can often reach the expected answer by removing the ones that do not fit. When people are simply asked what a face shows, their replies vary much more.

Fieldwork has added to the doubts. The psychologist Carlos Crivelli worked with inhabitants of the Trobriand Islands, which also belong to Papua New Guinea. In one study, children in Spain matched faces to emotions as expected 93 per cent of the time. Among Trobriand children the figure was only 32 per cent.

In 2019 a team led by Lisa Feldman Barrett published a review of a large number of studies. The authors did not claim that faces are meaningless. People do smile when they are happy more often than chance would predict. But they also smile when they are nervous, polite or even angry, and they may be furious without moving a muscle. A face on its own, the review concluded, is not a reliable guide to what somebody feels.

## Why it matters

Ekman has defended his work, pointing to a large body of research that supports it, and the argument continues. Its importance is no longer purely academic. Companies are selling computer programs that are supposed to recognise emotions, and these may be used to judge people who are applying for jobs or sitting in a classroom. If the critics are right, such programs measure the movement of a face, not the feeling behind it.`,
    words: [['obvious', 'easy to see or understand', 'aniq, ravshan', 'очевидный', ['clear', 'evident']], ['universal', 'true for everyone in the world', 'umumiy, hamma uchun bir xil', 'универсальный', ['general', 'worldwide']], ['influential', 'having a strong effect on people', 'ta’sirli, nufuzli', 'влиятельный', ['important', 'powerful']], ['inhabitants', 'people who live in a place', 'aholi, yashovchilar', 'жители', ['residents']], ['furious', 'extremely angry', 'g‘azablangan', 'в ярости', ['enraged']], ['reliable', 'that can be trusted', 'ishonchli', 'надёжный', ['dependable', 'trustworthy']], ['defended', 'spoke in support of something', 'himoya qilgan', 'защищал', ['supported', 'justified']], ['purely', 'only, completely', 'faqat, butunlay', 'чисто, исключительно', ['only', 'entirely']]],
    grammar: [['Whether as the subject', 'Whether they really do', 'whether + clause + is …', 'A whole question becomes the subject of the sentence.', 'Butun bir savol gapning egasi bo‘lib keladi: “rostdan shundaymi — …”.'], ['Do for emphasis', 'People do smile', 'do / does / did + verb', '“Do” makes a positive statement stronger.', '“Do” gapni kuchaytiradi: “haqiqatan ham jilmayishadi”.'], ['Be supposed to', 'are supposed to recognise', 'be supposed to + verb', 'People expect or say it, but it may not be true.', '“… qilishi kerak deb hisoblanadi” (aslida unday bo‘lmasligi mumkin).']] }
];
const sentences = (body) => body.replace(/^## .*$/gm, '').split(/\n\s*\n/).reduce((a, p) => a.concat(p.trim().match(/[^.?!]+(?:[.?!]+[”’]?|$)(?=\s|$)/g) || []), []).map((s) => s.trim());
function toMaterial(t) {
  const all = sentences(t.body); const find = (w) => all.find((s) => s.toLowerCase().includes(w.toLowerCase())) || '';
  return { title: t.title, pack: '', premium: !t.free, data: { topic: t.topic, level: t.level, category: 'Academic Reading', lead: t.lead, author: 'IELTSX Reading Team', date: '2026-12-25', imageUrl: t.img || '', imageAlt: t.title, body: t.body, source: t.source,
    vocabulary: t.words.map(([word, definition, uz, ru, synonyms]) => ({ word, match: word, definition, definition_uz: uz, definition_ru: ru, synonyms, example: find(word) })),
    grammar: t.grammar.map(([title, match, pattern, explanation, uz]) => ({ title, match, pattern, explanation, explanation_uz: uz, example: find(match) })) } };
}
module.exports = { LIST, toMaterial };
