import { describe, it, expect, vi } from 'vitest';
import {
    createRuntimeEnvironments,
    loadEnvironmentImages,
    renderEnvironments
} from '../../src/game/systems/environment';
import type { EnvironmentData } from '../../src/game/types/environment.type';

describe('environment.systems', () => {
    it('createRuntimeEnvironments returns independent objects with img null', () => {
        const data: EnvironmentData[] = [
            { id: 'a', x: 0, y: 0, width: 10, height: 10, src: 'a.png' },
            { id: 'b', x: 1, y: 1, width: 10, height: 10, src: 'b.png' }
        ];

        const runtimes = createRuntimeEnvironments(data);
        expect(runtimes.length).toBe(2);
        expect(runtimes[0].img).toBeNull();
        runtimes[0].img = {} as unknown as HTMLImageElement;
        expect(runtimes[1].img).toBeNull();
    });

    it('loadEnvironmentImages sets img when loader resolves and tolerates failures', async () => {
        const data: EnvironmentData[] = [
            { id: 'ok', x: 0, y: 0, width: 10, height: 10, src: 'ok.png' },
            { id: 'bad', x: 1, y: 1, width: 10, height: 10, src: 'bad.png' }
        ];
        const runtimes = createRuntimeEnvironments(data);

        const loader = async (src: string) => {
            if (src === 'bad.png') throw new Error('fail');
            // create a minimal HTMLImageElement for happy-dom
            const img = new Image();
            img.src = src;
            return img;
        };

        await loadEnvironmentImages(runtimes, loader);
        expect(runtimes[0].img).not.toBeNull();
        expect(runtimes[1].img).toBeNull();
    });

    it('renderEnvironments calls renderImage only for loaded images', () => {
        const ctx = {} as CanvasRenderingContext2D;
        const runtimes = [
            {
                id: 'a',
                x: 0,
                y: 0,
                width: 10,
                height: 10,
                src: 'a.png',
                img: {} as unknown as HTMLImageElement
            },
            {
                id: 'b',
                x: 1,
                y: 1,
                width: 10,
                height: 10,
                src: 'b.png',
                img: null
            }
        ];

        const spy = vi.fn();
        renderEnvironments(
            ctx,
            runtimes as any,
            ((...args: any[]) => spy(...args)) as any
        );
        expect(spy).toHaveBeenCalledTimes(1);
        expect(spy).toHaveBeenCalledWith(
            ctx,
            runtimes[0].img,
            runtimes[0].x,
            runtimes[0].y,
            runtimes[0].width,
            runtimes[0].height
        );
    });
});
