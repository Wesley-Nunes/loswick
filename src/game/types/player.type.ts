/**
 * Player type definition.
 * x,y represent the center point where the sprite should be drawn.
 */
export type Player = {
    x: number
    y: number
    width: number
    height: number
    currentState: 'idle' | 'walk' | 'attack'
    frameIndex: number
}

export type PlayerData = {
    spawnX: number
    spawnY: number
    width: number
    height: number
    idleFrames: string[]
}
