/* Volume 9 Full Listening, Test 1. Format: listening-src/full.js */
module.exports = {
  no: 1, image: '/assets/img/listening-full/v9-1-school.webp',
  groups: [
    { p: 1, type: 'sentence', title: 'Jimmy Pesto’s accommodation arrangement details', limit: '2n',
      text: `Jim’s weekly rent will be $____
Jim can park his car in the ____
The telephone is in the ____
Jim will bring a ____ for his bedroom.
Peter would like Jim to bring a ____
Peter and Jim will probably watch TV on ____
Jim works in a ____ twice a week.
Peter will share the cost of ____ with Jim.
Peter wants Jim to move in by 1st of ____
Jim agrees to move in after his ____`,
      a: ['80|$80|eighty', 'garage', 'kitchen', 'heater', 'toaster', 'Friday evening|Friday evenings', 'supermarket', 'petrol', 'June', 'exam|exams'] },
    { p: 2, type: 'sentence', title: 'Spring Down Junior School', limit: '2n',
      text: `The school day starts at ____ with registration, and finishes at 4 p.m.
The school canteen offers a ____ for lunch.
The morning and afternoon breaks each last for ____
On Thursday afternoons all children must take part in ____
Every term the children do a special ____
The children are given tests each ____
The children can go to ____ after school to learn new skills such as music.`,
      a: ['8:55|8.55|8:55 a.m.|8.55 a.m.|08:55|8.55am|8:55am|8:55 am|8.55 am', 'hot meal', '15 minutes|15 min|15 mins|fifteen minutes|fifteen min', 'sports|sport', 'poster', 'month', 'clubs|club'] },
    { p: 2, type: 'map', title: 'Spring Down Junior School: floor plan', group: 'Label the plan below. Which room is in each of the places 18, 19 and 20? Choose the correct letter, **A–G**.\nA Music room · B Assembly hall · C Computer room · D Cloakroom · E Head’s office · F Gym · G Reception',
      options: ['A. Music room', 'B. Assembly hall', 'C. Computer room', 'D. Cloakroom', 'E. Head’s office', 'F. Gym', 'G. Reception'],
      items: [['Room 18', 'E'], ['Room 19', 'A'], ['Room 20', 'F']] },
    { p: 3, type: 'mcq', title: 'Forensic Linguistics', items: [
      ['What do the students agree about defining forensic linguistics?', 'B', ['The dictionary definition was not very useful.', 'They could provide an example of the kind of work involved.', 'They should read about the subject to see how it is described.']],
      ['Jen thinks it will be difficult to analyse the voice recording because', 'A', ['it is not of good quality.', 'the accent is difficult to understand.', 'she doesn’t know if the speaker is male or female.']],
      ['Why does Jen think that the ‘suspect’ might vary their voice patterns?', 'B', ['because they’re being recorded.', 'because they’ve been told to.', 'because they feel uncomfortable about their accent.']],
      ['What does Rob think about Jen’s approach to study?', 'A', ['She worries too much about her ability.', 'She often ignores the most important issues.', 'She has trouble getting started.']]
    ] },
    { p: 3, type: 'mcq-multi', items: [['Which TWO books do Jen and Rob decide to get from the library?', 'B,E', ['Voice Identification', 'Modern Forensic Techniques', 'Language and Crime', 'Forensics Today', 'Research Methods in Forensic Linguistics']]] },
    { p: 3, type: 'mcq-multi', items: [['Which TWO practical considerations are both Jen and Rob concerned about?', 'A,D', ['how much time they have for writing up the project', 'being able to do enough research', 'only speaking to the ‘suspect’ once', 'using recording equipment', 'how easy it will be to contact the ‘suspect’']]] },
    { p: 3, type: 'mcq-multi', items: [['Which TWO sections of the project will Rob write alone?', 'C,E', ['Methodology', 'Literature review', 'Introduction', 'Analysis', 'Discussion and conclusions']]] },
    { p: 4, type: 'notes', title: 'Dormancy', limit: '1',
      text: `## Organisms enter a state of dormancy, or inactivity, to:
- save available ____
- reduce demands on their environment
## Value of dormancy
Organisms which become dormant:
- can live in conditions which are environmentally ____
- can live in a wider range of places
- have less ____ from other animals
## Causes of dormancy
- changes in temperature and ____
- availability of food, water, oxygen
## Dormancy in insects
- There may be a ____ in their metabolism (diapause)
- Diapause occurs during extreme conditions, or as part of the life cycle
## The African lungfish
- It buries itself in the ____ and creates a slimy cocoon
- Two dangers: ____ and desiccation
## Snails
- Some close their shells with a membrane during dormancy
- Light-coloured shells reflect sunlight and limit ____
## Hibernation
- Only warm-blooded animals hibernate
## The Arctic ground squirrel
- It hibernates in an insulated, underground ____
- It loses 40% of its weight during hibernation
- When it wakes up, the first part of the body to heat up is the ____`,
      a: ['resources', 'stressful', 'competition', 'light', 'reduction', 'mud', 'starvation', 'evaporation', 'nest', 'heart'] }
  ]
};
