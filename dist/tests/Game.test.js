"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Game_1 = require("../models/Game");
const GameBoard_1 = require("../models/GameBoard");
const CommandTypes_1 = require("../models/CommandTypes");
describe("Toy Robot Test Game", () => {
    function runGame(commands) {
        const game = new Game_1.Game(new GameBoard_1.GameBoard());
        let result = undefined;
        for (const command of commands) {
            const output = game.evaluate(command);
            if (command.trim().toUpperCase() === CommandTypes_1.CommandTypes.Report && output)
                result = output;
        }
        return result;
    }
    test("Example 1: should print 1,4,EAST", () => {
        const commands = [
            `${CommandTypes_1.CommandTypes.Place_Robot} 3,3,NORTH`,
            `${CommandTypes_1.CommandTypes.Place_Wall} 3,5`,
            CommandTypes_1.CommandTypes.Move,
            CommandTypes_1.CommandTypes.Move,
            CommandTypes_1.CommandTypes.Right,
            CommandTypes_1.CommandTypes.Move,
            CommandTypes_1.CommandTypes.Move,
            CommandTypes_1.CommandTypes.Move,
            CommandTypes_1.CommandTypes.Report
        ];
        expect(runGame(commands)).toBe("1,4,EAST");
    });
    test("Example 2: should print 3,2,EAST", () => {
        const commands = [
            `${CommandTypes_1.CommandTypes.Place_Robot} 2,2,WEST`,
            `${CommandTypes_1.CommandTypes.Place_Wall} 1,1`,
            `${CommandTypes_1.CommandTypes.Place_Wall} 2,2`,
            `${CommandTypes_1.CommandTypes.Place_Wall} 1,3`,
            CommandTypes_1.CommandTypes.Left,
            CommandTypes_1.CommandTypes.Left,
            CommandTypes_1.CommandTypes.Move,
            CommandTypes_1.CommandTypes.Report
        ];
        expect(runGame(commands)).toBe("3,2,EAST");
    });
    test("Example 3: MOVE wraps around edges correctly", () => {
        const commands = [
            `${CommandTypes_1.CommandTypes.Place_Robot} 1,1,SOUTH`,
            CommandTypes_1.CommandTypes.Move,
            CommandTypes_1.CommandTypes.Report
        ];
        expect(runGame(commands)).toBe("1,5,SOUTH");
    });
    test("Example 4: Invalid PLACE_ROBOT ignored", () => {
        const commands = [
            `${CommandTypes_1.CommandTypes.Place_Robot} 6,2,NORTH`,
            CommandTypes_1.CommandTypes.Report
        ];
        expect(runGame(commands)).toBeUndefined();
    });
    test("Example 5: Invalid facing ignored", () => {
        const commands = [
            `${CommandTypes_1.CommandTypes.Place_Robot} 2,2,CENTER`,
            CommandTypes_1.CommandTypes.Report
        ];
        expect(runGame(commands)).toBeUndefined();
    });
    test("Example 6: Second PLACE_ROBOT repositions existing robot", () => {
        const commands = [
            `${CommandTypes_1.CommandTypes.Place_Robot} 1,1,NORTH`,
            `${CommandTypes_1.CommandTypes.Place_Robot} 5,5,EAST`,
            CommandTypes_1.CommandTypes.Report
        ];
        expect(runGame(commands)).toBe("5,5,EAST");
    });
    test("Example 7: Cannot place wall on robot or existing wall", () => {
        const game = new Game_1.Game(new GameBoard_1.GameBoard());
        // Place robot and wall
        game.evaluate(`${CommandTypes_1.CommandTypes.Place_Robot} 2,2,NORTH`);
        game.evaluate(`${CommandTypes_1.CommandTypes.Place_Wall} 2,2`); // ignored because robot there
        game.evaluate(`${CommandTypes_1.CommandTypes.Place_Wall} 3,3`); // added
        game.evaluate(`${CommandTypes_1.CommandTypes.Place_Wall} 3,3`); // ignored duplicate
        const result = game.evaluate(CommandTypes_1.CommandTypes.Report);
        expect(result).toBe("2,2,NORTH");
    });
    test("Example 8: LEFT/RIGHT ignored before placing robot", () => {
        const game = new Game_1.Game(new GameBoard_1.GameBoard());
        game.evaluate(CommandTypes_1.CommandTypes.Left);
        game.evaluate(CommandTypes_1.CommandTypes.Right);
        const result = game.evaluate(CommandTypes_1.CommandTypes.Report);
        expect(result).toBeUndefined();
    });
    test("Example 9: Multiple moves across edges wrap correctly", () => {
        const commands = [
            `${CommandTypes_1.CommandTypes.Place_Robot} 5,5,EAST`,
            CommandTypes_1.CommandTypes.Move,
            CommandTypes_1.CommandTypes.Move,
            CommandTypes_1.CommandTypes.Report
        ];
        expect(runGame(commands)).toBe("2,5,EAST");
    });
    test("Example 10: REPORT ignored before any robot placed", () => {
        const game = new Game_1.Game(new GameBoard_1.GameBoard());
        const result = game.evaluate(CommandTypes_1.CommandTypes.Report);
        expect(result).toBeUndefined();
    });
    test("Example 11: Robot cannot move into a wall", () => {
        const commands = [
            `${CommandTypes_1.CommandTypes.Place_Robot} 2,2,NORTH`,
            `${CommandTypes_1.CommandTypes.Place_Wall} 2,3`,
            CommandTypes_1.CommandTypes.Move,
            CommandTypes_1.CommandTypes.Report
        ];
        expect(runGame(commands)).toBe("2,2,NORTH");
    });
    test("Example 12: Invalid wall coordinates are ignored", () => {
        const game = new Game_1.Game(new GameBoard_1.GameBoard());
        game.evaluate(`${CommandTypes_1.CommandTypes.Place_Wall} 0,5`);
        game.evaluate(`${CommandTypes_1.CommandTypes.Place_Wall} 6,1`);
        game.evaluate(`${CommandTypes_1.CommandTypes.Place_Robot} 1,1,NORTH`);
        const result = game.evaluate(CommandTypes_1.CommandTypes.Report);
        expect(result).toBe("1,1,NORTH");
    });
    test("Example 13: Wraps around North and West edges", () => {
        const commands1 = [
            `${CommandTypes_1.CommandTypes.Place_Robot} 3,5,NORTH`,
            CommandTypes_1.CommandTypes.Move,
            CommandTypes_1.CommandTypes.Report
        ];
        expect(runGame(commands1)).toBe("3,1,NORTH");
        const commands2 = [
            `${CommandTypes_1.CommandTypes.Place_Robot} 1,3,WEST`,
            CommandTypes_1.CommandTypes.Move,
            CommandTypes_1.CommandTypes.Report
        ];
        expect(runGame(commands2)).toBe("5,3,WEST");
    });
});
