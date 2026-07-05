const fs = require("fs");
const path = require("path");
const config = require("../config");

const cache = {};

/**
 * Load a JSON data file from the data directory and cache it.
 * @param {string} filename - JSON filename (e.g. "hero-meta-final.json")
 * @returns {object} Parsed JSON
 */
function loadData(filename) {
  if (cache[filename]) return cache[filename];

  const filePath = path.join(config.dataDir, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  cache[filename] = JSON.parse(raw);
  return cache[filename];
}

/**
 * Invalidate cache (useful during dev / hot-reload scenarios).
 */
function clearCache() {
  Object.keys(cache).forEach((k) => delete cache[k]);
}

module.exports = { loadData, clearCache };
