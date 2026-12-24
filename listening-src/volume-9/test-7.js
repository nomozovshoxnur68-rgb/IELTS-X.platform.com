/* Volume 9 Full Listening, Test 7. Format: listening-src/full.js */
const AH = 'ABCDEFGH'.split('');
module.exports = {
  no: 7, image: '/assets/img/listening-full/v9-7-library.webp',
  groups: [
    { p: 1, type: 'notes', title: 'Car Servicing Form', limit: '1n', instr: 'Complete the form below.',
      text: `- Customer name: Ian Croft (Example)
## Car details
- Registration number: ____
- Make and model: Vida (4-door saloon)
- Date of manufacture: 2001
- Number of miles: ____
## Problems
- needs two new ____
- the inside ____ needs fixing
- one passenger seat ____ is stuck
- the ____ needs replacing
- the ____ brakes of the car need attention
- needs a spare ____
## Service arrangements
- Date / Time: Tuesday 5 October 8.00 a.m.
- Courtesy car? Yes, preferably ____
## Customer details
- Address: 361 College Road, Norwich
- Phone: ____`,
      a: ['BD51STR|BD51 STR', '180,000|180000|180 000', 'tyres|tires', 'light', 'belt', 'radio', 'front', 'key', 'automatic', '07847 355780|07847355780|07847 355 780'] },
    { p: 2, type: 'mcq', title: 'Rosedale Library', items: [
      ['Why is David Laws leading the meeting instead of Penny Williams today?', 'A', ['Penny Williams is not well recently.', 'David Laws is the director now.', 'The meeting will be postponed.']],
      ['What does David say has been a problem with guest speaker talks?', 'B', ['expensive tickets', 'lack of publicity', 'inconvenient time']],
      ['What did the man say about the break-in at the library?', 'A', ['The building was damaged to some extent.', 'Some valuable items were stolen.', 'The thieves had prepared carefully.']],
      ['Why do they want to make an extension to the library?', 'C', ['It has had no renovation since it was founded.', 'It needs to double the number of computers.', 'There has been an increased number of visiting people.']],
      ['The investment from the city council will be used for', 'C', ['extra staff recruitment.', 'buying more computers.', 'improving the lighting.']]
    ] },
    { p: 2, type: 'map', title: 'Rosedale Library: map', group: 'Label the map. Choose the correct letter, **A–H**, for each place.', options: AH,
      items: [['Children’s room', 'C'], ['Community room', 'A'], ['Café', 'B'], ['Academic study room', 'H'], ['Multimedia room', 'G']] },
    { p: 3, type: 'mcq', title: 'The Artist Samuel Prout', items: [
      ['According to Jack, why did Samuel Prout never become very famous?', 'C', ['His output was very limited.', 'He was seen as out of fashion.', 'His work never had a major exhibition.']],
      ['Dr Rubin and Jack agree that many of Prout’s problems were caused by', 'A', ['poor health.', 'jealous colleagues.', 'an unhappy marriage.']],
      ['How did Prout learn painting?', 'C', ['His father taught him.', 'He went to art galleries.', 'He copied pictures.']],
      ['What point does Jack make about Prout’s style?', 'A', ['Prout used different styles simultaneously.', 'Many other artists had a similar style.', 'Prout’s style developed throughout his career.']],
      ['What did John Ruskin admire about Prout’s paintings?', 'B', ['their realism', 'their presentation of buildings', 'their wide range of subject matters']]
    ] },
    { p: 3, type: 'matching', title: 'Pictures by Samuel Prout', group: 'What information do the speakers give about each of the following pictures? Choose **FIVE** answers from the box, **A–G**.',
      options: ['A. one of several paintings of the same view', 'B. probably an inaccurate title', 'C. may not be genuine', 'D. was never finished', 'E. typical subject matter for Prout', 'F. skillful painting of light and dark', 'G. shows an event that never took place'],
      items: [['A view in Germany: at Wurzburg', 'E'], ['Bridge on the Ouse, near York', 'B'], ['Woodland Scene', 'C'], ['Venice', 'F'], ['Entrance to a harbour', 'A']] },
    { p: 4, type: 'notes', title: 'Case Study: Chocozine’s Difficult Decision', limit: '1',
      text: `## Background
- Smith and his colleagues noticed the spread of mass-customisation in many US ____
- They decided to apply the idea to chocolate, allowing clients to decide which ingredients they wanted.
- They called their company ‘Chocozine’.
## The email order
- A European retailer wanted 15,000 chocolate bars to use as a ____ for customers.
- The deal could improve their sales and provide ____
But there were risks:
- They might not have sufficient time for the job.
- If they failed, it could affect their finances and their ____
- They only had three ____, which was not enough.
## They attempt to subcontract
- At first they couldn’t find a subcontractor with the right ____
- A Harvard professor invited Smith to speak to students.
- Many students said it would be a ____ to do the deal.
- One student had a ____ in the chocolate industry.
- But this subcontractor had trouble with the unusual ____ of the chocolate bar.
- Chocozine finally declined the order, but their sales improved anyway.
## Comment
- Accepting ____ orders has created severe problems for many new businesses.`,
      a: ['industries', 'gift', 'publicity', 'reputation', 'machines', 'toppings|topping', 'mistake', 'contact', 'shape', 'big'] }
  ]
};
