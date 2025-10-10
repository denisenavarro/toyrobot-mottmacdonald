"use strict";
/**
 * Enum created to have all the valid commands accepted by the toy robot.
 * This way also we prevent for possible typos.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommandTypes = void 0;
var CommandTypes;
(function (CommandTypes) {
    CommandTypes["Move"] = "MOVE";
    CommandTypes["Place_Robot"] = "PLACE_ROBOT";
    CommandTypes["Place_Wall"] = "PLACE_WALL";
    CommandTypes["Left"] = "LEFT";
    CommandTypes["Right"] = "RIGHT";
    CommandTypes["Report"] = "REPORT";
})(CommandTypes || (exports.CommandTypes = CommandTypes = {}));
