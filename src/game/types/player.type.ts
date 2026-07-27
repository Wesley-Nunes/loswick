/**
 * Player type definition.
 * x,y represent the center point where the sprite should be drawn.
 */
export type Player = {
    x: number;
    y: number;
    width: number;
    height: number;
    currentState: 'idle' | 'walk' | 'attack';
    frameIndex: number;
    /**
     * The currently playing animation key (e.g. 'idle').
     */
    currentAnimation: string;
    /**
     * Accumulated time (ms) since last frame advance for the current animation.
     */
    animationElapsed: number;
};

// Minimal movement fields required for horizontal movement scenario
export type PlayerMovement = {
    /** horizontal velocity in pixels per frame (spec: ±3 or 0) */
    vx: number;
    moveLeft: boolean;
    moveRight: boolean;
};

/** Runtime player includes animation + movement fields. */
export type RuntimePlayer = Player &
    PlayerMovement & {
        /** attack cooldown config (ms) */
        attackCooldownMs: number;
        /** remaining cooldown time (ms) */
        attackCooldownRemaining: number;
        /** optional vertical velocity (present in future) */
        vy?: number;
        /** facing direction for hitbox placement */
        facing: 'left' | 'right';
        /** per-attack set of already-hit target ids */
        _hitTargets?: Set<string>;
    };

export type PlayerData = {
    spawnX: number;
    spawnY: number;
    width: number;
    height: number;
    /**
     * Map of animation key to animation spec (frame sources and duration per frame).
     */
    animations: Record<
        string,
        { frameSrcs: string[]; frameDurationMs: number; loop?: boolean }
    >;
};
