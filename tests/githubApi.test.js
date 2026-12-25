import test from 'node:test';
import assert from 'node:assert/strict';
import { searchRepositories, SearchError } from '../src/services/githubApi.js';

const request = { query: 'Machine Learning', sort: 'stars', page: 2 };

test('encodes search parameters and returns API data', async () => {
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async (url, options) => {
      const parsed = new URL(url);
      assert.equal(parsed.origin + parsed.pathname, 'https://api.github.com/search/repositories');
      assert.equal(parsed.searchParams.get('q'), 'Machine Learning');
      assert.equal(parsed.searchParams.get('sort'), 'stars');
      assert.equal(parsed.searchParams.get('order'), 'desc');
      assert.equal(parsed.searchParams.get('per_page'), '12');
      assert.equal(parsed.searchParams.get('page'), '2');
      assert.equal(options.headers.Accept, 'application/vnd.github+json');
      return { ok: true, json: async () => ({ items: [{ id: 1 }], total_count: 1, incomplete_results: true }) };
    };
    assert.deepEqual(await searchRepositories(request), { items: [{ id: 1 }], total: 1, incomplete: true });
  } finally { globalThis.fetch = original; }
});

test('maps network, rate limit, validation, server and JSON failures', async () => {
  const original = globalThis.fetch;
  try {
    for (const status of [403, 429, 422, 500]) {
      globalThis.fetch = async () => ({ ok: false, status });
      await assert.rejects(searchRepositories(request), error => error instanceof SearchError &&
        error.retryable === (status !== 422));
    }
    globalThis.fetch = async () => { throw new TypeError('offline'); };
    await assert.rejects(searchRepositories(request), /Unable to connect/);
    globalThis.fetch = async () => ({ ok: true, json: async () => { throw new SyntaxError(); } });
    await assert.rejects(searchRepositories(request), /unreadable/);
    globalThis.fetch = async () => ({ ok: true, json: async () => null });
    await assert.rejects(searchRepositories(request), /unexpected response/);
    globalThis.fetch = async () => ({ ok: true, json: async () => ({ items: [], total_count: 0 }) });
    assert.deepEqual(await searchRepositories(request), { items: [], total: 0, incomplete: false });
  } finally { globalThis.fetch = original; }
});

test('preserves cancellation errors', async () => {
  const original = globalThis.fetch;
  try {
    globalThis.fetch = async () => { throw new DOMException('Aborted', 'AbortError'); };
    await assert.rejects(searchRepositories(request), { name: 'AbortError' });
  } finally { globalThis.fetch = original; }
});
