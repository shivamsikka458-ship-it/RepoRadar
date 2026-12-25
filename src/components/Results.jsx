import { ArrowDownWideNarrow, ChevronDown, ChevronLeft, ChevronRight, Bookmark, FolderSearch, RotateCw, AlertCircle, Layers, List, Hash } from 'lucide-react';
import RepositoryCard from './RepositoryCard.jsx';
import { availablePages, formatNumber } from '../utils/format.js';

export function StatsSection({ total, page, count }) {
  const stats = [
    { label: 'Matching repositories', value: formatNumber(total), icon: Layers },
    { label: 'Current page', value: page, icon: Hash },
    { label: 'Results on page', value: count, icon: List },
  ];
  return <div className="stats-grid">
    {stats.map(({ label, value, icon: Icon }) => <div className="stat" key={label}>
      <span className="stat-icon"><Icon size={19}/></span><div><strong>{value}</strong><span>{label}</span></div>
    </div>)}
  </div>;
}

export function FilterBar({ sort, onSort, language, onLanguage, languages }) {
  return <div className="filters">
    <label className="select-wrap"><ArrowDownWideNarrow size={16}/><span className="sr-only">Sort repositories</span>
      <select value={sort} onChange={event => onSort(event.target.value)}>
        <option value="stars">Most stars</option><option value="forks">Most forks</option><option value="updated">Recently updated</option>
      </select><ChevronDown size={15}/>
    </label>
    <label className="select-wrap"><span className="filter-dot"/><span className="sr-only">Filter by language</span>
      <select value={language} onChange={event => onLanguage(event.target.value)}>
        <option value="all">All languages</option>
        {languages.map(item => <option key={item} value={item}>{item}</option>)}
      </select><ChevronDown size={15}/>
    </label>
  </div>;
}

export function SkeletonGrid() {
  return <div className="repo-grid" role="status" aria-label="Loading repositories">
    {Array.from({ length: 6 }, (_, index) => <div className="repo-card skeleton" key={index}>
      <div className="sk-head"><i/><div><b/><b/></div></div><b/><b/><b/><div className="sk-bottom"><b/><b/></div>
    </div>)}
    <span className="sr-only">Loading repositories</span>
  </div>;
}

export function StateMessage({ error, favourite, filtered, onRetry }) {
  const Icon = error ? AlertCircle : favourite ? Bookmark : FolderSearch;
  return <div className="state-message" role={error ? 'alert' : 'status'}>
    <span className="state-icon"><Icon size={25}/></span>
    <h3>{error ? 'Search unavailable' : favourite ? 'No favourites yet' : filtered ? 'No repositories in this language' : 'No repositories found.'}</h3>
    <p>{error ? error.message : favourite ? 'Save repositories using the bookmark button to find them here.' : filtered ? 'Choose another language or select All languages.' : 'Try a different keyword or a broader topic.'}</p>
    {error?.retryable && <button className="secondary-button" onClick={onRetry}><RotateCw size={16}/> Retry</button>}
  </div>;
}

export function RepositoryList({ items, favouriteIds, onToggle }) {
  return <div className="repo-grid">{items.map(repo => <RepositoryCard key={repo.id} repo={repo} saved={favouriteIds.has(repo.id)} onToggle={onToggle}/>)}</div>;
}

export function Pagination({ page, total, onPage, loading }) {
  const pages = availablePages(total);
  return <div className="pagination" aria-label="Pagination">
    <button className="secondary-button" disabled={page <= 1 || loading} onClick={() => onPage(page - 1)}><ChevronLeft size={17}/> Previous</button>
    <span>Page <strong>{page}</strong> of {Math.max(pages, 1)}</span>
    <button className="secondary-button" disabled={page >= pages || loading} onClick={() => onPage(page + 1)}>Next <ChevronRight size={17}/></button>
  </div>;
}
