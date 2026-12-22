# Unfair Chess

A browser-based chaotic chess prototype with a familiar chess-site layout.

## Run locally
1. Install Node.js 18 or newer.
2. Open this folder in a terminal.
3. Run `node server.mjs`.
4. Visit http://localhost:3000.

No npm install is required.

## Current prototype
- Chessboard and free movement (normal chess legality is not enforced).
- Spawn white or black pieces on any square, replacing the square's current occupant.
- Remove pieces, undo, flip board, restart, and move history.
- Two-player mode.
- ChatGPT chat and move API routes, with the API key kept on the server.

## ChatGPT API
Set the environment variable before starting the server:

PowerShell:
```powershell
$env:OPENAI_API_KEY="your-api-key"
node server.mjs
```

Optional model override:
```powershell
$env:OPENAI_MODEL="gpt-4.1-mini"
```

API usage is billed separately from a ChatGPT subscription. Never put the API key in `index.html` or commit it.

## Stockfish status
The current browser prototype has a temporary local chaos-move fallback. It is **not yet wired to the Stockfish engine**. The next implementation step is adding the Stockfish WASM worker and using its evaluation as the basis for a move that is then deliberately modified by the always-cheating layer (including bonus piece spawns).

Stockfish is GPL-3.0. Include the appropriate license and notices if distributing a bundled engine.
