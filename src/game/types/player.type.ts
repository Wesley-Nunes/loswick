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
};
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
        { frameSrcs: string[]; frameDurationMs: number }
    >;
};
