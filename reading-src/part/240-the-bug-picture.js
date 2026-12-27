'use strict';
/* The Bug Picture — Reading Passage 3, 14 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-bug-picture',
  title: 'The Bug Picture',
  subtitle: 'Lara Zanarini gives her view on insects',
  passageLabel: 'Passage 3',
  plan: 'ultra',
  cardTypes: ['Yes No Not Given', 'Sentence Endings', 'Multiple Choice'],
  text: `
How many other species do we share our planet with? The truth is that scientists don't have the slightest idea. Some early guesses of 30 million or even 100 million have been replaced in the last few years with more reliable ones of somewhere between five to ten million species. But despite this massive uncertainty there is one thing which is indisputable: the vast majority of Earth’s inhabitants are invertebrate – without a backbone – and most of those are insects.

It is therefore not very surprising that these creatures have a pre-eminent impact on the functioning of global ecosystems. Creatures like us – and I don’t just mean primates (such as apes and monkeys), but all vertebrates (back-boned animals) – make up less than three percent of all species.

Yet it is these very animals that most people hold dear, especially those with a passing resemblance to ourselves. I use a slide in my lectures which has images of all sorts of insects along with one face-on image of a female slender loris, a wide-eyed furry primate, with a baby on its back. No prizes for guessing the first, and probably the only, thing audiences look at. It seems we can’t help ourselves. Appealing they may be, but in the great ecological scheme of things, they are fairly useless. If you really want to understand the world around you – you need to take a serious look at insects.

Pollination, the process by which flying insects transfer grains of pollen from one plant to another and so aid their reproduction, is perhaps one of the most essential partnerships ever to have evolved. This plant-insect version of ‘I’ll scratch your back if you scratch mine’, has been around for 100 million years and it has given the world a rich diversity, and not just of flowering plants. Twenty thousand species of bee are responsible for the continued survival of the angiosperms, which includes a very long list of fruit and vegetables from pumpkins, plums and peas to cherries, cucumbers and cocoa.

What about herbivory and carnivory – plant- and meat-eating? Ecology really doesn’t get much more basic than this. The light energy from the sun is converted to chemical energy and the plants – the producers – that carry out this astonishing transformation are fed on by primary consumers – the herbivores. They in turn are eaten by secondary consumers – the carnivores. But it may come as a surprise to many that all the herds of grazing ungulates – cows, goats and sheep – are entirely ‘out-munched’, perhaps by a factor of ten to one, by myriads of tiny insects. What about the meat-eaters? Again, insects consume many times more animal flesh than all vertebrate carnivores put together, and ants alone are the major carnivorous species in any habitat you could mention.

If this sounds implausible, consider that although insects are individually small, there are an awful lot of them – an estimated ten million, million, million (10¹⁹) with an impressively large biomass*. Insects are also the major food source for countless species. Many trillions of creatures a year are eaten by insect-eating species of birds, bats and a multitude of other furry and feathery animals. Space prevents me from extolling the role of insects in global decomposition and nutrient recycling.

But there is a problem looming – the first effects of which we are already feeling. Almost every study that has been done to date points to a steady decline in insect species’ richness and abundance. The loss of natural habitat and the prodigious amounts of pesticides used in agriculture are taking their toll. The decreases seen in well-studied insect groups such as bees and butterflies are surely taking place in many other groups as well. At what point does the web of life become so frayed that it starts to disintegrate? We may find out sooner rather than later.

It is thought that the world’s tropical forests hold more than half of all extant species. If these complex habitats are being felled and degraded at even the slowest rate that has been suggested, it will still only be a matter of a few hundred years before they are lost. It is therefore an inescapable conclusion that our planet could lose more than half of all its living species in the time it takes for a tiny acorn to become a veteran oak tree.

There’s no doubt about it – we are the most intelligent and capable species yet to evolve on Earth. In a very short time after our appearance we covered the entire globe, establishing colonies wherever it was possible to survive. A few of us have walked on the surface of the Moon and visited the deepest abysses of the oceans. We spend vast sums of money to probe the very make-up of matter and remotely examine other parts of our solar system. We want to understand the science of everything from the infinitesimally small to the astronomically large. This truly is ‘big’ science and of course it’s expensive. But do we have to do it right now? What about understanding the environment a bit better? Perhaps what we actually need is a bit more ‘bug’ science.

* biomass: the total quantity or weight of organisms in a certain area
`,
  groups: [
    { type: 'ynng', p: 1,
      items: [
        { q: 'Early guesses probably greatly over-estimated the total number of species on Earth.', a: 'YES', ev: 'Some early guesses of 30 million or even 100 million have been replaced in the last few years with more reliable ones of somewhere between five to ten million species', en: 'YES. Paragraph 1: “Some early guesses of 30 million or even 100 million have been replaced in the last few years with more reliable ones of somewhere between five to ten million species”. 30–100 million is far more than 5–10 million.', uz: 'YES. 1-xatbosh: Dastlabki taxminlar hozirgi hisobdan ancha katta bo‘lgan.' },
        { q: 'Primates play a significant role in the ecology of our planet.', a: 'NO', ev: 'Appealing they may be, but in the great ecological scheme of things, they are fairly useless', en: 'NO. Paragraph 3: “Appealing they may be, but in the great ecological scheme of things, they are fairly useless”. “Useless” = no significant role.', uz: 'NO. 3-xatbosh: Primatlar ekologiyada deyarli ahamiyatsiz deyilgan.' },
        { q: 'We still have a great deal to learn about the importance of pollination.', a: 'NOT GIVEN', ev: 'is perhaps one of the most essential partnerships ever to have evolved', en: 'NOT GIVEN. Paragraph 4: “is perhaps one of the most essential partnerships ever to have evolved”. How much we still have to learn is not mentioned.', uz: 'NOT GIVEN. 4-xatbosh: Changlanish muhimligi aytilgan, ammo hali o‘rganish kerakligi aytilmagan.' },
        { q: 'Some people may be unaware that the world’s insects consume more food overall than mammals.', a: 'YES', ev: 'it may come as a surprise to many that all the herds of grazing ungulates – cows, goats and sheep – are entirely ‘out-munched’', en: 'YES. Paragraph 5: “it may come as a surprise to many that all the herds of grazing ungulates – cows, goats and sheep – are entirely ‘out-munched’”. “A surprise to many” = some people do not know it.', uz: 'YES. 5-xatbosh: Hasharotlar sutemizuvchilardan ko‘p yeyishini ko‘pchilik bilmaydi.' },
        { q: 'It will take a long time for us to learn the effects of habitat loss and extensive pesticide use.', a: 'NO', ev: 'there is a problem looming – the first effects of which we are already feeling', en: 'NO. Paragraph 7: “there is a problem looming – the first effects of which we are already feeling”. “Already” is the opposite of a long time.', uz: 'NO. 7-xatbosh: Oqibatlar hozirdayoq sezilmoqda.' }
      ] },
    { type: 'endings', p: 1, endings: ['a fall in the total number and variety of insects in the world.', 'the number of plants that are pollinated by insects.', 'how many different animal species are currently in existence.', 'how long it will be before the Earth’s biodiversity is drastically reduced.', 'the predominance of invertebrates among the Earth’s species.', 'the declining numbers of bees and butterflies.'],
      items: [
        { q: 'Scientists have recently revised their views regarding', a: 'C', ev: 'have been replaced in the last few years with more reliable ones of somewhere between five to ten million species', en: 'C. Paragraph 1: “have been replaced in the last few years with more reliable ones of somewhere between five to ten million species”. “Replaced” = revised.', uz: 'C. 1-xatbosh: Olimlar turlar soni haqidagi fikrini o‘zgartirgan.' },
        { q: 'There is absolutely no doubt about', a: 'E', ev: 'there is one thing which is indisputable: the vast majority of Earth’s inhabitants are invertebrate', en: 'E. Paragraph 1: “there is one thing which is indisputable: the vast majority of Earth’s inhabitants are invertebrate”. “Indisputable” = no doubt.', uz: 'E. 1-xatbosh: Aksariyat jonzotlar umurtqasiz ekani shubhasiz.' },
        { q: 'Almost every study done so far has indicated', a: 'A', ev: 'Almost every study that has been done to date points to a steady decline in insect species’ richness and abundance', en: 'A. Paragraph 7: “Almost every study that has been done to date points to a steady decline in insect species’ richness and abundance”. “Richness” = variety; “abundance” = number.', uz: 'A. 7-xatbosh: Tadqiqotlar hasharotlar soni va turi kamayayotganini ko‘rsatadi.' },
        { q: 'A lot of research on insect groups has focused on', a: 'F', ev: 'The decreases seen in well-studied insect groups such as bees and butterflies', en: 'F. Paragraph 7: “The decreases seen in well-studied insect groups such as bees and butterflies”. “Well-studied” = a lot of research.', uz: 'F. 7-xatbosh: Asalari va kapalaklar eng ko‘p o‘rganilgan guruhlar.' },
        { q: 'The rate at which tropical forests are being lost can help us calculate', a: 'D', ev: 'it will still only be a matter of a few hundred years before they are lost', en: 'D. Paragraph 8: “it will still only be a matter of a few hundred years before they are lost”. The rate gives the time left.', uz: 'D. 8-xatbosh: O‘rmon kesilish tezligidan turlar qachon yo‘qolishini hisoblash mumkin.' }
      ] },
    { type: 'mcq', p: 1,
      items: [
        { q: 'In the third paragraph, the writer refers to a particular slide to emphasise', opts: ['The predominance of insects in the world.', 'A common misunderstanding about global biodiversity.', 'Our instinctive reaction towards certain types of animals.', 'The main distinction between vertebrates and invertebrates.'], a: 'C', ev: 'No prizes for guessing the first, and probably the only, thing audiences look at. It seems we can’t help ourselves', en: 'C. Paragraph 3: “No prizes for guessing the first, and probably the only, thing audiences look at. It seems we can’t help ourselves”. “Can\'t help ourselves” = instinctive.', uz: 'C. 3-xatbosh: Odamlar beixtiyor yoqimtoy primatga qaraydi.' },
        { q: 'What does \'they\' in the third paragraph refer to?', opts: ['Lectures about animals given by the writer', 'Audiences who attend events focused on insect life', 'Images which depict various different types of species', 'Creatures which appear comparatively similar to humans'], a: 'D', ev: 'especially those with a passing resemblance to ourselves', en: 'D. Paragraph 3: “especially those with a passing resemblance to ourselves”. “They” = the animals that people hold dear, those similar to us.', uz: 'D. 3-xatbosh: “They” – odamga o‘xshash hayvonlar.' },
        { q: 'What does the writer imply about \'big\' science in the final paragraph?', opts: ['It should not be our priority at the moment.', 'It serves no useful purpose in the long term.', 'It will cost an unreasonable amount in the future.', 'It results from our natural curiosity about the world.'], a: 'A', ev: 'But do we have to do it right now? What about understanding the environment a bit better?', en: 'A. Paragraph 9: “But do we have to do it right now? What about understanding the environment a bit better?”. The writer thinks that other work is more urgent.', uz: 'A. 9-xatbosh: Muallif “katta fan” hozir birinchi o‘rinda turmasligi kerak deydi.' },
        { q: 'What point does the writer make overall about insects?', opts: ['Certain insect species are more at risk than others.', 'Insects are more important than many people realise.', 'There is an interdependence between different insect species.', 'The ecological role of insects is likely to change in the near future.'], a: 'B', ev: 'If you really want to understand the world around you – you need to take a serious look at insects', en: 'B. Paragraph 3: “If you really want to understand the world around you – you need to take a serious look at insects”. Most people prefer animals like themselves.', uz: 'B. 3-xatbosh: Hasharotlar odamlar o‘ylagandan muhimroq – matnning asosiy fikri.' }
      ] }
  ],
  vocab: `
indisputable (adj) | that cannot be doubted | shubhasiz
invertebrate (adj) | having no backbone | umurtqasiz
pre-eminent (adj) | more important than others | eng ustun
resemblance (n) | the fact of looking like something | o‘xshashlik
pollination (n) | the process of taking pollen from plant to plant | changlanish
myriad {myriads} (n) | an extremely large number | son-sanoqsiz
implausible (adj) | difficult to believe | ishonish qiyin
extol {extolling} (v) | to praise highly | maqtamoq
decomposition (n) | the process of decaying | chirish
loom {looming} (v) | to appear as a threat | xavf solib yaqinlashmoq
abundance (n) | a large quantity | mo‘llik
prodigious (adj) | very large | ulkan
take its toll {taking their toll} (phr) | to have a bad effect | salbiy ta’sir qilmoq
disintegrate (v) | to break into small parts | parchalanib ketmoq
extant (adj) | still existing | hozir mavjud
infinitesimally (adv) | extremely (small) | nihoyatda (kichik)
`
};
