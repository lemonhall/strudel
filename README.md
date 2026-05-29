# Lemon Strudel Lab

A local Strudel live-coding music lab for writing, playing, saving, and loading small code-based music scores.

## What This Is
Strudel lets you write music as JavaScript-like pattern code. In this project, each score is a real text file on disk under `scores/`, and the browser app loads those files through a local Vite API.

## Requirements
- Node.js 24+ was used during setup.
- npm 11+ was used during setup.
- Windows 11 + PowerShell works.

## Install
```powershell
npm install
```

## Run
```powershell
npm run dev -- --port 5173
```

Open:

```text
http://localhost:5173/
```

On the local network, Vite may also expose:

```text
http://192.168.50.250:5173/
```

## Use
- Edit the score in the left Strudel editor.
- Click `Play Groove` to play the current editor contents.
- Click `Stop` to stop playback.
- Use `Saved Scores` and `Load Score` to load a score from disk.
- Use `Save Score` to write the current editor contents to `scores/<slug>.strudel.js`.
- Use `New Score` to start a small template.

Strudel shortcuts also work inside the editor:

- Play/evaluate: `Ctrl+Enter`
- Stop: `Ctrl+.`

## Scores
Starter scores currently included:

- `Lemon Uncle Groove`
- `Warehouse Techno Loop`
- `Lo-Fi Rain Keys`
- `Neon Trap Steps`
- `Ambient Glass Drift`
- `Xi'an Latin Funk`
- `Chiptune Pocket Boss`

Files live here:

```text
scores/
  index.json
  *.strudel.js
```

`scores/index.json` is the library index. Each `.strudel.js` file is plain text and can be edited with any editor.

## Project Structure
```text
index.html                 Browser entry
src/main.js                App UI, Strudel editor, score API calls
src/patterns.js            Default score shown at startup
src/styles.css             App styling
server/score-store.js      HDD-backed score persistence
vite.config.js             Vite config and /api/scores middleware
scores/                    Saved score files
tests/                     Vitest tests
```

## Local API
The dev server exposes:

```text
GET  /api/scores
GET  /api/scores/:slug
POST /api/scores
```

These APIs write to the local project directory, so the Vite server must be running for save/load to work.

## Verify
```powershell
npm test
npm run build
Invoke-WebRequest -UseBasicParsing http://localhost:5173/api/scores
```

`npm run build` currently emits warnings from the bundled Strudel dependency about `eval` and large chunks. Those warnings are expected for this local experiment.

## License Note
This project embeds `@strudel/repl`, which is AGPL-3.0. Keep that in mind before publishing or redistributing the app.
