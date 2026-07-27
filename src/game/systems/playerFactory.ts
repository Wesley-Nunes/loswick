import type { Player } from '../types/player.type';
import type { PlayerData } from '../data/player';

export function createPlayerFromData(data: PlayerData): Player {
    return {
        x: data.spawnX,
        y: data.spawnY,
        width: data.width,
        height: data.height,
        currentState: 'idle',
        frameIndex: 0,
        currentAnimation: 'idle',
        animationElapsed: 0
    };
}
