'use strict';
/* The Hollywood Film Industry — Reading Passage 2, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-hollywood-film-industry',
  title: 'The Hollywood Film Industry',
  passageLabel: 'Passage 2',
  plan: 'ultra',
  cardTypes: ['Matching Headings', 'True False Not Given', 'Summary Completion'],
  subtitle: 'Sound, vertical integration and the rise and fall of Hollywood\'s Golden Age',
  lettered: true,
  text: `
A This chapter examines the 'Golden Age' of the Hollywood film studio system and explores how a particular kind of filmmaking developed during this period in US film history. It also focuses on the two key elements which influenced the emergence of the classic Hollywood studio system: the advent of sound and the business ideal of vertical integration. In addition to its historical interest, inspecting the growth of the studio system may offer clues regarding the kinds of struggles that accompany the growth of any new medium. It might, in fact, be intriguing to examine which changes occurred during the growth of the Hollywood studio, and compare those changes to contemporary struggles in which production companies are trying to define and control emerging industries, such as online film and interactive television.

B The shift of the industry away from 'silent' films began during the late 1920s. Warner Bros.' 1927 film The Jazz Singer was the first to feature synchronized speech, and with it came a period of turmoil for the industry. Studios now had proof that 'talkie' films would make them money, but the financial investment this kind of filmmaking would require, from new camera equipment to new projection facilities, made the studios hesitant to invest at first. In the end, the power of cinematic sound to both move audiences and enhance the story persuaded studios that talkies were worth investing in. Overall, the use of sound in film was well-received by audiences, but there were still many technical factors to consider. Although full integration of sound into movies was complete by 1930, it would take somewhat longer for them to regain their stylistic elegance and dexterity. The camera now had to be encased in a big, clumsy, unmoveable soundproof box. In addition, actors struggled, having to direct their speech to awkwardly-hidden microphones in huge plants, telephones or even costumes.

C Vertical integration is the other key component in the rise of the Hollywood studio system. The major studios realized they could increase their profits by handling each stage of a film's life: production (making the film), distribution (getting the film out to people) and exhibition (owning the theaters in major cities where films were shown first). Five studios, 'The Big Five', worked to achieve vertical integration through the late 1940s, owning vast real estate on which to construct elaborate sets. In addition, these studios set the exact terms of films' release dates and patterns. Warner Bros., Paramount, 20th Century Fox, MGM and RKO formed this exclusive club. 'The Little Three' studios – Universal, Columbia and United Artists – also made pictures, but each lacked one of the crucial elements of vertical integration. Together these eight companies operated as a mature oligopoly, essentially running the entire market.

D During the Golden Age, the studios were remarkably consistent and stable enterprises, due in large part to long-term management heads – the infamous movie moguls who ruled their kingdoms with iron fists. At MGM, Warner Bros. and Columbia, the same men ran their studios for decades. The rise of the studio system also hinges on the treatment of stars, who were constructed and exploited to suit a studio's image and schedule. Actors were bound up in seven-year contracts to a single studio, and the studio boss generally held all the options. Stars could be loaned out to other production companies at any time. Studio bosses could also force bad roles on actors, and manipulate every single detail of stars' images with their mammoth in-house publicity departments. Some have compared the Hollywood studio system to a factory, and it is useful to remember that studios were out to make money first and art second.

E On the other hand, studios also had to cultivate flexibility, in addition to consistent factory output. Studio heads realized that they couldn't make virtually the same film over and over again with the same cast of stars and still expect to keep turning a profit. They also had to create product differentiation. Examining how each production company tried to differentiate itself has led to loose characterizations of individual studios' styles. MGM tended to put out a lot of all-star productions while Paramount excelled in comedy and Warner Bros. developed a reputation for gritty social realism. 20th Century Fox forged the musical and a great deal of prestige biographies, while Universal specialized in classic horror movies.

F In 1948, struggling independent movie producers and exhibitors finally triumphed in their battle against the big studios' monopolistic behavior. In the United States versus Paramount federal decree of that year, the studios were ordered to give up their theaters in what is commonly referred to as divestiture – opening the market to smaller producers. This, coupled with the advent of television in the 1950s, seriously compromised the studio system's influence and profits. Hence, 1930 and 1948 are generally considered bookends to Hollywood's Golden Age.
`,
  groups: [
    { type: 'headings', p: 2, headings: [
        'The power within each studio',
        'The movie industry adapts to innovation',
        'Contrasts between cinema and other media of the time',
        'The value of studying Hollywood\'s Golden Age',
        'Distinguishing themselves from the rest of the market',
        'A double attack on film studios\' power',
        'Gaining control of the industry',
        'The top movies of Hollywood\'s Golden Age'
      ],
      items: [
        { para: 'A', a: 'iv', ev: 'may offer clues regarding the kinds of struggles that accompany the growth of any new medium', en: 'iv — Paragraph A explains why the Golden Age is worth studying: it \'may offer clues regarding the kinds of struggles that accompany the growth of any new medium\' and can be compared to today\'s online film industries.', uz: 'iv — A paragrafi Oltin Davrni o\'rganish nima uchun qimmatli ekanini tushuntiradi: u \'har qanday yangi vositaning o\'sishi bilan kelgan kurashlar haqida ma\'lumot berishi mumkin\' va bugungi onlayn kino sanoati bilan solishtirish mumkin.' },
        { para: 'B', a: 'ii', ev: 'the power of cinematic sound to both move audiences and enhance the story', en: 'ii — Paragraph B is about the arrival of sound: studios were hesitant, then invested, then had to solve technical problems. That is the industry adapting to an innovation.', uz: 'ii — B paragrafi ovozning kelishi haqida: studiyalar ikkilangan, keyin sarmoya kiritgan, keyin texnik muammolarni hal qilgan. Bu sanoatning yangilikka moslashuvi.' },
        { para: 'C', a: 'vii', ev: 'Together these eight companies operated as a mature', en: 'vii — Paragraph C is about vertical integration: the Big Five handled production, distribution and exhibition and \'operated as a mature oligopoly, essentially running the entire market\'.', uz: 'vii — C paragrafi vertikal integratsiya haqida: \'Katta beshlik\' ishlab chiqarish, tarqatish va namoyishni nazorat qilgan va \'yetuk oligopoliya sifatida butun bozorni boshqargan\'.' },
        { para: 'D', a: 'i', ev: 'movie moguls who ruled their kingdoms with iron fists', en: 'i — Paragraph D is about who held power inside each studio: the movie moguls who \'ruled their kingdoms with iron fists\' and controlled actors\' contracts and images.', uz: 'i — D paragrafi har bir studiya ichida kim hokimiyatga ega bo\'lgani haqida: \'o\'z qirolliklarini temir mushtlar bilan boshqargan\' kino mogullari aktyorlarning shartnomalari va obrazlarini nazorat qilgan.' },
        { para: 'E', a: 'v', ev: 'They also had to create product', en: 'v — Paragraph E is about product differentiation: MGM\'s all-star films, Paramount\'s comedy, Warner Bros.\' social realism, Universal\'s horror. Each studio distinguished itself from the rest.', uz: 'v — E paragrafi mahsulotni farqlash haqida: MGM yulduzli filmlar, Paramount komediya, Warner Bros. ijtimoiy realizm, Universal qo\'rqinchli filmlar. Har bir studiya o\'zini boshqalardan ajratgan.' },
        { para: 'F', a: 'vi', ev: 'coupled with the advent of television in the 1950s', en: 'vi — Paragraph F names TWO blows to studio power: the 1948 Paramount decree forcing divestiture, and the arrival of television in the 1950s. Two attacks = a double attack.', uz: 'vi — F paragrafida studiya hokimiyatiga IKKI zarba nomlanadi: 1948 yilgi Paramount qarori (divestiture) va 1950-yillarda televideniyening kelishi. Ikki zarba = qo\'sh hujum.' }
      ] },
    { type: 'tfng', p: 2,
      items: [
        { q: 'After The Jazz Singer came out, other studios immediately began making movies with synchronized sound.', a: 'FALSE', ev: 'made the studios', en: 'FALSE — Paragraph B says the cost \'made the studios hesitant to invest at first\'. Hesitant is the opposite of \'immediately began making\' sound films.', uz: 'FALSE — B paragrafida xarajat \'dastlab studiyalarni sarmoya kiritishda ikkilanishga majbur qilgani\' aytiladi. Ikkilanish \'darhol boshlagan\' degan gapga zid.' },
        { q: 'There were some drawbacks to recording movie actors\' voices in the early 1930s.', a: 'TRUE', ev: 'in a big,', en: 'TRUE — Paragraph B: the camera had to be \'encased in a big, clumsy, unmoveable soundproof box\' and actors had to speak into \'awkwardly-hidden microphones\'. Those are drawbacks.', uz: 'TRUE — B paragrafi: kamera \'katta, noqulay, qimirlamaydigan tovush o\'tkazmaydigan qutiga solingan\' va aktyorlar \'noqulay yashirilgan mikrofonlarga\' gapirishi kerak edi. Bular kamchiliklar.' },
        { q: 'There was intense competition between actors for contracts with the leading studios.', a: 'NOT GIVEN', ev: 'Actors were bound up in seven-year contracts to a single studio', en: 'NOT GIVEN — Paragraph D describes seven-year contracts and how the studio boss \'held all the options\', but it never says actors competed with each other for those contracts.', uz: 'NOT GIVEN — D paragrafida yetti yillik shartnomalar va studiya boshlig\'i \'barcha huquqlarni ushlab turgani\' tasvirlanadi, lekin aktyorlar bu shartnomalar uchun bir-biri bilan raqobatlashgani aytilmagan.' },
        { q: 'Studios had total control over how their actors were perceived by the public.', a: 'TRUE', ev: 'every single detail of stars\' images', en: 'TRUE — Paragraph D: studio bosses could \'manipulate every single detail of stars\' images with their mammoth in-house publicity departments\'. Every single detail = total control.', uz: 'TRUE — D paragrafi: studiya boshliqlari \'ulkan ichki reklama bo\'limlari yordamida yulduzlar obrazining har bir tafsilotini boshqarishi\' mumkin edi. Har bir tafsilot = to\'liq nazorat.' }
      ] },
    { type: 'summary', p: 2, title: 'THE HOLLYWOOD STUDIOS', limit: 2, prose: 'Throughout its Golden Age, the Hollywood movie industry was controlled by a handful of studios. Using a system known as {{}}, the biggest studios not only made movies, but handled their distribution and then finally showed them in their own theatres. These studios were often run by autocratic bosses – men known as {{}}, who often remained at the head of organisations for decades. However, the domination of the industry by the leading studios came to an end in 1948, when they were forced to open the market to smaller producers – a process known as {{}}.',
      items: [
        { a: 'vertical integration', ev: 'they could increase their profits by handling each stage of a film\'s life', en: 'VERTICAL INTEGRATION — Paragraph C: \'The major studios realized they could increase their profits by handling each stage of a film\'s life: production... distribution... and exhibition.\' That system is vertical integration.', uz: 'VERTICAL INTEGRATION — C paragrafi: \'Yirik studiyalar filmning har bir bosqichini — ishlab chiqarish, tarqatish va namoyishni — nazorat qilib foydani oshirish mumkinligini angladi.\' Bu tizim vertikal integratsiya deyiladi.' },
        { a: 'movie moguls|moguls', ev: 'long-term management heads', en: 'MOVIE MOGULS — Paragraph D: \'long-term management heads – the infamous movie moguls who ruled their kingdoms with iron fists.\' Autocratic bosses = movie moguls.', uz: 'MOVIE MOGULS — D paragrafi: \'uzoq muddatli rahbarlar — o\'z qirolliklarini temir mushtlar bilan boshqargan mashhur kino mogullari.\' Avtokrat boshliqlar = movie moguls.' },
        { a: 'divestiture', ev: 'the studios were ordered to give up their theaters', en: 'DIVESTITURE — Paragraph F: \'the studios were ordered to give up their theaters in what is commonly referred to as divestiture – opening the market to smaller producers.\'', uz: 'DIVESTITURE — F paragrafi: \'studiyalarga teatrlaridan voz kechish buyurildi — bu odatda divestiture deb ataladi va bozorni kichik ishlab chiqaruvchilarga ochdi.\'' }
      ] }
  ],
  vocab: `
emergence | The process of coming into existence or becoming known | paydo bo'lish, yuzaga kelish
advent | The arrival of an important invention or event | kelib chiqishi, paydo bo'lishi
inspect | To look at something carefully in order to learn about it | tekshirmoq, ko'rib chiqmoq
intriguing | Very interesting because of being unusual | qiziqarli, e'tiborni tortadigan
emerging | Starting to exist or become known | yangi paydo bo'layotgan
turmoil | A state of great confusion or disorder | notinchlik, tartibsizlik
hesitant | Slow to act or speak because of uncertainty | ikkilanuvchi
persuade | To make someone agree to do or believe something | ishontirmoq, ko'ndirmoq
dexterity | Skill and ease in movement or handling | chaqqonlik, mahorat
encase | To completely cover or enclose something | o'rab olmoq, quti ichiga solmoq
clumsy | Awkward and difficult to move or use | noqulay, bejo
awkwardly | In a difficult or uncomfortable way | noqulay tarzda
real estate | Land and the buildings on it | ko'chmas mulk
elaborate | Detailed and complicated in design | murakkab, puxta ishlangan
crucial | Extremely important; decisive | hal qiluvchi, muhim
oligopoly | A market controlled by a small number of companies | oligopoliya
infamous | Well known for a bad quality or deed | yomon nom chiqargan
hinge on | To depend entirely on something | bog'liq bo'lmoq
exploit | To use someone unfairly for one's own advantage | foydalanib olmoq, ishlatmoq
manipulate | To control or influence something cleverly, often unfairly | boshqarmoq, o'z holicha o'zgartirmoq
mammoth | Extremely large | juda katta, ulkan
cultivate | To develop a quality or skill deliberately | rivojlantirmoq, shakllantirmoq
differentiation | The act of making something different from others | farqlanish, ajralib turish
characterization | A description of the typical qualities of something | tavsiflash, ta'riflash
gritty | Showing unpleasant things about life in a realistic way | qattiq, haqqoniy (og'ir hayotni ko'rsatuvchi)
forge | To create something successful with effort | yaratmoq, shakllantirmoq
prestige | Respected and admired as very important or of high quality | nufuzli, obro'li
monopolistic | Trying to control all of a market or industry | monopolistik
decree | An official order given by a court or ruler | farmon, qaror
compromise | To weaken or damage something | zaiflashtirmoq, putur yetkazmoq
bookends | Two things that mark the beginning and end of a period | boshi va oxiri
`
};
