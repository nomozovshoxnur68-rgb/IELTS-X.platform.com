'use strict';
/* When People Are Deaf to Music — Reading Passage 3, 14 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'when-people-are-deaf-to-music',
  title: 'When People Are Deaf to Music',
  passageLabel: 'Passage 3',
  plan: 'max',
  cardTypes: ['Multiple Choice', 'Yes No Not Given', 'Sentence Endings'],
  subtitle: 'Exploring congenital amusia — what happens when the brain cannot process music',
  lettered: true,
  text: `
A Music has long been considered a uniquely human concept. In fact, most psychologists agree that music is a universal human instinct. Like any ability, however, there is great variation in people’s musical competence. For every brilliant pianist in the world, there are several people we refer to as “tone deaf”. It is not simply that people with tone deafness (or amusia) are unable to sing in tune, they are also unable to discriminate between tones or recognize familiar melodies. Such a “disorder” can occur after some sort of brain damage, but recently research has been undertaken in an attempt to discover the cause of congenital amusia (when people are born with the condition), which is not associated with any brain damage, hearing problems, or lack of exposure to music.

B According to the research of Dr. Isabelie Peretz of the University of Montreal, amusia is more complicated than the inability to distinguish pitches. An amusic (a person who has the condition of amusia) can distinguish between two pitches that are far apart, but cannot tell the difference between intervals smaller than a half step on the Western diatonic scale, while most people can easily distinguish differences smaller than that. When listening to melodies which have had a single note altered so that it is out of key with the rest of the melody, amusics do not notice a problem. As would be expected, amusics perform significantly worse at singing and tapping a rhythm along with a melody than do non-amusics.

C The most fascinating aspect of amusia is how specific to music it is. Because of music’s close ties to language, it might be expected that a musical impairment may be caused by a language impairment. Studies suggest, however, that language and music ability are independent of one another. People with brain damage in areas critical to language are often still able to sing, despite being unable to communicate through speech. Moreover, while amusics show deficiencies in their recognition of pitch differences in melodies, they show no such difficulties with language. Speakers of tonal languages, such as Chinese, do not report having any difficulty discriminating between words that differ only in their intonation. The linguistic cues inherent in speech make discrimination of meaning much easier for amusics. Amusics are also successful most of the time at detecting the mood of a melody, can identify a speaker based on his or her voice and can discriminate and identify environmental sounds.

D Recent work has been focused on locating the part of the brain that is responsible for amusia. The temporal lobes of the brain, the location of the primary auditory cortex, have been considered. It has long been believed that the temporal lobes, especially the right temporal lobe, are most active when processing music, so any musical disability should logically stem from here as well. Because it has been shown that there is no hearing deficit in amusia, researchers moved on to the temporal neocortex, which is where more sophisticated processing of musical cues was thought to take place. New studies, however, have suggested that the deficits in amusics are located outside the auditory cortex. Brain scans of amusics do not show any reaction at all to differences smaller than a half step; when changes in tones are large, their brains overreact, showing twice as much activity on the right side of the brain as a normal brain hearing the same thing. These differences do not occur in the auditory cortex, indicating again that the deficits of amusia lie not in hearing impairment, but in higher processing of melodies.

E So what does this all mean? Looking only at the research of Peretz in the field of neuropsychology of music, it would appear that amusia is some sort of disorder. As a student of neurobiology, however, I am skeptical. Certainly the studies by Peretz that have found significant differences between the brains of so-called amusics and normal brains are legitimate. The more important question now becomes one of normality. Every trait from skin color to intelligence to mood exists on a continuum — there is a great deal of variation from one extreme to the other. Just because we recognize that basic musical ability is something that the vast majority of people have, this doesn’t mean that the lack of it is abnormal.

F What makes an amusic worse off than a musical prodigy? Musical ability is culturally valued, and may have been a factor in survival at one point in human history, but it does not seem likely that it is being selected for on an evolutionary scale any longer. Darwin believed that music was adaptive as a way of finding a mate, but who needs to be able to sing to find a partner in an age when it is possible to express your emotions through a song on your iPod?

G While the idea of amusia is interesting, it seems to be just one end of the continuum of innate musical ability. Comparing this “disorder” to learning disorders like a specific language impairment seems to be going too far. Before amusia can be declared a disability, further research must be done to determine whether lack of musical ability is actually detrimental in any way. If no disadvantages can be found of having amusia, then it is no more a disability than having poor fashion sense or bad handwriting.
`,
  groups: [
    { type: 'mcq', p: 3,
      items: [
        { q: 'What does the writer tell us about people with tone deafness (amusia) in the first paragraph?', opts: [
          'They usually have hearing problems.',
          'Some can play a musical instrument very well.',
          'Some may be able to sing well-known melodies.',
          'They have several inabilities in regard to music.'
        ], a: 'D', ev: 'unable to sing in tune', en: 'D. Paragraph A states amusics “are unable to sing in tune, they are also unable to discriminate between tones or recognize familiar melodies” — multiple inabilities in regard to music.', uz: 'D — A xatboshi: amusiyali odamlar «kuyga tushib kuylay olmaydi, shuningdek tovushlarni farqlay olmaydi va tanish ohanglarni tanimaydi» – ya’ni musiqaga oid bir nechta qobiliyat yetishmaydi.' },
        { q: 'What is the writer doing in the second paragraph?', opts: [
          'outlining some of the factors that cause amusia',
          'summarising some findings about people with amusia',
          'suggesting that people with amusia are disadvantaged',
          'comparing the singing ability of amusics with their sense of rhythm'
        ], a: 'B', ev: 'cannot tell the difference between intervals smaller than a half step', en: 'B. Paragraph B presents findings about amusics: they “cannot tell the difference between intervals smaller than a half step,” “do not notice a problem” when a note is altered, and “perform significantly worse at singing and tapping a rhythm.” The writer is summarising research findings.', uz: 'B — B xatboshi amusiyaliklar haqidagi tadqiqot natijalarini keltiradi: ular «yarim pardadan kichik oraliqlarni farqlay olmaydi», nota o‘zgarsa «muammoni sezmaydi» va «kuylash hamda ritm urishda sezilarli darajada yomon natija» ko‘rsatadi. Yozuvchi natijalarni umumlashtirmoqda.' },
        { q: 'What does the writer say about the relationship between language ability and musical ability?', opts: [
          'People who are unable to speak can sometimes sing.',
          'People with amusia usually have language problems too.',
          'Speakers of tonal languages like Chinese rarely have amusia.',
          'People with amusia have difficulty recognizing people by their voices.'
        ], a: 'A', ev: 'People with brain damage in areas critical to language are often still able to sing', en: 'A. Paragraph C states “People with brain damage in areas critical to language are often still able to sing, despite being unable to communicate through speech.” Language and music ability are independent.', uz: 'A — C xatboshi: «til uchun muhim sohalarida miyasi shikastlangan odamlar ko‘pincha nutq orqali gaplasha olmasa ham, kuylay oladi». Demak til va musiqa qobiliyati bir-biriga bog‘liq emas.' },
        { q: 'In the third paragraph, the writer notes that most amusics are able to', opts: [
          'learn how to sing in tune.',
          'identify a song by its tune.',
          'distinguish a sad tone from a happy tune.',
          'recognise when a singer is not singing in tune.'
        ], a: 'C', ev: 'successful most of the time at detecting the mood of a melody', en: 'C. Paragraph C notes amusics “are also successful most of the time at detecting the mood of a melody” — i.e., distinguishing a sad tone from a happy tune.', uz: 'C — C xatboshi: amusiyaliklar «ko‘pincha ohangning kayfiyatini aniqlashda muvaffaqiyatli» – ya’ni g‘amgin ohangni quvnoq kuydan ajrata oladi.' },
        { q: 'What is the writer doing in the fourth paragraph?', opts: [
          'claiming that amusics have problems in the auditory cortex.',
          'outlining progress in understanding the brains of amusics.',
          'proving that amusia is located in the temporal lobes.',
          'explaining why studies of hearing are difficult.'
        ], a: 'B', ev: 'deficits in amusics are located outside the auditory cortex', en: 'B. Paragraph D traces the research progression: from temporal lobes → temporal neocortex → discovery that “deficits in amusics are located outside the auditory cortex” → brain scans showing “twice as much activity on the right side.” The writer outlines progress.', uz: 'B — D xatboshi tadqiqot yo‘lini ketma-ket bayon qiladi: chakka bo‘laklari → chakka neokorteksi → nuqsonlar «eshitish korteksidan tashqarida» ekanligi → miya skanerlarida «o‘ng tomonda ikki baravar ko‘p faollik». Yozuvchi erishilgan yutuqlarni bayon qilmoqda.' }
      ] },
    { type: 'ynng', p: 3,
      items: [
        { q: 'Peretz’s research suggesting that amusia is a disorder is convincing.', a: 'NO', ev: 'I am skeptical', en: 'NO. Paragraph E states “As a student of neurobiology, however, I am skeptical” about Peretz’s work suggesting amusia is a disorder. The writer says “the more important question now becomes one of normality” and argues lack of musical ability is not abnormal. Peretz’s disorder claim is NOT convincing to the writer.', uz: 'NO — E xatboshi: «neyrobiologiya talabasi sifatida men shubha bilan qarayman». Yozuvchi Peretz ishini ishonarli deb hisoblamaydi, shuning uchun bu fikr matnga zid.' },
        { q: 'People with musical ability are happier than those without this ability.', a: 'NOT GIVEN', en: 'NOT GIVEN. The writer says musical ability “is culturally valued” (Paragraph F) but nowhere compares the happiness levels of musical vs. non-musical people. No information is given on this.', uz: 'NOT GIVEN — matnda musiqiy qobiliyat «madaniy jihatdan qadrlanadi» deyiladi (F xatboshi), ammo musiqali va musiqasiz odamlarning baxti solishtirilmagan.' },
        { q: 'It is inappropriate to consider amusia as a real disorder.', a: 'YES', ev: 'going too far', en: 'YES. Paragraph G says “Comparing this ‘disorder’ to learning disorders like a specific language impairment seems to be going too far” and “it is no more a disability than having poor fashion sense or bad handwriting.” The writer believes considering amusia a real disorder is inappropriate.', uz: 'YES — G xatboshi: «bu “kasallik”ni til buzilishi kabi o‘quv nuqsonlariga qiyoslash haddan tashqari ko‘rinadi» va u «did yoki xunuk qo‘l yozuvidan ko‘ra ko‘proq nuqson emas».' },
        { q: 'People with amusia often have bad handwriting.', a: 'NOT GIVEN', ev: 'poor fashion sense or bad handwriting', en: 'NOT GIVEN. Paragraph G mentions “bad handwriting” only as a simile for something not considered a disability. The writer never states or implies that amusics have bad handwriting.', uz: 'NOT GIVEN — G xatboshida «xunuk qo‘l yozuvi» faqat qiyos sifatida tilga olinadi. Amusiyaliklarning qo‘l yozuvi haqida hech narsa aytilmagan.' }
      ] },
    { type: 'endings', p: 3, endings: [
        'an inability to hear when spoken language rises and falls',
        'considered to be desirable',
        'an inability to follow the beat of music',
        'not a problem',
        'not yet well understood',
        'a result of injury to the mother',
        'more marked than with other people',
        'associated with intelligence'
      ],
      items: [
        { q: 'The reason why some people are born with amusia is', a: 'E', ev: 'research has been undertaken in an attempt to discover the cause', en: 'E. Paragraph A notes congenital amusia is a condition people are born with, but its cause is still being investigated: “recently research has been undertaken in an attempt to discover the cause of congenital amusia.” The reason is not yet well understood.', uz: 'E — A xatboshi: tug‘ma amusiyaning sababi hali izlanmoqda – «yaqinda tug‘ma amusiyaning sababini aniqlash uchun tadqiqot boshlandi». Demak sabab hali yetarlicha tushunilmagan.' },
        { q: 'One of the difficulties amusics experience is', a: 'C', ev: 'perform significantly worse at singing and tapping a rhythm', en: 'C. Paragraph B says amusics “perform significantly worse at singing and tapping a rhythm along with a melody than do non-amusics.” One difficulty they experience is an inability to follow the beat of music.', uz: 'C — B xatboshi: amusiyaliklar «ohangga qo‘shilib kuylash va ritm urishda amusiyasizlarga qaraganda sezilarli darajada yomon» natija beradi – ya’ni musiqa zarbiga ergasha olmaydi.' },
        { q: 'For amusics, discrimination of meaning in speech is', a: 'D', ev: 'linguistic cues inherent in speech make discrimination of meaning much easier', en: 'D. Paragraph C says “The linguistic cues inherent in speech make discrimination of meaning much easier for amusics.” For amusics, discrimination of meaning in speech is not a problem.', uz: 'D — C xatboshi: «nutqqa xos lingvistik ishoralar amusiyaliklar uchun ma’noni farqlashni ancha osonlashtiradi» – demak bu ular uchun muammo emas.' },
        { q: 'Certain reactions in the brain of an amusic are', a: 'G', ev: 'showing twice as much activity on the right side of the brain as a normal brain', en: 'G. Paragraph D says brain scans of amusics “do not show any reaction at all to differences smaller than a half step; when changes in tones are large, their brains overreact, showing twice as much activity on the right side of the brain as a normal brain.” Reactions are more marked than with other people.', uz: 'G — D xatboshi: amusiyaliklar miyasi kichik farqlarga «umuman javob bermaydi», katta o‘zgarishlarda esa «o‘ng tomonda oddiy miyaga qaraganda ikki baravar ko‘p faollik» ko‘rsatadi – ya’ni reaksiya kuchliroq.' },
        { q: 'In most cultures, musical ability is', a: 'B', ev: 'Musical ability is culturally valued', en: 'B. Paragraph F says “Musical ability is culturally valued.” In most cultures, musical ability is considered to be desirable.', uz: 'B — F xatboshi: «musiqiy qobiliyat madaniy jihatdan qadrlanadi», ya’ni ko‘p madaniyatlarda u maqbul deb qaraladi.' }
      ] }
  ]
};
