'use strict';
/* Report on a University Drama Project — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'report-on-a-university-drama-project',
  title: 'Report on a University Drama Project',
  subtitle: 'Drama student Imogen Clare-Wood describes a collaborative theatre project she took part in',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['Flow-chart Completion', 'True False Not Given'],
  text: `
This project was born from discussions I had with other drama students about the kind of theatre productions we’d like to create. Although we had previously been involved in various university productions where we took on specific roles, such as costume designer, producer, director and so on, we now wanted to take a collaborative approach that was new to all of us. We wanted a project in which every voice would carry equal weight and everyone would be able to contribute to every aspect of the show. We decided that the way to achieve this feeling of collaboration would be to concentrate on the process by which the work emerged during auditions and rehearsals. We chose a play that we felt allowed varied interpretations – Harold Pinter’s The Lover, a modern one-act play with just two characters. We decided we would use six actors cast as three different couples, and each pair would have a turn to perform on one of the three nights that the play was to be staged.

The next step was to hold auditions in order to find six actors who felt the same way about the project as we did. We were anxious not to create an ‘us and them’ feeling to the auditions, since collective ownership of the project was crucial to our ideas. So we ran the first round of auditions as a series of workshops, which we kept very informal and relaxed. Then we recalled fifteen actors for the second round of auditions. At this stage we wanted the reactions and ideas to flow and be explored by the group in the form of a discussion. We were looking for actors who could encourage other people’s ideas but who were also eager to input their own thoughts. Possibly the hardest part of the whole process was sitting down afterwards and deciding on the final six actors who would take part in the project.

Our initial rehearsals were dedicated to creating a strong group dynamic and to exploring some of the themes of the play without explicit reference to the script. One of the strongest tools we used for this was ‘freewriting’ – an exercise in which one person would read out a list of unconnected words and the rest of the group would clear their minds and simply write something in response to those words. We found it helped us to gain insight into the different ways our minds work. It also meant that we got to know each other very well, very quickly!

It was only during the next phase of rehearsals that we finally began to work with the script. We had not yet decided on the pairings for the six actors at this point, and we had the non-actors on the team reading in addition to the people who would be doing the final performances. The whole team finally decided on the pairings of the actors by a vote, and miraculously it was a unanimous decision. The casting of the roles worked well and felt more natural than in any other show I’ve worked on. I think the dynamic that we developed over the early rehearsals was crucial in giving us these strong onstage relationships.

Other decisions were made in much the same way. The publicity was the responsibility of one member of the team, but she asked everyone what they thought would be effective. She then made several different versions, and from these we chose the design we liked the most. The stage set was left more to the individual pairs of actors, but since a large part of the later rehearsals was observing and feeding back on the individual performances being created by each pair, everyone was able to help with set design. We initially planned that each pair would use the same stage set. However, due to the different ways they interpreted the script, it became important for the set to be adapted for each couple.

In the final performances, it was surprising that despite the collaborative nature of the project, a range of very different interpretations emerged. This is, of course, partly due to the tragicomic nature of Pinter’s text, which allowed the pairs of actors to exploit these two disparate elements, tragedy and comedy, to different degrees.

The question and answer session held after the show was perhaps the most rewarding part of the project. The questions that the audience asked were interesting and insightful, and certainly made everyone in the team think about what we’d been doing, what we’d wanted to achieve and whether we’d achieved it. We were asked, among other things, about how successful our collaborative ethic had been, how we’d ended up with three such different shows, how we’d overcome the initial ‘production team versus cast’ divide, and how we would continue in the future.
`,
  groups: [
    { type: 'flowchart', p: 1, title: 'Stages in collaborative drama project', limit: 1, boxes: ['Origin of project: started with the wish for a collaborative project focusing on the {{}} of producing a play', 'Auditions: the first round was organised as several workshops – fifteen actors were then selected. The second round was organised as a {{}} – the final six actors were then selected', 'Preparation: in early rehearsals, {{}} was found to be an effective technique; the {{}} was only used in later rehearsals; everyone had a {{}} to decide which actor would play each part; everyone was shown different designs for the publicity and the best one was chosen', 'Performances: the variety of {{}} was surprising', 'After-show question and answer session: this resulted in some interesting comments'],
      items: [
        { a: 'process', ev: 'concentrate on the process by which the work emerged during auditions and rehearsals', en: 'process. Paragraph 1: “concentrate on the process by which the work emerged during auditions and rehearsals”. “Concentrate” = focus.', uz: 'process. 1-xatbosh: Asosiy e’tibor spektakl yaratish jarayoniga (process) qaratilgan.' },
        { a: 'discussion', ev: 'explored by the group in the form of a discussion', en: 'discussion. Paragraph 2: “explored by the group in the form of a discussion”. “In the form of” = organised as.', uz: 'discussion. 2-xatbosh: Ikkinchi bosqich muhokama (discussion) shaklida bo‘lgan.' },
        { a: 'freewriting', ev: 'One of the strongest tools we used for this was ‘freewriting’', en: 'freewriting. Paragraph 3: “One of the strongest tools we used for this was ‘freewriting’”. “Strongest tool” = effective technique.', uz: 'freewriting. 3-xatbosh: Eng samarali usul – “freewriting”.' },
        { a: 'script', ev: 'It was only during the next phase of rehearsals that we finally began to work with the script', en: 'script. Paragraph 4: “It was only during the next phase of rehearsals that we finally began to work with the script”. “Next phase” = later rehearsals.', uz: 'script. 4-xatbosh: Ssenariy (script) bilan keyinroq ishlashgan.' },
        { a: 'vote', ev: 'The whole team finally decided on the pairings of the actors by a vote', en: 'vote. Paragraph 4: “The whole team finally decided on the pairings of the actors by a vote”. The vote was unanimous.', uz: 'vote. 4-xatbosh: Juftliklar ovoz berish (vote) bilan tanlangan.' },
        { a: 'interpretations', ev: 'it was surprising that despite the collaborative nature of the project, a range of very different interpretations emerged', en: 'interpretations. Paragraph 6: “it was surprising that despite the collaborative nature of the project, a range of very different interpretations emerged”. “A range” = variety.', uz: 'interpretations. 6-xatbosh: Turli talqinlar (interpretations) paydo bo‘lgani hayratlanarli bo‘lgan.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'The writer had been involved in other collaborative theatre productions at university.', a: 'FALSE', ev: 'we now wanted to take a collaborative approach that was new to all of us', en: 'FALSE. Paragraph 1: “we now wanted to take a collaborative approach that was new to all of us”. It was the first time.', uz: 'FALSE. 1-xatbosh: Bunday yondashuv hammaga yangi bo‘lgan.' },
        { q: 'Each actor chosen for the project would play one role for three nights.', a: 'FALSE', ev: 'each pair would have a turn to perform on one of the three nights', en: 'FALSE. Paragraph 1: “each pair would have a turn to perform on one of the three nights”. One night each, not three.', uz: 'FALSE. 1-xatbosh: Har bir juftlik faqat bitta kecha o‘ynagan.' },
        { q: 'The early rehearsals took place at the university theatre.', a: 'NOT GIVEN', ev: 'Our initial rehearsals were dedicated to creating a strong group dynamic', en: 'NOT GIVEN. Paragraph 3: “Our initial rehearsals were dedicated to creating a strong group dynamic”. The place is not given.', uz: 'NOT GIVEN. 3-xatbosh: Mashg‘ulot qayerda o‘tgani aytilmagan.' },
        { q: 'The writer felt satisfied that all the actors were paired with the right partner.', a: 'TRUE', ev: 'The casting of the roles worked well and felt more natural than in any other show I’ve worked on', en: 'TRUE. Paragraph 4: “The casting of the roles worked well and felt more natural than in any other show I’ve worked on”. The writer was pleased with the pairs.', uz: 'TRUE. 4-xatbosh: Muallif juftliklar tanlovidan mamnun bo‘lgan.' },
        { q: 'Some team members discovered an unexpected talent for set design.', a: 'NOT GIVEN', ev: 'everyone was able to help with set design', en: 'NOT GIVEN. Paragraph 5: “everyone was able to help with set design”. Nobody\'s special talent is mentioned.', uz: 'NOT GIVEN. 5-xatbosh: Kimningdir iste’dodi aniqlangani aytilmagan.' },
        { q: 'The original intention was to use a different stage set for each performance.', a: 'FALSE', ev: 'We initially planned that each pair would use the same stage set', en: 'FALSE. Paragraph 5: “We initially planned that each pair would use the same stage set”. The same, not a different one.', uz: 'FALSE. 5-xatbosh: Dastlab bitta sahna bezagi rejalashtirilgan.' },
        { q: 'The question and answer session encouraged the team to think about their aims.', a: 'TRUE', ev: 'certainly made everyone in the team think about what we’d been doing, what we’d wanted to achieve', en: 'TRUE. Paragraph 7: “certainly made everyone in the team think about what we’d been doing, what we’d wanted to achieve”. “Wanted to achieve” = aims.', uz: 'TRUE. 7-xatbosh: Savollar jamoani maqsadlari haqida o‘ylashga undagan.' }
      ] }
  ],
  vocab: `
collaborative (adj) | done by people working together | hamkorlikdagi
audition {auditions} (n) | a short test for an actor | kasting, sinov
rehearsal {rehearsals} (n) | a practice of a play | repetitsiya
interpretation {interpretations} (n) | a way of understanding or performing | talqin
anxious (adj) | wanting something very much, worried | xavotirda
informal (adj) | relaxed and friendly | norasmiy
explicit (adj) | clear and direct | aniq, ochiq
phase (n) | a stage in a process | bosqich
miraculously (adv) | in a surprising and lucky way | mo‘jizaviy tarzda
unanimous (adj) | agreed by everyone | bir ovozdan
exploit (v) | to use well | foydalanmoq
disparate (adj) | very different from each other | bir-biridan juda farqli
insightful (adj) | showing deep understanding | teran
ethic (n) | a system of principles | tamoyil
`
};
