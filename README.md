# Unfair Chess

A browser-based chaotic chess game with a familiar chess-site layout. Capturing either king triggers a “CHEAT MATE!” announcement; play continues.

## Run locally
1. Install Node.js 18 or newer.
2. Open this folder in a terminal.
3. Run `node server.mjs`.
4. Visit http://localhost:3000.

No npm install is required.

## Current prototype
- Chessboard and unrestricted movement (normal chess legality is not enforced).
- Capturing a king does not end the game; CheatMate has no checkmate.
- Selecting a piece displays destination dots on every other square; occupied squares show a capture ring.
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

## Stockfish Chaos (local engine)
- Uses Stockfish 19 Lite, single-threaded WebAssembly, in a browser worker.
- `stockfish-worker.js` is hosted with the site and loads the matching engine JavaScript and WASM from jsDelivr, so Stockfish can run on GitHub Pages as well as locally.
- Stockfish evaluates a sanitized version of the current board (the game allows positions that standard chess engines cannot represent).
- Its suggested move is applied to the live board, then the chaos layer always adds a bonus piece for the AI.
- The first Stockfish turn downloads the engine files, so an internet connection is required. No npm install is needed.
- Stockfish is GPL-3.0; see the upstream project and include its license/notices when redistributing the engine files.


## Chess piece artwork
- The board uses the Cburnett chess-piece SVG artwork (the set shown in the supplied reference image).
- Original artist attribution: Colin M. L. Burnett (Cburnett).
- Artwork source: Wikimedia Commons, "SVG chess pieces" collection.
- License: Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA 3.0). The artwork remains subject to that license.
