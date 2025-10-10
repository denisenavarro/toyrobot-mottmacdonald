/**
 * The Game class acts like a connector between the GameBoard and the Robot.
 * With the text commands it receives, it validates them and runs the corresponding action.
 */

import { GameBoard } from "./GameBoard";
import { Robot } from "./Robot";
import { Position } from "./Position";
import { Direction, DirectionsUtils } from "./Direction";
import { CommandTypes } from "./CommandTypes";


export class Game {
    private readonly gameBoard: GameBoard;
    private robot?: Robot;

    constructor(gameBoard: GameBoard, robot?: Robot){
        this.gameBoard = gameBoard;
        this.robot = robot;
    }

    //Places the robot in the board if the position passed is valid, if 
    // the robot is already on the board it repositions it and if there is no robot
    // it creates one.
    placeRobotInBoard(posi: Position, direc: Direction): void{
        if(!this.gameBoard.isAValidPosition(posi)) return;
        if(!this.robot) this.robot = new Robot(posi, direc);
        else this.robot.setPosition(posi, direc);
    }

    //Function that executes every single action that exists in the CommandTypes passed by the user
    //It returns a string if the action is REPORT
    evaluate(input: string): string | void {
        const [command, arg] = input.trim().split(" ");
        const cmd = command.toUpperCase();

        //Validation of the command
        const validCommand = Object.values(CommandTypes);
        if(!validCommand.includes(cmd as CommandTypes)) return;

        if (cmd === CommandTypes.Place_Robot || cmd === CommandTypes.Place_Wall) {
            if(!arg) return;

            const [col, row, direc] = arg.split(",").map(s => s.trim());
            const x = Number(col) - 1;
            const y =  Number(row) - 1;

            if (isNaN(x) || isNaN(y)) return;

            const posi = new Position(x, y);

            if(cmd === CommandTypes.Place_Wall){
                if (this.robot && this.robot.getPosition()?.x === x && this.robot.getPosition()?.y === y) return;
                this.gameBoard.placeWall(posi);
                return;
            }

            const direction =  DirectionsUtils.fromString(direc);
            if(direction === undefined) return;
            this.placeRobotInBoard(posi, direction!);

        }

        else if(cmd === CommandTypes.Move) this.robot?.moveToPlace(this.gameBoard);
        
        else if(cmd === CommandTypes.Left) this.robot?.rotationToLeft();
        
        else if(cmd === CommandTypes.Right) this.robot?.rotationToRight();

        else if(cmd === CommandTypes.Report){
            if(!this.robot) return;
            const report = this.robot.report();
            return report;
        }

    }

    // This function runs a sequence of commands in the order the user introduces them.
    execute(commands: string[]): void{
        for(const command of commands) this.evaluate(command);
    }

    

}