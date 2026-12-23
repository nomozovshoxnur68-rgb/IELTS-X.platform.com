/* Renewable energy — Reading Passage 2, Questions 14–26 (from the IELTS Reading 2024 recent-exams PDF). Format: reading-src/part/index.js */
module.exports = {
  key: 'renewable-energy-australia',
  title: 'Renewable energy',
  passageLabel: 'Passage 2',
  cardTypes: ['True False Not Given', 'Matching Features'],
  images: ['/assets/img/reading-part/renewable-energy.jpg'],
  passage: `
An insight into the progress in renewable energy research

Renewable energy, also known as alternative energy, can be gained from such non-fossil sources as wind, sun and waves. The overwhelming majority of the world's energy supply is still derived from fossil fuels now, say coal and natural gas, which are scarce resources. But according to a new report from the International Renewable Energy Agency (IRENA), the costs of generating electricity from onshore wind have fallen by around 25% since 2010, while the costs of solar photovoltaic electricity have fallen by 70%. The report also indicates that all forms of alternative energy should be competitive in price with fossil fuels by 2020.

In Australia, some modern technologies are aiming to be the first to push coal from its position as the country's main source of electricity. Currently, the front-runner in renewable energy is wind technology, which started to expand in the early 21st century. Peter Bergin, from Australian Hydro, one of Australia's leading wind energy companies, points out there have been no remarkable changes in windmill design for many years. Still, the cumulative effects of numerous small improvements have made a difference to the costs. 'We're reaping the benefits of 30 years of research in Europe, without having to make the same mistakes that they did,' says Mr. Bergin.

Electricity generated from coal is at around 4 cents per kilowatt-hour, but the environmental costs are not incorporated in the price. 'Australia has the second cheapest electricity in the world, which makes it difficult for alternative energy to compete,' says Richard Hunter of the Australian Eco-generation Association (AEA). Nevertheless, the production costs of a kilowatt-hour of wind power have dramatically decreased during the last 20 years, according to the AEA's report. Australian Hydro possesses dozens of wind monitoring stations across Australia as part of its aim to become Australia's pre-eminent renewable energy company. Despite all these developments, wind power remains one of the few alternative energy sources where Australia is nowhere near the global cutting edge, mostly just replicating European designs.

In spite of the leading role of wind in Australia, other technologies capable of providing more reliable power have more potential in the future. In several cases, Australia is at the forefront of global research in the area. One such development uses hot, dry rocks. In the deep layers beneath South Australia, radiation from elements contained in the granite heats the rocks, and the temperatures in some locations are raised by layers of insulating sediment to 250 degrees centigrade. An Australian firm, Geo Energy, is proposing to pump water 3.5 kilometres into the earth, where it will travel through tiny fissures in the granite, heating up as it goes, until it escapes as steam through another drilled hole.

No greenhouse gas is emitted, but the system needs some additional features if it is not going to have any detrimental effects on the environment. Dr. Prue Chopra, a geophysicist at the Australian National University and one of the founders of Geo Energy, notes that the steam will bring radon gas with it, so it must be passed through a heat exchanger and then sent back underground for another cycle. Hot, dry rocks are not technically a renewable source of energy. However, the abundance of this resource in Australia could satisfy the entire country's needs for thousands of years at the current rate of consumption.

Two other proposals for very different ways to exploit sun and wave energy have also been put forward recently. Progress continues with Australian company Enviro Power's plan for Australia's first solar chimney near Mildura in Victoria. This scheme makes it possible for a tall tower to draw hot air from a greenhouse built to cover the surrounding 5 km². As the air rises, it will drive a turbine to produce electricity. Three very old technologies are applied to the tower – the chimney, the turbine and the greenhouse – to produce something quite new. The very reliance on proven engineering principles has led Enviro Power's CEO, Richard Davies, to state: 'There is no doubt this technology will work, none at all.'

This year, Enviro Power has recognised that the sunlight collection in the Mildura district requires a substantially larger collecting area than was previously thought. However, spokesperson Kay Firth says that a new site closer to Mildura will enable Enviro Power to balance the increased costs with extra revenue. 'In addition to saving the transmission costs, the new site will mean increased revenue from tourism and the use of power for telecommunications. We'll also be able to use the outer 500 m² for agribusiness, since the wind speed closer to the tower will be too high for farming.'

Another Australian company, WaveTech, is achieving success by harvesting energy in waves, which has opened up a new prospect for alternative energy production. WaveTech's invention uses a curved surface to push waves into a chamber, where the flowing water column pushes air back and forth through a turbine. WaveTech was created when Dr. Tim Devine offered the idea to the world leader in wave generator manufacturing, who surprisingly rejected it. Dr. Devine responded by establishing WaveTech and making a series of other innovations to generator design. WaveTech claims that, at appropriate sites, the costs of electricity produced with their technology should be below 4 cents per kilowatt-hour.

The diversity of forms of greenhouse-friendly energy under development in Australia is noteworthy. However, support on a national level is disappointing. According to Richard Hunter of the AEA, 'Australia has huge potential for wind, sun and wave technology. We should really be on the front rank, but the reality is we are a long way behind.'
`,
  groups: [
    { type: 'tfng',
      group: 'Do the following statements agree with the information given in Reading Passage 2? In boxes 14–20 on your answer sheet, write',
      items: [
        { q: 'Variations in windmill design have had a big impact on the environment.', a: 'NOT GIVEN',
          en: 'There have been "no remarkable changes in windmill design for many years", and small improvements lowered costs; any effect of design on the environment is not mentioned.' },
        { q: 'In Australia, alternative energy is less expensive than conventional energy.', a: 'FALSE',
          ev: 'Australia has the second cheapest electricity in the world, which makes it difficult for alternative energy to compete',
          en: 'Coal electricity is cheap: "Australia has the second cheapest electricity in the world, which makes it difficult for alternative energy to compete".' },
        { q: 'Geo Energy needs to adapt its system to make it less harmful to the environment.', a: 'TRUE',
          ev: 'the system needs some additional features if it is not going to have any detrimental effects on the environment',
          en: '"The system needs some additional features if it is not going to have any detrimental effects on the environment" – e.g. dealing with radon gas.' },
        { q: 'Hot, dry rocks could provide enough power for the whole of Australia.', a: 'TRUE',
          ev: "the abundance of this resource in Australia could satisfy the entire country's needs for thousands of years",
          en: 'The resource "could satisfy the entire country\'s needs for thousands of years at the current rate of consumption".' },
        { q: 'Enviro Power\'s new facility will keep tourists away.', a: 'FALSE',
          ev: 'the new site will mean increased revenue from tourism',
          en: 'The opposite: "the new site will mean increased revenue from tourism".' },
        { q: 'WaveTech was established when its founder was turned down by another company.', a: 'TRUE',
          ev: 'offered the idea to the world leader in wave generator manufacturing, who surprisingly rejected it',
          en: 'Dr Devine offered the idea to the world leader in wave generators, "who surprisingly rejected it. Dr. Devine responded by establishing WaveTech".' },
        { q: 'According to the AEA, Australia is leading the world in developing renewable energy.', a: 'FALSE',
          ev: 'We should really be on the front rank, but the reality is we are a long way behind',
          en: 'Richard Hunter of the AEA says: "We should really be on the front rank, but the reality is we are a long way behind."' }
      ] },
    { type: 'matching', title: 'List of Companies',
      group: 'Look at the following statements (Questions 21–26) and the list of companies below. Match each statement with the correct company, A, B, C or D. Write the correct letter, A, B, C or D, in boxes 21–26 on your answer sheet. NB You may use any letter more than once.',
      options: ['A. Australian Hydro', 'B. Geo Energy', 'C. Enviro Power', 'D. WaveTech'],
      items: [
        { q: 'During the process, harmful substances are prevented from escaping.', a: 'B',
          ev: 'the steam will bring radon gas with it, so it must be passed through a heat exchanger and then sent back underground',
          en: 'Geo Energy: the radon gas in the steam is "passed through a heat exchanger and then sent back underground".' },
        { q: 'Water is used to force air through a special device.', a: 'D',
          ev: 'the flowing water column pushes air back and forth through a turbine',
          en: 'WaveTech: "the flowing water column pushes air back and forth through a turbine".' },
        { q: 'Techniques used by other countries are being copied.', a: 'A',
          ev: 'mostly just replicating European designs',
          en: 'Australian Hydro (wind power): "We\'re reaping the benefits of 30 years of research in Europe" and Australia is "mostly just replicating European designs".' },
        { q: 'The system can provide services other than energy production.', a: 'C',
          ev: 'increased revenue from tourism and the use of power for telecommunications',
          en: 'Enviro Power\'s site will bring "revenue from tourism", telecommunications and land for "agribusiness".' },
        { q: 'It is planning to force water deep under the ground.', a: 'B',
          ev: 'Geo Energy, is proposing to pump water 3.5 kilometres into the earth',
          en: '"Geo Energy is proposing to pump water 3.5 kilometres into the earth".' },
        { q: 'The original estimate for part of the project needs to be revised.', a: 'C',
          ev: 'requires a substantially larger collecting area than was previously thought',
          en: 'Enviro Power "has recognised that the sunlight collection ... requires a substantially larger collecting area than was previously thought".' }
      ] }
  ]
};
