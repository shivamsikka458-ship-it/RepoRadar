import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

test('repository card and result states render accessible fallbacks', async () => {
  const server = await createServer({
    configFile: false, plugins: [react()], cacheDir: 'node_modules/.vite-test',
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true }, appType: 'custom',
  });
  try {
    const { default: Card } = await server.ssrLoadModule('/src/components/RepositoryCard.jsx');
    const { StateMessage, Pagination } = await server.ssrLoadModule('/src/components/Results.jsx');
    const { default: App } = await server.ssrLoadModule('/src/App.jsx');
    const initial = renderToStaticMarkup(createElement(App));
    assert.match(initial, /Discover Amazing/);
    assert.match(initial, /Loading repositories/);
    assert.match(initial, /Search repositories/);
    const repo = {
      id: 1, name: 'Example', full_name: 'owner/Example', owner: { login: 'owner' },
      html_url: 'https://github.com/owner/Example', description: null, language: null,
      stargazers_count: 1200, forks_count: 10, open_issues_count: 2,
    };
    const card = renderToStaticMarkup(createElement(Card, { repo, saved: true, onToggle() {} }));
    assert.match(card, /No description provided/);
    assert.match(card, /Not specified/);
    assert.match(card, /Remove Example from favourites/);
    assert.match(card, /rel="noopener noreferrer"/);
    assert.match(renderToStaticMarkup(createElement(StateMessage)), /No repositories found/);
    assert.match(renderToStaticMarkup(createElement(StateMessage, { favourite: true })), /No favourites yet/);
    const pagination = renderToStaticMarkup(createElement(Pagination, { page: 1, total: 13 }));
    assert.match(pagination, /disabled=""/);
    assert.match(pagination, /Page <strong>1<\/strong> of 2/);
  } finally { await server.close(); }
});
