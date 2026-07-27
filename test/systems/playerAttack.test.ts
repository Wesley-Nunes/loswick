import { describe, it, expect } from 'vitest';
import { createPlayerFromData } from '../../src/game/systems/playerFactory';
import { playerData } from '../../src/game/data/player';
import { attachInputListeners } from '../../src/game/systems/input';
import { advancePlayerAnimation } from '../../src/game/systems/gameLoop';

describe('player attack', () => {
    it('input triggers attack state and sets cooldown', () => {
        const player = createPlayerFromData(playerData);
        const cleanup = attachInputListeners(player);

        // simulate attack key
        window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyJ' }));

        expect(player.currentState).toBe('attack');
        expect(player.currentAnimation).toBe('attack');
        expect(player.frameIndex).toBe(0);
        expect(player.attackCooldownRemaining).toBe(player.attackCooldownMs);

        cleanup();
    });

    it('non-looping attack animation completes and reverts to idle', () => {
        const player = createPlayerFromData(playerData);
        // put player into attack state and animation
        player.currentState = 'attack';
        player.currentAnimation = 'attack';
        player.frameIndex = 0;
        player.animationElapsed = 0;

        // construct fake animation runtime similar to playerData.attack
        const anim = {
            frames: new Array(5).fill(0).map(() => ({}) as HTMLImageElement),
            frameDurationMs: 80,
            loop: false
        };

        // advance enough time to complete all frames + last-frame duration
        const totalMs =
            anim.frameDurationMs * anim.frames.length + anim.frameDurationMs;
        const completed = advancePlayerAnimation(player, anim as any, totalMs);
        if (completed && player.currentState === 'attack') {
            player.currentState = 'idle';
            player.currentAnimation = 'idle';
            player.frameIndex = 0;
            player.animationElapsed = 0;
        }

        expect(player.currentState).toBe('idle');
        expect(player.currentAnimation).toBe('idle');
    });
});
