'use strict';
/* The Origins of Cinema — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-origins-of-cinema',
  title: 'The Origins of Cinema',
  subtitle: 'The 19th-century inventions which led to the birth of the movies',
  passageLabel: 'Passage 1',
  plan: 'max',
  cardTypes: ['Diagram Labelling', 'Table Completion', 'True False Not Given'],
  lettered: true,
  text: `
A Many consider that the history of motion pictures began in 1824, when the British doctor Peter Mark Roget described an optical effect he called persistence of vision — the illusion of movement created when a series of still pictures are set into motion. Over the next decades, this idea inspired a number of simple optical toys and mechanical inventions related to motion and vision. One of the most significant was created in 1834 by the British inventor William George Horner. Originally called a Daedalum, but better known by its later name of Zoetrope, Horner's device consisted of a hollow drum, rotated by means of a crank. Around the drum's inner surface was a strip of paper with a sequence of paintings, drawings, or illustrations on it. As the device turned, the viewer could observe the illusion of moving images through regularly spaced narrow slits.

B The development of still photography in the mid-19th century led to the creation of a number of variations on the Zoetrope. In 1861, the US inventor Coleman Sellers patented the Kinematoscope, a device containing a sequence of stereoscopic (3D) photos on glass plates, in a rotating box. 1870 saw the first public demonstrations of US inventor Henry Renno Heyl's Phasmatrope, one of the earliest devices to show apparently 'moving' photographs. On February 5th of that year, Heyl delighted audiences at the Academy of Music in Philadelphia with his photographs of dancers, shown in rapid succession so as to create the impression of motion.

C The next step in the history of motion pictures was the invention of the Praxinoscope. Devised in 1877 by Frenchman Charles Emile Reynaud, this refined version of the Zoetrope had mirrors at the centre of the drum. This was followed in 1879 by the British photographer Eadweard Muybridge's invention of the Zoopraxiscope. Also known as 'the wheel of life', this machine recreated the illusion of movement. Images appeared on a screen, having been projected from a series of photos printed on a disc that turned when the machine was operating.

D However, true motion pictures, rather than eye-fooling 'animations', could only occur after the development of a flexible film capable of recording split-second pictures. In 1882, French innovator and physiologist Etienne-Jules Marey, often regarded as the 'inventor of cinema', constructed a camera (or 'photographic gun') that could take 12 photographs per second. Marey's chronophotographs, as he called them, were revolutionary, and he was soon able to achieve a rate of 30 images per second. Further experimentation was conducted by French-born Louis Aimé Augustin Le Prince, who used long rolls of paper covered with photographic emulsion for a camera that he devised and patented. A few seconds of his 1888 motion picture film entitled Traffic Crossing Leeds Bridge still survive.

E In November 1890, William Dickson, the young British assistant of the famed US inventor Thomas Edison, devised a simple but ingenious motor-powered motion-picture camera known as the Kinetograph. This used 35mm-wide film made out of celluloid, a newly developed synthetic gelatin-coated material which was transparent, strong, and flexible. Officially launched in 1892, Dickson's camera featured an innovative system of sprockets (teeth on a moving wheel) that connected with sprocket holes in the celluloid, and advanced the film. The sprocket system would momentarily pause the film before the camera's shutter to create a photographic frame (a still or photographic image). Although its bulky motor was soon to be replaced with a lightweight hand-crank mechanism, the Kinetograph set the standard for the motion picture cameras that would be used for the next century.

F Dickson also designed an early version of a movie-picture projector called the Kinetoscope. Around that same time, he filmed his first experimental Kinetoscope trial film, Monkeyshines No. 1, the only surviving film from the cylinder Kinetoscope, and apparently the first motion picture ever produced on photographic film in the United States. It features the movement of laboratory assistant Sacco Albanese, filmed with a system using tiny images that rotate around the cylinder.

G Meanwhile in Lyons, France, brothers Louis and Auguste Lumière, often called 'the founding fathers of modern film', were inspired by Edison and Dickson's work. They created their own portable, hand-held device, known as the Cinematographe, patented in February 1895. This multi-purpose device, which combined camera, printer, and projecting capabilities, was more profitable than Edison and Dickson's model, because a number of spectators could watch the film on a large screen at the same time. On December 28, 1895, the Lumières presented the first commercial exhibition of a projected motion picture to a paying public in the world's first movie theatre in the Salon Indien, at the Grand Café on the Boulevard des Capucines in Paris. Cinema, a word derived from Cinematographe, had finally arrived.
`,
  groups: [
    { type: 'diagram', p: 1, title: 'The Zoetrope', limit: 1, instruction: 'Label the diagram below. Choose ONE WORD ONLY from the passage for each answer.', diagram: { img: '/assets/img/reading-part/zoetrope-diagram.svg', alt: 'Drawing of a zoetrope', iw: 900, ih: 600, pad: [0, 0, 0, 0], labels: [{ x: 2, y: 14, w: 23, t: 'hollow ____', line: [18, 24, 27, 44] }, { x: 2, y: 72, w: 23, t: 'the device is turned by a ____', line: [25, 80, 35, 84] }, { x: 72, y: 8, w: 26, t: 'series of pictures on a ____ strip', line: [72, 20, 57, 33] }, { x: 72, y: 58, w: 26, t: '____ through which ‘moving’ images were viewed', line: [72, 64, 59, 52] }] },
      items: [
        { q: 'hollow ____', a: 'drum', ev: 'Horner\'s device consisted of a hollow drum', en: 'drum. Paragraph A: “Horner\'s device consisted of a hollow drum”. The drum is the main part of the device.', uz: 'drum. A-xatbosh: Qurilma ichi bo‘sh barabandan (drum) iborat.' },
        { q: 'the device is turned by a ____', a: 'crank', ev: 'rotated by means of a crank', en: 'crank. Paragraph A: “rotated by means of a crank”. “Rotated” = turned.', uz: 'crank. A-xatbosh: U dasta (crank) yordamida aylantiriladi.' },
        { q: 'series of pictures on a ____ strip', a: 'paper', ev: 'Around the drum\'s inner surface was a strip of paper with a sequence of paintings, drawings, or illustrations on it', en: 'paper. Paragraph A: “Around the drum\'s inner surface was a strip of paper with a sequence of paintings, drawings, or illustrations on it”. “Sequence” = series.', uz: 'paper. A-xatbosh: Rasmlar qog‘oz (paper) tasmaga chizilgan.' },
        { q: '____ through which ‘moving’ images were viewed', a: 'slits', ev: 'the viewer could observe the illusion of moving images through regularly spaced narrow slits', en: 'slits. Paragraph A: “the viewer could observe the illusion of moving images through regularly spaced narrow slits”. “Observe” = view.', uz: 'slits. A-xatbosh: Tomoshabin tor tirqishlar (slits) orqali qaragan.' }
      ] },
    { type: 'table', p: 1, title: '19th-century inventions', limit: 1, headers: ['Year', 'Invention', 'Description'], rows: [['1861', 'Kinematoscope', 'displayed 3D images on {{}}'], ['1870', 'Phasmatrope', 'showed an audience images that seemed to {{}}'], ['1877', 'Praxinoscope', 'an improved version of the {{}}'], ['1879', 'Zoopraxiscope', 'projected pictures from a {{}}'], ['1890', 'Kinetograph', 'a motion-picture camera moving a film through its sprocket system']], instruction: 'Complete the table below. Choose ONE WORD ONLY from the passage for each answer.',
      items: [
        { a: 'glass', ev: 'a device containing a sequence of stereoscopic (3D) photos on glass plates', en: 'glass. Paragraph B: “a device containing a sequence of stereoscopic (3D) photos on glass plates”. The images were on glass.', uz: 'glass. B-xatbosh: 3D rasmlar shisha (glass) plastinkalarda bo‘lgan.' },
        { a: 'moving|move', ev: 'one of the earliest devices to show apparently \'moving\' photographs', en: 'moving. Paragraph B: “one of the earliest devices to show apparently \'moving\' photographs”. “Apparently” = seemed to.', uz: 'moving. B-xatbosh: Rasmlar go‘yo harakatlanayotgandek (moving) ko‘ringan.' },
        { a: 'Zoetrope', ev: 'this refined version of the Zoetrope had mirrors at the centre of the drum', en: 'Zoetrope. Paragraph C: “this refined version of the Zoetrope had mirrors at the centre of the drum”. “Refined” = improved.', uz: 'Zoetrope. C-xatbosh: Bu Zoetropening takomillashgan turi.' },
        { a: 'disc|disk', ev: 'having been projected from a series of photos printed on a disc', en: 'disc. Paragraph C: “having been projected from a series of photos printed on a disc”. The photos were on a disc.', uz: 'disc. C-xatbosh: Rasmlar diskdan (disc) ekranga tushirilgan.' }
      ] },
    { type: 'tfng', p: 1,
      items: [
        { q: 'The advantage of Etienne-Jules Marey\'s invention was the speed with which it could record images.', a: 'TRUE', ev: ['could take 12 photographs per second', 'he was soon able to achieve a rate of 30 images per second'], en: 'TRUE. Paragraph D: “could take 12 photographs per second” … “he was soon able to achieve a rate of 30 images per second”. The camera was very fast.', uz: 'TRUE. D-xatbosh: Uning ustunligi – tezligi: sekundiga 12, keyin 30 ta kadr.' },
        { q: 'William Dickson\'s system of powering a movie camera with a motor was used for a great many years.', a: 'FALSE', ev: 'its bulky motor was soon to be replaced with a lightweight hand-crank mechanism', en: 'FALSE. Paragraph E: “its bulky motor was soon to be replaced with a lightweight hand-crank mechanism”. “Soon” = not for many years.', uz: 'FALSE. E-xatbosh: Motor tez orada qo‘l dastasiga almashtirilgan.' },
        { q: 'Several movies made for the cylinder Kinetoscope are still in existence today.', a: 'FALSE', ev: 'the only surviving film from the cylinder Kinetoscope', en: 'FALSE. Paragraph F: “the only surviving film from the cylinder Kinetoscope”. Only one film exists.', uz: 'FALSE. F-xatbosh: Faqat bitta film saqlanib qolgan.' },
        { q: 'The Lumière brothers\' invention was used to make and show movies.', a: 'TRUE', ev: 'This multi-purpose device, which combined camera, printer, and projecting capabilities', en: 'TRUE. Paragraph G: “This multi-purpose device, which combined camera, printer, and projecting capabilities”. Camera = make; projecting = show.', uz: 'TRUE. G-xatbosh: Qurilma ham suratga olgan, ham ko‘rsatgan.' },
        { q: 'None of the audience at the Salon Indien in December 1895 had ever seen a motion picture before.', a: 'NOT GIVEN', ev: 'the first commercial exhibition of a projected motion picture to a paying public', en: 'NOT GIVEN. Paragraph G: “the first commercial exhibition of a projected motion picture to a paying public”. What the audience had seen before is not said.', uz: 'NOT GIVEN. G-xatbosh: Tomoshabinlar ilgari film ko‘rgan-ko‘rmagani aytilmagan.' }
      ] }
  ],
  vocab: `
persistence (n) | the state of continuing to exist | saqlanib turish
illusion (n) | something that seems real but is not | ko‘z aldanishi
hollow (adj) | empty inside | ichi bo‘sh
crank (n) | a handle that you turn to work a machine | aylantirish dastasi
slit {slits} (n) | a long narrow opening | tirqish
patent {patented} (v) | to get the legal right to an invention | patentlamoq
succession (n) | a number of things following each other | ketma-ketlik
refined (adj) | improved by small changes | takomillashtirilgan
project {projected} (v) | to throw a picture on a screen | ekranga tushirmoq
ingenious (adj) | very clever | ustalik bilan o‘ylangan
transparent (adj) | that you can see through | shaffof
bulky (adj) | large and difficult to carry | katta, qo‘pol
portable (adj) | easy to carry | ko‘chma
`
};
