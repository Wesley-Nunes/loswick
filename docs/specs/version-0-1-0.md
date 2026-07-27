**Tile 1: Player Character Rendering**

- **As a** gamer,
- **I want** the player character to appear on screen when the level loads,
- **So that** I know the game has started.
- _Acceptance Criteria (Canvas 2D):_
    - A `Player` object is initialized with `x`, `y`, `width`, `height`, and a `currentState = 'idle'`.
    - Inside `requestAnimationFrame` loop, `ctx.drawImage()` renders the **first frame** of your idle sprite sheet at the player's position.
    - A frame-counter increments each loop; when it reaches a threshold (every 4 frames), it cycles to the first frame in the idle sequence to create the looping animation.

---

**Tile 2: Player Physics and Controls**

- **As a** gamer,
- **I want** to move left/right with arrow keys and jump with gravity,
- **So that** I can explore the 2D platform environment.
- _Acceptance Criteria (Canvas 2D):_
    - `keydown` / `keyup` events set boolean flags (`moveLeft`, `moveRight`, `jumpPressed`).
    - Each frame, apply **gravity** (e.g., `vy += 0.5`) and add horizontal velocity (`vx = 3` or `-3`) based on flags.
    - Update position (`x += vx`, `y += vy`) and apply **ground collision**: if `y + height >= groundY`, snap `y` to ground, set `vy = 0`, and allow jumping again.
    - Swap the sprite source or row index to the **"walk"** animation when `moveLeft` or `moveRight` is true. Flip the sprite horizontally using `ctx.scale(-1, 1)` or by drawing with negative width.
    - Jump triggers only when `jumpPressed` and the player is on the ground (`vy === 0`), setting `vy = -jumpForce`.

---

**Tile 3: Melee Attack with Hitbox Spawning**

- **As a** gamer,
- **I want** to press a button to swing my sword,
- **So that** I can defend myself.
- _Acceptance Criteria (Canvas 2D):_
    - Pressing `Z` (or `Space`) triggers an `isAttacking` flag and resets an `attackTimer`.
    - While `isAttacking`, the **attack animation** sequence plays (using a separate row in your sprite sheet).
    - On **frame 3** of the attack animation (middle of the swing), the game spawns a **damage hitbox** – a simple rectangle `{ x, y, w, h }` positioned in front of the player (offset by `facingDirection`).
    - The hitbox exists for only for the frames 3, 4, and 5, then is destroyed. During this window, you will check collisions against enemies/dummies (see Tile 4).
    - **Important:** While `isAttacking`, horizontal movement input is ignored (or reduced to 0) to prevent sliding.

---

**Tile 4: Destructible Test Dummy**

- **As a** gamer,
- **I want** a wooden crate (or target) in the room to hit,
- **So that** I can see that my sword attack actually connects.
- _Acceptance Criteria (Canvas 2D):_
    - A `Crate` object is defined with `x`, `y`, `width`, `height`, and a `health = 2` property.
    - Inside the game loop, after spawning the attack hitbox (Tile 3), perform an **AABB (Axis-Aligned Bounding Box) collision check** between the hitbox and the crate.
    - On collision: decrement `crate.health`, play a "hit flash" effect (e.g., swap the crate's `fillStyle` to red for 5 frames), and destroy the hitbox immediately (so it doesn't hit multiple times in one swing).
    - When `crate.health <= 0`, remove it from the scene (or play a breaking animation by scaling it down).
