import { useEffect, useState } from 'react';
import { searchRepositories } from '../services/githubApi.js';

export function useRepositories({ query, sort, page, revision }) {
  const [state, setState] = useState({ status: 'loading', items: [], total: 0, incomplete: false, error: null });
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setState(previous => ({ ...previous, status: 'loading', error: null }));
    async function load() {
      let nextState;
      try {
        const result = await searchRepositories({ query, sort, page, signal: controller.signal });
        nextState = { ...result, status: 'success', error: null };
      } catch (error) {
        if (error.name !== 'AbortError') nextState = { status: 'error', error };
      } finally {
        if (active && nextState) setState(previous => ({ ...previous, ...nextState }));
      }
    }
    load();
    return () => { active = false; controller.abort(); };
  }, [query, sort, page, revision]);
  return state;
}
