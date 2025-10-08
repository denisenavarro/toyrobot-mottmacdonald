/**
 * TODO: Add comments about the code
 */

export class Positions {
    constructor(public x: number, public y: number){

    }

    replication(): Positions{
        const pos = new Positions(this.x, this.y);
        return pos;
    }

    updatepos(nx: number, ny: number): void {
        this.x += nx;
        this.y += ny;
    }
}

