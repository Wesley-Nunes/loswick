/**
 * Axis-Aligned Bounding Box types.
 * Coordinate convention: top-left origin (x = left, y = top), w = width, h = height.
 */
export type AABB = {
    x: number;
    y: number;
    w: number;
    h: number;
};

export type Collider = AABB & {
    id?: string;
    isSolid?: boolean;
    oneWay?: boolean;
    layer?: number;
};

export type Overlap = {
    overlapX: number;
    overlapY: number;
};

export type MTV = {
    dx: number;
    dy: number;
    normalX: number;
    normalY: number;
};
