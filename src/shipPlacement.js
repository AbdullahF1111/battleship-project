import { Ship } from './ship.js';

export const DEFAULT_SHIP_LENGTHS = [5, 4, 3, 3, 2];

export function placeShipsRandomly(
  board,
  shipLengths = DEFAULT_SHIP_LENGTHS,
  maxAttempts = 1000
) {
  const orientations = ['horizontal', 'vertical'];
  const placedShips = [];

  for (const length of shipLengths) {
    const ship = new Ship(length);
    let placed = false;
    let attempts = 0;

    while (!placed && attempts < maxAttempts) {
      attempts += 1;
      const x = Math.floor(Math.random() * 10);
      const y = Math.floor(Math.random() * 10);
      const orientation =
        orientations[Math.floor(Math.random() * orientations.length)];

      try {
        board.placeShip(ship, [x, y], orientation);
        placedShips.push(ship);
        placed = true;
      } catch {
        // Invalid position or overlap: try another random spot
      }
    }

    if (!placed) {
      throw new Error(`Could not place ship of length ${length}`);
    }
  }

  return placedShips;
}