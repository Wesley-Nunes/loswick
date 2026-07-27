import { describe, it, expect } from 'vitest';
import { createPlayerFromData } from '../../src/game/systems/playerFactory';
import { playerData } from '../../src/game/data/player';

describe('playerFactory', () => {
    it('returns a runtime player with expected defaults', () => {
        const p = createPlayerFromData(playerData);
        expect(p.x).toBe(playerData.spawnX);
        expect(p.y).toBe(playerData.spawnY);
        expect(p.width).toBe(playerData.width);
        expect(p.height).toBe(playerData.height);
        expect(p.currentAnimation).toBe('idle');
        expect(p.frameIndex).toBe(0);
        expect(p.vx).toBe(0);
        expect(p.moveLeft).toBe(false);
        expect(p.moveRight).toBe(false);
    });

    it('returns independent objects on each call', () => {
        const a = createPlayerFromData(playerData);
        const b = createPlayerFromData(playerData);
        a.vx = 5;
        expect(b.vx).toBe(0);
    });
});
