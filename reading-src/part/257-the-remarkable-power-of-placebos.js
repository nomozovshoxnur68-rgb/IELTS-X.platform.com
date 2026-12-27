'use strict';
/* The Remarkable Power of Placebos — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-remarkable-power-of-placebos',
  title: 'The Remarkable Power of Placebos',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['Matching Information', 'Sentence Completion', 'Multiple Choice'],
  lettered: true,
  text: `
A It’s one of our most powerful medical treatments, and certainly our most widely effective. In recent years, it’s been found to help eliminate or lessen the symptoms associated with clinical depression, irritable bowel syndrome, panic attacks, coughing and ADHD, among other conditions. The name of this wonderful treatment? It’s the ‘placebo effect’, the remarkable power of the human brain to unconsciously influence the functioning and perception of the body.

B The term, which is Latin for ‘I shall please’, was first used some time during the 1700s, but the concept itself dates back centuries. Historically, doctors believed that one of their key duties, in addition to curing a patient, was to console him or her, providing a boost to the morale that could help them to get better faster – sometimes in the form of a dummy medicine that had no effect beyond instilling the expectation of improvement in the patient’s brain. It’s now widely recognised that, while largely ineffective in improving objective symptoms, such as high blood pressure or an infection, for instance, placebos are genuinely effective in treating subjective, self-reported symptoms, including all sorts of pain. Placebos can take all sorts of forms: inert sugar pills, sham surgeries and saline injections.

C The singular power of expectations has been demonstrated in a variety of studies. In one, for example, patients given a placebo pill that is referred to as a muscle relaxer will experience muscle relaxation, while those given a placebo called a muscle stimulator will experience muscle tension. The flip side of the placebo, the nocebo effect, is just as powerful – negative expectations can cause as much harm as positive expectations can cause benefit. In other studies, it’s been shown that pills which are red, yellow or orange in colour are more likely to provide a stimulating effect, while blue and green ones are often perceived as sedative. One study found that placebos are more effective if they are more expensive.

D The science that underlies all of these studies isn’t well understood at this point. Scientists have conducted some imaging research into the brain on placebos, and they’ve found that ingestion of a placebo billed as a painkiller leads to increased activity in several areas of the cerebral cortex, as compared to an actual painkiller. These areas are involved in so-called ‘higher’ functions like memory, attention, thought and consciousness. A pain-killing placebo, it seems, works differently from a painkiller.

E In a recent headache study, conducted by researchers at Harvard Medical School, 66 participants who suffer from chronic migraines were given six envelopes, each containing a pill to be taken after their next migraine attack. Two envelopes were labelled ‘Maxalt’ – the brand name for the widely-used migraine drug rizatriptan – in order to generate positive expectations, while two had no label, to produce neutral expectations, and two were labelled ‘placebo,’ to generate negative expectations. But for each of the three labels, one envelope held a genuine rizatriptan pill, and one contained a placebo. This allowed the researchers to cross-compare the effectiveness of rizatriptan + positive expectations, rizatriptan alone, and rizatriptan + negative expectations, as well as positive, neutral and negative expectations in isolation.

F When the scientists analysed the participants’ self-reported pain reductions after each migraine attack, the power of the placebo was proven yet again. People who’d taken a placebo labelled Maxalt got just as much pain relief as those who’d taken a Maxalt labelled Maxalt. In fact, those who had unknowingly taken a Maxalt correctly labelled as a placebo reported about as much pain reduction as those who took a Maxalt without any label. In other words, by creating a complex, overlapping comparison of pills and labels, the researchers confirmed that both the placebo effect and the Maxalt drug were effective in relieving pain.

G For a doctor, harnessing the placebo’s power doesn’t mean intentionally mislabelling pills. Instead, a doctor could simply provide a slightly more positive message about a treatment, lending the power of expectations to that of pharmaceuticals. ‘When doctors set patients’ expectations high, Maxalt becomes more effective,’ lead author of the study Rami Burstein said in a press statement. Of course, this sort of intentional expectation-setting needs to be done carefully. Doctors have an ethical obligation not to mislead patients or withhold important information. But that doesn’t mean that making sure to provide subtle positive cues about the effectiveness of a medication – especially when those very cues might well make it work more effectively – is a bad idea. As Ted Kaptchuk, one of the study’s co-authors, put it, ‘the placebo effect is an unacknowledged partner for powerful medications.’
`,
  groups: [
    { type: 'matching-info', p: 1, count: 7, nb: true,
      items: [
        { q: 'an explanation of the neurological process by which placebos work', a: 'D', ev: 'leads to increased activity in several areas of the cerebral cortex, as compared to an actual painkiller', en: 'D. Paragraph D: “leads to increased activity in several areas of the cerebral cortex, as compared to an actual painkiller”. The cerebral cortex is part of the brain.', uz: 'D. D-xatbosh: Platsebo miyaning qaysi qismini faollashtirishi tushuntirilgan.' },
        { q: 'the origin of the word ‘placebo’', a: 'B', ev: 'The term, which is Latin for ‘I shall please’, was first used some time during the 1700s', en: 'B. Paragraph B: “The term, which is Latin for ‘I shall please’, was first used some time during the 1700s”. “Term” = word.', uz: 'B. B-xatbosh: So‘zning lotincha kelib chiqishi berilgan.' },
        { q: 'a recommendation as to how medical professionals can take advantage of the placebo effect', a: 'G', ev: 'a doctor could simply provide a slightly more positive message about a treatment', en: 'G. Paragraph G: “a doctor could simply provide a slightly more positive message about a treatment”. “Could simply” = a recommendation.', uz: 'G. G-xatbosh: Shifokorlarga platsebo kuchidan foydalanish yo‘li tavsiya qilingan.' },
        { q: 'mention of the way the appearance of placebos can affect how well they work', a: 'C', ev: 'pills which are red, yellow or orange in colour are more likely to provide a stimulating effect', en: 'C. Paragraph C: “pills which are red, yellow or orange in colour are more likely to provide a stimulating effect”. Colour is part of the appearance.', uz: 'C. C-xatbosh: Dorining rangi ta’siriga bog‘liq.' }
      ] },
    { type: 'sentence', p: 1, limit: 1,
      items: [
        { q: 'It appears that placebos can treat or reduce the ____ of a wide range of conditions.', a: 'symptoms', ev: 'found to help eliminate or lessen the symptoms associated with clinical depression', en: 'symptoms. Paragraph A: “found to help eliminate or lessen the symptoms associated with clinical depression”. “Lessen” = reduce.', uz: 'symptoms. A-xatbosh: Platsebo kasallik belgilarini (symptoms) yengillashtiradi.' },
        { q: 'The placebo effect happens when our ____ has an effect on how our body feels.', a: 'brain', ev: 'the remarkable power of the human brain to unconsciously influence the functioning and perception of the body', en: 'brain. Paragraph A: “the remarkable power of the human brain to unconsciously influence the functioning and perception of the body”. “Perception of the body” = how our body feels.', uz: 'brain. A-xatbosh: Miya (brain) tanaga ta’sir qiladi.' },
        { q: 'Doctors have long believed it to be their responsibility not only to treat patients’ medical conditions, but also to improve their ____.', a: 'morale', ev: 'providing a boost to the morale that could help them to get better faster', en: 'morale. Paragraph B: “providing a boost to the morale that could help them to get better faster”. “Boost” = improve.', uz: 'morale. B-xatbosh: Shifokor bemor ruhiyatini (morale) ko‘tarishi kerak bo‘lgan.' },
        { q: 'An example of a situation where a placebo has little or no effect is if a patient has an ____.', a: 'infection', ev: 'largely ineffective in improving objective symptoms, such as high blood pressure or an infection', en: 'infection. Paragraph B: “largely ineffective in improving objective symptoms, such as high blood pressure or an infection”. “Ineffective” = little or no effect.', uz: 'infection. B-xatbosh: Infeksiyaga (infection) platsebo ta’sir qilmaydi.' },
        { q: 'It has been shown that patients will feel ____ in their muscles if they are given a placebo called a muscle stimulator.', a: 'tension', ev: 'those given a placebo called a muscle stimulator will experience muscle tension', en: 'tension. Paragraph C: “those given a placebo called a muscle stimulator will experience muscle tension”. “Experience” = feel.', uz: 'tension. C-xatbosh: Mushaklarda taranglik (tension) seziladi.' },
        { q: 'A related phenomenon, known as the ____ effect, convinces people that a treatment will do them harm.', a: 'nocebo', ev: 'The flip side of the placebo, the nocebo effect, is just as powerful', en: 'nocebo. Paragraph C: “The flip side of the placebo, the nocebo effect, is just as powerful”. “Negative expectations can cause harm”.', uz: 'nocebo. C-xatbosh: Salbiy kutish – nocebo effekti.' },
        { q: 'Two factors which influence the effectiveness of a placebo pill are its ____ and its price.', a: 'colour', ev: ['pills which are red, yellow or orange in colour are more likely to provide a stimulating effect', 'placebos are more effective if they are more expensive'], en: 'colour. Paragraph C: “pills which are red, yellow or orange in colour are more likely to provide a stimulating effect” … “placebos are more effective if they are more expensive”. Colour and price both matter.', uz: 'colour. C-xatbosh: Rang (colour) va narx ta’sir qiladi.' }
      ] },
    { type: 'mcq-multi', p: 1,
      items: [
        { q: 'Which TWO findings were observed in the Harvard Medical School study?', opts: ['Placebos taken with the patient’s knowledge were reported as less effective than those taken without their knowledge.', 'People who took Maxalt without realising it reported less pain relief than those who were aware of taking it.', 'Where pills had misleading labels, the placebo and the genuine drug appeared to produce a similar level of pain relief.', 'Maxalt without a label and Maxalt labelled as a placebo appeared to be equally effective.', 'People who were given no indication of what they were taking reported the lowest levels of pain relief.'], a: 'C,D', ev: ['People who’d taken a placebo labelled Maxalt got just as much pain relief as those who’d taken a Maxalt labelled Maxalt', 'those who had unknowingly taken a Maxalt correctly labelled as a placebo reported about as much pain reduction as those who took a Maxalt without any label'], en: 'C,D. Paragraph F: “People who’d taken a placebo labelled Maxalt got just as much pain relief as those who’d taken a Maxalt labelled Maxalt” … “those who had unknowingly taken a Maxalt correctly labelled as a placebo reported about as much pain reduction as those who took a Maxalt without any label”. C: the placebo with a false label worked like the real drug; D: the “placebo” label and no label gave the same result with Maxalt.', uz: 'C,D. F-xatbosh: C – noto‘g‘ri yorliqli platsebo haqiqiy doridek ta’sir qilgan; D – yorliqsiz va “platsebo” deb yozilgan Maxalt bir xil natija bergan.' }
      ] }
  ],
  vocab: `
eliminate (v) | to remove completely | yo‘qotmoq
console (v) | to comfort somebody | taskin bermoq
morale (n) | confidence and good spirits | ruhiyat
instil {instilling} (v) | to put a feeling into somebody's mind | singdirmoq
subjective (adj) | based on personal feelings | subyektiv
inert (adj) | having no active effect | ta’sirsiz
sham (adj) | not real | soxta
sedative (adj) | making you calm or sleepy | tinchlantiruvchi
ingestion (n) | taking food or medicine into the body | iste’mol qilish
chronic (adj) | lasting for a long time | surunkali
genuine (adj) | real | haqiqiy
harness {harnessing} (v) | to control and use | foydalanmoq
withhold (v) | to refuse to give | yashirmoq
subtle (adj) | not very noticeable | nozik
cue {cues} (n) | a signal | ishora
`
};
