# The Clockmaker's Apprentice

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/avisii1680769-cell/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/avisii1680769-cell/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An original, complete point-and-click adventure about trust, small repairs, and the gift of time. You are Wren, a seventeen-year-old clockmaker's apprentice. Your master has vanished. A sailor, a stopped watch, and one enormous clock are waiting.

Two scenes, a connected inventory puzzle, four stages of sailor dialogue, optional discoveries, synthesized rain and clock sounds, and a midnight ending. All scene and character art is drawn in Canvas; all audio is synthesized. No libraries, downloads, accounts, storage, or external runtime requests.

## Play

Serve `game/` with any static server, for example `python3 -m http.server 8080 --directory game`, then open the local page. This server is only needed to serve the JavaScript modules; the game needs no Internet connection.

Click to walk or inspect. Select a satchel object, then a scene object or another satchel object. Actions respond immediately while Wren walks. Tab cycles objects and inventory; Enter activates. Space advances dialogue, Esc pauses, H helps, M mutes, F toggles fullscreen. R restarts from the pause or ending screen. Audio begins after the first interaction.

## Build and verify

Node 22.18+ standard library only: `MAKEFUN_OUTPUT_DIR=out node main.ts` copies the static game and three real browser screenshots and generates the official dossier. Output is deterministic. The vendored dossier library is unchanged from the supplied kit.

`playtest.cjs` contains the complete browser walkthrough and screenshot capture. It uses an installed Playwright core and Chromium; set `PLAYWRIGHT_CORE` and `CHROME_BIN` to local installation paths. Run it from this repository's parent directory while the game is served on port 8080. The generated walkthrough results are stored outside the committed game source. No game state is injected during the actual walkthrough.

Screenshot hooks: `?shot=1-start`, `?shot=2-play`, `?shot=3-end` (also accepts start/play/end). These select showcase states rendered by the same game code. The actual ending was separately reached through normal pointer actions.

Source responsibilities: `scenes.js` paints environments; `character.js` handles Wren; `hotspots.js` defines interactions; `dialogue.js` handles conversation; `inventory.js` handles item selection and combining; `puzzles.js` advances the story; `render.js` draws UI; `input.js` handles mouse and keyboard; `audio.js` synthesizes audio; `state.js` defines state; `main.js` runs the game.

MIT licensed. No submission, publishing, payment, or login is part of this repository.
