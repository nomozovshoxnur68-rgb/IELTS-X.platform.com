'use strict';
/* The Development of the Bicycle — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-development-of-the-bicycle',
  title: 'The Development of the Bicycle',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['Table Completion', 'True False Not Given', 'Multiple Choice'],
  text: `
In a 2005 survey of British radio listeners, the bicycle was voted the most significant technological invention since 1800. As with many other technological innovations, however, it is difficult to determine exactly by whom or when the bicycle was invented. In fact, what we recognise as a bicycle today was never created fully formed, but rather represents a process of evolution, the product of incremental changes initiated by many individuals over time.

The Italian artist and inventor Leonardo da Vinci (1452-1519) is often cited as the first person to visualise the concept of a bicycle, but he never constructed one, and there are doubts surrounding the authenticity of a sketch of a two-wheeled device discovered among his papers. In about 1790, the French Comte de Sivrac was the first person to build what could be said to resemble a bicycle. This was a wooden-framed device known as a Celerifere. With no pedals or steering mechanism, the Celerifere was considered a child's toy rather than a method of adult transport.

In 1817 Baron von Drais, a German inventor, created a device with two wheels of the same size mounted in line on a wooden frame. The riders sat on a seat on the frame with a leg on either side and simply pushed themselves along with their feet. It was known as a Draisienne or hobby horse, and although it could be steered it proved impractical for transportation anywhere but on a smooth road or path.

The next appearance of a two-wheeled device was in 1865, when pedals were attached directly to the front wheel. This device was officially called a velocipede, but was popularly known as the bone shaker as its wooden (later metal) wheels made for an extremely uncomfortable ride. However, riding velocipedes for pleasure became popular, and indoor riding tracks became fairly common in large cities as a result.

The desire for speed was the driving factor behind the next significant step in the development of two-wheeled transport, which took place in the 1870s. The most obvious way to increase the speed that could be obtained was to increase the size of the wheel to which the pedals were attached. The front wheels became larger and larger as manufacturers realised that the bigger the wheel, the further the rider could travel with one rotation of the pedals. At about the same time, the first all-metal two-wheeled devices appeared due to advances in the production of strong, relatively lightweight materials. Then solid rubber tyres were added, providing a somewhat smoother ride. These newly adapted devices, called High Wheelers, or Penny Farthings, were the first to actually be considered proper bicycles and gained considerable popularity among young, athletic men.

The Penny Farthing, however, was notoriously dangerous due to its high centre of gravity and the rider's position directly over the large front wheel. A fall from such a height could cause serious injury. This led to the development of the "safety bicycle" in the 1880s. This design featured two wheels of equal size and a chain drive connecting pedals to the rear wheel, which lowered the rider's seat and made the bicycle much more stable and easier to mount. The final crucial innovation came with the development of the pneumatic (air-filled) tyre by John Boyd Dunlop in 1888, which provided a comfortable ride over various surfaces. With these improvements, the safety bicycle became accessible and appealing to a much wider public, including women, and its basic design has remained largely unchanged to this day.
`,
  groups: [
    { type: 'table', p: 1, limit: 2, headers: ['Year', 'Development', 'Name of Device'], rows: [
        ['~1790', 'First built device resembling a bicycle; no pedals or steering.', '{{}}'],
        ['1817', 'Two-wheeled, steerable device powered by pushing feet.', 'Draisienne or {{}}'],
        ['1865', 'Pedals attached to front wheel; very uncomfortable ride.', 'Velocipede or {{}}'],
        ['1870s', 'Large front wheel for speed; first all-metal frames.', 'High Wheeler or {{}}'],
        ['1880s', 'Equal-sized wheels, chain drive; much safer design.', '{{}}']
      ],
      items: [
        { a: 'Celerifere', ev: 'This was a wooden-framed device known as a Celerifere', en: 'Celerifere. Paragraph 2: in about 1790 the Comte de Sivrac built the first device to resemble a bicycle, “a wooden-framed device known as a Celerifere”, with “no pedals or steering mechanism”.', uz: 'Celerifere — 2-xatboshi: taxminan 1790-yilda Comte de Sivrac velosipedga o‘xshash birinchi qurilmani yasagan – bu «Celerifere» deb atalgan, pedali ham, rul mexanizmi ham bo‘lmagan.' },
        { a: 'hobby horse|hobby-horse', ev: 'It was known as a Draisienne or hobby horse', en: 'hobby horse. Paragraph 3: Baron von Drais’s 1817 device “was known as a Draisienne or hobby horse”; riders “pushed themselves along with their feet” and it “could be steered”.', uz: 'hobby horse — 3-xatboshi: 1817-yildagi Drais qurilmasi «Draisienne yoki hobby horse» deb atalgan; chavandoz oyoqlari bilan itarib yurgan va uni boshqarish mumkin bo‘lgan.' },
        { a: 'bone shaker|boneshaker|bone-shaker', ev: 'was popularly known as the bone shaker as its wooden (later metal) wheels made for an extremely uncomfortable ride', en: 'bone shaker. Paragraph 4: the 1865 velocipede “was popularly known as the bone shaker as its wooden (later metal) wheels made for an extremely uncomfortable ride”.', uz: 'bone shaker — 4-xatboshi: 1865-yildagi velosiped xalq orasida «bone shaker» deb atalgan, chunki g‘ildiraklari juda noqulay yurishga sabab bo‘lgan.' },
        { a: 'Penny Farthing|Penny Farthings|Penny-Farthing', ev: 'These newly adapted devices, called High Wheelers, or Penny Farthings', en: 'Penny Farthing. Paragraph 5: the 1870s devices with ever larger front wheels and all-metal frames were “called High Wheelers, or Penny Farthings”.', uz: 'Penny Farthing — 5-xatboshi: 1870-yillarda katta old g‘ildirakli, butunlay metall qurilmalar «High Wheelers yoki Penny Farthings» deb atalgan.' },
        { a: 'safety bicycle', ev: 'This led to the development of the "safety bicycle" in the 1880s', en: 'safety bicycle. Paragraph 6: danger “led to the development of the ‘safety bicycle’ in the 1880s”, which “featured two wheels of equal size and a chain drive”.', uz: 'safety bicycle — 6-xatboshi: xavfli Penny Farthing 1880-yillarda «safety bicycle» paydo bo‘lishiga olib kelgan – unda ikki teng g‘ildirak va zanjirli uzatma bo‘lgan.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'Leonardo da Vinci built a working model of a bicycle.', a: 'FALSE', ev: 'but he never constructed one', en: 'FALSE. Paragraph 2: Leonardo da Vinci is said to have visualised the concept of a bicycle, “but he never constructed one”, which contradicts the idea that he built a working model.', uz: 'FALSE — 2-xatboshi: Leonardo da Vinchi velosiped g‘oyasini tasavvur qilgan bo‘lishi mumkin, lekin «he never constructed one» – u hech qachon uni yasamagan.' },
        { q: 'The Celerifere was intended for use by adults.', a: 'FALSE', ev: 'the Celerifere was considered a child\'s toy rather than a method of adult transport', en: 'FALSE. Paragraph 2: “the Celerifere was considered a child’s toy rather than a method of adult transport”, so it was not meant for adults.', uz: 'FALSE — 2-xatboshi: Celerifere «kattalar transporti emas, balki bolalar o‘yinchog‘i» deb hisoblangan, ya’ni kattalar uchun mo‘ljallanmagan.' },
        { q: 'Riding velocipedes led to the construction of special indoor tracks.', a: 'TRUE', ev: 'indoor riding tracks became fairly common in large cities as a result', en: 'TRUE. Paragraph 4: “riding velocipedes for pleasure became popular, and indoor riding tracks became fairly common in large cities as a result”.', uz: 'TRUE — 4-xatboshi: velosiped haydash ommalashgan va «natijada» katta shaharlarda yopiq trekklar (indoor riding tracks) keng tarqalgan.' },
        { q: 'The main advantage of the Penny Farthing was its safety.', a: 'FALSE', ev: 'The Penny Farthing, however, was notoriously dangerous', en: 'FALSE. Paragraph 6: “The Penny Farthing, however, was notoriously dangerous” because of its high centre of gravity, so safety was its weakness, not its main advantage.', uz: 'FALSE — 6-xatboshi: Penny Farthing «notoriously dangerous» – xavfliligi bilan mashhur bo‘lgan; demak xavfsizlik uning afzalligi emas, kamchiligi edi.' },
        { q: 'The pneumatic tyre was invented before the safety bicycle.', a: 'FALSE', ev: 'The final crucial innovation came with the development of the pneumatic (air-filled) tyre by John Boyd Dunlop in 1888', en: 'FALSE. Paragraph 6: the safety bicycle came first, in the 1880s; “The final crucial innovation came with the development of the pneumatic (air-filled) tyre by John Boyd Dunlop in 1888”, so the tyre came later.', uz: 'FALSE — 6-xatboshi: avval 1880-yillarda safety bicycle paydo bo‘lgan, so‘ngra «final crucial innovation» sifatida 1888-yilda pnevmatik shina yaratilgan; ya’ni shina keyin ixtiro qilingan.' }
      ] },
    { type: 'mcq', p: 1,
      items: [
        { q: 'What is the main idea of the first paragraph?', opts: [
          'The bicycle was invented in 1800.',
          'The bicycle\'s development was a slow process involving many people.',
          'British listeners know more about technology than others.',
          'It is easy to identify the true inventor of the bicycle.'
        ], a: 'B', ev: 'represents a process of evolution, the product of incremental changes initiated by many individuals over time', en: 'B – The bicycle’s development was a slow process involving many people. Paragraph 1: the bicycle “represents a process of evolution, the product of incremental changes initiated by many individuals over time”.', uz: 'B — 1-xatboshi: velosiped «evolyutsiya jarayoni», ya’ni ko‘plab odamlar tomonidan vaqt o‘tishi bilan kiritilgan bosqichma-bosqich o‘zgarishlar mahsulidir.' },
        { q: 'Why did the front wheel of bicycles become so large in the 1870s?', opts: ['To make the bicycle look more impressive', 'To allow the rider to travel faster', 'To improve the steering mechanism', 'To make the frame lighter'], a: 'B', ev: 'The desire for speed was the driving factor', en: 'B – To allow the rider to travel faster. Paragraph 5: “The desire for speed was the driving factor”; “the bigger the wheel, the further the rider could travel with one rotation of the pedals”.', uz: 'B — 5-xatboshi: asosiy sabab «tezlikka intilish» edi: g‘ildirak qancha katta bo‘lsa, pedalning bir aylanishida shuncha uzoqqa borish mumkin edi.' },
        { q: 'What development finally made bicycles suitable for the general public?', opts: [
          'The invention of the chain',
          'The combination of the safety bicycle design and pneumatic tyres',
          'The use of solid rubber tyres',
          'The production of all-metal frames'
        ], a: 'B', ev: 'With these improvements, the safety bicycle became accessible and appealing to a much wider public', en: 'B – The combination of the safety bicycle design and pneumatic tyres. Paragraph 6: after the safety bicycle and Dunlop’s pneumatic tyre, “With these improvements, the safety bicycle became accessible and appealing to a much wider public”.', uz: 'B — 6-xatboshi: safety bicycle dizayni va pnevmatik shina birgalikda «With these improvements» velosipedni ancha keng jamoatchilik uchun qulay va jozibali qildi.' }
      ] }
  ]
};
