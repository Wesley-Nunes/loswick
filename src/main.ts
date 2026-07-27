import mountGame from './Game';

/**
 * Application entry. Finds the canvas and mounts the game.
 */
async function bootstrap(): Promise<void> {
    const canvas: HTMLCanvasElement | null = document.querySelector('#canvas');
    if (!canvas) {
        throw new Error('Canvas element is not available');
    }

    try {
        await mountGame(canvas);
        // eslint-disable-next-line no-console
        console.info('loswick mounted');
    } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Failed to mount game:', err);
    }
}

bootstrap();
