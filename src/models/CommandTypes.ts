/**
 * Enum created to have all the valid commands accepted by the toy robot.
 * This way also we prevent for possible typos.
 */

export enum CommandTypes {
    Move = "MOVE", 
    Place_Robot = "PLACE_ROBOT",
    Place_Wall = "PLACE_WALL",
    Left = "LEFT",
    Right = "RIGHT",
    Report = "REPORT"
}