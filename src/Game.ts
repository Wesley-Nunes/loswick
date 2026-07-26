import { playerData } from './game/data/player'
import { loadImage } from './game/systems/loadImage'
import { renderImage } from './game/systems/renderImage'
import { createPlayerFromData } from './game/systems/playerFactory'
import { startGameLoop } from './game/systems/gameLoop'

/**
 * Mounts the minimal game by delegating loading and rendering to systems.
 * Uses async/await and try/catch for promise handling.
 */
export default async function mountGame(
    canvas: HTMLCanvasElement
): Promise<void> {
    const ctx: CanvasRenderingContext2D | null = canvas.getContext('2d')
    if (!ctx) {
        throw new Error('Canvas 2D context not available')
    }

    if (canvas.width === 0) canvas.width = 800
    if (canvas.height === 0) canvas.height = 600

    try {
        const framePromises: Promise<HTMLImageElement>[] = playerData.idleFrames.map(
            (src: string) => loadImage(src)
        )
        const frames: HTMLImageElement[] = await Promise.all(framePromises)

        const player = createPlayerFromData(playerData)

        const runner = startGameLoop(ctx, canvas, player, frames, renderImage)
        void runner
    } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Failed to initialize game:', err)
    }
}
