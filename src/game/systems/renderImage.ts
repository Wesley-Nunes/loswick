import type { RenderImage } from "../types/renderImage.type";

export const renderImage: RenderImage = (
    ctx,
    img,
    centerX,
    centerY,
    width,
    height,
): void => {
    const drawX = centerX - width / 2;
    const drawY = centerY - height / 2;
    ctx.drawImage(img, drawX, drawY, width, height);
};
