// Same-origin worker wrapper for the Stockfish 19 Lite single-threaded engine.
// The engine JavaScript and its matching WASM are fetched from the pinned npm release.
self.Module = self.Module || {};
self.Module.locateFile = function (path) {
  if (path.endsWith(".wasm")) {
    return "https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-lite-single.wasm";
  }
  return path;
};
try {
  importScripts("https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-lite-single.js");
} catch (error) {
  self.postMessage("STOCKFISH_LOAD_ERROR: " + (error && error.message ? error.message : String(error)));
}
