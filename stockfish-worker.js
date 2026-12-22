// GitHub Pages-compatible Stockfish worker.
// The worker itself is hosted with the site; the engine and matching WASM are loaded from jsDelivr.
self.Module = self.Module || {};
self.Module.locateFile = function (path, prefix) {
  if (path.endsWith(".wasm")) {
    return "https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/" + path;
  }
  return prefix + path;
};
importScripts("https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-lite-single.js");
