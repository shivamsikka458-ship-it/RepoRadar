import test from 'node:test';
import assert from 'node:assert/strict';
import { readFavourites, writeFavourites } from '../src/utils/favouriteStorage.js';

test('persists and restores favourites, including removal', () => {
  const entries = new Map();
  const storage = { getItem: key => entries.get(key), setItem: (key, value) => entries.set(key, value) };
  const repo = { id: 1, owner: { login: 'example' }, html_url: 'https://github.com/example/project' };
  assert.deepEqual(readFavourites(storage), []);
  writeFavourites([repo], storage);
  assert.deepEqual(readFavourites(storage), [repo]);
  writeFavourites([], storage);
  assert.deepEqual(readFavourites(storage), []);
});

test('handles corrupt or unavailable storage', () => {
  assert.deepEqual(readFavourites({ getItem: () => '{' }), []);
  const unavailable = { getItem() { throw new Error(); }, setItem() { throw new Error(); } };
  assert.deepEqual(readFavourites(unavailable), []);
  assert.doesNotThrow(() => writeFavourites([], unavailable));
});
