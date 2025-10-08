/**
 * TODO: Add comments about the code
 */

export class Position {
    constructor(public x: number, public y: number){

    }

    replication(): Position{
        const pos = new Position(this.x, this.y);
        return pos;
    }

    updatePos(nx: number, ny: number): void {
        this.x += nx;
        this.y += ny;
    }
}

