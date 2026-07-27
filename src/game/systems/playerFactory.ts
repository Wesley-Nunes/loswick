import type { RuntimePlayer } from '../types/player.type';
import type { PlayerData } from '../data/player';

export function createPlayerFromData(data: PlayerData): RuntimePlayer {
    return {
        x: data.spawnX,
        y: data.spawnY,
        width: data.width,
        height: data.height,
        currentState: 'idle',
        frameIndex: 0,
        currentAnimation: 'idle',
        animationElapsed: 0,

        // movement defaults for scenario 1
        vx: 0,
        moveLeft: false,
        moveRight: false
        ,
        // attack timing defaults
        attackCooldownMs: 300,
        attackCooldownRemaining: 0,
        // facing and per-attack hit tracking
        facing: 'right',
        _hitTargets: new Set<string>()
    };
}
