import type { AABB } from './collision.type';

export type EnvironmentData = {
    id?: string;
    x: number; // center x
    y: number; // center y
    width: number;
    height: number;
    src: string;
    collider?: {
        xOffset?: number; // offset from center
        yOffset?: number;
        w: number;
        h: number;
    };
};

export type RuntimeEnvironment = EnvironmentData & {
    img: HTMLImageElement | null;
    // optional gameplay fields
    hp?: number;
    destroyed?: boolean;
};

// compute AABB for an environment using its center coords and optional collider
export function getEnvironmentAABB(env: RuntimeEnvironment): AABB {
    if (env.collider) {
        const cx = env.x + (env.collider.xOffset || 0);
        const cy = env.y + (env.collider.yOffset || 0);
        return {
            x: cx - env.collider.w / 2,
            y: cy - env.collider.h / 2,
            w: env.collider.w,
            h: env.collider.h
        };
    }

    // default: use sprite bounds
    return {
        x: env.x - env.width / 2,
        y: env.y - env.height / 2,
        w: env.width,
        h: env.height
    };
}

export default EnvironmentData;
