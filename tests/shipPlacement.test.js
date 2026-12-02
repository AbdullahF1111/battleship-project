import { Gameboard } from '../src/gameboard.js';
import { Ship } from '../src/ship.js';
import { placeShipsRandomly, DEFAULT_SHIP_LENGTHS } from '../src/shipPlacement.js';

describe('placeShipsRandomly', () => {
  test('places all default ships on the gameboard without overlaps', () => {
    const board = new Gameboard();
    const ships = placeShipsRandomly(board);

    expect(ships).toHaveLength(DEFAULT_SHIP_LENGTHS.length);
    ships.forEach((ship, idx) => {
      expect(ship).toBeInstanceOf(Ship);
      expect(ship.length).toBe(DEFAULT_SHIP_LENGTHS[idx]);
    });

    const totalExpectedCells = DEFAULT_SHIP_LENGTHS.reduce((a, b) => a + b, 0);
    let occupiedCells = 0;

    for (let x = 0; x < 10; x++) {
      for (let y = 0; y < 10; y++) {
        if (board.grid[x][y] !== null) {
          occupiedCells += 1;
        }
      }
    }

    expect(occupiedCells).toBe(totalExpectedCells);
  });

  test('throws an error when board has no space left for a new ship', () => {
    const board = new Gameboard();
    // Fill almost the entire board with 1-length ships
    for (let x = 0; x < 10; x++) {
      for (let y = 0; y < 10; y++) {
        if (x === 9 && y === 9) continue;
        board.placeShip(new Ship(1), [x, y], 'horizontal');
      }
    }

    expect(() => placeShipsRandomly(board, [3], 50)).toThrow(
      'Could not place ship of length 3'
    );
  });
});