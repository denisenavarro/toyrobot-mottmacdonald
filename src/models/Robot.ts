/**
 * TODO: Add comments about the code
 */

import { Position } from "./Position";
import { Direction, DirectionsUtils } from "./Direction";
import { GameBoard } from "./GameBoard";

export class Robot{
    private posi?: Position;
    private direc?: Direction;

    constructor(posi?: Position, direc?: Direction){
        if(posi && (direc !== undefined)) {
            this.posi = posi;
            this.direc = direc;
        }
    }

    /*Setter */
    setPosition(posi: Position, direc: Direction): boolean {
        if (!posi || direc === undefined) return false;
        this.posi = posi;
        this.direc = direc;
        return true;
    }

    /*Getters */
    getPosition(): Position | undefined {
        return this.posi;
    }

    getDirection(): Direction | undefined {
        return this.direc;
    }

    moveToPlace(board: GameBoard): boolean{
        if (!this.posi || this.direc === undefined) return false;

        const following = this.followingPosition();
        if(board.hasWall(following)) return false;
        this.posi = following;
        return true;
    }

    private followingPosition(): Position{
        const following = this.posi!.replication();
        if(this.direc === Direction.North) following.updatePos(0,1);
        else if(this.direc === Direction.East) following.updatePos(1,0);
        else if(this.direc === Direction.South) following.updatePos(0,-1);
        else if(this.direc === Direction.West) following.updatePos(-1,0);

        const max = 5;
        if (following.x < 0) following.x = max - 1;
        else if (following.x >= max) following.x = 0;
        if (following.y < 0) following.y = max - 1;
        else if (following.y >= max) following.y = 0;

        return following;
    }

    rotationToLeft(): boolean{
        if(this.direc === undefined) return false;
        this.direc = DirectionsUtils.leftDirection(this.direc);
        return true;
    }

    rotationToRight(): boolean{
        if(this.direc === undefined) return false;
        this.direc = DirectionsUtils.rightDirection(this.direc);
        return true;
    }

    report(): string{
        if (!this.posi || this.direc === undefined) return "The robot was not placed.";
        return `${this.posi.x+1},${this.posi.y+1},${Direction[this.direc].toUpperCase()}`;
    }
}

