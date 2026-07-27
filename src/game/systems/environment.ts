import type {
    EnvironmentData,
    RuntimeEnvironment,
    getEnvironmentAABB as _g
} from '../types/environment.type';
import type { RenderImage } from '../types/renderImage.type';
import type { AABB } from '../types/collision.type';

// create runtime envs from data
export function createRuntimeEnvironments(
    data: EnvironmentData[]
): RuntimeEnvironment[] {
    return data.map((d) => ({ ...d, img: null }));
}

// loader is injected to make tests trivial
export async function loadEnvironmentImages(
    envs: RuntimeEnvironment[],
    loader: (src: string) => Promise<HTMLImageElement>
): Promise<void> {
    const promises = envs.map(async (env) => {
        try {
            const img = await loader(env.src);
            env.img = img;
        } catch (err) {
            // eslint-disable-next-line no-console
            console.error(
                `Failed to load environment image for ${env.id || env.src}:`,
                err
            );
            env.img = null;
        }
    });

    await Promise.all(promises);
}

export function renderEnvironments(
    ctx: CanvasRenderingContext2D,
    envs: RuntimeEnvironment[],
    renderImage: RenderImage
): void {
    for (const env of envs) {
        // skip destroyed environments
        if (env.destroyed) continue;
        if (!env.img) continue;
        renderImage(ctx, env.img, env.x, env.y, env.width, env.height);
    }
}

export function isDamageable(env: RuntimeEnvironment): boolean {
    return typeof env.hp === 'number' && !env.destroyed;
}

/**
 * Apply integer damage to an environment. Returns true if the target was destroyed.
 */
export function applyDamageToEnvironment(
    env: RuntimeEnvironment,
    damage: number
): boolean {
    if (typeof env.hp !== 'number') return false;
    env.hp -= damage;
    if (env.hp <= 0) {
        env.destroyed = true;
        // drop the image reference so it no longer renders
        env.img = null;
        return true;
    }
    return false;
}

// AABB helper (duplicate for simple import convenience)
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

    return {
        x: env.x - env.width / 2,
        y: env.y - env.height / 2,
        w: env.width,
        h: env.height
    };
}

export type { EnvironmentData, RuntimeEnvironment };

export default {
    createRuntimeEnvironments,
    loadEnvironmentImages,
    renderEnvironments,
    getEnvironmentAABB
};
