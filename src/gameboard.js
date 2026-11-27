export class Gameboard {
  constructor() {
    this.grid = Array.from({ length: 10 }, () => Array(10).fill(null));
    this.missedShots = [];
    this.attackedCoords = [];
    this.ships = [];
  }

  placeShip(ship, [x, y], direction) {
    if (direction !== "horizontal" && direction !== "vertical") {
      throw new Error("Invalid direction");
    }

    if (x < 0 || y < 0 || x >= 10 || y >= 10) {
      throw new Error("ship override boundaries");
    }

    if (direction === "horizontal" && y + ship.length > 10) {
      throw new Error("ship override boundaries");
    }

    if (direction === "vertical" && x + ship.length > 10) {
      throw new Error("ship override boundaries");
    }

    for (let index = 0; index < ship.length; index++) {
      const row = direction === "vertical" ? x + index : x;
      const col = direction === "horizontal" ? y + index : y;

      if (this.grid[row][col] !== null) {
        throw new Error("ship overlap another ship");
      }
    }

    for (let index = 0; index < ship.length; index++) {
      const row = direction === "vertical" ? x + index : x;
      const col = direction === "horizontal" ? y + index : y;
      this.grid[row][col] = ship;
    }
    this.ships.push(ship);
  }
  receiveAttack([x, y]) {
    if (x < 0 || y < 0 || x >= 10 || y >= 10) {
      throw new Error("attack out of bounds");
    }

    const alreadyAttacked = this.attackedCoords.some(
      ([ax, ay]) => ax === x && ay === y,
    );
    if (alreadyAttacked) {
      throw new Error("this coordinates shoted before");
    }

    this.attackedCoords.push([x, y]);

    const target = this.grid[x][y];
    if (target === null) {
      this.missedShots.push([x, y]);
      return false;
    }

    target.hit();
    return true;
  }
  allShipsSunk() {
    let sunkedShips = 0;
    for (let index = 0; index < this.ships.length; index++) {
      if (this.ships[index].isSunk()) {
        sunkedShips++;
      }
    }
    return sunkedShips === this.ships.length;
  }
}
