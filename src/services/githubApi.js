import { PAGE_SIZE } from '../utils/format.js';

export class SearchError extends Error {
  constructor(message, retryable = true) {
    super(message);
    this.name = 'SearchError';
    this.retryable = retryable;
  }
}

export async function searchRepositories({ query, sort, page, signal }) {
  const params = new URLSearchParams({
    q: query, sort, order: 'desc', per_page: String(PAGE_SIZE), page: String(page),
  });
  let response;
  try {
    response = await fetch(`https://api.github.com/search/repositories?${params}`, {
      signal, headers: { Accept: 'application/vnd.github+json' },
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new SearchError('Unable to connect to GitHub. Check your connection and try again.');
  }
  if (response.status === 403 || response.status === 429) {
    throw new SearchError('GitHub has limited or restricted this search. Please wait a moment before retrying.');
  }
  if (response.status === 422 || response.status === 400) {
    throw new SearchError('GitHub could not process this search. Try a simpler keyword.', false);
  }
  if (!response.ok) throw new SearchError('GitHub is temporarily unavailable. Please try again.');
  let data;
  try {
    data = await response.json();
  } catch {
    throw new SearchError('GitHub returned an unreadable response. Please try again.');
  }
  if (!data || !Array.isArray(data.items) || !Number.isFinite(data.total_count) || data.total_count < 0) {
    throw new SearchError('GitHub returned an unexpected response. Please try again.');
  }
  return { items: data.items, total: data.total_count, incomplete: Boolean(data.incomplete_results) };
}
