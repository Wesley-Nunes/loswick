import heroIdle1 from "@assets/images/sprites/hero/idle/hero-idle-1.png";
import { loadImage } from "./game/systems/loadImage";
import { renderImage } from "./game/systems/renderImage";

/**
 * Mounts the minimal game by delegating loading and rendering to systems.
 * Uses async/await and try/catch for promise handling.
 */
export default async function mountGame(
    canvas: HTMLCanvasElement,
): Promise<void> {
    const ctx: CanvasRenderingContext2D | null = canvas.getContext("2d");
    if (!ctx) {
        throw new Error("Canvas 2D context not available");
    }

    if (canvas.width === 0) canvas.width = 800;
    if (canvas.height === 0) canvas.height = 600;

    const DRAW_W = 64;
    const DRAW_H = 64;

    try {
        const img: HTMLImageElement = await loadImage(heroIdle1 as string);
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        renderImage(ctx, img, centerX, centerY, DRAW_W, DRAW_H);
    } catch (err) {
        // Minimal error feedback; keep KISS
        // eslint-disable-next-line no-console
        console.error("Failed to load sprite:", err);
    }
}
