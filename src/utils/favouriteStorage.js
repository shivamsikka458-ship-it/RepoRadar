const KEY = 'reporadar:favourites:v1';

export function readFavourites(storage) {
  try {
    const value = JSON.parse((storage ?? globalThis.localStorage).getItem(KEY) || '[]');
    return Array.isArray(value)
      ? value.filter(repo => repo && typeof repo.id === 'number' && repo.owner && repo.html_url)
      : [];
  } catch { return []; }
}

export function writeFavourites(favourites, storage) {
  try { (storage ?? globalThis.localStorage).setItem(KEY, JSON.stringify(favourites)); }
  catch { /* Storage may be unavailable. */ }
}
