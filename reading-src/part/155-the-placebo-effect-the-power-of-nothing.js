'use strict';
/* The Placebo Effect: The Power of Nothing — Reading Passage 1, 14 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-placebo-effect-the-power-of-nothing',
  title: 'The Placebo Effect: The Power of Nothing',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['Sentence Endings', 'Multiple Choice', 'Yes No Not Given'],
  subtitle: 'Why belief in a treatment can heal – and what that means for alternative medicine',
  text: `
Want to devise a new form of alternative medicine? No problem. Here is the recipe. Be warm, sympathetic, reassuring and enthusiastic. Your treatment should involve physical contact, and each session with your patients should last at least half an hour. Encourage your patients to take an active part in their treatment and understand how their disorders relate to the rest of their lives. Tell them that their own bodies possess the true power to heal. Make them pay you out of their own pockets. Describe your treatment in familiar words, but embroidered with a hint of mysticism: energy fields, energy flows, energy blocks, meridians, forces, auras, rhythms and the like. Refer to the knowledge of an earlier age: wisdom carelessly swept aside by the rise and rise of blind, mechanistic science. Oh, come off it, you are saying. Something invented off the top of your head could not possibly work, could it?

Well yes, it could – and often well enough to earn you a living. A good living if you are sufficiently convincing, or better still, really believe in your therapy. Many illnesses get better on their own, so if you are lucky and administer your treatment at just the right time you will get the credit. But that’s only part of it. Some of the improvement really would be down to you. Your healing power would be the outcome of a paradoxical force that conventional medicine recognizes but remains oddly ambivalent about: the placebo effect.

Placebos are treatments that have no direct effect on the body, yet still work because the patient has faith in their power to heal. Most often the term refers to a dummy pill, but it applies just as much to any device or procedure, from a sticking plaster to a crystal to an operation. The existence of the placebo effect implies that even quackery may confer real benefits, which is why any mention of placebo is a touchy subject for many practitioners of complementary and alternative medicine, who are likely to regard it as tantamount to a charge of charlatanism. In fact, the placebo effect is a powerful part of all medical care, orthodox or otherwise, though its role is often neglected or misunderstood.

One of the great strengths of CAM may be its practitioners’ skill in deploying the placebo effect to accomplish real healing. “Complementary practitioners are miles better at producing non-specific effects and good therapeutic relationships,” says Edzard Ernst, professor of CAM at Exeter University. The question is whether CAM could be integrated into conventional medicine, as some would like, without losing much of this power.

At one level, it should come as no surprise that our state of mind can influence our physiology: anger opens the superficial blood vessels of the face; sadness pumps the tear glands.

But exactly how placebos work their medical magic is still largely unknown. Most of the scant research to date has focused on the control of pain because it’s one of the commonest complaints and lends itself to experimental study. Here, attention has turned to the endorphins, natural counterparts of morphine that are known to help control pain. “Any of the neurochemicals involved in transmitting pain impulses or modulating them might also be involved in generating the placebo response,” says Don Price, an oral surgeon at the University of Florida who studies the placebo effect in dental pain.

“But endorphins are still out in front.” That case has been strengthened by the recent work of Fabrizio Benedetti of the University of Turin, who showed that the placebo effect can be abolished by a drug, naloxone, which blocks the effects of endorphins. Benedetti induced pain in human volunteers by inflating a blood-pressure cuff on the forearm. He did this several times a day for several days, using morphine each time to control the pain. On the final day, without saying anything, he replaced the morphine with a saline solution. This still relieved the subjects’ pain: a placebo effect. But when he added naloxone to the saline the pain relief disappeared. Here was direct proof that placebo analgesia is mediated, at least in part, by these natural opiates.

Still, no one knows how belief triggers endorphin release, or why most people can’t achieve placebo pain relief simply by willing it. Though scientists don’t know exactly how placebos work, they have accumulated a fair bit of knowledge about how to trigger the effect. A London rheumatologist found, for example, that red dummy capsules made more effective painkillers than blue, green or yellow ones. Research on American students revealed that blue pills make better sedatives than pink, a colour more suitable for stimulants. Even branding can make a difference: if Aspro or Tylenol is what you like to take for a headache, their chemically identical generic equivalents may be less effective.

It matters, too, how the treatment is delivered. Decades ago, when the major tranquilliser chlorpromazine was being introduced, a doctor in Kansas categorised his colleagues according to whether they were keen on it, openly sceptical of its benefits, or took a “let’s try and see” attitude. His conclusion: the more enthusiastic the doctor, the better the drug performed. And this year Ernst surveyed published studies that compared doctors’ bedside manners. The studies turned up one consistent finding: “Physicians who adopt a warm, friendly and reassuring manner,” he reported, “are more effective than those whose consultations are formal and do not offer reassurance.”

Warm, friendly and reassuring are precisely CAM’s strong suits, of course. Many of the ingredients of that opening recipe – the physical contact, the generous swathes of time, the strong hints of supernormal healing power – are just the kind of thing likely to impress patients. It’s hardly surprising, then, that complementary practitioners are generally best at mobilising the placebo effect, says Arthur Kleinman, professor of social anthropology at Harvard University.
`,
  groups: [
    { type: 'endings', p: 1, endings: [
        'should easily be understood',
        'should improve by itself',
        'should not involve any mysticism',
        'ought to last a minimum length of time',
        'needs to be treated at the right time',
        'should give more recognition',
        'can earn valuable money',
        'do not rely on any specific treatment'
      ],
      items: [
        { q: 'Appointments with an alternative practitioner', a: 'D', ev: 'each session with your patients should last at least half an hour', en: 'D — Paragraph 1: “each session with your patients should last at least half an hour” — a minimum length of time.', uz: 'D — 1-paragraf: har bir seans kamida yarim soat davom etishi kerak — ya\'ni eng kam davomiylik belgilanadi.' },
        { q: 'An alternative practitioner’s description of the treatment', a: 'A', ev: 'Describe your treatment in familiar words', en: 'A — Paragraph 1: “Describe your treatment in familiar words” — the description should be easy to understand.', uz: 'A — 1-paragraf: davolashni tanish so\'zlar bilan tushuntiring — ya\'ni oson tushunarli bo\'lishi kerak.' },
        { q: 'An alternative practitioner who has faith in what he does', a: 'G', ev: 'A good living if you are sufficiently convincing', en: 'G — Paragraph 2: “A good living if you are sufficiently convincing, or better still, really believe in your therapy.”', uz: 'G — 2-paragraf: agar ishonarli bo\'lsangiz yoki o\'z usulingizga chin dildan ishonsangiz, yaxshi daromad qilasiz.' },
        { q: 'The illness of patients convinced by alternative practice', a: 'B', ev: 'Many illnesses get better on their own', en: 'B — Paragraph 2: “Many illnesses get better on their own” — the illness improves by itself, and the practitioner gets the credit.', uz: 'B — 2-paragraf: ko\'p kasalliklar o\'z-o\'zidan tuzaladi — shifokorga esa shu uchun rahmat aytiladi.' },
        { q: 'Improvements in patients receiving alternative practice', a: 'H', ev: 'Placebos are treatments that have no direct effect on the body', en: 'H — Paragraph 3: placebos “have no direct effect on the body”; the benefit does not depend on any specific treatment.', uz: 'H — 3-paragraf: platsebolar tanaga bevosita ta\'sir qilmaydi — foyda muayyan davolashga bog\'liq emas.' },
        { q: 'Conventional medical doctors who are aware of the placebo effect', a: 'F', ev: 'conventional medicine recognizes but remains oddly ambivalent about', en: 'F — Paragraph 2/3: conventional medicine “recognizes but remains oddly ambivalent about” the placebo effect and its role “is often neglected” — it deserves more recognition.', uz: 'F — An\'anaviy tibbiyot platsebo ta\'sirini tan oladi, lekin unga ikkilanib qaraydi va uning roli e\'tibordan chetda qoladi — ko\'proq e\'tirof kerak.' }
      ] },
    { type: 'mcq', p: 1,
      items: [
        { q: 'In the fifth paragraph, the example of anger and sadness illustrates that', opts: [
          'people’s feelings can affect their bodies.',
          'scientists do not understand mind–body links.',
          'research on the placebo effect is very limited.',
          'how the placebo effect works is yet to be understood.'
        ], a: 'A', ev: 'anger opens the superficial blood vessels of the face; sadness pumps the tear glands', en: 'A — Paragraph 5: anger opens the blood vessels of the face and sadness pumps the tear glands — our state of mind influences our physiology.', uz: 'A — 5-paragraf: g\'azab yuz tomirlarini kengaytiradi, qayg\'u ko\'z yoshi bezlarini ishga soladi — ruhiy holat tanaga ta\'sir qiladi.' },
        { q: 'Research on pain control attracts most attention because', opts: [
          'scientists found that endorphins reduce pain.',
          'few researchers gain relevant experience.',
          'pain-reducing agents might also be involved in the placebo effect.',
          'patients often feel pain and like to complain about it.'
        ], a: 'C', ev: 'might also be involved in generating the placebo response', en: 'C — Paragraph 6: research focuses on pain, and “any of the neurochemicals involved in transmitting pain impulses… might also be involved in generating the placebo response.”', uz: 'C — 6-paragraf: og\'riqni uzatuvchi neyrokimyoviy moddalar platsebo javobini hosil qilishda ham ishtirok etishi mumkin.' },
        { q: 'Fabrizio Benedetti’s research on endorphins indicates that', opts: [
          'they are widely used to regulate pain.',
          'they can be produced by wilful thoughts.',
          'they can be neutralized by introducing naloxone.',
          'their pain-relieving effects do not last long enough.'
        ], a: 'C', ev: 'the placebo effect can be abolished by a drug, naloxone', en: 'C — Paragraph 7: “the placebo effect can be abolished by a drug, naloxone, which blocks the effects of endorphins.”', uz: 'C — 7-paragraf: naloksin endorfinlar ta\'sirini bloklaydi va platsebo effektini yo\'q qiladi.' }
      ] },
    { type: 'ynng', p: 1,
      items: [
        { q: 'There is enough information for scientists to fully understand the placebo effect.', a: 'NO', ev: 'But exactly how placebos work their medical magic is still largely unknown', en: 'NO — Paragraph 6: “exactly how placebos work their medical magic is still largely unknown.”', uz: 'NO — 6-paragraf: platsebo qanday ishlashi hanuz asosan noma\'lum.' },
        { q: 'A London-based researcher discovered that red pills should be taken off the market.', a: 'NO', ev: 'red dummy capsules made more effective painkillers than blue, green or yellow ones', en: 'NO — Paragraph 8: the London rheumatologist found red capsules were more effective painkillers; he never suggested removing them from the market.', uz: 'NO — 8-paragraf: London shifokori qizil kapsulalar samaraliroq ekanini aniqlagan; ularni bozordan olib tashlash haqida gap yo\'q.' },
        { q: 'People’s preference for brands would also have an effect on their healing.', a: 'YES', ev: 'Even branding can make a difference', en: 'YES — Paragraph 8: “Even branding can make a difference… their chemically identical generic equivalents may be less effective.”', uz: 'YES — 8-paragraf: brend ham ahamiyatli: kimyoviy jihatdan bir xil generiklar kamroq samarali bo\'lishi mumkin.' },
        { q: 'Medical doctors have a range of views of the newly introduced drug chlorpromazine.', a: 'YES', ev: 'a doctor in Kansas categorised his colleagues according to whether they were keen on it', en: 'YES — Paragraph 9: the Kansas doctor categorised colleagues as keen, openly sceptical, or “let’s try and see” — a range of views.', uz: 'YES — 9-paragraf: Kanzaslik shifokor hamkasblarini qiziquvchan, shubhali va “ko\'ramiz” deydiganlarga ajratgan — turli qarashlar.' },
        { q: 'Alternative practitioners are seldom known for applying the placebo effect.', a: 'NO', ev: 'complementary practitioners are generally best at mobilising the placebo effect', en: 'NO — Paragraph 10: “complementary practitioners are generally best at mobilising the placebo effect.”', uz: 'NO — 10-paragraf: muqobil tibbiyot mutaxassislari platsebo ta\'siridan foydalanishda eng ustasi hisoblanadi.' }
      ] }
  ]
};
