/**
 * TODO: Add comments about the code
 */

export enum Direction {
    North = 0,
    East = 1,
    South = 2,
    West = 3
}

export namespace DirectionsUtils{
    const allDirections = [
        Direction.North,
        Direction.East,
        Direction.South,
        Direction.West
    ];


    export function getDirectionByIndex(index: number): Direction {
        const normalized = (allDirections.length + (index % allDirections.length)) % allDirections.length;
        return allDirections[normalized];
    }

    export function rightDirection(direction: Direction): Direction {
        const newIndex = (direction + 1) % allDirections.length;
        return getDirectionByIndex(newIndex);
    }

    export function leftDirection(direction: Direction): Direction {
        const newIndex = (direction - 1 + allDirections.length) % allDirections.length;
        return getDirectionByIndex(newIndex);
    }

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

    export function toString(direction: Direction): string {
        return Direction[direction];
    }
}

