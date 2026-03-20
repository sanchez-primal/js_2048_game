'use strict';

const { ACTIONS } = require('../shared/constants');

const Game = require('../modules/Game.class');
const game = new Game([
  [128, 256, 128, 256],
  [256, 128, 256, 128],
  [128, 256, 128, 256],
  [2, 256, 128, 0],
]);
// [256, 16, 256, 0],
// [16, 256, 16, 16],
// [256, 16, 256, 256],
// [16, 256, 2, 16],

// this was used for testing the wouldNextMove blablabla
// [128, 256, 128, 0],
// [256, 128, 256, 64],
// [128, 256, 128, 32],
// [256, 128, 2, 2],

// [128, 4, 4, 8],
// [32, 64, 32, 64],
// [64, 32, 64, 32],
// [32, 64, 32, 64],

const rows = document.querySelector('.game-field').tBodies[0].children;
const rowAmount = 4; // rows.length;
const colAmount = 4; // rows.children[0].length;

// DUPLICATE! WIP
for (let rowIndex = 0; rowIndex < rowAmount; rowIndex++) {
  for (let colIndex = 0; colIndex < colAmount; colIndex++) {
    rows[rowIndex].children[colIndex].innerText =
      game.getState()[rowIndex][colIndex];
  }
}

const CONTROLS = {
  ArrowLeft: ACTIONS.MOVE_LEFT,
  ArrowRight: ACTIONS.MOVE_RIGHT,
  ArrowUp: ACTIONS.MOVE_UP,
  ArrowDown: ACTIONS.MOVE_DOWN,
}; // QUESTION: .freeze()?

document.addEventListener('keydown', (e) => {
  // triggers on ANY key, not just the ones I use.
  const key = CONTROLS[e.code];

  if (key === undefined) {
    // NOTE: `!key` blocks '0' key!
    return;
  }

  game.action(key);

  const currrentState = game.getState();

  // I can update gameboard here,
  // or I can create a custom gameboardchange event listener.
  // I could make this a method of a game, which takes an HTMLCollection
  // and fills it.
  for (let rowIndex = 0; rowIndex < rowAmount; rowIndex++) {
    for (let colIndex = 0; colIndex < colAmount; colIndex++) {
      rows[rowIndex].children[colIndex].innerText =
        currrentState[rowIndex][colIndex];
    }
  }

  /* Notes regarding this part:
   * - Maybe there's a better way to assign values to cells
   * - Maybe I should move nodes in the DOM for better animations,
   *     not just reassign values.
   */
});

const button = document.querySelector('button');

button.addEventListener('click', (e) => {
  if (game.getStatus() === 'playing') {
    button.classList.add('start');
    button.innerText = 'Start';
  } else {
    button.classList.add('restart');
    button.innerText = 'Restart';
  }
});
