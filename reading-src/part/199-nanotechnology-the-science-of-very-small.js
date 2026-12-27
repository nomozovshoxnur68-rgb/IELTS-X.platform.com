'use strict';
/* Nanotechnology: The Science of Very Small — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'nanotechnology-the-science-of-very-small',
  title: 'Nanotechnology: The Science of Very Small',
  passageLabel: 'Passage 2',
  plan: 'max',
  cardTypes: ['Summary Completion', 'Matching Information', 'Multiple Choice'],
  lettered: true,
  text: `
A Nanoscience and nanotechnology have become very fashionable in recent times. Their prominence has inspired science fiction and raised a lot of hope and hype about the possibilities. But what exactly is nanotechnology? Most definitions agree that it is the manufacture of structures that measure up to 100 nanometres (nm). The diameter of an atom is typically 0.1 or two or three tenths of a nanometre while that of the human hair is around 1,000,000 nm. Essentially, we are now able to make new structures from atoms and molecules as if we were using the bricks of a children’s construction toy.

B Most of the electronic consumer goods that we use today contain components that measure less than 100 nm. The lasers in our CD and DVD players make use of the properties of semiconductor layers that are just a few atoms in thickness, so we clearly are in the nanotechnology age. There are many other everyday items that we take for granted that have nanoparticles in them. One of these is sunscreen. In the 1990s there were safety issues with many of the sunscreen products available, so scientists at Oxford University set about finding a solution. The product they developed uses nanoparticles of titanium dioxide that are doped with the element manganese. This reduces the hazard of potentially skin-damaging agents known as free radicals. The product is almost transparent to the eye when spread on the skin, and it is effective for much longer than many of the traditional preparations. In this case, we see an example of nanotechnology providing a solution to an existing problem rather than opening up new product areas.

C The technique of using nanotechnology to adapt existing products can also be applied to garments, upholstery, paint and plastics, to improve their longevity. Bearing this in mind, it is interesting to ask whether nanotechnology can help with some of the world’s major current issues. The recent growth in climate change awareness calls a range of things into question. Can we use energy more effectively? Can we reduce the carbon dioxide in the atmosphere? Can we use and purify water more effectively? Can healthcare be improved? Nanotechnology may very well provide the solutions. There are few times in history when the application of science to improving the human condition has been so apparent.

D We are already making new types of solar cells and batteries by using our newfound ability to manipulate matter at the atomic and molecular scale. If we can capture some of the huge quantities of energy that arrive at the Earth’s surface from the Sun, and store it effectively, we can reduce the need for fossil fuel-based power stations. We are already using nanoparticles and nanoporous materials to capture harmful greenhouse gases, and we may possibly convert some of them back into fuel. There are, however, many technical problems involved, and it will be another decade or so before some of these ideas are deployed.

E Water purification is increasingly challenging and many believe that water, which we take for granted, is going to become more valuable than oil. Currently we do not use water efficiently, and many industrial and food processes leave contamination in water that is potentially toxic and difficult to remove. Nanofiltration may provide the solution to these problems, and may also offer new routes to the desalination of brackish water and groundwater in some parts of the world.

F Food production and processing are becoming more important as the world’s population increases. There are concerns that potentially harmful nano-products might enter the body via the gut. Such concerns are being addressed, but it is even more important to ask questions about how nanotechnology might increase the nutritious yield of food and be adapted to help preserve and package food. There is already evidence to show that it can also be helpful in the primary production of raw food materials, by way of better delivery of pesticides to the field and better extraction of protein and carbohydrates.

G Healthcare is an area where the application of nanotechnology is already exceeding the expectations of ten years ago. It is happening across several fronts: better appreciation of what the ‘natural’ nanoparticles circulating in body fluid do; better methods of delivering drugs to the body via nanoparticles that target the diseased body part; improvements to the diagnostic imaging techniques of ultrasound, magnetic resonance imaging and X-ray computerised tomography. We are now at the threshold of a new subject, ‘theranostics’, whereby nanoparticles will first deliver the diagnostic information to the clinician and then, using the same particle, deliver a form of therapy.

H Nanotechnology is a life-changing technology, making the quality of life better, enabling us to make use of our resources more effectively, thereby protecting our environment, and creating new business opportunities. There are many other examples in the world of ‘new materials’ that also make use of nanotechnology. The possibilities may well be limitless.
`,
  groups: [
    { type: 'summary', p: 1, title: 'Nanotechnology', limit: 1, prose: 'In the same way that a child may use {{}}, scientists are now able to create new structures by combining the smallest particles known to man. We can fully appreciate the microscopic scale of this work by comparing the exact {{}} of one atom with that of a single human hair. A lot of today’s electronic consumer goods, such as lasers, have components that are microscopic in size. They are not the only products relying on nanotechnology. For example, a long-lasting {{}} widely available today, relies on minute nanoparticles for its effectiveness. This was developed in the 1990s as a result of concerns about the safety of existing products.',
      items: [
        { a: 'bricks', ev: 'as if we were using the bricks of a children’s construction toy', en: 'bricks. Paragraph A: “as if we were using the bricks of a children’s construction toy”. The new structures are built like a toy.', uz: 'bricks. A-xatbosh: Olimlar atomlardan bolalar g‘ishtchalari (bricks) kabi foydalanadi.' },
        { a: 'diameter', ev: 'The diameter of an atom is typically 0.1 or two or three tenths of a nanometre while that of the human hair is around 1,000,000 nm', en: 'diameter. Paragraph A: “The diameter of an atom is typically 0.1 or two or three tenths of a nanometre while that of the human hair is around 1,000,000 nm”. The two diameters are compared.', uz: 'diameter. A-xatbosh: Atom va soch tolasining diametri (diameter) solishtirilgan.' },
        { a: 'sunscreen', ev: ['One of these is sunscreen', 'it is effective for much longer than many of the traditional preparations'], en: 'sunscreen. Paragraph B: “One of these is sunscreen” … “it is effective for much longer than many of the traditional preparations”. “Effective for much longer” = long-lasting.', uz: 'sunscreen. B-xatbosh: Quyoshdan himoya kremi (sunscreen) uzoq ta’sir qiladi.' }
      ] },
    { type: 'matching-info', p: 1, count: 8,
      items: [
        { q: 'a comparison between two of the world’s vital natural resources', a: 'E', ev: 'water, which we take for granted, is going to become more valuable than oil', en: 'E. Paragraph E: “water, which we take for granted, is going to become more valuable than oil”. Water and oil are the two resources.', uz: 'E. E-xatbosh: Suv va neft solishtirilgan.' },
        { q: 'a mention of how nanotechnology could be dangerous for humans', a: 'F', ev: 'There are concerns that potentially harmful nano-products might enter the body via the gut', en: 'F. Paragraph F: “There are concerns that potentially harmful nano-products might enter the body via the gut”. “Harmful” = dangerous.', uz: 'F. F-xatbosh: Zararli nano-mahsulotlar tanaga kirishi mumkinligi aytilgan.' },
        { q: 'a claim that nanotechnology has influenced modern authors', a: 'A', ev: 'Their prominence has inspired science fiction', en: 'A. Paragraph A: “Their prominence has inspired science fiction”. The authors are science fiction writers.', uz: 'A. A-xatbosh: Nanotexnologiya fantast yozuvchilarga ilhom bergan.' },
        { q: 'a reference to the fact that nanotechnology has achieved more than was anticipated a decade ago', a: 'G', ev: 'already exceeding the expectations of ten years ago', en: 'G. Paragraph G: “already exceeding the expectations of ten years ago”. “Ten years ago” = a decade ago.', uz: 'G. G-xatbosh: Tibbiyotdagi natijalar o‘n yil oldingi kutilganidan oshgan.' },
        { q: 'a suggestion that nanotechnology could provide financial as well as ecological benefits', a: 'H', ev: 'thereby protecting our environment, and creating new business opportunities', en: 'H. Paragraph H: “thereby protecting our environment, and creating new business opportunities”. Business = financial; environment = ecological.', uz: 'H. H-xatbosh: Ham ekologik, ham moliyaviy foyda tilga olingan.' },
        { q: 'an acknowledgement that more time is required to realise some of nanotechnology’s potential', a: 'D', ev: 'it will be another decade or so before some of these ideas are deployed', en: 'D. Paragraph D: “it will be another decade or so before some of these ideas are deployed”. More time is needed.', uz: 'D. D-xatbosh: Ba’zi g‘oyalar amalga oshishi uchun yana o‘n yilcha kerak.' }
      ] },
    { type: 'mcq-multi', p: 1,
      items: [
        { q: 'Which TWO of the following statements does the writer make about nanotechnology and energy resources?', opts: ['Nanotechnology means that solar energy will replace fossil fuel energy.', 'We have made solar batteries for the first time by applying nanotechnology.', 'Further research is needed to turn nanotechnology into practical energy solutions.', 'Nanotechnology is being used to remove dangerous gases from the atmosphere.', 'Nanotechnology has helped create cheaper sources of energy.'], a: 'C,D', ev: ['We are already using nanoparticles and nanoporous materials to capture harmful greenhouse gases', 'There are, however, many technical problems involved'], en: 'C,D. Paragraph D: “We are already using nanoparticles and nanoporous materials to capture harmful greenhouse gases” … “There are, however, many technical problems involved”. D: gases are being captured now; C: technical problems still have to be solved.', uz: 'C,D. D-xatbosh: D – zararli gazlar allaqachon ushlanmoqda; C – texnik muammolar uchun yana tadqiqot kerak.' }
      ] },
    { type: 'mcq-multi', p: 1, count: 2,
      items: [
        { q: 'In which TWO ways does the writer think nanotechnology could improve food production?', opts: ['By enabling crops to grow faster', 'By keeping food fresh for longer', 'By making food tastier', 'By protecting food from insects better', 'By increasing the variety of food'], a: 'B,D', ev: ['be adapted to help preserve and package food', 'better delivery of pesticides to the field'], en: 'B,D. Paragraph F: “be adapted to help preserve and package food” … “better delivery of pesticides to the field”. B: “preserve” = keep fresh; D: pesticides protect crops from insects.', uz: 'B,D. F-xatbosh: B – oziq-ovqatni saqlash; D – pestitsidlarni yaxshiroq yetkazib, hasharotlardan himoya qilish.' }
      ] }
  ],
  vocab: `
prominence (n) | the state of being important or well known | mashhurlik, ahamiyat
hype (n) | too much publicity | shov-shuv
take for granted (phr) | not to notice the value of something | odatiy hol deb bilmoq
transparent (adj) | that you can see through | shaffof
upholstery (n) | the covering of chairs and sofas | mebel qoplamasi
longevity (n) | long life | uzoq xizmat qilish
manipulate (v) | to control or handle skilfully | boshqarmoq
deploy {deployed} (v) | to put into use | amalda qo‘llamoq
contamination (n) | the state of being polluted | ifloslanish
desalination (n) | removing salt from water | suvni tuzsizlantirish
gut (n) | the tube that food passes through in the body | ichak
threshold (n) | the point where something begins | ostona, boshlanish
`
};
