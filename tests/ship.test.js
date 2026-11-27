import { Ship } from '../src/ship.js';


describe('Ship', () => {
  test('creates a ship with the given length and zero hits', () => {
    const ship = new Ship(3);

    expect(ship.length).toBe(3);
    expect(ship.hits).toBe(0);
    expect(ship.isSunk()).toBe(false);
  });

  test('increments hits when hit() is called', () => {
    const ship = new Ship(4);

    ship.hit();
    expect(ship.hits).toBe(1);
    expect(ship.isSunk()).toBe(false);

    ship.hit();
    expect(ship.hits).toBe(2);
    expect(ship.isSunk()).toBe(false);
  });

  test('marks ship as sunk when hits equal length', () => {
    const ship = new Ship(2);

    ship.hit();
    ship.hit();

    expect(ship.hits).toBe(2);
    expect(ship.isSunk()).toBe(true);
  });
});