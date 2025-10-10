"use strict";
/**
 * This file provides a CLI that lets the user interact with the Toy Robot Game in real time.
 * The game will continue till the user execute the command EXIT.
 * It uses Node's readline module in order to have an interactive console input.
 * All the commands that the user introduces will be managed by the Game class.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline_1 = __importDefault(require("readline"));
const Game_1 = require("./Game");
const GameBoard_1 = require("./GameBoard");
const rl = readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
console.log(`
Toy Robot Simulator
Available commands:
  • PLACE_ROBOT row,col,facing
  • PLACE_WALL row,col
  • MOVE, LEFT, RIGHT, REPORT, EXIT
Example:
  PLACE_ROBOT 2,3,NORTH
`);
//Initialize the borard to its corresponding size 5x5
const board = new GameBoard_1.GameBoard(5, 5);
const game = new Game_1.Game(board);
//This function is called in a recursively way in order to process each command and to have an interactive session in the game.
function prompt() {
    rl.question(": ", (input) => {
        const _input = input.trim();
        if (!_input) {
            prompt();
            return;
        }
        if (_input.toUpperCase() === "EXIT") {
            console.log("Exiting game simulator...Bye bye :)");
            rl.close();
            return;
        }
        try {
            const result = game.evaluate(_input);
            if (result !== undefined)
                console.log(result);
        }
        catch (err) {
            console.log("Error:", err.message || "Unknown error");
        }
        prompt();
    });
}
prompt();
