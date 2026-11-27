import { Gameboard } from '../src/gameboard.js';
import { Ship } from '../src/ship.js';

describe('Gameboard', () => {
  let board;

  beforeEach(() => {
    board = new Gameboard();
  });

  test('places a ship horizontally at specific coordinates', () => {
    const ship = new Ship(3);
    board.placeShip(ship, [0, 0], 'horizontal');

    expect(board.grid[0][0]).toBe(ship);
    expect(board.grid[0][1]).toBe(ship);
    expect(board.grid[0][2]).toBe(ship);
    expect(board.grid[0][3]).toBeNull();
  });

  test('places a ship vertically at specific coordinates', () => {
    const ship = new Ship(3);
    board.placeShip(ship, [2, 4], 'vertical');

    expect(board.grid[2][4]).toBe(ship);
    expect(board.grid[3][4]).toBe(ship);
    expect(board.grid[4][4]).toBe(ship);
  });

  test('throws an error when placing a ship out of board bounds', () => {
    const ship = new Ship(4);

    expect(() => board.placeShip(ship, [0, 8], 'horizontal')).toThrow();
    expect(() => board.placeShip(ship, [8, 0], 'vertical')).toThrow();
  });

  test('throws an error when placing a ship overlapping an existing ship', () => {
    const ship1 = new Ship(3);
    const ship2 = new Ship(3);

    board.placeShip(ship1, [1, 1], 'horizontal');

    expect(() => board.placeShip(ship2, [0, 2], 'vertical')).toThrow();
  });

  test('records a hit on the correct ship when receiveAttack hits a ship', () => {
    const ship = new Ship(3);
    board.placeShip(ship, [0, 0], 'horizontal');

    board.receiveAttack([0, 1]);

    expect(ship.hits).toBe(1);
    expect(board.missedShots).toEqual([]);
  });

  test('records missed coordinates when receiveAttack misses all ships', () => {
    const ship = new Ship(2);
    board.placeShip(ship, [0, 0], 'horizontal');

    board.receiveAttack([5, 5]);

    expect(ship.hits).toBe(0);
    expect(board.missedShots).toContainEqual([5, 5]);
  });

  test('prevents attacking the same coordinates twice', () => {
    const ship = new Ship(3);
    board.placeShip(ship, [0, 0], 'horizontal');

    board.receiveAttack([0, 0]);
    expect(() => board.receiveAttack([0, 0])).toThrow();

    board.receiveAttack([4, 4]);
    expect(() => board.receiveAttack([4, 4])).toThrow();
  });

  test('reports allShipsSunk accurately', () => {
    const ship1 = new Ship(1);
    const ship2 = new Ship(2);

    board.placeShip(ship1, [0, 0], 'horizontal');
    board.placeShip(ship2, [2, 0], 'horizontal');

    expect(board.allShipsSunk()).toBe(false);

    board.receiveAttack([0, 0]);
    expect(board.allShipsSunk()).toBe(false);

    board.receiveAttack([2, 0]);
    board.receiveAttack([2, 1]);
    expect(board.allShipsSunk()).toBe(true);
  });
});