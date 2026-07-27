export type RenderImage = (
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    centerX: number,
    centerY: number,
    width: number,
    height: number
) => void;
