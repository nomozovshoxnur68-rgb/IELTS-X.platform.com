'use strict';
/* The Unsung Sense — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-unsung-sense',
  title: 'The Unsung Sense',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['Notes Completion', 'True False Not Given'],
  text: `
Traditionally, smell has not been at the forefront of sensory research, pushed aside in favour of the seemingly more vital senses of vision and hearing. There has been a strong belief that people, especially compared to other mammals, are not that influenced by smells.

One of the first to assert the relative unimportance of the human sense of smell was Pierre Paul Broca, an influential 19th-century anatomist. After comparing the proportion of the brain devoted to smell in different animals, he suggested that mammals can be classed into two broad groups: macrosmatic mammals, such as dogs, have a finely tuned sense of smell which they rely on to perceive the world, while marine mammals and primates, including humans, are microsmatic - the organ with which they smell is small and functionally redundant.

That idea seemed to fit with more recent studies in genetics, which found that the majority of mammals have about one thousand different types of smell receptors. Most of these aren't present in humans, who only possess four hundred or so different types.

Yet these findings may have been misleading. Brain scans show that more of the human brain is devoted to smell processing than Broca's anatomical studies suggested. And although we may have fewer types of receptor than other mammals, research has shown that the human neural regions are unusually well connected, with each group of receptors linking to many more incoming scents than is the case in other animals. That should give us a good ability to process incoming scents.

Once researchers began looking, they found the nose to be far more sensitive than its reputation suggested. One study, for example, found that we can pick out a particular substance even when heavily diluted. In fact, a person can smell just one drop of a chemical in a large swimming-pool. What's more, with the latest findings it is becoming clear that the brain's "smelling centres" are intimately linked to its system for controlling emotion, fear and memory. That suggests a link between smell and the way we think. One Dutch academic, for example, found that when the smell of orange, seawater or peppermint was pumped through a nightclub, those inside partied harder — they danced more, laughed more, and even thought the music was better than when there was no added scent.

Other work has found that scent can influence our cognitive skills. A study found that when men were subjected to a novel smell - either good or bad - during a task used to test decision-making skills, they performed significantly worse than normal. The researchers concluded the scent stimulated brain areas connected with emotion, making their decisions emotional rather than rational.

The surprising thing about such studies is that up to 95% of subjects altered their behaviour, despite only 5% of them being aware of the introduced smells that they were facing. The question, then, is why do we pay so little conscious attention to our noses unless we smell something really strong? One vital factor is that our noses just aren't equipped to locate the source of an odour. This makes the sense of smell fundamentally different to vision or hearing, which are built to identify sights and sounds with precision. Apparently, we become aware of something when the brain focuses on a single location, after which it picks out the details, like a familiar face, from the scene. With smell, though, the brain does not focus in the same way, and so is not able to make us aware of the details relating to one particular area. It's for this reason that we can only ever pick out around four smells from a complex mixture.

Nevertheless, we all have the capacity to train our sense of smell, but it needs to be worked at. Master perfumers, for instance, learn to recognise, name and imagine an extraordinary range of smells through years of practice. This is accompanied by a significant reorganisation of the olfactory areas in the brain that helps them to process the scents more efficiently.

Smells are also especially good memory evokers, but it's actually a myth that odours trigger more complete memories than other stimuli. These memories are neither more accurate nor more detailed; but they are unique in that they are more emotional. This isn't surprising when you consider that both emotion and smell are processed by the same areas of the brain, and there is a strong link between emotion and memory.

That said, not all smell memories are equal. The link between a memory and a smell is stronger if the smell is an unpleasant rather than a pleasant one, which makes sense from an evolutionary perspective and has even led to the suggestion that the first time we associate a smell with an object, it evokes a much greater sense of memory. Since most first encounters with a smell happen at a young age, this might explain why smells often carry us back to our childhood.
`,
  groups: [
    { type: 'notes', p: 1, title: 'Research on smell', limit: '1n', lines: ['## Early research', '- Pierre Paul Broca referred to mammals for whom smell is vital as macrosmatic', '- he categorised humans with other {{}}, which have a small smell organ', '## More recent studies', '- Humans have about {{}} kinds of smell receptor.', '- Humans process incoming smells efficiently due to the way these reach the brain.', '- Studies prove that humans can detect a single {{}} of some substances in a huge quantity of liquid.', '## The latest research', '- The effects of introducing certain aromas into a {{}} were studied.', '- Certain smells altered the way Dutch party-goers felt about the {{}}.', '- Unfamiliar smells created a response related to emotion and changed the way some people took decisions.', '- As many as {{}} of people in research studies reacted to introduced smells.'], instruction: 'Complete the notes below. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.',
      items: [
        { a: 'primates', ev: 'while marine mammals and primates, including humans, are microsmatic', en: 'primates. Paragraph 2: “while marine mammals and primates, including humans, are microsmatic”. “Including humans” = with other primates.', uz: 'primates. 2-xatbosh: Odam boshqa primatlar (primates) bilan bir guruhda.' },
        { a: 'four hundred|400', ev: 'who only possess four hundred or so different types', en: 'four hundred. Paragraph 3: “who only possess four hundred or so different types”. “Or so” = about.', uz: 'four hundred. 3-xatbosh: Odamda taxminan 400 xil retseptor bor.' },
        { a: 'drop', ev: 'a person can smell just one drop of a chemical in a large swimming-pool', en: 'drop. Paragraph 5: “a person can smell just one drop of a chemical in a large swimming-pool”. “Just one” = a single.', uz: 'drop. 5-xatbosh: Odam katta hovuzdagi bir tomchini (drop) sezadi.' },
        { a: 'nightclub', ev: 'when the smell of orange, seawater or peppermint was pumped through a nightclub', en: 'nightclub. Paragraph 5: “when the smell of orange, seawater or peppermint was pumped through a nightclub”. “Pumped through” = introduced into.', uz: 'nightclub. 5-xatbosh: Hidlar tungi klubga (nightclub) tarqatilgan.' },
        { a: 'music', ev: 'even thought the music was better than when there was no added scent', en: 'music. Paragraph 5: “even thought the music was better than when there was no added scent”. The smell changed their opinion.', uz: 'music. 5-xatbosh: Hid musiqa (music) haqidagi fikrni o‘zgartirgan.' },
        { a: '95%|95', ev: 'up to 95% of subjects altered their behaviour', en: '95%. Paragraph 7: “up to 95% of subjects altered their behaviour”. “Altered” = reacted.', uz: '95%. 7-xatbosh: Ishtirokchilarning 95 foizi ta’sirlangan.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'Human vision and hearing are designed to locate exactly where data is coming from.', a: 'TRUE', ev: 'vision or hearing, which are built to identify sights and sounds with precision', en: 'TRUE. Paragraph 7: “vision or hearing, which are built to identify sights and sounds with precision”. “With precision” = exactly.', uz: 'TRUE. 7-xatbosh: Ko‘rish va eshitish manbani aniq topadi.' },
        { q: 'Even when complex multiple smells are present, most humans can identify only a few individual odours.', a: 'TRUE', ev: 'we can only ever pick out around four smells from a complex mixture', en: 'TRUE. Paragraph 7: “we can only ever pick out around four smells from a complex mixture”. “Around four” = only a few.', uz: 'TRUE. 7-xatbosh: Murakkab aralashmadan faqat to‘rttacha hid ajratiladi.' },
        { q: 'Professional help is needed when a person is developing their sense of smell.', a: 'FALSE', ev: 'we all have the capacity to train our sense of smell, but it needs to be worked at', en: 'FALSE. Paragraph 8: “we all have the capacity to train our sense of smell, but it needs to be worked at”. Everyone can do it; it only needs practice.', uz: 'FALSE. 8-xatbosh: Buning uchun mutaxassis shart emas, mashq kerak.' },
        { q: 'Smells stimulate more precise memories than sights or sounds do.', a: 'FALSE', ev: 'it\'s actually a myth that odours trigger more complete memories than other stimuli. These memories are neither more accurate nor more detailed', en: 'FALSE. Paragraph 9: “it\'s actually a myth that odours trigger more complete memories than other stimuli. These memories are neither more accurate nor more detailed”. “Myth” = not true.', uz: 'FALSE. 9-xatbosh: Hid bilan bog‘liq xotiralar aniqroq emas.' },
        { q: 'A pleasant smell creates the strongest memories.', a: 'FALSE', ev: 'The link between a memory and a smell is stronger if the smell is an unpleasant rather than a pleasant one', en: 'FALSE. Paragraph 10: “The link between a memory and a smell is stronger if the smell is an unpleasant rather than a pleasant one”. Unpleasant smells are stronger.', uz: 'FALSE. 10-xatbosh: Yoqimsiz hid kuchliroq xotira qoldiradi.' },
        { q: 'Sensitivity to new smells declines in adulthood.', a: 'NOT GIVEN', ev: 'most first encounters with a smell happen at a young age', en: 'NOT GIVEN. Paragraph 10: “most first encounters with a smell happen at a young age”. A decline in adulthood is not mentioned.', uz: 'NOT GIVEN. 10-xatbosh: Kattalikda sezgirlik pasayishi aytilmagan.' },
        { q: 'Smell-related memories can frequently evoke childhood experiences.', a: 'TRUE', ev: 'this might explain why smells often carry us back to our childhood', en: 'TRUE. Paragraph 10: “this might explain why smells often carry us back to our childhood”. “Often” = frequently.', uz: 'TRUE. 10-xatbosh: Hidlar ko‘pincha bolalikni eslatadi.' }
      ] }
  ],
  vocab: `
forefront (n) | the most important position | oldingi o‘rin
assert (v) | to say firmly that something is true | ta’kidlamoq
proportion (n) | a part of a whole | ulush
redundant (adj) | not needed | keraksiz
misleading (adj) | giving a wrong idea | chalg‘ituvchi
dilute {diluted} (v) | to make weaker by adding water | suyultirmoq
intimately (adv) | very closely | chambarchas
novel (adj) | new and unusual | yangi, notanish
rational (adj) | based on reason | oqilona
altered {alter} (v) | changed | o‘zgardi
odour {odours} (n) | a smell | hid
precision (n) | exactness | aniqlik
capacity (n) | an ability | qobiliyat
olfactory (adj) | connected with the sense of smell | hid bilishga oid
evoke {evokes} (v) | to bring to mind | eslatmoq, uyg‘otmoq
`
};
