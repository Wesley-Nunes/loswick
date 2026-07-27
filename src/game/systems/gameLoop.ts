import type { RuntimePlayer } from '../types/player.type';
import type { RenderImage } from '../types/renderImage.type';

type AnimationRuntime = {
    frames: HTMLImageElement[];
    frameDurationMs: number;
};

export function startGameLoop(
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    player: RuntimePlayer,
    animationsMap: Record<string, AnimationRuntime>,
    renderImage: RenderImage
): { stop: () => void } {
    let rafId: number | null = null;
    let lastTime = 0;

    function loop(timestamp: number): void {
        if (!lastTime) lastTime = timestamp;
        const deltaMs = timestamp - lastTime;
        lastTime = timestamp;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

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

        const anim = animationsMap[player.currentAnimation];
        if (anim && anim.frames.length > 0) {
            // advance animation based on elapsed time
            player.animationElapsed += deltaMs;
            const dur = anim.frameDurationMs || 100;
            while (player.animationElapsed >= dur) {
                player.animationElapsed -= dur;
                player.frameIndex =
                    (player.frameIndex + 1) % anim.frames.length;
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
