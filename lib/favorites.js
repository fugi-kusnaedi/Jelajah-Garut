export const FAVORITES_STORAGE_KEY = "jelajah-garut:favorites";

export function parseFavorites(raw) {
  if (typeof raw !== "string") return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return [
      ...new Set(
        parsed.filter((id) => typeof id === "string" && id.trim().length > 0),
      ),
    ];
  } catch {
    return [];
  }
}

export function serializeFavorites(ids) {
  return JSON.stringify(ids);
}

export function toggleFavoriteId(ids, id) {
  return ids.includes(id)
    ? ids.filter((savedId) => savedId !== id)
    : [...ids, id];
}

// Keep the parsed snapshot cached so getSnapshot stays referentially stable,
// which useSyncExternalStore requires.
let cachedRaw = null;
let cachedIds = [];
const listeners = new Set();

function readRaw(storage) {
  try {
    return storage ? storage.getItem(FAVORITES_STORAGE_KEY) : null;
  } catch {
    return null;
  }
}

export function getFavoritesSnapshot(storage) {
  const raw = readRaw(storage);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedIds = parseFavorites(raw);
  }
  return cachedIds;
}

export function subscribeFavorites(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function writeFavorites(ids, storage) {
  const raw = serializeFavorites(ids);
  try {
    storage?.setItem(FAVORITES_STORAGE_KEY, raw);
  } catch {
    // Storage can be unavailable (private mode, quota exceeded); the UI still works.
  }
  cachedRaw = raw;
  cachedIds = ids;
  for (const listener of [...listeners]) listener();
}