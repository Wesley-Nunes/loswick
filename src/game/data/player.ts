import idle1 from '@assets/images/sprites/hero/idle/hero-idle-1.png';
import idle2 from '@assets/images/sprites/hero/idle/hero-idle-2.png';
import idle3 from '@assets/images/sprites/hero/idle/hero-idle-3.png';
import idle4 from '@assets/images/sprites/hero/idle/hero-idle-4.png';

export const playerData = {
    spawnX: 10,
    spawnY: 40,
    width: 32,
    height: 32,
    animations: {
        idle: {
            frameSrcs: [idle1, idle2, idle3, idle4],
            frameDurationMs: 150
        }
    }
} as const;

export type PlayerData = typeof playerData;
