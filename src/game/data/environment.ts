import tree from '@assets/images/environment/tree.png';
import type { EnvironmentData } from '../types/environment.type';

export const environmentData: EnvironmentData[] = [
    // Position the tree just to the right of the player's spawn so it
    // blocks horizontal movement. Player spawn is at (10,40) with
    // width 32. Use a slightly larger environment sprite: width 48,
    // height 64 so it reads as 'a little bigger than the player'.
    // Left edge = player's right edge (26), so center x = 26 + 48/2 = 50.
    {
        id: 'tree-1',
        x: 80,
        y: 40,
        width: 48,
        height: 64,
        src: tree,
        // placeholder collider slightly inset from sprite bounds
        collider: { xOffset: 0, yOffset: 8, w: 40, h: 56 },
        // make this environment damageable for testing (hp integer)
        hp: 2
    }
];

export type { EnvironmentData };

export default environmentData;
