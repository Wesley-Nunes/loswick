import type { RuntimePlayer } from '../types/player.type';
import type { RuntimeEnvironment } from '../types/environment.type';
import type { AABB } from '../types/collision.type';

import { aabbIntersect, getMinimalTranslation } from './collision';
import { getEnvironmentAABB } from './environment';

export function getPlayerAABB(player: RuntimePlayer): AABB {
    return {
        x: player.x - player.width / 2,
        y: player.y - player.height / 2,
        w: player.width,
        h: player.height
    };
}

/**
 * Resolve collisions between player and environment colliders.
 * Mutates `player` to separate it from any overlapping environment AABBs.
 */
export function resolvePlayerEnvironmentCollisions(
    player: RuntimePlayer,
    envs: RuntimeEnvironment[]
): void {
    for (const env of envs) {
        // ignore destroyed objects
        if (env.destroyed) continue;
        const pa = getPlayerAABB(player);
        const ea = getEnvironmentAABB(env);

        if (!aabbIntersect(pa, ea)) continue;

        const mtv = getMinimalTranslation(pa, ea);
        if (!mtv) continue;

        // mtv.dx, mtv.dy are values to add to 'a' to separate it from 'b'
        // apply them directly to player's center coordinates
        if (mtv.dx !== 0) {
            player.x += mtv.dx;
            // stop horizontal velocity so player doesn't re-penetrate immediately
            player.vx = 0;
        }

        if (mtv.dy !== 0) {
            player.y += mtv.dy;
            // if player has vertical velocity, zero it
            if ((player as any).vy !== undefined) {
                (player as any).vy = 0;
            }
        }
    }
}

export default { getPlayerAABB, resolvePlayerEnvironmentCollisions };
