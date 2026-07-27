import type { RuntimePlayer } from '../types/player.type';

/**
 * Attach keyboard listeners and update player movement flags.
 * Returns a cleanup function to remove listeners.
 */
export function attachInputListeners(player: RuntimePlayer): () => void {
    function onKeyDown(e: KeyboardEvent): void {
        switch (e.code) {
            case 'ArrowRight':
            case 'KeyD':
                player.moveRight = true;
                player.facing = 'right';
                break;
            case 'ArrowLeft':
            case 'KeyA':
                player.moveLeft = true;
                player.facing = 'left';
                break;
            case 'KeyJ':
            case 'Space':
                // trigger attack if not already attacking and cooldown elapsed
                if (
                    player.currentState !== 'attack' &&
                    player.attackCooldownRemaining <= 0
                ) {
                    player.currentState = 'attack';
                    player.currentAnimation = 'attack';
                    player.frameIndex = 0;
                    player.animationElapsed = 0;
                    player.attackCooldownRemaining = player.attackCooldownMs;
                    // prevent movement during attack
                    player.moveLeft = false;
                    player.moveRight = false;
                    // clear per-attack hit tracking
                    if (player._hitTargets) player._hitTargets.clear();
                }
                break;
            default:
                break;
        }
    }

    function onKeyUp(e: KeyboardEvent): void {
        switch (e.code) {
            case 'ArrowRight':
            case 'KeyD':
                player.moveRight = false;
                break;
            case 'ArrowLeft':
            case 'KeyA':
                player.moveLeft = false;
                break;
            default:
                break;
        }
    }

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    return function cleanup(): void {
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
    };
}
