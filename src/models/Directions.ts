/**
 * TODO: Add comments about the code
 */

export enum Directions {
    North = 0,
    East = 1,
    South = 2,
    West = 3
}

export namespace DirectionsUtils{
    const allDirections = [
        Directions.North,
        Directions.East,
        Directions.South,
        Directions.West
    ];


    export function getDirectionByIndex(index: number): Directions {
        const normalized = (allDirections.length + (index % allDirections.length)) % allDirections.length;
        return allDirections[normalized];
    }

    export function rightDirection(direction: Directions): Directions {
        const newIndex = (direction + 1) % allDirections.length;
        return getDirectionByIndex(newIndex);
    }

    export function leftDirection(direction: Directions): Directions {
        const newIndex = (direction - 1 + allDirections.length) % allDirections.length;
        return getDirectionByIndex(newIndex);
    }

    export function fromString(value: string): Directions | undefined {
        const key = value.trim().toUpperCase();
        switch (key) {
            case "NORTH": return Directions.North;
            case "EAST":  return Directions.East;
            case "SOUTH": return Directions.South;
            case "WEST":  return Directions.West;
            default: return undefined;
        }
    }

    export function toString(direction: Directions): string {
        return Directions[direction];
    }
}

