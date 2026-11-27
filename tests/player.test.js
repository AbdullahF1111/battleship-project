import { Player } from '../src/player.js';
import { Gameboard } from '../src/gameboard.js';
import { Ship } from '../src/ship.js';

describe('Player', () => {
  test('creates a player with a name, type, and its own Gameboard', () => {
    const human = new Player('Abdullah');
    const computer = new Player('Computer', 'computer');

    expect(human.name).toBe('Abdullah');
    expect(human.type).toBe('human');
    expect(human.board).toBeInstanceOf(Gameboard);

    expect(computer.name).toBe('Computer');
    expect(computer.type).toBe('computer');
    expect(computer.board).toBeInstanceOf(Gameboard);
  });

  test('attacks an enemy gameboard at specific coordinates', () => {
    const player1 = new Player('Player 1');
    const player2 = new Player('Player 2');
    const ship = new Ship(3);

    player2.board.placeShip(ship, [0, 0], 'horizontal');

    const hitResult = player1.attack(player2.board, [0, 1]);
    expect(hitResult).toBe(true);
    expect(ship.hits).toBe(1);

    const missResult = player1.attack(player2.board, [5, 5]);
    expect(missResult).toBe(false);
    expect(player2.board.missedShots).toContainEqual([5, 5]);
  });

  test('generates valid random coordinates within 0..9 without duplicates', () => {
    const computer = new Player('Computer', 'computer');
    const enemy = new Player('Human');
    const seen = new Set();

    for (let i = 0; i < 100; i++) {
      const move = computer.getRandomMove();
      const [x, y] = move;

      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThan(10);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThan(10);

      const key = `${x},${y}`;
      expect(seen.has(key)).toBe(false);
      seen.add(key);

      computer.attack(enemy.board, move);
    }

    expect(seen.size).toBe(100);
    expect(() => computer.getRandomMove()).toThrow('No available moves left');
  });

  test('executes randomAttack on an enemy board without repeating moves', () => {
    const computer = new Player('Computer', 'computer');
    const enemy = new Player('Human');

    for (let i = 0; i < 25; i++) {
      computer.randomAttack(enemy.board);
    }

    expect(enemy.board.attackedCoords).toHaveLength(25);
    expect(computer.usedMoves.size).toBe(25);
  });
});