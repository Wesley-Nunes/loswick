import { playerData } from './game/data/player';
import { loadImage } from './game/systems/loadImage';
import { renderImage } from './game/systems/renderImage';
import { createPlayerFromData } from './game/systems/playerFactory';
import { startGameLoop } from './game/systems/gameLoop';
import { attachInputListeners } from './game/systems/input';

/**
 * Mounts the minimal game by delegating loading and rendering to systems.
 * Uses async/await and try/catch for promise handling.
 */
export default async function mountGame(
    canvas: HTMLCanvasElement
): Promise<void> {
    const ctx: CanvasRenderingContext2D | null = canvas.getContext('2d');
    if (!ctx) {
        throw new Error('Canvas 2D context not available');
    }
    ctx.imageSmoothingEnabled = false;

    try {
        // Load all animations defined in playerData and build a runtime map
        const animationsMap: Record<
            string,
            { frames: HTMLImageElement[]; frameDurationMs: number }
        > = {};
        const animEntries = Object.entries(playerData.animations);
        for (const [key, spec] of animEntries) {
            const promises = spec.frameSrcs.map((src: string) =>
                loadImage(src)
            );
            const frames = await Promise.all(promises);
            animationsMap[key] = {
                frames,
                frameDurationMs: spec.frameDurationMs || 100
            };
        }

        const player = createPlayerFromData(playerData);

        // Attach input listeners for horizontal movement (scenario 1).
        // Cleanup function is returned but omitted in this minimal scaffold.
        attachInputListeners(player);

        // Start the game loop with the animations runtime map
        const runner = startGameLoop(
            ctx,
            canvas,
            player,
            animationsMap,
            renderImage
        );
        void runner;
    } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Failed to initialize game:', err);
    }
}
