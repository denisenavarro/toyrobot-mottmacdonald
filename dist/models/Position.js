"use strict";
/**
 * This class represents a position in the GameBoard 5x5, it also ensures is a a valid position to not exceed the horizons of it.
 * A cell would be conformed by:
 * - x = column
 * - y = row
 * Even though maybe the common thought would be x to be the row and y to be column , I have decided to invert that logic
 * so it matched the Cartesion coordinate system where for example:
 * - If we increase x moves EAST (right)
 * - If we increase y moves NORTH (left)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Position = void 0;
class Position {
    /**
     * Creation of a new position on the board.
     * @param x column index between 0-4 for a 5x5 board
     * @param y row index between 0-4 for a 5x5 board
     */
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
    //This function clones the current positon
    //It is useful to simulate a move before actually doing it.
    replication() {
        const pos = new Position(this.x, this.y);
        return pos;
    }
    //Function that updates the position by adding a change to the coordenates.
    //Example: Move forward in the direction that is already facing.
    updatePos(nx, ny) {
        this.x += nx;
        this.y += ny;
    }
}
exports.Position = Position;
