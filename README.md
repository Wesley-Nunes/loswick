# Loswick

A tiny 2D Metroidvania scaffold (Canvas + TypeScript + Vite), and a testbed for agentic-development experiments.

## Why this project

*Part of a series of agentic-development lab notes: **loswick** → [skill-issue-dg](https://github.com/Wesley-Nunes/skill-issue-dg) → [malagueta](https://github.com/Wesley-Nunes/malagueta).*

I wanted to see how much useful work a compact "mini" model can do on its own. So I pointed Codex at a small 2D Metroidvania scaffold and gave it realistic coding tasks: read the code, suggest edits, add small features, make low-risk refactors.

The codebase is deliberately minimal — Canvas, TypeScript and Vite, no game engine, a data-oriented `types` → `data` → `systems` layout — so every generated change is cheap to verify. The question was not whether a model could make a game, but whether it could make good changes in a codebase small enough that I could judge every edit.

**Experiment log** — Jul 2026 · Codex with GPT-5 mini · ~1–2 days · ~$1.37

### What I observed

- The scaffolding Mini generated was poor — outdated and incoherent — so I ended up doing that part manually.
- Once past that hurdle, the process improved significantly. Mini handled scenario after scenario with ease, requiring only gentle steering and occasional clarification.
- That momentum lasted until the context window hit about 40% capacity. From that point, code quality deteriorated again, and the model started ignoring the project’s established conventions.
- Summarizing the conversation to refresh the context triggered a Codex bug that erased the entire window; even `/resume` couldn't recover the earlier conversation. Curiously, after that glitch the model reverted to its previous good behaviour — which suggests that summarization is a valuable tool, but one to use more proactively and carefully.
- The experiment cost $1.37 — the only project in this series with a money cost. I also spent more time upfront writing the feature files and reviewing the generated code, but overall it was a fun and instructive test.

---

## Highlights

- Minimal, dependency-light architecture (no game engine).
- Data-oriented layout: `types` → `data` → `systems`.
- Example gameplay pieces: player sprite & animations, horizontal movement, melee attack with hitbox, destructible environment object.
- Designed for quick iteration and repeatable Codex/agent experiments.

---

## Quick Start

Prerequisites

- Node.js v24.18.0 (LTS) — recommended
- npm (bundled with Node)

Install and run:

```bash
npm install
npm run dev      # Starts Vite dev server (http://localhost:5173)
```

Build for production:

```bash
npm run build
npm run preview  # preview the production build
```

Format the code:

```bash
npm run format
```

Run tests:

```bash
npm run test
```

---

## Project Layout (important files)

- `index.html` — app shell and `<canvas>` element.
- `src/main.ts` — application entry; mounts the game.
- `src/Game.ts` — game bootstrap: loads assets, creates player, attaches input, starts game loop.
- `src/game/`
    - `types/` — TypeScript types (player, environment, collision, etc.)
    - `data/` — static data (player sprite lists, environment instances)
    - `systems/` — pure functions that operate on data (rendering, input, collision, game loop)
- `src/assets/` — images used by the game
- `docs/design-and-architecture.md` — architecture notes
- `AGENTS.md` — agent-specific rules and coding conventions
- `PLANS.md` — high-level feature planning and scenarios

---

## Development Conventions (summary)

Derived from `AGENTS.md`; follow these when modifying code:

- TypeScript with `strict: true`.
- Use `type` over `interface` where appropriate.
- Avoid `any`/`unknown` — add a TODO and ask if unsure.
- Explicit return types for functions (except trivial callbacks).
- 4-space indentation and ~80-char line soft limit.
- Naming: `PascalCase` for classes, `camelCase` for functions/vars, `UPPER_SNAKE_CASE` for constants.
- Keep systems small and pure; prefer data-driven changes over structural rewrites.

---

## How this repo is used to test Codex (recommended experiment patterns)

This repository is intentionally compact to make LLM-guided edits predictable and fast to verify. Suggested experiment types:

1. Small feature tasks (low risk)
    - Add a new player state (e.g., dash) — acceptance: new input, animation frames, and movement logic < 50 lines.
    - Add a second environment object and verify collision and destroy behavior.
2. Bugfix tasks
    - Reproduce and fix a small collision case; provide a unit test or manual steps to reproduce.
3. Refactor or documentation tasks
    - Split a system into smaller functions; update JSDoc and types.
4. Tests for the agent
    - Prompt the agent to add unit tests for a single system (e.g., `collision.ts` overlap / MTV logic).

Sample prompt for Codex:

- "Open `src/game/systems/collision.ts`. Add a unit test that covers `getMinimalTranslation` for both X and Y penetration cases. Keep tests small and deterministic; use `vitest`."

Acceptance Criteria (example)

- Changes are limited to the requested files (or minimal, well-documented additions).
- Tests pass locally (`npm run test`) and do not rely on network calls or manual setup.
- Behavior is visible in the running dev server when applicable.

---

## Recommended checks before accepting agent-produced PRs

- Run `npm run format` and `npm run test`.
- Manually run `npm run dev` and verify no console errors and the game boots.
- Check for new `any` usage or missing explicit return types.
- Ensure assets are not unintentionally committed large binary files (keep images already present only).

---

## Contributing

If your goal is to run Codex experiments:

- Branch from `main` and name branches `codex/<experiment-descriptor>`.
- Keep PRs small (single behavior or test).
- Reference `AGENTS.md` and `PLANS.md` for style and intended scenarios.

For general contributions:

- Open an issue describing the change.
- Small PRs preferred — follow the conventions in `AGENTS.md`.

---

## License

This project is licensed under the MIT License — see the `LICENSE` file at the repository root for the full text.

---

## <a name="author">Author</a>

Developed by **Wesley Nunes** (with codex using gpt-5-mini)

- [GitHub](https://github.com/Wesley-Nunes/)
- [LinkedIn](https://www.linkedin.com/in/dev-wesley-nunes)

---
