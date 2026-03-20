'use strict';

const Game = require('../modules/Game.class');
const { ACTIONS, STATUSES } = require('../shared/constants');

function fillBoard(state) {
  for (let rowIndex = 0; rowIndex <= LASTINDEX; rowIndex++) {
    for (let colIndex = 0; colIndex <= LASTINDEX; colIndex++) {
      const cell = rows[rowIndex].children[colIndex];
      const value = state[rowIndex][colIndex];

      cell.innerText = value;
      cell.className = `field-cell field-cell--${value}`;
    }
  }
}

// ! I don't like that moving a tile changes button state. At least this way.
// ! ANOTHER THING: status has to be reassigned everywhere,
// ! so maybe just check for it?
function startTheGame(gameInstance) {
  gameInstance.start();

  button.classList.add('restart');
  button.classList.remove('start');
  button.innerText = 'Restart';

  messageStart.classList.add('hidden');

  parseState();
}

function restartTheGame(gameInstance) {
  // if (gameInstance.getStatus() === STATUSES.IDLE) {
  //   return;
  // }

  gameInstance.restart();

  if (!messageWin.classList.contains('hidden')) {
    messageWin.classList.add('hidden');
  }

  if (!messageLose.classList.contains('hidden')) {
    messageLose.classList.add('hidden');
  }

  parseState();
}

const CONTROLS = {
  ArrowLeft: ACTIONS.MOVE_LEFT,
  ArrowRight: ACTIONS.MOVE_RIGHT,
  ArrowUp: ACTIONS.MOVE_UP,
  ArrowDown: ACTIONS.MOVE_DOWN,
}; // ? .freeze()

const LASTINDEX = 3;
// TODO: Change to row and col indices together with game.#lastIndex.

const rows = document.querySelector('.game-field').tBodies[0].children;
const scoreDisplay = document.querySelector('.game-score');
const button = document.querySelector('button');
const messageLose = document.querySelector('.message-lose');
const messageWin = document.querySelector('.message-win');
const messageStart = document.querySelector('.message-start');

const game = new Game([
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
]);
// [0, 2048, 0, 0],
// [0, 0, 0, 0],
// [0, 0, 0, 0],
// [0, 0, 0, 0],

// [0, 8, 16, 8],
// [32, 256, 128, 256],
// [64, 128, 256, 128],
// [32, 256, 128, 256],

let currentState = game.getState();
let currentStatus = game.getStatus();
let currentScore = game.getScore();

// TODO: Error handling for errors thrown by Game instances.

document.addEventListener('keydown', (e) => {
  // TODO?: Add and remove respective listeners to not have to
  // TODO?:     perform those checks in every situation.
  if (currentStatus === STATUSES.LOSE) {
    return;
  }

  if (currentStatus === STATUSES.IDLE) {
    startTheGame(game);

    return;
  }

  const key = CONTROLS[e.code];

  if (key === undefined) {
    // * `!key` blocks '0' key
    return;
  }

  game.action(key);

  parseState();
});

button.addEventListener('click', (e) => {
  if (currentStatus === STATUSES.IDLE) {
    startTheGame(game);

    return;
  }

  restartTheGame(game);
});

function parseState() {
  currentState = game.getState();

  // I can update gameboard here,
  // or I can create a custom gameboardchange event listener.
  // I could make this a method of a game, which takes an HTMLCollection
  // and fills it.
  fillBoard(currentState);
  /* Notes regarding this part:
   * - Maybe there's a better way to assign values to cells
   * - Maybe I should move nodes in the DOM for better animations,
   *     not just reassign values.
   */

  currentScore = game.getScore();
  scoreDisplay.innerText = currentScore;

  currentStatus = game.getStatus();

  switch (currentStatus) {
    case STATUSES.WIN:
      messageWin.classList.remove('hidden');
      break;
    case STATUSES.LOSE:
      messageLose.classList.remove('hidden');
      break;
    default:
  }
}
