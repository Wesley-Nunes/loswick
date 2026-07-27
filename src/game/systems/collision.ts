import type { AABB, Overlap, MTV } from '../types/collision.type';

/**
 * Return true if two AABBs intersect. Touching edges do NOT count as intersection.
 */
export function aabbIntersect(a: AABB, b: AABB): boolean {
    return (
        a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
    );
}

/**
 * Return overlap amounts along each axis, or null if not intersecting.
 * overlapX is positive value of penetration along X (how much they overlap).
 */
export function getAABBOverlap(a: AABB, b: AABB): Overlap | null {
    if (!aabbIntersect(a, b)) return null;

    const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
    const overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    return { overlapX, overlapY };
}

/**
 * Compute the minimal translation vector (MTV) to separate a from b.
 * Returns dx,dy to add to 'a' to move it out of collision, and the normal.
 * If not intersecting, returns null.
 */
export function getMinimalTranslation(a: AABB, b: AABB): MTV | null {
    const overlap = getAABBOverlap(a, b);
    if (!overlap) return null;

    const { overlapX, overlapY } = overlap;

    // Choose the smallest penetration axis
    if (overlapX < overlapY) {
        // separate along X
        // determine direction: move left or right
        const aCenter = a.x + a.w / 2;
        const bCenter = b.x + b.w / 2;
        const dir = aCenter < bCenter ? -1 : 1;
        // dx to move a out of b
        const dx = dir * overlapX;
        return { dx, dy: 0, normalX: dir, normalY: 0 };
    } else {
        // separate along Y
        const aCenter = a.y + a.h / 2;
        const bCenter = b.y + b.h / 2;
        const dir = aCenter < bCenter ? -1 : 1;
        const dy = dir * overlapY;
        return { dx: 0, dy, normalX: 0, normalY: dir };
    }
}

export default {
    aabbIntersect,
    getAABBOverlap,
    getMinimalTranslation
};
