import { GameController } from './gameController.js';
import { placeShipsRandomly } from './shipPlacement.js';
import { initUI } from './dom.js';
import "./style.css"

export function createNewGame(playerName = 'Player') {
  const controller = new GameController(playerName);
  placeShipsRandomly(controller.human.board);
  placeShipsRandomly(controller.computer.board);
  return controller;
}

const initialGame = createNewGame('Player');
initUI(initialGame, () => createNewGame('Player'));