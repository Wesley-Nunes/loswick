import { describe, it, expect } from 'vitest';
import { createPlayerFromData } from '../../src/game/systems/playerFactory';
import { playerData } from '../../src/game/data/player';
import { createRuntimeEnvironments } from '../../src/game/systems/environment';
import { resolvePlayerEnvironmentCollisions } from '../../src/game/systems/collisionResolver';
import type { RuntimeEnvironment } from '../../src/game/types/environment.type';

describe('collisionResolver', () => {
    it('prevents player from passing through tree horizontally', () => {
        const player = createPlayerFromData(playerData);

        // sanity: initial player.x and right edge
        expect(player.x).toBe(playerData.spawnX);

        const envs = createRuntimeEnvironments([
            {
                id: 'tree-test',
                x: 50,
                y: 40,
                width: 48,
                height: 64,
                src: 'tree.png',
                collider: { xOffset: 0, yOffset: 8, w: 48, h: 56 }
            }
        ]) as RuntimeEnvironment[];

        // simulate a move to the right into the tree
        player.vx = 3;
        player.x += player.vx;

        // resolve
        resolvePlayerEnvironmentCollisions(player, envs);

        // after resolution, player.vx should be zero and player.x restored to spawn
        expect(player.vx).toBe(0);
        expect(player.x).toBe(playerData.spawnX);
    });

    it('does nothing when no overlap exists', () => {
        const player = createPlayerFromData(playerData);
        const envs = createRuntimeEnvironments([
            {
                id: 'far',
                x: 300,
                y: 300,
                width: 48,
                height: 64,
                src: 'tree.png',
                collider: { xOffset: 0, yOffset: 8, w: 48, h: 56 }
            }
        ]) as RuntimeEnvironment[];

        player.vx = 3;
        player.x += player.vx;
        resolvePlayerEnvironmentCollisions(player, envs);

        // not colliding, so vx remains and x remains moved
        expect(player.vx).toBe(3);
        expect(player.x).toBe(playerData.spawnX + 3);
    });
});
