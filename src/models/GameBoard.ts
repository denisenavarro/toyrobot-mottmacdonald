/**
 * TODO: Add comments about the code
 */

import { Position } from "./Position";

export interface Board{
    isAValidPosition(posi: Position): boolean;
}

export class GameBoard implements Board{
    private readonly rows: number;
    private readonly cols: number;

    constructor(rows=5, cols=5){
        this.rows=rows;
        this.cols=cols;
    }

    isAValidPosition(posi: Position): boolean {
        const x = posi.x
        const y = posi.y

        return !(x<0 || y<0 || x>=this.cols || y>=this.rows);
    }
}

