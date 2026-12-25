import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Compass, Radar, Check } from 'lucide-react';
import GithubMark from './components/GithubMark.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import { FilterBar, Pagination, RepositoryList, SkeletonGrid, StateMessage, StatsSection } from './components/Results.jsx';
import { useRepositories } from './hooks/useRepositories.js';
import { useFavourites } from './hooks/useFavourites.js';

const commonLanguages = ['JavaScript', 'Python', 'TypeScript', 'Java', 'C++'];

export default function App() {
  const [query, setQuery] = useState('Machine Learning');
  const [sort, setSort] = useState('stars');
  const [page, setPage] = useState(1);
  const [language, setLanguage] = useState('all');
  const [view, setView] = useState('explore');
  const [revision, setRevision] = useState(0);
  const [toast, setToast] = useState('');
  const { favourites, toggleFavourite } = useFavourites();
  const result = useRepositories({ query, sort, page, revision });
  const favouriteIds = useMemo(() => new Set(favourites.map(repo => repo.id)), [favourites]);
  const source = useMemo(() => {
    if (view !== 'favourites') return result.items;
    const field = { stars: 'stargazers_count', forks: 'forks_count', updated: 'updated_at' }[sort];
    return [...favourites].sort((a, b) => field === 'updated_at'
      ? new Date(b[field]) - new Date(a[field])
      : (b[field] || 0) - (a[field] || 0));
  }, [view, favourites, result.items, sort]);
  const languages = useMemo(() => [...new Set([...commonLanguages, ...source.map(repo => repo.language).filter(Boolean)])], [source]);
  const visible = language === 'all' ? source : source.filter(repo => repo.language === language);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  function search(next) {
    setView('explore'); setLanguage('all'); setPage(1);
    if (next === query && page === 1) setRevision(value => value + 1);
    setQuery(next);
  }
  function changeSort(next) { setSort(next); setPage(1); setLanguage('all'); }
  function changePage(next) {
    setPage(next); setLanguage('all');
    document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
  }
  function changeView(next) { setView(next); setLanguage('all'); }
  function toggle(repo) {
    setToast(favouriteIds.has(repo.id) ? 'Removed from favourites' : 'Added to favourites');
    toggleFavourite(repo);
  }
  const loading = view === 'explore' && result.status === 'loading';
  const error = view === 'explore' && result.status === 'error' ? result.error : null;

  return (
    <div id="home">
      <Navbar onExplore={() => changeView('explore')}/>
      <main className="shell main-content">
        <Hero onSearch={search} loading={loading}/>
        <section id="explore" className="explore-section" aria-label="Repository explorer">
          <div className="section-heading">
            <div><div className="section-kicker"><span/> REPOSITORY EXPLORER</div>
              <h2>{view === 'favourites' ? 'Your favourites' : 'Explore repositories'}</h2>
            </div>
            <div className="view-switch" aria-label="Repository view">
              <button className={view === 'explore' ? 'active' : ''} aria-pressed={view === 'explore'} onClick={() => changeView('explore')}><Compass size={16}/> Explore</button>
              <button className={view === 'favourites' ? 'active' : ''} aria-pressed={view === 'favourites'} onClick={() => changeView('favourites')}><Bookmark size={16}/> Favourites <span>{favourites.length}</span></button>
            </div>
          </div>
          {view === 'explore' && result.status === 'success' && <StatsSection total={result.total} page={page} count={result.items.length}/>}
          <div className="results-toolbar">
            <div className="results-label"><span className="live-dot"/> {view === 'favourites' ? 'Saved repositories' : <>Results for <strong>“{query}”</strong></>}</div>
            <FilterBar sort={sort} onSort={changeSort} language={language} onLanguage={setLanguage} languages={languages}/>
          </div>
          {loading ? <SkeletonGrid/> : error ? <StateMessage error={error} onRetry={() => setRevision(value => value + 1)}/>
            : visible.length ? <RepositoryList items={visible} favouriteIds={favouriteIds} onToggle={toggle}/>
            : <StateMessage favourite={view === 'favourites' && !source.length} filtered={language !== 'all' && source.length > 0}/>}
          {view === 'explore' && !loading && !error && result.incomplete && <p className="notice">GitHub returned incomplete results. Try a more specific search.</p>}
          {view === 'explore' && !error && result.status !== 'loading' && result.total > 0 &&
            <Pagination page={page} total={result.total} onPage={changePage} loading={loading}/>}
        </section>
      </main>
      <section id="about" className="shell about-section" aria-labelledby="about-title">
        <h2 id="about-title">About RepoRadar</h2>
        <p>RepoRadar helps you explore public open-source projects through the GitHub REST API. Your favourites are saved in this browser.</p>
      </section>
      <footer className="site-footer"><div className="shell footer-inner">
        <div className="footer-brand"><Radar size={19}/> RepoRadar</div>
        <p>A public repository explorer powered by the GitHub REST API.</p>
        <a href="https://docs.github.com/en/rest/search/search" target="_blank" rel="noopener noreferrer"><GithubMark size={16}/> API documentation</a>
      </div></footer>
      {toast && <div className="toast" role="status"><Check size={17}/>{toast}</div>}
    </div>
  );
}
