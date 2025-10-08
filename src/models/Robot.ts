/**
 * TODO: Add comments about the code
 */

import { Position } from "./Position";
import { Direction, DirectionsUtils } from "./Direction";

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

    moveToPlace(newPosi?: Position){
        if(!newPosi) return false;
        this.posi = newPosi;
        return true;
    }

    private followingPosition(): Position{
        const following = this.posi!.replication();
        if(this.direc === Direction.North) following.updatePos(0,1);
        else if(this.direc === Direction.East) following.updatePos(1,0);
        else if(this.direc === Direction.South) following.updatePos(0,-1);
        else if(this.direc === Direction.West) following.updatePos(-1,0);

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

    report(): String{
        if (!this.posi || this.direc === undefined) return "The robot was not placed.";
        return `${this.posi.x},${this.posi.y},${Direction[this.direc].toUpperCase()}`;
    }
}

