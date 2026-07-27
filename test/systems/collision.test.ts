import { describe, it, expect } from 'vitest';
import {
    aabbIntersect,
    getAABBOverlap,
    getMinimalTranslation
} from '../../src/game/systems/collision';

describe('collision.aabbIntersect', () => {
    it('detects non-overlap when boxes are separate', () => {
        const a = { x: 0, y: 0, w: 10, h: 10 };
        const b = { x: 20, y: 0, w: 10, h: 10 };
        expect(aabbIntersect(a, b)).toBe(false);
    });

    it('detects overlap when boxes overlap', () => {
        const a = { x: 0, y: 0, w: 10, h: 10 };
        const b = { x: 5, y: 5, w: 10, h: 10 };
        expect(aabbIntersect(a, b)).toBe(true);
    });

    it('touching edges are not considered overlap', () => {
        const a = { x: 0, y: 0, w: 10, h: 10 };
        const b = { x: 10, y: 0, w: 10, h: 10 };
        expect(aabbIntersect(a, b)).toBe(false);
    });
});

describe('collision.getAABBOverlap', () => {
    it('returns correct overlap amounts', () => {
        const a = { x: 0, y: 0, w: 10, h: 10 };
        const b = { x: 5, y: 3, w: 10, h: 10 };
        const ov = getAABBOverlap(a, b);
        expect(ov).not.toBeNull();
        expect(ov!.overlapX).toBe(5);
        expect(ov!.overlapY).toBe(7);
    });
});

describe('collision.getMinimalTranslation', () => {
    it('returns minimal translation along X when X penetration smaller', () => {
        const a = { x: 0, y: 0, w: 10, h: 10 };
        const b = { x: 8, y: 0, w: 10, h: 20 };
        const mtv = getMinimalTranslation(a, b);
        expect(mtv).not.toBeNull();
        // overlapX = min(10,18)-max(0,8)=2 ; overlapY = min(10,20)-max(0,0)=10 -> X smaller
        expect(mtv!.dx === -2 || mtv!.dx === 2).toBe(true);
        expect(mtv!.dy).toBe(0);
    });

    it('returns minimal translation along Y when Y penetration smaller', () => {
        const a = { x: 0, y: 0, w: 10, h: 10 };
        const b = { x: 0, y: 8, w: 20, h: 10 };
        const mtv = getMinimalTranslation(a, b);
        expect(mtv).not.toBeNull();
        // overlapX = 10, overlapY = 2 -> Y smaller
        expect(mtv!.dx).toBe(0);
        expect(mtv!.dy === -2 || mtv!.dy === 2).toBe(true);
    });
});
