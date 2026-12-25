import { ExternalLink, GitFork, CircleDot, Star, Clock3, Bookmark, Scale } from 'lucide-react';
import { formatDate, formatNumber } from '../utils/format.js';

const colors = { JavaScript: '#f7df58', Python: '#4b9bce', TypeScript: '#4b91e2', Java: '#e88452', 'C++': '#e875a8', Go: '#53c8d8', Rust: '#d98b67', Jupyter: '#ed9950', Ruby: '#e85a63' };

export default function RepositoryCard({ repo, saved, onToggle }) {
  const external = { target: '_blank', rel: 'noopener noreferrer' };
  const license = repo.license?.spdx_id;
  return (
    <article className="repo-card">
      <div className="card-top">
        <img className="avatar" src={repo.owner?.avatar_url} alt="" loading="lazy" width="42" height="42"/>
        <div className="repo-identity">
          <a className="repo-name" href={repo.html_url} {...external} title={repo.full_name}>{repo.name}</a>
          <span className="owner">{repo.owner?.login || 'Unknown owner'}</span>
        </div>
        <button className={saved ? 'save-button saved' : 'save-button'} onClick={() => onToggle(repo)}
          aria-label={`${saved ? 'Remove' : 'Add'} ${repo.name} ${saved ? 'from' : 'to'} favourites`} aria-pressed={saved} title={saved ? 'Remove favourite' : 'Add favourite'}>
          <Bookmark size={19} fill={saved ? 'currentColor' : 'none'}/>
        </button>
      </div>
      <p className="description">{repo.description || 'No description provided for this repository.'}</p>
      <div className="card-tags">
        <span className="language"><i style={{ backgroundColor: colors[repo.language] || '#94a3b8' }}/>{repo.language || 'Not specified'}</span>
        {license && license !== 'NOASSERTION' && <span className="license"><Scale size={13}/>{license}</span>}
      </div>
      <div className="card-metrics">
        <span title="Stars"><Star size={16}/>{formatNumber(repo.stargazers_count)}</span>
        <span title="Forks"><GitFork size={16}/>{formatNumber(repo.forks_count)}</span>
        <span title="Open issues"><CircleDot size={16}/>{formatNumber(repo.open_issues_count)}</span>
      </div>
      <div className="card-footer">
        <span className="updated"><Clock3 size={14}/>{formatDate(repo.updated_at)}</span>
        <a href={repo.html_url} {...external}>View on GitHub <ExternalLink size={14}/></a>
      </div>
    </article>
  );
}
