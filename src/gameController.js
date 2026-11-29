import { Player } from './player.js';

export class GameController {
  constructor(humanName = 'Human') {
    this.human = new Player(humanName, 'human');
    this.computer = new Player('Computer', 'computer');
    this.currentPlayer = this.human;
    this.gameOver = false;
    this.winner = null;
  }

  playHumanTurn(coords) {
    if (this.gameOver) {
      throw new Error('Game is already over');
    }

    if (this.currentPlayer !== this.human) {
      throw new Error('Not human turn');
    }

    const hit = this.human.attack(this.computer.board, coords);

    if (this.computer.board.allShipsSunk()) {
      this.gameOver = true;
      this.winner = this.human;
    } else {
      this.currentPlayer = this.computer;
    }

    return {
      coords,
      hit,
      gameOver: this.gameOver,
      winner: this.winner,
    };
  }

  playComputerTurn() {
    if (this.gameOver) {
      throw new Error('Game is already over');
    }

    if (this.currentPlayer !== this.computer) {
      throw new Error('Not computer turn');
    }

    const coords = this.computer.getRandomMove();
    const hit = this.computer.attack(this.human.board, coords);

    if (this.human.board.allShipsSunk()) {
      this.gameOver = true;
      this.winner = this.computer;
    } else {
      this.currentPlayer = this.human;
    }

    return {
      coords,
      hit,
      gameOver: this.gameOver,
      winner: this.winner,
    };
  }
}