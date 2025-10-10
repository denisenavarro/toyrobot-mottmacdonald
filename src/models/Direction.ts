/**
 * This enum represents the possible 4 facings for the toy robot.
 * I have decided to order them clockwise to allow an easy rotation.
 */

export enum Direction {
    North = 0,
    East = 1,
    South = 2,
    West = 3
}

//Namespace created to dentralize all the operations that have to be done with directions
export namespace DirectionsUtils{
    const allDirections = [
        Direction.North,
        Direction.East,
        Direction.South,
        Direction.West
    ];

    //Function that normalizes a numeric index to validate it maps a correct direction
    //Example: If we turn left and we are facing North it turns West.
    export function getDirectionByIndex(index: number): Direction {
        const normalized = (allDirections.length + (index % allDirections.length)) % allDirections.length;
        return allDirections[normalized];
    }

    //Function that returns the direction when the toy robot turns right
    //Example: North [0] - East [1] - South [2] - West [3] - North [0]...
    export function rightDirection(direction: Direction): Direction {
        const newIndex = (direction + 1) % allDirections.length;
        return getDirectionByIndex(newIndex);
    }

    //Function that returns the direction when the toy robot turns left
    //Example: North [0] - West [3] - South [2] - East [1] - North [0]...
    export function leftDirection(direction: Direction): Direction {
        const newIndex = (direction - 1 + allDirections.length) % allDirections.length;
        return getDirectionByIndex(newIndex);
    }

    //Function that turns a string to the Direction enum.
    //I turned the input into upperCase to ensure the case-insensitives commands
    //And if the direction is not valid will return undefined and it will ignore them.
    export function fromString(value: string): Direction | undefined {
        const key = value.trim().toUpperCase();
        switch (key) {
            case "NORTH": return Direction.North;
            case "EAST":  return Direction.East;
            case "SOUTH": return Direction.South;
            case "WEST":  return Direction.West;
            default: return undefined;
        }
    }

}

