/**
 * This GameBoard class represents the place where the Robot will move.
 * Defines the board dimensions and manages the wall placement and its validation.
 */

import { Position } from "./Position";

export class GameBoard {
    private readonly rows: number;
    private readonly cols: number;
    private walls: Set<string> = new Set(); //The walls are stored like coordinates (x,y). As it's a set there will be no duplicates.

    constructor(rows=5, cols=5){
        this.rows=rows;
        this.cols=cols;
    }

    //This function is used to verify that the position(posi) is within the board boundaries and we don't exceed them.
    isAValidPosition(posi: Position): boolean {
        const x = posi.x
        const y = posi.y

        return !(x<0 || y<0 || x>=this.cols || y>=this.rows);
    }

    //Function that places a wall in a determined position (posi)
    //If it recives an invalid, duplicate position it will be ignored. It can't happen the case of multiple walls in just one cell.
    placeWall(posi: Position): void {
        if(!this.isAValidPosition(posi)) return;
        const wallInPosi = `${posi.x},${posi.y}`;
        if(!this.hasWall(posi)) this.walls.add(wallInPosi);
    }

    //This function checks if there is a wall already in that position (posi).
    //Returns true if a wall exists and false if not.
    hasWall(posi: Position): boolean{
        return this.walls.has(`${posi.x},${posi.y}`);
    }


}

