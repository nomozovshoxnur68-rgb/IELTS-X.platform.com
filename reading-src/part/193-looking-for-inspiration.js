'use strict';
/* Looking for Inspiration — Reading Passage 3, 14 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'looking-for-inspiration',
  title: 'Looking for Inspiration',
  subtitle: 'Helen Phillips asks what makes one person more creative than another',
  passageLabel: 'Passage 3',
  plan: 'max',
  cardTypes: ['Matching Features', 'Summary Completion', 'True False Not Given'],
  lettered: true,
  text: `
A People have speculated about their own creativity for centuries – perhaps ever since we became able to think about thinking. Whatever creativity is, it is thinking at its highest level. Creativity is a way of coming up with new ideas and new ways of doing things. The only bit of the creative process we actually know about is the moment of insight, yet creative ideas and projects may incubate beyond our awareness for months. It is not surprising, then, that creativity has long eluded scientific study.

B In the early 1970s, it was still seen as a type of intelligence. But when more subtle tests of IQ and creative skills were developed in the 1970s, particularly by the father of creative testing, Paul Torrance, it became clear that the link was not so simple. Creative people are intelligent, in terms of IQ tests at least, but only averagely or just above. While it depends on the discipline, in general, having an IQ beyond a certain level does not help boost creativity.

C Because of the difficulty of studying the actual process, most early attempts to study creativity concentrated on personality. According to creativity specialist Mark Runco at California State University, the creative personality tends to place a high value on aesthetic qualities and have broad interests, providing lots of resources to draw on and knowledge to recombine into novel solutions. Creatives have an attraction to complexity and an ability to handle conflict. They are also highly self-motivated, perhaps even a little obsessive, when it comes to realising their ambitions.

D But there may be a price to pay for having a creative personality. For centuries, a link has been made between creativity and mental illness. Psychiatrist and author Kay Redfield Jamison of Johns Hopkins University, who herself has bipolar disorder, found that established artists are significantly more likely to have mood disorders. But she also suggests that a switch of mood state might be the key to triggering a creative event, rather than the negative mood itself.

E Jordan Peterson, a psychologist at the University of Toronto, has carried out work that suggests that the brains of creative people are more open to incoming stimuli than less creative types. Our senses are continually feeding a mass of data into our brains, which have to block most of it to save us from being snowed under. Peterson calls this process latent inhibition and argues that people who have less of it, and who have a reasonably high IQ, can juggle more of the data, and so may be open to more ideas.

F But what of the creative act itself? One of the first studies of the creative brain at work was by Colin Martindale, a psychologist from the University of Maine. Back in 1978, he used a network of scalp electrodes to record the pattern of brain waves as people made up stories. Creativity, he showed, has two stages: inspiration and elaboration, each characterized by very different states of mind. While people were dreaming up their stories, he found their brains were surprisingly quiet. The dominant activity was alpha waves, which is the same sort of brain activity as in some stages of dreaming or rest. This could explain why sleep and relaxation can help people be creative.

G However, when these quiet-minded people were asked to work on their stories, the alpha wave activity dropped off and the brain became busier, revealing increased cortical arousal, and more organised thinking. Strikingly, it was the people who showed the biggest difference in brain activity between the two stages who produced the most creative storylines. Nothing in their background brain activity marked them as creative or uncreative. 'It's as if the less creative person can't move up a gear,' says Guy Claxton, a psychologist at the University of Bristol. 'Creativity requires different kinds of thinking. Very creative people move between these states intuitively.'

H Researchers are now trying to identify some of the specific anatomy of creativity. Brain studies of people with particular types of creativity show, perhaps not surprisingly, that active areas are determined by the specialist knowledge being used. Imagery, spatial awareness, language and so on – whatever the skill, it is limited to some extent to a particular brain part or parts. But it's not just these specialist areas that are active. Using information creatively needs coordination. 'Creative synthesis requires a new pattern, to put the brain in a state where many areas are simultaneously active,' says Claxton. When we concentrate in a less creative way such as when reading the gas bill, there are fewer active centres and less synthesis.

I But being truly creative needs more than just the right personality and the right brain areas and networks. It's about using them efficiently. Skills, situations and resources we are born with shape our creativity just as dramatically as the brain rhythms we use. Creative people make use of the rhythms of the day, the weekends and the holidays to help alter focus and brain state. They may spend two hours at their desk, then go for a walk, because they know that pattern works for them.

J Another often forgotten aspect of creativity is social. Vera John-Steiner of the University of New Mexico says that to be really creative you need strong social networks and trusting relationships, not just active neural networks. One vital characteristic of a 'creative', she says, is that they have at least one other person in their life who doesn't think they are completely mad!
`,
  groups: [
    { type: 'matching-features', p: 1, nb: true, listTitle: 'List of People', options: ['Paul Torrance', 'Mark Runco', 'Kay Redfield Jamison', 'Jordan Peterson', 'Colin Martindale', 'Guy Claxton', 'Vera John-Steiner'],
      items: [
        { q: 'Creative people are receptive to the immense amounts of information that the brain has to deal with.', a: 'D', ev: 'the brains of creative people are more open to incoming stimuli than less creative types', en: 'D. Paragraph E: “the brains of creative people are more open to incoming stimuli than less creative types”. “Receptive” = open; the work is Peterson\'s.', uz: 'D. E-xatbosh: Peterson: ijodkorlar miyasi kirib kelayotgan ma’lumotga ochiqroq.' },
        { q: 'Creativity requires numerous parts of the brain to be active at the same time.', a: 'F', ev: 'to put the brain in a state where many areas are simultaneously active,\' says Claxton', en: 'F. Paragraph H: “to put the brain in a state where many areas are simultaneously active,\' says Claxton”. “Simultaneously” = at the same time.', uz: 'F. H-xatbosh: Claxton: ijod uchun miyaning ko‘p qismi bir vaqtda faol bo‘lishi kerak.' },
        { q: 'Creative people engage in, and are well informed about, a wide range of subjects.', a: 'B', ev: 'have broad interests, providing lots of resources to draw on and knowledge', en: 'B. Paragraph C: “have broad interests, providing lots of resources to draw on and knowledge”. This is Mark Runco\'s description.', uz: 'B. C-xatbosh: Runco: ijodkor shaxs keng qiziqish va bilimga ega.' },
        { q: 'Creative people may have unstable personalities.', a: 'C', ev: 'established artists are significantly more likely to have mood disorders', en: 'C. Paragraph D: “established artists are significantly more likely to have mood disorders”. “Mood disorders” = unstable personalities.', uz: 'C. D-xatbosh: Jamison: rassomlarda kayfiyat buzilishi ko‘proq uchraydi.' },
        { q: 'Creative people are driven to achieve the goals they set themselves.', a: 'B', ev: 'They are also highly self-motivated, perhaps even a little obsessive, when it comes to realising their ambitions', en: 'B. Paragraph C: “They are also highly self-motivated, perhaps even a little obsessive, when it comes to realising their ambitions”. “Realising their ambitions” = achieving goals.', uz: 'B. C-xatbosh: Runco: ular o‘z maqsadiga erishishga qattiq intiladi.' },
        { q: 'Creative people need support from others.', a: 'G', ev: 'you need strong social networks and trusting relationships', en: 'G. Paragraph J: “you need strong social networks and trusting relationships”. “Social networks” give support.', uz: 'G. J-xatbosh: John-Steiner: ijodkorga boshqalarning qo‘llab-quvvatlashi kerak.' }
      ] },
    { type: 'summary', p: 1, limit: 2, prose: 'Colin Martindale carried out research into the creative brain at work. For his study, volunteers had a series of {{}} placed on their heads which were used to monitor brain activity while they made up stories. Martindale demonstrated that creativity consisted of {{}} and elaboration phases. In the first of these, the brain was mostly inactive except for {{}} and this corresponds to what takes place during dreaming or relaxation. In the second phase, when the volunteers worked on their stories, however, their brains became a lot busier. Interestingly, the most creative stories were produced by those volunteers with the greatest {{}} in brain activity between the two phases.',
      items: [
        { a: 'scalp electrodes|electrodes', ev: 'he used a network of scalp electrodes to record the pattern of brain waves', en: 'scalp electrodes. Paragraph F: “he used a network of scalp electrodes to record the pattern of brain waves”. The scalp is the skin on the head.', uz: 'scalp electrodes. F-xatbosh: Bosh terisiga elektrodlar (scalp electrodes) o‘rnatilgan.' },
        { a: 'inspiration', ev: 'has two stages: inspiration and elaboration', en: 'inspiration. Paragraph F: “has two stages: inspiration and elaboration”. “Stages” = phases.', uz: 'inspiration. F-xatbosh: Ikki bosqich: ilhom (inspiration) va ishlab chiqish.' },
        { a: 'alpha waves', ev: 'The dominant activity was alpha waves', en: 'alpha waves. Paragraph F: “The dominant activity was alpha waves”. The brain was “surprisingly quiet”.', uz: 'alpha waves. F-xatbosh: Birinchi bosqichda asosan alfa to‘lqinlar (alpha waves) kuzatilgan.' },
        { a: 'difference', ev: 'it was the people who showed the biggest difference in brain activity between the two stages who produced the most creative storylines', en: 'difference. Paragraph G: “it was the people who showed the biggest difference in brain activity between the two stages who produced the most creative storylines”. “Biggest” = greatest.', uz: 'difference. G-xatbosh: Ikki bosqich orasida farqi (difference) eng katta bo‘lganlar eng ijodiy hikoyani tuzgan.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'People with very high IQs are more likely to be creative than those with average IQs.', a: 'FALSE', ev: 'having an IQ beyond a certain level does not help boost creativity', en: 'FALSE. Paragraph B: “having an IQ beyond a certain level does not help boost creativity”. Creative people are “only averagely or just above” in intelligence.', uz: 'FALSE. B-xatbosh: IQ ma’lum darajadan oshsa, ijodkorlikka qo‘shimcha foyda bermaydi.' },
        { q: 'Society tends to value aesthetic skills highly.', a: 'NOT GIVEN', ev: 'the creative personality tends to place a high value on aesthetic qualities', en: 'NOT GIVEN. Paragraph C: “the creative personality tends to place a high value on aesthetic qualities”. Creative people value them; society\'s opinion is not given.', uz: 'NOT GIVEN. C-xatbosh: Estetikani ijodkorlar qadrlaydi, jamiyat fikri aytilmagan.' },
        { q: 'There can be disadvantages to having a creative personality.', a: 'TRUE', ev: 'there may be a price to pay for having a creative personality', en: 'TRUE. Paragraph D: “there may be a price to pay for having a creative personality”. “A price to pay” = disadvantages.', uz: 'TRUE. D-xatbosh: Ijodkor bo‘lishning salbiy tomoni ham bor: ruhiy muammolar bilan bog‘liqlik.' },
        { q: 'Language skills are more important than spatial awareness in any form of creativity.', a: 'NOT GIVEN', ev: 'Imagery, spatial awareness, language and so on', en: 'NOT GIVEN. Paragraph H: “Imagery, spatial awareness, language and so on”. The skills are listed but not ranked.', uz: 'NOT GIVEN. H-xatbosh: Ko‘nikmalar sanalgan, qaysi biri muhimroq ekani aytilmagan.' }
      ] }
  ],
  vocab: `
speculate {speculated} (v) | to form ideas without knowing all the facts | taxmin qilmoq
insight (n) | a sudden clear understanding | to‘satdan anglash
elude {eluded} (v) | to escape from | chap bermoq
subtle (adj) | not obvious | nozik
aesthetic (adj) | connected with beauty | estetik
novel (adj) | new and different | yangi, o‘ziga xos
obsessive (adj) | thinking about one thing too much | haddan ortiq berilgan
latent (adj) | existing but not active or visible | yashirin
snowed under (phr) | having too much to deal with | ishga ko‘milgan
elaboration (n) | developing something in detail | batafsil ishlab chiqish
dominant (adj) | main, strongest | ustun
synthesis (n) | combining different things into one | sintez, birlashtirish
`
};
