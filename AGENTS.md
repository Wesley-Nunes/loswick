# AGENTS.md – 2D Metroidvania (Canvas + TypeScript + Vite)

This document provides context, conventions, and guidelines for AI agents (and human collaborators) working on this project.  
Please read carefully before contributing.

> **Important**: Detailed design and architecture decisions are documented separately in `PLANS.md` (for AI agents) and `README.md` (for human developers). This file focuses on **setup, coding standards, and behavioural guidelines**.

---

## Introduction

This project is a **2D Metroidvania-style game** built with the **Canvas API**, written in **TypeScript**, and bundled with **Vite**.  
The goal is a non-linear exploration game with interconnected rooms, player upgrades, enemy encounters, and boss fights.

The core architecture is minimal and dependency‑free (no game engine), relying on the browser’s native Canvas 2D context for rendering and `requestAnimationFrame` for the game loop.

---

## Project Setup

### Prerequisites

- Node.js **v24.18.0** (the latest LTS version at the time of writing)
- npm (included with Node)

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Starts Vite dev server with HMR. The game will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

Outputs to `dist/`. The build is static and can be hosted on any web server.

### Linting & Formatting

```bash
npm run lint   # ESLint
npm run format # Prettier
```

(Configure ESLint/Prettier as needed – recommended: `@typescript-eslint`, `eslint-plugin-prettier`.)

---

## Design & Architecture

Before writing any new code or proposing architectural changes, you **must** use the `read_file` tool to read `./docs/design-and-architecture.md` to ensure your solution aligns with our existing patterns.

## Code Style and Conventions

### TypeScript Strictness

- Enable `strict: true` in `tsconfig.json`.
- Use explicit return types for all functions (except simple callbacks).
- **Prefer `type` over `interface`** for defining object shapes and unions.
- **Avoid `any` and `unknown`** – always create the correct type or, if uncertain, add a `TODO` comment and ask for guidance. Do not leave untyped code.
- Use type guards and assertion functions where appropriate.
- Prefer async/await for promise handling and use try/catch for error management instead of chaining `.then()`/`.catch()`; this improves readability and aligns with the project's explicit error-handling style.
- The types file must have `.type` in its name for better searchability.

### Naming

- **Classes**: `PascalCase` – e.g., `Game`, `PlayerController`.
- **Functions / variables**: `camelCase` – e.g., `updateMovement`, `playerHealth`.
- **Constants / enums**: `UPPER_SNAKE_CASE` – e.g., `MAX_PLAYER_SPEED`.
- **Private fields**: prefix with `_` (or use `#` private fields if supported).

### File Organisation

- Each class or major module gets its own file.
- Group related files in directories (`entities/`, `systems/`, etc.).
- Index files (`index.ts`) are allowed for re‑exporting public APIs.

### Comments

- Use JSDoc for public APIs and complex logic.
- Keep comments concise; prefer self‑documenting code.

### Formatting (Prettier)

- Indent with **4 spaces**.
- Maximum line length: **80 characters** (soft limit – break lines at 80 for readability).

---

## AI Agent Guidelines

When contributing code or suggesting changes, please adhere to the following principles:

- **KISS (Keep It Simple, Stupid)** – Prefer straightforward solutions over complex ones. Avoid over‑engineering.
- **YAGNI (You Aren’t Gonna Need It)** – Do not add functionality until it is actually required.
- **Pragmatism** – Balance idealism with practicality. If a quick, maintainable solution works, use it.

Additionally:

- **Stay within the existing architecture** – Do not introduce new frameworks or major structural changes without discussing first (refer to `PLANS.md` for the agreed design).
- **Write idiomatic TypeScript** – Leverage types, generics, and union types effectively.
- **Keep performance in mind** – Avoid creating garbage in hot loops; reuse objects where possible.
- **Test your changes** – At least manually; provide a test plan in PR descriptions.
- **Document new public APIs** with JSDoc.
- **Follow the project’s coding conventions** (naming, formatting, file structure).
- **Prioritise readability** – Code is read more often than written.

If you are unsure about a design decision, ask or propose a concrete alternative with trade‑offs.

---

## Resources

- [MDN Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Metroidvania design patterns](https://gamedevelopment.tutsplus.com/tutorials/building-a-metroidvania-in-unity-part-1--cms-29577) (conceptual)
- [Game Loop pattern](https://gameprogrammingpatterns.com/game-loop.html)
