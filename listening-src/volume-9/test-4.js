/* Volume 9 Full Listening, Test 4. Format: listening-src/full.js */
module.exports = {
  no: 4,
  groups: [
    { p: 1, type: 'notes', title: 'Weekend Course Booking Form', limit: '1n', instr: 'Complete the form below.',
      text: `- Booking for: a guitar workshop
- Start date: ____
- Course code: ____
- Previous course attended: Editing ____
- Name: Nick ____
- Address: 27 Hawthorn ____, Bristol, BS4 2QG
- Contact number: 07707 438 297
- Age: 26
- Occupation: ____
- Dietary requests: no ____
- One-to-one lesson selected: ____ guitar
- First heard about us from: a ____
- Additional request: would like ____ if possible`,
      a: ['18th July|18 July|July 18|July 18th', 'GT1632|GT 1632', 'photographs', 'Potter', 'Road|Rd', 'engineer', 'meat', 'acoustic', 'friend', 'parking'] },
    { p: 2, type: 'matching', title: 'Denford Festival', group: 'What is the main attraction in each of the following areas of the festival? Choose the correct answer, **A–G**.',
      options: ['A. talks about gardening', 'B. live music', 'C. an art exhibition', 'D. a children’s playground', 'E. evening entertainment', 'F. a competition for adults', 'G. vegetable market'],
      items: [['Bridge Street', 'C'], ['King’s Park', 'D'], ['Oakvale School', 'F'], ['Green Road', 'B'], ['Sun Lane', 'A']] },
    { p: 2, type: 'mcq', items: [
      ['What does Sam say about the festival tickets?', 'B', ['They allow you to get into all the festival events.', 'They are more expensive to buy on the day.', 'They have nearly all been sold.']],
      ['On the last night of the festival, visitors will be able to', 'A', ['take part in a dance.', 'go to a theatre performance.', 'watch some fireworks.']],
      ['What will be provided for international visitors?', 'B', ['discounts on accommodation', 'tours of the local area', 'a guide written in different languages']],
      ['What information is given about car park A?', 'A', ['It is bigger than car park B.', 'It is closer to town than car park B.', 'It will close earlier than car park B.']],
      ['What change have the organisers made to the programme this year?', 'B', ['replacing the programme with an app', 'reducing the number of programmes printed', 'introducing a charge for the programmes']]
    ] },
    { p: 3, type: 'notes', title: 'Action Research Course for Practising Teachers', limit: '2',
      text: `Course leader: Alan Cumner (get his recent book called ‘____’)
Course objectives: to develop skills in:
- using different research techniques
- researching as part of a ____
- ____ (in a collaborative culture)`,
      a: ['Teaching Research', 'team', 'problem solving|problem-solving'] },
    { p: 3, type: 'table', title: '', limit: '2',
      table: [['Observational techniques', 'Additional information'],
        ['Using observation checklists', 'To record aspects of lesson, e.g. ____ of pupils'],
        ['Writing a ____', 'Used to improve skill of reflection'],
        ['____', 'Try out on fellow students (in classroom ____)']],
      a: ['movement|movements', 'diary', 'video recording|video recordings', 'simulations|simulation'] },
    { p: 3, type: 'table', title: '', limit: '2',
      table: [['Non-observational techniques', 'Additional information'],
        ['Analysing ____', 'Use statistics based on own students'],
        ['Using questionnaires', 'Use the ____ to find respondents'],
        ['Using ____', 'Own choice of respondents']],
      a: ['test results', 'internet', 'interviews|interview'] },
    { p: 4, type: 'mcq', title: 'Digital technology and learning', items: [
      ['What impact does Marc Prensky believe that digital technology has had on young people?', 'A', ['It has altered their thinking patterns.', 'It has harmed their physical development.', 'It has limited their brain capacity.']],
      ['Digital immigrants tend to access computers', 'B', ['using their native language.', 'less efficiently than young people.', 'for less important information.']],
      ['What example is given of having a ‘digital accent’?', 'B', ['having less effective typing skills', 'doing things the old-fashioned way', 'being unable to understand instructions']]
    ] },
    { p: 4, type: 'matching', title: '', group: 'Which theorist makes each of the following points? Choose the correct answer, **A**, **B** or **C**. You may choose any answer more than once.',
      options: ['A. Allen', 'B. James', 'C. Vander'],
      items: [['Current teaching methods don’t work.', 'B'], ['Many students don’t understand computers.', 'C'], ['Computer technology doesn’t interest all students.', 'A'], ['Students can still learn the traditional way.', 'B'], ['Students still need to learn research skills.', 'A'], ['We should use computer games to teach.', 'B'], ['Computers can’t replace educators.', 'C']] }
  ]
};
