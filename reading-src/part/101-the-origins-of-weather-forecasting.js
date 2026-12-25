'use strict';
/* The Origins of Weather Forecasting — Reading Passage 1, 13 questions. Format: reading-src/part/index.js ("text" files) */
module.exports = {
  key: 'the-origins-of-weather-forecasting',
  title: 'The Origins of Weather Forecasting',
  passageLabel: 'Passage 1',
  plan: 'ultra',
  cardTypes: ['True False Not Given', 'Notes Completion'],
  subtitle: 'How one man persuaded the world that the weather could be predicted',
  text: `
The world’s first public weather forecast appeared in The Times newspaper over 150 years ago: the beginning of a service that gives everyone something to comment on. The pioneering forecast on August 1, 1861, was introduced with a deceptively simple heading: ‘General weather probable during next two days.’ But those few words started an ongoing controversy that still continues today – after all, everyone remembers the forecasts that go wrong, but rarely the ones that are right.

The first forecast was the idea of Admiral Robert FitzRoy, head of the newly founded Meteorological Department, and one of Britain’s greatest but least-known heroes. It was a brave undertaking, because in those days predicting the weather had gained a reputation similar to astrology or fortune-telling. The few people who attempted it had become a national joke when their forecasts inevitably went wrong. FitzRoy was different, though. His background was faultless, most famously his captaining of the ship HMS Beagle on Charles Darwin’s voyage around the world, which eventually led to the publication of Darwin’s well-known book On the Origin of Species.

When FitzRoy retired from active service as an admiral in Britain’s navy, he was looking for a new direction. He subsequently secured a job as chief statistician at the Meteorological Department, part of the Board of Trade. Parliament had voted to set up and fund the Meteorological Department on June 30, 1854, to chart the safest sailing routes across the Atlantic Ocean. However, the British Government was not impressed with the idea of collecting weather reports and establishing a weather forecast, and the suggestion by one Member of Parliament for this was met with laughter from the other MPs.

FitzRoy was given a staff of three clerks in a small office in London, but he soon grew bored with the tedium of transcribing thousands of ships’ reports. Instead, he focused on a much more pressing issue – the huge loss of life at sea from storms. This problem came to a head in 1859, when gale-force winds sank the ship named Royal Charter, with the loss of 430 lives, within sight of the shore. Even in those days when ships regularly sank in storms, the loss of the Royal Charter was considered a national tragedy. FitzRoy stirred up feelings even further when he wrote a letter to The Times newspaper explaining that the storm had been entirely predictable. That same year, a total of 1,645 lives were lost off the British coast, and FitzRoy wrote repeatedly to The Times pushing for a storm-warning service for shipping.

This was just the right moment for a national forecasting service. Knowledge of the weather was improving. Barometer readings gave warning of approaching storms, and the invention of the electric telegraph and Morse code in 1844 gave instant communication for the first time.

So in February 1861, FitzRoy pressed ahead with a storm-warning service. Previously, weather reports had been unreliable, but FitzRoy’s innovation was to issue ships with standardised instruments which allowed for accurate weather reports. At exactly the same time each day the information was sent to him by telegraph, and he was able to draw up more detailed weather maps. The approach of an incoming storm could be recognised, and from London, FitzRoy could telegraph warnings to ports on the coast, where an ingenious system of flags was hoisted up high for passing ships to read. This represented the biggest advance in shipping safety after the introduction of the lifeboat, and in subsequent years the number of lives lost around Britain fell by about a third. FitzRoy became a hero to the fishing and maritime fleets.

Encouraged by his storm-warning success, FitzRoy then started a public weather forecasting service. As he had a close connection with The Times, this newspaper introduced his daily forecast in August 1861. It attracted huge attention, including from Queen Victoria, who regularly sent messengers to FitzRoy’s office to get a forecast for the sea crossing over the Solent to an island which she liked to visit off the south coast of England. He was also popular with ordinary fishermen, who were happy not to be out at sea in bad weather. The owners of fishing vessels, however, were not supportive of FitzRoy’s forecasts, which often caused delays for them when bad weather was forecast.

Nevertheless, weather forecasting at that time was very difficult, and one mistake could result in much bad publicity. It wasn’t long before some forecasts turned out wrong, and the letters pages of The Times were full of heated correspondence. It is indisputable that FitzRoy was way ahead of his time, but it is only in recent years that he has been recognised as a towering figure in meteorology, with the honour of an area of sea being given his name in the shipping forecast (a radio broadcast of weather reports for the seas around Britain). His extraordinary determination to get forecasting established cost him dearly though, and he died prematurely. But his legacy lives on, because late in his life he published a book about weather forecasting which was recognised by other scientists to be well ahead of its time.
`,
  groups: [
    { type: 'tfng', p: 1,
      items: [
        { q: 'In Robert FitzRoy’s time, weather forecasting was a respected skill.', a: 'FALSE', ev: 'predicting the weather had gained a reputation similar to astrology or fortune-telling', en: 'FALSE. Paragraph 2: forecasting “had gained a reputation similar to astrology or fortune-telling”, and forecasters “had become a national joke” — it was not respected.', uz: 'FALSE. 2-xatbosh: ob-havo bashorati «astrologiya yoki fol ochishga o‘xshash obro‘ga ega bo‘lgan», bashoratchilar esa kulgi ob’ektiga aylangan — hurmatli kasb emas edi.' },
        { q: 'When FitzRoy retired from the navy, he had already had a successful career at sea.', a: 'TRUE', ev: 'His background was faultless, most famously his captaining of the ship HMS Beagle', en: 'TRUE. Paragraph 2: “His background was faultless, most famously his captaining of the ship HMS Beagle”.', uz: 'TRUE. 2-xatbosh: «Uning tajribasi benuqson edi» — HMS Beagle kemasida Darvin sayohatida kapitan bo‘lgan.' },
        { q: 'FitzRoy faced competition from other applicants for the chief statistician’s job.', a: 'NOT GIVEN', ev: 'He subsequently secured a job as chief statistician at the Meteorological Department', en: 'NOT GIVEN. Paragraph 3 only says he “secured a job as chief statistician”; nothing is said about other applicants.', uz: 'NOT GIVEN. 3-xatboshida faqat u «bosh statistik lavozimini olgani» aytiladi; boshqa nomzodlar haqida hech narsa yo‘q.' },
        { q: 'The British Parliament supported the idea of regular weather forecasts in 1854.', a: 'FALSE', ev: 'the British Government was not impressed with the idea of collecting weather reports and establishing a weather forecast', en: 'FALSE. Paragraph 3: “the British Government was not impressed with the idea of collecting weather reports” and the suggestion “was met with laughter from the other MPs”.', uz: 'FALSE. 3-xatbosh: hukumatga bu g‘oya yoqmagan, taklif esa «boshqa deputatlarning kulgisiga sabab bo‘lgan».' },
        { q: 'Progress in technology made it a good time for publicly available weather forecasting to begin.', a: 'TRUE', ev: [
          'This was just the right moment for a national forecasting service.',
          'the invention of the electric telegraph and Morse code in 1844 gave instant communication for the first time'
        ], en: 'TRUE. Paragraph 5: “This was just the right moment” — barometers and “the invention of the electric telegraph and Morse code in 1844 gave instant communication”.', uz: 'TRUE. 5-xatbosh: «Bu aynan mos payt edi» — barometr va 1844-yilda ixtiro qilingan telegraf bir zumda aloqa imkonini bergan.' }
      ] },
    { type: 'notes', p: 1, limit: 1, lines: [
        '## February 1861: Storm warning service',
        '- FitzRoy received weather reports produced by ships using reliable {{}}.',
        '- simultaneous weather reports were taken daily',
        '- storm warnings were telegraphed to {{}} along the shore',
        '- signals for ships were displayed using raised {{}}',
        '- the storm warning service was the greatest development in sea safety since the {{}} was introduced',
        '## August 1861: Public weather forecasting service',
        '- very popular in The Times newspaper',
        '- frequently used by the English Queen for safe trips to a favourite {{}}',
        '- FitzRoy’s forecasts were popular with fishermen but not with boat {{}}',
        '- in modern times FitzRoy’s {{}} is used for a marine area',
        '- FitzRoy produced a {{}} which was respected by the scientific community'
      ],
      items: [
        { a: 'instruments', ev: 'FitzRoy’s innovation was to issue ships with standardised instruments which allowed for accurate weather reports', en: 'instruments. Paragraph 6: “FitzRoy’s innovation was to issue ships with standardised instruments which allowed for accurate weather reports”.', uz: 'instruments. 6-xatbosh: FitzRoy kemalarga «aniq hisobot beradigan standart asboblar» tarqatgan.' },
        { a: 'ports', ev: 'FitzRoy could telegraph warnings to ports on the coast', en: 'ports. Paragraph 6: “FitzRoy could telegraph warnings to ports on the coast”.', uz: 'ports. 6-xatbosh: «ogohlantirishlar sohildagi portlarga telegraf orqali yuborilgan».' },
        { a: 'flags', ev: 'an ingenious system of flags was hoisted up high for passing ships to read', en: 'flags. Paragraph 6: “an ingenious system of flags was hoisted up high for passing ships to read”.', uz: 'flags. 6-xatbosh: «o‘tayotgan kemalar ko‘rishi uchun bayroqlar baland ko‘tarilgan».' },
        { a: 'lifeboat|lifeboats', ev: 'This represented the biggest advance in shipping safety after the introduction of the lifeboat', en: 'lifeboat. Paragraph 6: “the biggest advance in shipping safety after the introduction of the lifeboat”.', uz: 'lifeboat. 6-xatbosh: «qutqaruv qayig‘i joriy etilganidan keyingi eng katta yutuq».' },
        { a: 'island', ev: 'to an island which she liked to visit off the south coast of England', en: 'island. Paragraph 7: Queen Victoria wanted a forecast for the crossing “to an island which she liked to visit”.', uz: 'island. 7-xatbosh: Qirolicha Viktoriya «u borishni yaxshi ko‘rgan orolga» suzish uchun bashorat so‘ratgan.' },
        { a: 'owners', ev: 'The owners of fishing vessels, however, were not supportive of FitzRoy’s forecasts', en: 'owners. Paragraph 7: “The owners of fishing vessels, however, were not supportive of FitzRoy’s forecasts”.', uz: 'owners. 7-xatbosh: «Baliqchi kemalari egalari esa FitzRoy bashoratlarini qo‘llab-quvvatlamagan».' },
        { a: 'name', ev: 'with the honour of an area of sea being given his name in the shipping forecast', en: 'name. Paragraph 8: “with the honour of an area of sea being given his name in the shipping forecast”.', uz: 'name. 8-xatbosh: «dengizning bir hududiga uning nomi berilgan».' },
        { a: 'book', ev: 'late in his life he published a book about weather forecasting which was recognised by other scientists to be well ahead of its time', en: 'book. Paragraph 8: “he published a book about weather forecasting which was recognised by other scientists”.', uz: 'book. 8-xatbosh: u «boshqa olimlar tan olgan ob-havo bashorati haqidagi kitob» chiqargan.' }
      ] }
  ]
};
