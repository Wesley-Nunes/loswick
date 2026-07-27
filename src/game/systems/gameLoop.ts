import type { RuntimePlayer } from '../types/player.type';
import type { RenderImage } from '../types/renderImage.type';
import type { RuntimeEnvironment } from '../types/environment.type';

type AnimationRuntime = {
    frames: HTMLImageElement[];
    frameDurationMs: number;
};

/**
 * startGameLoop now accepts optional environment runtimes and a renderer.
 * If provided, environments are rendered each frame before the player.
 */
export function startGameLoop(
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    player: RuntimePlayer,
    animationsMap: Record<string, AnimationRuntime>,
    renderImage: RenderImage,
    envs?: RuntimeEnvironment[],
    renderEnvironments?: (
        ctx: CanvasRenderingContext2D,
        envs: RuntimeEnvironment[],
        renderImage: RenderImage
    ) => void,
    resolveCollisions?: (player: RuntimePlayer, envs?: RuntimeEnvironment[]) => void
): { stop: () => void } {
    let rafId: number | null = null;
    let lastTime = 0;

    function loop(timestamp: number): void {
        if (!lastTime) lastTime = timestamp;
        const deltaMs = timestamp - lastTime;
        lastTime = timestamp;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Render environment layer if available
        if (envs && renderEnvironments) {
            try {
                renderEnvironments(ctx, envs, renderImage);
            } catch (err) {
                // eslint-disable-next-line no-console
                console.error('Error rendering environments:', err);
            }
        }

        // Horizontal movement per-spec: set vx to ±3 or 0
        if (player.moveRight && !player.moveLeft) {
            player.vx = 3;
        } else if (player.moveLeft && !player.moveRight) {
            player.vx = -3;
        } else {
            player.vx = 0;
        }

        // Apply horizontal movement per frame
        player.x += player.vx;

        // Resolve collisions against environment colliders if provided
        if (envs && resolveCollisions) {
            try {
                resolveCollisions(player, envs)
            } catch (err) {
                // eslint-disable-next-line no-console
                console.error('Error resolving collisions:', err)
            }
        }

        const anim = animationsMap[player.currentAnimation];
        if (anim && anim.frames.length > 0) {
            // advance animation based on elapsed time
            player.animationElapsed += deltaMs;
            const dur = anim.frameDurationMs || 100;
            while (player.animationElapsed >= dur) {
                player.animationElapsed -= dur;
                player.frameIndex = (player.frameIndex + 1) % anim.frames.length;
            }

            const img = anim.frames[player.frameIndex];
            renderImage(ctx, img, player.x, player.y, player.width, player.height);
        }

        rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);

    return {
        stop(): void {
            if (rafId != null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }
    };
}
