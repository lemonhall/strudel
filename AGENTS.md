# Agent Notes (Lemon Strudel Lab)

## Project Overview
This is a local Strudel live-coding music lab. It embeds `@strudel/repl` in a Vite app and stores score files on the local HDD under `scores/`.

The app is intended for local experimentation: edit a Strudel score, play it in the browser, save it to disk, and load other saved scores.

## Quick Commands
- Install: `npm install`
- Dev server: `npm run dev -- --port 5173`
- Build: `npm run build`
- Test: `npm test`
- API smoke check: `Invoke-WebRequest -UseBasicParsing http://localhost:5173/api/scores`

Use PowerShell syntax in this repo. Chain commands with `;`, not `&&`.

## Architecture
### Areas
- Browser app:
  - entry: `index.html`
  - UI and Strudel editor wiring: `src/main.js`
  - styles: `src/styles.css`
  - default in-memory score: `src/patterns.js`
- Local score API:
  - Vite middleware: `vite.config.js`
  - HDD persistence logic: `server/score-store.js`
- Score files:
  - index: `scores/index.json`
  - score source: `scores/*.strudel.js`
- Tests:
  - scaffold/UI contract: `tests/app.test.js`
  - score persistence: `tests/score-store.test.js`

### Data Flow
```text
Browser UI
  -> strudel-editor web component
  -> @strudel/repl audio + inline visual widgets

Browser UI
  -> /api/scores
  -> vite.config.js middleware
  -> server/score-store.js
  -> scores/index.json + scores/*.strudel.js
```

## Score Persistence Rules
- Scores are real files on disk, not browser `localStorage`.
- Save new or edited scores through the UI when possible.
- Do not hand-edit `scores/index.json` without checking that the referenced `.strudel.js` file exists.
- Score filenames should be URL-safe slugs ending in `.strudel.js`.
- Score code should remain plain Strudel JavaScript text and end with a newline.

## Strudel Visualizer Rules
- Prefer inline widget visualizers such as `._punchcard(...)`.
- Do not use global visualizers such as `.punchcard(...)`, `.pianoroll(...)`, `.spiral(...)`, or `.scope(...)` in starter scores unless the UI is redesigned for a full-page canvas.
- Inline visualizers should specify explicit dimensions, currently `height: 170, width: 1100`, to avoid partial-width canvases.

## Code Style
- Language: JavaScript ESM.
- Indentation: 2 spaces.
- Strings: single quotes in app/server code unless embedded Strudel examples need double quotes.
- Semicolons: yes.
- Keep modules small and direct; prefer clear functions over framework-heavy abstractions.
- Use `apply_patch` for manual edits.

## Testing Strategy
- Run `npm test` after changing source, score-store logic, or tests.
- Run `npm run build` after changing browser code, Vite config, dependencies, or score UI behavior.
- If the local score API changes, smoke test it with:
  `Invoke-WebRequest -UseBasicParsing http://localhost:5173/api/scores`
- Add or update tests for changed behavior, including data-file expectations when changing starter scores.

## Safety
- Do not commit `node_modules/`, `dist/`, or log files.
- Do not store secrets, APNs keys, tokens, or private certificates in this repo.
- Avoid destructive file operations. If removing score files, update `scores/index.json` in the same change.
- Restart the dev server after changing `vite.config.js`; Vite middleware changes are not always picked up safely by the existing process.

## Licensing Note
This project embeds `@strudel/repl`, whose package is AGPL-3.0. Treat any public redistribution of this app as requiring AGPL-compatible handling.

## Scope & Precedence
- This root `AGENTS.md` applies to the whole repository.
- A deeper `AGENTS.md` may override rules for its subtree.
- User instructions in chat override this file.
