import { describe, it, expect } from 'vitest';
import { createPlayerFromData } from '../../src/game/systems/playerFactory';
import { playerData } from '../../src/game/data/player';
import {
    getAttackHitboxes,
    processAttackHitboxes
} from '../../src/game/systems/attackHitbox';
import { createRuntimeEnvironments } from '../../src/game/systems/environment';

describe('attack hitbox', () => {
    it('generates hitbox on frame 2 and respects facing', () => {
        const player = createPlayerFromData(playerData);
        player.currentState = 'attack';
        player.frameIndex = 2;
        player.facing = 'right';

        const boxesR = getAttackHitboxes(player);
        expect(boxesR.length).toBe(1);

        player.facing = 'left';
        const boxesL = getAttackHitboxes(player);
        expect(boxesL.length).toBe(1);
        // ensure boxes are mirrored (x not equal)
        expect(boxesR[0].x).not.toBe(boxesL[0].x);
    });

    it('damages environment once per attack and marks destroyed', () => {
        const player = createPlayerFromData(playerData);
        player.currentState = 'attack';
        player.frameIndex = 2;
        player._hitTargets = new Set<string>();

        const envs = createRuntimeEnvironments([
            {
                id: 't1',
                x: 50,
                y: 40,
                width: 48,
                height: 64,
                src: 't.png',
                collider: { xOffset: 0, yOffset: 8, w: 48, h: 56 },
                hp: 2
            }
        ]);

        processAttackHitboxes(player, envs);
        expect(envs[0].hp).toBe(1);
        expect(player._hitTargets!.has('t1')).toBe(true);

        // call again in same attack frame -> should not double-hit
        processAttackHitboxes(player, envs);
        expect(envs[0].hp).toBe(1);

        // simulate a second attack: clear hit targets and hit again
        player._hitTargets!.clear();
        processAttackHitboxes(player, envs);
        expect(envs[0].hp).toBe(0);
        expect(envs[0].destroyed).toBe(true);
    });
});
