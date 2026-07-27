import type { RuntimePlayer } from '../types/player.type';
import type { RenderImage } from '../types/renderImage.type';
import type { RuntimeEnvironment } from '../types/environment.type';
import { processAttackHitboxes } from './attackHitbox';

type AnimationRuntime = {
    frames: HTMLImageElement[];
    frameDurationMs: number;
    loop?: boolean;
};

// Advance player's animation by deltaMs. Returns true if a non-looping
// animation has completed (held last frame for its duration).
export function advancePlayerAnimation(
    player: RuntimePlayer,
    anim: AnimationRuntime,
    deltaMs: number
): boolean {
    player.animationElapsed += deltaMs;
    const dur = anim.frameDurationMs || 100;
    const framesToAdvance = Math.floor(player.animationElapsed / dur);

    if (framesToAdvance > 0) {
        if (anim.loop ?? true) {
            player.frameIndex =
                (player.frameIndex + framesToAdvance) % anim.frames.length;
            player.animationElapsed = player.animationElapsed % dur;
        } else {
            const newIndex = Math.min(
                player.frameIndex + framesToAdvance,
                anim.frames.length - 1
            );
            const reachedLast = newIndex === anim.frames.length - 1;
            player.frameIndex = newIndex;
            if (!reachedLast) {
                player.animationElapsed = player.animationElapsed % dur;
            }
        }
    }

    // For non-looping animations, consider completed when last frame has
    // been displayed for at least its duration.
    if (!(anim.loop ?? true)) {
        if (
            player.frameIndex === anim.frames.length - 1 &&
            player.animationElapsed >= dur
        ) {
            return true;
        }
    }

    return false;
}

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
    resolveCollisions?: (
        player: RuntimePlayer,
        envs?: RuntimeEnvironment[]
    ) => void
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

        // Decrement attack cooldown timer
        if (player.attackCooldownRemaining > 0) {
            player.attackCooldownRemaining = Math.max(
                0,
                player.attackCooldownRemaining - deltaMs
            );
        }

        // Horizontal movement per-spec: set vx to ±3 or 0, but block during attack
        if (player.currentState === 'attack') {
            player.vx = 0;
        } else if (player.moveRight && !player.moveLeft) {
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
                resolveCollisions(player, envs);
            } catch (err) {
                // eslint-disable-next-line no-console
                console.error('Error resolving collisions:', err);
            }
        }

        const anim = animationsMap[player.currentAnimation];
        if (anim && anim.frames.length > 0) {
            // advance animation; detect completion for non-looping animations

            const completed = advancePlayerAnimation(player, anim, deltaMs);

            // process attack hitboxes on the attack frame
            try {
                if (envs) processAttackHitboxes(player, envs);
            } catch (err) {
                // eslint-disable-next-line no-console
                console.error('Error processing attack hitboxes:', err);
            }

            // if attack animation finished, return player to idle
            if (completed && player.currentState === 'attack') {
                player.currentState = 'idle';
                player.currentAnimation = 'idle';
                player.frameIndex = 0;
                player.animationElapsed = 0;
            }

            const img = anim.frames[player.frameIndex];
            renderImage(
                ctx,
                img,
                player.x,
                player.y,
                player.width,
                player.height
            );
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
