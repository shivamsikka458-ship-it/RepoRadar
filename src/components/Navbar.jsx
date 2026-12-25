import { Radar, Menu, X } from 'lucide-react';
import GithubMark from './GithubMark.jsx';
import { useState } from 'react';

export default function Navbar({ onExplore }) {
  const [open, setOpen] = useState(false);
  function close() { setOpen(false); }
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a className="brand" href="#home" onClick={() => { close(); onExplore(); }}>
          <span className="brand-icon"><Radar size={23} strokeWidth={2} /></span>
          <span>Repo<span className="brand-accent">Radar</span></span>
        </a>
        <button className="mobile-menu icon-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
          <a href="#home" onClick={() => { close(); onExplore(); }}>Home</a>
          <a href="#explore" onClick={() => { close(); onExplore(); }}>Explore</a>
          <a href="#about" onClick={close}>About</a>
        </nav>
        <a className="github-link" href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="Visit GitHub (opens in a new tab)">
          <GithubMark size={19} /><span>GitHub</span>
        </a>
      </div>
    </header>
  );
}
