import type { Player } from '../types/player.type'
import type { RenderImage } from '../types/renderImage.type'

export function startGameLoop(
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    player: Player,
    frames: HTMLImageElement[],
    renderImage: RenderImage
): { stop: () => void } {
    let rafId: number | null = null

    function loop(): void {
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        const img = frames.length > 0 ? frames[0] : undefined
        if (img) {
            renderImage(ctx, img, player.x, player.y, player.width, player.height)
        }

        rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)

    return {
        stop(): void {
            if (rafId != null) {
                cancelAnimationFrame(rafId)
                rafId = null
            }
        }
    }
}
