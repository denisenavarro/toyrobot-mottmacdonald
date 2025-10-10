/**
 * The Robot class represents the subject that moves across the Game Board.
 * It keeps track of its current position, facing direction and also has methods to move, change orientation and report the current state.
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
    // Updates the robot's position and facing direction
    // Returns true if the parameters are valid and has updated its state correctly, if not returns false
    setPosition(posi: Position, direc: Direction): boolean {
        if (!posi || direc === undefined) return false;
        this.posi = posi;
        this.direc = direc;
        return true;
    }

    /*Getters */
    //If it exists it returns the current position of the toy robot.
    getPosition(): Position | undefined {
        return this.posi;
    }

    //If it exists it returns the current facing direction of the toy robot.
    getDirection(): Direction | undefined {
        return this.direc;
    }

    //The robot moves one step forward if it's possible, if the robot is not placed or there is a wall the movement is ignored.
    moveToPlace(board: GameBoard): boolean{
        if (!this.posi || this.direc === undefined) return false;

        const following = this.followingPosition();
        if(board.hasWall(following)) return false;
        this.posi = following;
        return true;
    }

    //Calculation of the next position based on the current direction
    //Wraps around the edges so the toy robot reappears on the opposite side.
    private followingPosition(): Position{
        const following = this.posi!.replication();
        if(this.direc === Direction.North) following.updatePos(0,1);
        else if(this.direc === Direction.East) following.updatePos(1,0);
        else if(this.direc === Direction.South) following.updatePos(0,-1);
        else if(this.direc === Direction.West) following.updatePos(-1,0);

        const max = 5;
        //Wrapping logic
        if (following.x < 0) following.x = max - 1;
        else if (following.x >= max) following.x = 0;
        if (following.y < 0) following.y = max - 1;
        else if (following.y >= max) following.y = 0;

        return following;
    }

    //Rotates the robot 90° to the left (clockwise)
    rotationToLeft(): boolean{
        if(this.direc === undefined) return false;
        this.direc = DirectionsUtils.leftDirection(this.direc);
        return true;
    }

    //Rotates the robot 90° to the right (clockwise)
    rotationToRight(): boolean{
        if(this.direc === undefined) return false;
        this.direc = DirectionsUtils.rightDirection(this.direc);
        return true;
    }

    // Reports the current state of the robot: position and facing direction
    // Example: 2,3,NORTH
    // It also handles if the robot has not been placed yet.
    report(): string{
        if (!this.posi || this.direc === undefined) return "The robot was not placed.";
        return `${this.posi.x+1},${this.posi.y+1},${Direction[this.direc].toUpperCase()}`;
    }
}

