import { GameController } from '../src/gameController.js';
import { Ship } from '../src/ship.js';

describe('GameController', () => {
  let game;

  beforeEach(() => {
    game = new GameController('Abdullah');
  });

  test('initializes human and computer players with human starting first', () => {
    expect(game.human.name).toBe('Abdullah');
    expect(game.human.type).toBe('human');
    expect(game.computer.type).toBe('computer');
    expect(game.currentPlayer).toBe(game.human);
    expect(game.gameOver).toBe(false);
    expect(game.winner).toBeNull();
  });

  test('switches turn to computer after a valid human attack and returns hit status', () => {
    const enemyShip = new Ship(2);
    game.computer.board.placeShip(enemyShip, [0, 0], 'horizontal');

    const result = game.playHumanTurn([0, 0]);

    expect(result.hit).toBe(true);
    expect(result.coords).toEqual([0, 0]);
    expect(game.gameOver).toBe(false);
    expect(game.currentPlayer).toBe(game.computer);
  });

  test('executes computer turn on human board and switches turn back to human', () => {
    const humanShip = new Ship(3);
    const computerShip = new Ship(3);
    game.human.board.placeShip(humanShip, [0, 0], 'horizontal');
    game.computer.board.placeShip(computerShip, [0, 0], 'horizontal');

    game.playHumanTurn([5, 5]);
    expect(game.currentPlayer).toBe(game.computer);

    const computerResult = game.playComputerTurn();

    expect(computerResult.coords).toHaveLength(2);
    expect(game.human.board.attackedCoords).toHaveLength(1);
    expect(game.currentPlayer).toBe(game.human);
  });

  test('declares human as winner when all computer ships are sunk', () => {
    const enemyShip = new Ship(1);
    game.computer.board.placeShip(enemyShip, [2, 2], 'horizontal');

    const result = game.playHumanTurn([2, 2]);

    expect(result.hit).toBe(true);
    expect(game.gameOver).toBe(true);
    expect(game.winner).toBe(game.human);
    expect(() => game.playComputerTurn()).toThrow('Game is already over');
  });

  test('declares computer as winner when all human ships are sunk', () => {
    const humanShip = new Ship(1);
    const computerShip = new Ship(3);
    game.human.board.placeShip(humanShip, [0, 0], 'horizontal');
    game.computer.board.placeShip(computerShip, [4, 4], 'horizontal');

    // Fill 99 moves so computer's only remaining valid move is [0, 0]
    for (let x = 0; x < 10; x++) {
      for (let y = 0; y < 10; y++) {
        if (x === 0 && y === 0) continue;
        game.computer.usedMoves.add(`${x},${y}`);
      }
    }

    game.playHumanTurn([9, 9]);
    const computerResult = game.playComputerTurn();

    expect(computerResult.coords).toEqual([0, 0]);
    expect(computerResult.hit).toBe(true);
    expect(game.gameOver).toBe(true);
    expect(game.winner).toBe(game.computer);
    expect(() => game.playHumanTurn([1, 1])).toThrow('Game is already over');
  });

  test('prevents playing out of turn', () => {
    const humanShip = new Ship(2);
    const computerShip = new Ship(2);
    game.human.board.placeShip(humanShip, [0, 0], 'horizontal');
    game.computer.board.placeShip(computerShip, [0, 0], 'horizontal');

    expect(() => game.playComputerTurn()).toThrow('Not computer turn');

    game.playHumanTurn([5, 5]);
    expect(() => game.playHumanTurn([5, 6])).toThrow('Not human turn');
  });
});