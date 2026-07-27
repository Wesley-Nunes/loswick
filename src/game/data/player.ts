import idle1 from '@assets/images/sprites/hero/idle/hero-idle-1.png';
import idle2 from '@assets/images/sprites/hero/idle/hero-idle-2.png';
import idle3 from '@assets/images/sprites/hero/idle/hero-idle-3.png';
import idle4 from '@assets/images/sprites/hero/idle/hero-idle-4.png';
import atk1 from '@assets/images/sprites/hero/attack/hero-attack-1.png';
import atk2 from '@assets/images/sprites/hero/attack/hero-attack-2.png';
import atk3 from '@assets/images/sprites/hero/attack/hero-attack-3.png';
import atk4 from '@assets/images/sprites/hero/attack/hero-attack-4.png';
import atk5 from '@assets/images/sprites/hero/attack/hero-attack-5.png';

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
        ,
        attack: {
            frameSrcs: [atk1, atk2, atk3, atk4, atk5],
            frameDurationMs: 80,
            // attack should play once
            loop: false
        }
    }
} as const;

export type PlayerData = typeof playerData;
