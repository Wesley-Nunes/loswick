# Design & Architecture

To create a clean and scalable architecture, I divided the project into:

- UI #TBD
- [Logic](#logic)
- [Assets](#assets)
- State Management #TBD
- Story #TBD

```mermaid
flowchart TD
    UI[UI Layer] --> State[State Management Layer]
    State --> Story[Story Layer]
    State --> Logic[Logic Layer]
```

Enabling me to keep the codebase simple with concerns separated and easily maintainable.

## <a name="logic">Logic</a>

The game’s architecture is data-oriented: it structures code around efficient data transformations, with a clear separation between data, the logic that operates on it, and the types that define it. This makes testing and future modifications easier.

The implementation is divided into three distinct concerns:

1. **Types**: Anything in the game that could be used, hold data, or perform an action is constructed using _types_. They hold only type definitions.
2. **Data**: This folder holds the static data to be used in the game.
3. **Systems**: Systems are collections of pure functions that operate on entities.

> **Entities**: Runtime objects(instances) created using the types and data.

- Integration: The game state (composed of these entities) is managed by the game store (#TBD). The logic layer provides the functions to initialize and manipulate this state.

**Project Structure & Responsibilities:**

```
src/
--game/
----types/     # type definitions
----data/      # actual game data
----systems/   # pure functions
```

## <a name="assets">Assets</a>

The Assets module manages all static media files—sprites, textures, tilemaps, audio clips, and fonts—that bring the 2D experience to life. In line with the data‑oriented philosophy, these assets are treated as first‑class citizens within the type system, enabling compile‑time validation, automatic build optimizations, and clean decoupling from the rendering implementation.

The implementation is divided into two core concerns:

1. **Static Media Files**: All image, audio, and font files reside within the `./src/assets` directory. These files are imported directly into static data definitions (e.g., `heroes/player.ts`).
2. **Path Aliasing**: A module alias (`@assets`) is configured in both `tsconfig.json` and the bundler (Vite/Webpack). This provides absolute, IDE‑friendly import paths throughout the codebase, eliminating relative traversal (e.g., `../../../assets/`) while keeping all media inside the strict `src` boundary.

**Integration:**

- **Data Layer**: Static entity definitions (e.g., `game/data/heroes/player.ts`) import the relevant image or audio files and attach them to the entity's static data contract.
- **Systems / Rendering**: The rendering system (Canvas) consumes these imported assets.
- **UI Layer**: UI components (buttons, backgrounds, portraits) also import assets directly via `@assets`, keeping visual styling consistent with the game's internal representation.

**Project Structure & Responsibilities:**

```
src/
--assets/
----images/
------sprites/          # Character, enemy, and NPC animation sheets
--------heroes/
--------enemies/
------tilesets/         # Background maps, terrain, and environment tiles
------ui/               # Health bars, inventory icons, cursors, and HUD elements
------effects/          # Particle textures, spell icons, and VFX overlays
----audio/
------sfx/              # Short sound effects (attacks, footsteps, UI clicks)
------music/            # Ambient tracks and battle themes (loaded on demand)
----fonts/              # Custom .woff2 typefaces for the UI
```
