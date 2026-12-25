import { useState } from 'react';
import { ArrowUpRight, Search, Sparkles } from 'lucide-react';

const topics = ['Python', 'React', 'Machine Learning', 'Computer Vision'];

function RadarArtwork() {
  return (
    <div className="radar-art" aria-hidden="true">
      <svg viewBox="0 0 360 280" fill="none">
        <defs>
          <radialGradient id="radarGlow"><stop stopColor="#2dd4bf" stopOpacity=".25"/><stop offset="1" stopColor="#2dd4bf" stopOpacity="0"/></radialGradient>
          <linearGradient id="sweep" x1="180" y1="140" x2="261" y2="53" gradientUnits="userSpaceOnUse"><stop stopColor="#5eead4" stopOpacity=".65"/><stop offset="1" stopColor="#2dd4bf" stopOpacity=".04"/></linearGradient>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="#7dd3fc" strokeOpacity=".12" strokeWidth="1"/></pattern>
        </defs>
        <rect x="8" y="7" width="344" height="266" rx="18" fill="url(#grid)"/>
        <circle cx="180" cy="140" r="130" fill="url(#radarGlow)"/>
        <g stroke="#5eead4" strokeOpacity=".31">
          {[26, 49, 73, 98, 120].map(r => <circle key={r} cx="180" cy="140" r={r}/>)}
          <path d="M49 140h262M180 10v260" strokeDasharray="4 5"/>
          <path d="m95 55 170 170M95 225 265 55" strokeOpacity=".15"/>
        </g>
        <path d="M180 140 180 20 A120 120 0 0 1 282 77 Z" fill="url(#sweep)"/>
        <path d="m180 140 102-63" stroke="#5eead4" strokeWidth="1.7"/>
        <g fill="#5eead4">
          <circle cx="180" cy="140" r="5"/><circle cx="231" cy="94" r="4"/>
          <circle cx="126" cy="112" r="3.5"/><circle cx="211" cy="192" r="3"/>
          <circle cx="102" cy="174" r="2.5"/>
        </g>
        <g stroke="#5eead4" strokeOpacity=".5"><circle cx="231" cy="94" r="9"/><circle cx="126" cy="112" r="8"/><circle cx="180" cy="140" r="11"/></g>
      </svg>
      <span className="radar-caption"><i /> LIVE DISCOVERY</span>
    </div>
  );
}

export default function Hero({ onSearch, loading }) {
  const [input, setInput] = useState('Machine Learning');
  const [validation, setValidation] = useState('');
  function submit(event) {
    event.preventDefault();
    const query = input.trim();
    if (!query) { setValidation('Enter a keyword to search repositories.'); return; }
    setValidation('');
    onSearch(query);
  }
  function selectTopic(topic) {
    setInput(topic);
    setValidation('');
    onSearch(topic);
  }
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <div className="eyebrow"><Sparkles size={14}/> OPEN-SOURCE DISCOVERY</div>
        <h1 id="hero-title">Discover Amazing<br/><span>GitHub Projects</span></h1>
        <p>Explore open-source repositories, discover technologies, and find projects worth contributing to.</p>
        <form className="search-form" onSubmit={submit} role="search">
          <Search size={20} className="search-icon" aria-hidden="true"/>
          <input aria-label="Search repositories" placeholder="Search repositories, topics, or technologies..." value={input}
            onChange={event => { setInput(event.target.value); setValidation(''); }} maxLength={256}
            aria-invalid={Boolean(validation)} aria-describedby={validation ? 'search-validation' : undefined}/>
          <button type="submit" disabled={loading}><Search size={17}/> <span>Search</span></button>
        </form>
        {validation && <p className="validation" id="search-validation" role="alert">{validation}</p>}
        <div className="topic-row"><span>Try a topic</span>
          {topics.map(topic => <button key={topic} type="button" onClick={() => selectTopic(topic)}>{topic} <ArrowUpRight size={13}/></button>)}
        </div>
      </div>
      <RadarArtwork/>
    </section>
  );
}
