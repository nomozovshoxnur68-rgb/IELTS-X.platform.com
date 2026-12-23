/* The game of curling — Listening Part 2 (Listening Mastery, Test 18). Format: listening-src/part/index.js */
module.exports = {
  key: 'the-game-of-curling',
  title: 'The game of curling',
  section: 2,
  groups: [
    { type: 'sentence', title: 'The game of curling',
      group: 'Complete the sentences below. Write **ONE WORD ONLY** for each answer.',
      text: [
        'The four players on the team are called the ____ , the Second, the Third and the Skip.',
        'The length of ice on which curling is played is called the ____ .',
        'The target area is called the ____ .',
        'Scottish brushes are usually made from ____ .',
        'One shoe needs to have a sole made of ____ .',
        'The captain of the team often carries a ____ .'
      ].join('\n'),
      items: [
        { a: 'Lead' },
        { a: 'sheet' },
        { a: 'house' },
        { a: 'horsehair|horse hair|horse-hair' },
        { a: 'rubber' },
        { a: 'stopwatch|stop watch|stop-watch' }
      ] },
    { type: 'mcq', title: '',
      group: 'Choose the correct letter, **A**, **B** or **C**.',
      items: [
        { q: 'Montreal Curling Club is famous as', options: ['the champion club of the local league.', 'the oldest sports club in the region.', 'the most influential club in winter sports.'], a: 'B' },
        { q: 'The Caledonian Curling Club was formed in order to', options: ['attract interest in the sport.', 'train young players.', 'fix regulations for the game.'], a: 'C' },
        { q: 'In the 16th century, curling avoided being banned because', options: ['it was already so popular.', 'it was good training for battle.', 'it was only played by children.'], a: 'B' },
        { q: 'Early curling games in Canada used implements made of', options: ['local material.', 'imported stone.', 'cast iron.'], a: 'C' }
      ] }
  ]
};
