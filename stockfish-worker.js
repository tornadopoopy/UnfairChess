// Stockfish 19 ASM-JS worker. Try two pinned public CDNs in case one is unavailable.
const sources = [
  "https://unpkg.com/stockfish@19.0.2/bin/stockfish-19-asm.js",
  "https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-asm.js"
];
let lastError = "";
for (const source of sources) {
  try {
    importScripts(source);
    lastError = "";
    break;
  } catch (error) {
    lastError = source + " — " + (error && error.message ? error.message : String(error));
  }
}
if (lastError) {
  self.postMessage("STOCKFISH_LOAD_ERROR: Could not download the Stockfish engine from either CDN. " + lastError + ". Check whether your browser, network, or content blocker is blocking external scripts.");
}
