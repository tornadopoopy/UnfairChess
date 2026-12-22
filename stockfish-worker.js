// Same-origin wrapper for the Stockfish 19 ASM-JS build.
// ASM-JS has no WASM companion file, so this avoids WASM path and isolation issues.
try {
  importScripts("https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-asm.js");
} catch (error) {
  self.postMessage("STOCKFISH_LOAD_ERROR: " + (error && error.message ? error.message : String(error)));
}
