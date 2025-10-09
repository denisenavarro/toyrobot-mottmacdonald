/**
 * TODO: Add comments about the code
 */

import { Position } from "./Position";

export class GameBoard {
    private readonly rows: number;
    private readonly cols: number;
    private walls: Set<string> = new Set();

    constructor(rows=5, cols=5){
        this.rows=rows;
        this.cols=cols;
    }

    isAValidPosition(posi: Position): boolean {
        const x = posi.x
        const y = posi.y

        return !(x<0 || y<0 || x>=this.cols || y>=this.rows);
    }

    placeWall(posi: Position): void {
        if(!this.isAValidPosition(posi)) return;
        const wallInPosi = `${posi.x},${posi.y}`;
        if(!this.hasWall(posi)) this.walls.add(wallInPosi);
    }

    hasWall(posi: Position): boolean{
        return this.walls.has(`${posi.x},${posi.y}`);
    }


}

