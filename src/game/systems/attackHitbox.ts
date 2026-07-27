import type { RuntimePlayer } from '../types/player.type';
import type { RuntimeEnvironment } from '../types/environment.type';
import { getEnvironmentAABB } from './environment';
import { aabbIntersect } from './collision';
import { applyDamageToEnvironment } from './environment';

export type AttackHitbox = { x: number; y: number; w: number; h: number };

const ATTACK_HIT_FRAME = 2;
const HITBOX_W = 24;
const HITBOX_H = 12;
const DAMAGE_PER_HIT = 1;

export function getAttackHitboxes(player: RuntimePlayer): AttackHitbox[] {
    if (player.currentState !== 'attack') return [];
    if (player.frameIndex !== ATTACK_HIT_FRAME) return [];

    const dir = player.facing === 'right' ? 1 : -1;
    const xOffset = dir * (player.width / 2 + HITBOX_W / 2 + 2);
    const cx = player.x + xOffset;
    const cy = player.y;

    return [
        {
            x: cx - HITBOX_W / 2,
            y: cy - HITBOX_H / 2,
            w: HITBOX_W,
            h: HITBOX_H
        }
    ];
}

export function processAttackHitboxes(
    player: RuntimePlayer,
    envs: RuntimeEnvironment[],
    damage = DAMAGE_PER_HIT
): void {
    const boxes = getAttackHitboxes(player);
    if (!boxes.length) return;

    for (const box of boxes) {
        for (const env of envs) {
            if (!env.id) continue;
            if (env.destroyed) continue;
            if (!env.hp && env.hp !== 0) continue;
            // avoid double-hit per attack
            if (player._hitTargets && player._hitTargets.has(env.id)) continue;

            const envAabb = getEnvironmentAABB(env);
            const hitAabb = { x: box.x, y: box.y, w: box.w, h: box.h };
            if (aabbIntersect(hitAabb as any, envAabb)) {
                const destroyed = applyDamageToEnvironment(env, damage);
                if (player._hitTargets) player._hitTargets.add(env.id);
            }
        }
    }
}

export default { getAttackHitboxes, processAttackHitboxes };
