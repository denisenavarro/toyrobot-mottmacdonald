"use strict";
/**
 * The Game class acts like a connector between the GameBoard and the Robot.
 * With the text commands it receives, it validates them and runs the corresponding action.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Game = void 0;
const Robot_1 = require("./Robot");
const Position_1 = require("./Position");
const Direction_1 = require("./Direction");
const CommandTypes_1 = require("./CommandTypes");
class Game {
    constructor(gameBoard, robot) {
        this.gameBoard = gameBoard;
        this.robot = robot;
    }
    //Places the robot in the board if the position passed is valid, if 
    // the robot is already on the board it repositions it and if there is no robot
    // it creates one.
    placeRobotInBoard(posi, direc) {
        if (!this.gameBoard.isAValidPosition(posi))
            return;
        if (!this.robot)
            this.robot = new Robot_1.Robot(posi, direc);
        else
            this.robot.setPosition(posi, direc);
    }
    //Function that executes every single action that exists in the CommandTypes passed by the user
    //It returns a string if the action is REPORT
    evaluate(input) {
        const [command, arg] = input.trim().split(" ");
        const cmd = command.toUpperCase();
        //Validation of the command
        const validCommand = Object.values(CommandTypes_1.CommandTypes);
        if (!validCommand.includes(cmd))
            return;
        if (cmd === CommandTypes_1.CommandTypes.Place_Robot || cmd === CommandTypes_1.CommandTypes.Place_Wall) {
            if (!arg)
                return;
            const [col, row, direc] = arg.split(",").map(s => s.trim());
            const x = Number(col) - 1;
            const y = Number(row) - 1;
            if (isNaN(x) || isNaN(y))
                return;
            const posi = new Position_1.Position(x, y);
            if (cmd === CommandTypes_1.CommandTypes.Place_Wall) {
                if (this.robot && this.robot.getPosition()?.x === x && this.robot.getPosition()?.y === y)
                    return;
                this.gameBoard.placeWall(posi);
                return;
            }
            const direction = Direction_1.DirectionsUtils.fromString(direc);
            if (direction === undefined)
                return;
            this.placeRobotInBoard(posi, direction);
        }
        else if (cmd === CommandTypes_1.CommandTypes.Move)
            this.robot?.moveToPlace(this.gameBoard);
        else if (cmd === CommandTypes_1.CommandTypes.Left)
            this.robot?.rotationToLeft();
        else if (cmd === CommandTypes_1.CommandTypes.Right)
            this.robot?.rotationToRight();
        else if (cmd === CommandTypes_1.CommandTypes.Report) {
            if (!this.robot)
                return;
            const report = this.robot.report();
            return report;
        }
    }
    // This function runs a sequence of commands in the order the user introduces them.
    execute(commands) {
        for (const command of commands)
            this.evaluate(command);
    }
}
exports.Game = Game;
