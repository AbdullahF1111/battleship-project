import { Gameboard } from './gameboard.js';

export class Player {
  constructor(name, type = 'human') {
    this.name = name;
    this.type = type;
    this.board = new Gameboard();
    this.usedMoves = new Set();
  }

  attack(enemyBoard, coords) {
    const [x, y] = coords;
    this.usedMoves.add(`${x},${y}`);
    return enemyBoard.receiveAttack(coords);
  }

  getRandomMove() {
    if (this.usedMoves.size >= 100) {
      throw new Error('No available moves left');
    }

    let x;
    let y;
    let key;

    do {
      x = Math.floor(Math.random() * 10);
      y = Math.floor(Math.random() * 10);
      key = `${x},${y}`;
    } while (this.usedMoves.has(key));

    return [x, y];
  }

  randomAttack(enemyBoard) {
    const coords = this.getRandomMove();
    return this.attack(enemyBoard, coords);
  }
  
}