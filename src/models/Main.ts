import readline from "readline";
import { Game } from "./Game";
import { GameBoard } from "./GameBoard";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("Toy Robot Simulator");
console.log("Available commands:");
console.log("PLACE_ROBOT row,col,facing");
console.log("PLACE_WALL row,col");
console.log("MOVE, LEFT, RIGHT, REPORT, EXIT");
console.log("Example: PLACE_ROBOT 2,3,NORTH");

const board = new GameBoard(5, 5); 
const game = new Game(board); 

function prompt(): void {
  rl.question(": ", (input) => {
    const _input = input.trim();

    if (!_input) {
      prompt();
      return;
    }

    if (_input.toUpperCase() === "EXIT") {
      console.log("Exiting simulator...");
      rl.close();
      return;
    }

    try {
      const result = game.evaluate(_input);
      if (result !== undefined) console.log(result);
    } catch (err: any) {
      console.log("Error:", err.message || "Unknown error");
    }

    prompt(); 
  });
}


prompt();