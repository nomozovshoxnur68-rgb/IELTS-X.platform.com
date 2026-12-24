/* Volume 7 Full Listening, Test 5. Format: listening-src/full.js */
module.exports = {
  no: 5, image: '/assets/img/listening-full/v7-5-campsite.webp',
  groups: [
    { p: 1, type: 'notes', title: 'Library services', limit: '1n',
      text: `Area of living: in the west of Perthon (Example)
Best option: Minack Library
Located in ____ Street, next to the ____
Saturdays: open until ____ p.m.
## Children’s activities
- a ____ club (5–13 year olds)
- a ____ club (every other Saturday)
## Adult activities
- Book of the Month club
- can meet local ____ (about once a year)
## Services
- can borrow ____
- computers are available (can be booked)
- various ____ are available
- can drop off books, etc. via the letter box (must give card ____)
## Library shop sells
- postcards (small selection)
- ____ (wide range)`,
      a: ['Skellarn', 'park', '4.30|4:30', 'drama', 'singing', 'artists|artist', 'films|film', 'magazines|magazine', 'number', 'maps|map'] },
    { p: 2, type: 'map', title: 'Forest Lake Campsite', group: 'Label the map below. Choose the correct letter, **A–H**, for each place.', options: 'ABCDEFGH'.split(''),
      items: [['Toilet block', 'A'], ['Shower block', 'C'], ['Tent site', 'G'], ['Cabins', 'D'], ['Barbecue area', 'F'], ['Bike trail', 'H']] },
    { p: 2, type: 'mcq-multi', items: [['Which TWO items is it recommended that campers bring?', 'A,E', ['earplugs', 'sunscreen', 'swimming toy', 'torch', 'boots']]] },
    { p: 2, type: 'mcq-multi', items: [['Which does the organiser suggest are the TWO most popular concert items?', 'B,D', ['acting', 'dancing', 'poetry recital', 'singing', 'storytelling']]] },
    { p: 3, type: 'mcq-multi', items: [['Which TWO points did students most frequently make about their musical background before starting a music degree?', 'C,D', ['They had already composed music.', 'They had several music qualifications.', 'They could play more than one instrument.', 'They had performed in public.', 'They had had piano lessons.']]] },
    { p: 3, type: 'mcq-multi', items: [['Which TWO points did students most frequently make about music practice?', 'C,E', ['They prefer to practise alone.', 'They try to practise every day.', 'They are motivated to practise by fear.', 'They feel they don’t do enough practice.', 'They enjoy the challenge of a difficult piece.']]] },
    { p: 3, type: 'mcq-multi', items: [['Which TWO points were most frequently made by students about the pieces they select for assessed performances?', 'A,C', ['They like to hear others performing the same pieces.', 'They like to choose little-known pieces.', 'They like to play pieces from memory.', 'They like their tutor to choose their pieces.', 'They like to choose technically demanding pieces.']]] },
    { p: 3, type: 'matching', title: 'Aspects of performance', group: 'Which comment did most students make about each of the following aspects of performance? Choose **FOUR** answers from the box, **A–G**.',
      options: ['A. This is very beneficial', 'B. This is difficult but enjoyable', 'C. This can affect relationships', 'D. This makes them very nervous', 'E. This is time-consuming', 'F. This is easy', 'G. This happens infrequently'],
      items: [['Performing solo', 'B'], ['Deciding which pieces to perform', 'E'], ['Performing with musicians from a different genre', 'G'], ['Performing with musicians who play the same instrument', 'A']] },
    { p: 4, type: 'notes', title: 'Ethics in Engineering', limit: '1',
      text: `## Ethics – principles relating to right and wrong conduct
- at first, engineers saw ethics as a ____ issue
- attitudes changed because of three disasters involving the collapse of ____
1876 – USA (metal fatigue)
1879 – Scotland (the impact of ____ on the structure was miscalculated)
1907 – Canada (the structure could not support its own ____)
## Boston Molasses Disaster
At the time, molasses was the main ____ used in the USA
- Boston company: collapse of a ____ released 8 million litres of molasses
- the wave of molasses destroyed buildings and the railway
- local residents insisted on a ____ of the molasses company
Causes of the accident:
- insufficient ____ check
- the fermentation caused the rising of ____
Now, every engineer has to have a ____`,
      a: ['personal', 'bridges|bridge', 'wind', 'weight', 'sweetener', 'tank', 'trial', 'safety', 'pressure', 'license|licence'] }
  ]
};
