import React, { useEffect, useMemo, useState } from 'react';
import { Search, Menu, X, Clock3, ArrowUpRight, Bookmark, BookmarkCheck, Clapperboard, BookOpen, ChevronRight, ArrowLeft, Eye, EyeOff, Sparkles, Layers3 } from 'lucide-react';
import { projects, universes, universeFor, characters } from './data';

function Brand({ onHome }) {
  return <button className="brand" onClick={onHome}>CATCHUP<span>QUICK</span><i>.</i></button>;
}

function Spoiler({ children }) {
  const [revealed, setRevealed] = useState(false);
  return <button className={`spoiler ${revealed ? 'revealed' : ''}`} onClick={() => setRevealed(v => !v)} aria-label={revealed ? 'Hide spoiler' : 'Reveal spoiler'}>
    {revealed ? <><span className="spoiler-text">{children}</span><span className="spoiler-toggle"><EyeOff size={13}/> HIDE</span></> : <><span className="spoiler-tape"><span className="tape-label">SPOILER</span><span className="tape-hint">TAP TO REVEAL</span></span></>}
  </button>;
}

const posterPages = {
  'loki-s1': 'Loki (TV series)',
  'endgame': 'Avengers: Endgame',
  'gotg3': 'Guardians of the Galaxy Vol. 3',
  'fantastic-four-first-steps': 'The Fantastic Four: First Steps',
  'xmen-days': 'X-Men: Days of Future Past',
  'superman-2025': 'Superman (2025 film)',
  'man-of-steel': 'Man of Steel (film)',
  'winter-soldier': 'Captain America: The Winter Soldier',
  'civil-war': 'Captain America: Civil War',
  'infinity-war': 'Avengers: Infinity War',
  'wandavision': 'WandaVision',
  'no-way-home': 'Spider-Man: No Way Home',
  'xmen-first-class': 'X-Men: First Class',
  'x2': 'X2 (film)',
  'wonder-woman': 'Wonder Woman (2017 film)',
  'aquaman': 'Aquaman (film)',
  'justice-league': 'Justice League (film)'
};

function PosterImage({ item }) {
  const [image, setImage] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setImage(null);
    setFailed(false);

    const title = posterPages[item.id] || item.title;
    const url = `https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=thumbnail&pithumbsize=600&titles=${encodeURIComponent(title)}&origin=*`;

    fetch(url)
      .then(response => response.json())
      .then(data => {
        if (cancelled) return;
        const pages = data.query?.pages || {};
        const page = Object.values(pages)[0];
        if (page?.thumbnail?.source) {
          setImage(page.thumbnail.source);
        } else {
          setFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => { cancelled = true; };
  }, [item.id]);

  return (
    <div className="poster-image-wrap">
      {image && !failed ? (
        <img
          src={image}
          alt={`${item.title} poster`}
          className="poster-image"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className={`poster-fallback poster-${item.accent}`}>
          <span>{item.tag}</span>
          <b>{item.title}</b>
          <small>{item.group}</small>
        </div>
      )}
    </div>
  );
}


function ProjectCard({ item, onOpen, saved, onSave }) {
  return (
    <article className={`project-card poster-${item.accent}`}>
      <button
        className="poster-art"
        onClick={() => onOpen(item)}
        aria-label={`Open ${item.title} summary`}
      >
        <PosterImage item={item} />
      </button>

      <div className="card-body">
        <div className="meta">
          <span>{item.type}</span>
          <span>•</span>
          <span>{item.year}</span>
          <span className="read-time">
            <Clock3 size={13}/>{item.runtime}
          </span>
        </div>

        <h3>
          {item.title}
          {item.subtitle ? <small> {item.subtitle}</small> : null}
        </h3>

        <p>{item.summary}</p>

        <div className="card-actions">
          <button className="text-button" onClick={() => onOpen(item)}>
            Read summary <ArrowUpRight size={15}/>
          </button>

          <button
            className="icon-button"
            aria-label={saved ? 'Remove bookmark' : 'Bookmark'}
            onClick={() => onSave(item.id)}
          >
            {saved ? <BookmarkCheck size={17}/> : <Bookmark size={17}/>}
          </button>
        </div>
      </div>
    </article>
  );
}

function SummaryPage({ item, onBack }) {
  if (!item) return null;
  const universe = universeFor(item.universe);
  return <main className="detail-page">
    <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> BACK TO LIBRARY</button>
    <div className={`detail-hero poster-${item.accent}`}>
      <div><span className="eyebrow">{universe?.short || item.group} / {item.type.toUpperCase()} / {item.year}</span><h1>{item.title}{item.subtitle ? <small> {item.subtitle}</small> : null}</h1><p>{item.summary}</p><div className="detail-meta"><span><Clock3 size={14}/>{item.runtime}</span><span><Clapperboard size={14}/>{item.type}</span><span><Layers3 size={14}/>{item.group}</span></div></div>
      <div className="detail-art"><span>{item.type === 'Series' ? '◈' : '✦'}</span></div>
    </div>
    <div className="detail-columns">
      <section className="story-column">
        <div className="detail-section-heading"><span className="eyebrow">THE RECAP</span><h2>Here's what happened.</h2><p>Read the story in order. Tap any gold spoiler tape to reveal what happens next.</p></div>
        {item.story.map((part, i) => <div className="story-block" key={i}><span className="story-number">{String(i+1).padStart(2,'0')}</span><div>{typeof part === 'string' ? <p>{part}</p> : <><div className="spoiler-heading"><Eye size={14}/> SPOILER AHEAD</div><Spoiler>{part.spoiler}</Spoiler></>}</div></div>)}
      </section>
      <aside className="remember-panel"><div className="remember-title"><Sparkles size={17}/><h3>What to remember</h3></div><ul>{item.remember.map(x => <li key={x}>{x}</li>)}</ul><div className="spoiler-legend"><span className="gold-dot"/> Gold tape = hidden spoiler. Tap to reveal.</div></aside>
    </div>
    <p className="editorial-note">CatchUpQuick is an independent fan-made editorial guide. These original recaps are designed to help you catch up, not replace the full story.</p>
  </main>;
}

function UniverseTile({ item, onClick }) {
  return <button className={`universe-tile tile-${item.color}`} onClick={() => onClick(item.id)}>
    <div className="tile-top"><span className="tile-mark">{item.short === 'FANTASTIC FOUR' ? '4' : item.short}</span><ArrowUpRight size={18}/></div>
    <div><span className="tile-type">{item.type} UNIVERSE</span><h3>{item.name}</h3><p>{item.description}</p></div>
    <div className="tile-bottom"><span>{item.count}</span><ChevronRight size={16}/></div>
  </button>;
}

function CharacterCard({ item, onOpen }) {
  return <button className="character-card" onClick={() => onOpen(item)}>
    <span className="character-mark">{item.name.split(' ').map(x => x[0]).join('').slice(0,2)}</span>
    <span className="character-card-copy"><b>{item.name}</b><small>{item.alias} · {universeFor(item.universe)?.short || item.group}</small><span>{item.description}</span></span>
    <ArrowUpRight size={17}/>
  </button>;
}

function CharacterPage({ item, onBack, onOpenProject }) {
  if (!item) return null;
  const appearances = item.appearances.map(id => projects.find(project => project.id === id)).filter(Boolean).sort((a,b) => Number(a.year) - Number(b.year));
  return <main className="detail-page character-page">
    <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> BACK TO DISCOVER</button>
    <section className="character-hero"><span className="eyebrow">CHARACTER FILE / {universeFor(item.universe)?.short || item.group}</span><div className="character-hero-row"><div><h1>{item.name}</h1><p className="character-alias">{item.alias}</p><p>{item.description}</p></div><div className="character-emblem">{item.name.split(' ').map(x => x[0]).join('').slice(0,2)}</div></div>
      <div className="character-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </section>
    <section className="character-section"><div className="eyebrow">SCREEN HISTORY</div><h2>Explore their appearances.</h2><p className="character-intro">A starter timeline built from titles currently in CatchUpQuick. We'll expand it as the library grows.</p>
      <div className="appearance-list">{appearances.map((project, index) => <button className="appearance-row" key={project.id} onClick={() => onOpenProject(project)}><span className="appearance-year">{project.year}</span><span className="appearance-info"><b>{project.title}{project.subtitle ? ` — ${project.subtitle}` : ''}</b><small>{project.type} · {project.group}</small></span><span className="appearance-order">{String(index+1).padStart(2,'0')}</span><ChevronRight size={17}/></button>)}{appearances.length === 0 && <p>No appearances have been added yet.</p>}</div>
    </section>
    <section className="character-section"><div className="eyebrow">CONNECTED CHARACTERS</div><h2>Part of a bigger story.</h2><div className="character-tags connection-tags">{item.connections.map(name => <span key={name}>{name}</span>)}</div></section>
  </main>;
}

export default function App() {
  const [page, setPage] = useState('home');
  const [activeUniverse, setActiveUniverse] = useState('mcu');
  const [selected, setSelected] = useState(null);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('catchupquick-watchlist') || '[]'); }
    catch { return []; }
  });
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    try { localStorage.setItem('catchupquick-watchlist', JSON.stringify(saved)); }
    catch { /* Storage may be unavailable in private browsing; the app still works. */ }
  }, [saved]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const titleMatches = projects.filter(p => [p.title,p.subtitle,p.group,p.tag,p.summary,...p.story.map(part => typeof part === 'string' ? part : part.spoiler),...p.remember,universeFor(p.universe)?.name].join(' ').toLowerCase().includes(q)).map(item => ({ kind:'title', item }));
    const characterMatches = characters.filter(c => [c.name,c.alias,c.group,c.description,...c.connections,...c.tags].join(' ').toLowerCase().includes(q)).map(item => ({ kind:'character', item }));
    return [...characterMatches, ...titleMatches];
  }, [query]);

  const currentUniverse = universeFor(activeUniverse);
  const libraryItems = useMemo(() => projects.filter(p => p.universe === activeUniverse || ((activeUniverse === 'mcu' || activeUniverse === 'avengers') && p.group === 'Avengers')).filter(p => filter === 'All' || p.type === filter), [activeUniverse, filter]);
  const savedItems = useMemo(() => projects.filter(p => saved.includes(p.id)), [saved]);

  const openUniverse = id => { setActiveUniverse(id); setFilter('All'); setQuery(''); setSelected(null); setPage('universe'); window.scrollTo({top:0,behavior:'smooth'}); };
  const openProject = item => { setSelected(item); setSelectedCharacter(null); setQuery(''); setPage('detail'); window.scrollTo({top:0,behavior:'smooth'}); };
  const openCharacter = item => { setSelectedCharacter(item); setSelected(null); setQuery(''); setPage('character'); window.scrollTo({top:0,behavior:'smooth'}); };
  const goHome = () => { setPage('home'); setSelected(null); setSelectedCharacter(null); setQuery(''); setMobileMenu(false); window.scrollTo({top:0,behavior:'smooth'}); };
  const openWatchlist = () => { setPage('saved'); setSelected(null); setMobileMenu(false); window.scrollTo({top:0,behavior:'smooth'}); };
  const toggleSaved = id => setSaved(s => s.includes(id) ? s.filter(x => x !== id) : [...s,id]);

  return <div className="app-shell">
    <header className="site-header"><div className="header-inner">
      <Brand onHome={goHome}/>
      <nav className={mobileMenu ? 'main-nav open' : 'main-nav'}><button onClick={goHome} className={page === 'home' ? 'nav-link active' : 'nav-link'}>Discover</button><button onClick={() => openUniverse('mcu')} className="nav-link">Marvel</button><button onClick={() => openUniverse('dcu')} className="nav-link">DC</button><button onClick={openWatchlist} className={page === 'saved' ? 'nav-link active' : 'nav-link'}>Watchlist ({saved.length})</button></nav>
      <div className="header-right"><span className="beta-label">BETA PREVIEW</span><button className="mobile-menu icon-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X/> : <Menu/>}</button></div>
    </div></header>

    {page === 'character' ? <CharacterPage item={selectedCharacter} onBack={goHome} onOpenProject={openProject}/> :
    page === 'detail' ? <SummaryPage item={selected} onBack={() => {setPage(selected?.universe ? 'universe' : 'home'); if (selected?.universe) setActiveUniverse(selected.universe); window.scrollTo({top:0,behavior:'smooth'});}}/> :
    page === 'saved' ? <main className="universe-page"><button className="back-link" onClick={goHome}><ArrowLeft size={16}/> DISCOVER</button><div className="universe-heading heading-gold"><span className="eyebrow">YOUR PERSONAL LIBRARY</span><h1>Watchlist</h1><p>Your saved movies and series, kept on this device.</p></div><div className="project-grid">{savedItems.map(item => <ProjectCard key={item.id} item={item} onOpen={openProject} saved={true} onSave={toggleSaved}/>)}</div>{savedItems.length === 0 && <div className="empty-state"><h3>Your watchlist is empty.</h3><p>Bookmark a movie or series and it will appear here.</p><button className="text-button" onClick={goHome}>Explore stories <ArrowUpRight size={15}/></button></div>}</main> :
    page === 'universe' ? <main className="universe-page">
      <button className="back-link" onClick={goHome}><ArrowLeft size={16}/> ALL UNIVERSES</button>
      <div className={`universe-heading heading-${currentUniverse?.color}`}><span className="eyebrow">{currentUniverse?.type} / CONTENT LIBRARY</span><h1>{currentUniverse?.name}</h1><p>{currentUniverse?.description}</p></div>
      <div className="content-heading"><div><span className="eyebrow">EXPLORE THIS SECTION</span><h2>Choose your story.</h2><p>Open a title to read its catch-up summary.</p></div><div className="filter-tabs">{['All','Movie','Series'].map(x => <button key={x} className={filter === x ? 'filter-tab selected' : 'filter-tab'} onClick={() => setFilter(x)}>{x === 'All' ? 'All' : x === 'Movie' ? 'Movies' : 'Series'}</button>)}</div></div>
      <div className="project-grid">{libraryItems.map(item => <ProjectCard key={item.id} item={item} onOpen={openProject} saved={saved.includes(item.id)} onSave={toggleSaved}/>)}
      {libraryItems.length === 0 && <div className="empty-state"><h3>More stories are coming.</h3><p>This section is ready for its own titles and summaries.</p></div>}</div>
    </main> :
    <main>
      <section className="hero"><div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="hero-content"><div className="eyebrow hero-eyebrow"><span className="eyebrow-line"/> YOUR SUPERHERO CATCH-UP HUB</div><h1>Missed the story?<br/><em>We've got you.</em></h1><p className="hero-copy">The essential stories, characters and connections — without the endless rewatch.</p>
          <div className="hero-search"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search Loki, Avengers, X-Men..." aria-label="Search all content"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={16}/></button>}<kbd>SEARCH</kbd></div>
          {query ? <div className="search-results"><div className="results-heading">SEARCH RESULTS <span>{results.length} FOUND</span></div>{results.length ? results.map(result => result.kind === 'character' ? <button className="search-result" key={`character-${result.item.id}`} onClick={() => openCharacter(result.item)}><span className="result-icon result-gold">C</span><span className="result-copy"><b>{result.item.name} <small className="result-kind">CHARACTER</small></b><small>{result.item.alias} · {universeFor(result.item.universe)?.short || result.item.group}</small></span><ArrowUpRight size={16}/></button> : <button className="search-result" key={`title-${result.item.id}`} onClick={() => openProject(result.item)}><span className={`result-icon result-${result.item.accent}`}>{result.item.type === 'Series' ? 'S' : 'M'}</span><span className="result-copy"><b>{result.item.title}{result.item.subtitle ? ` — ${result.item.subtitle}` : ''}</b><small>{universeFor(result.item.universe)?.short || result.item.group} · {result.item.type} · {result.item.year}</small></span><ArrowUpRight size={16}/></button>) : <p className="no-results">No matches yet. Try a title, character or universe.</p>}</div> : <div className="hero-footnote"><span><Clapperboard size={14}/> Movies & series</span><span><BookOpen size={14}/> Comic connections planned</span></div>}
        </div>
        <div className="hero-visual" aria-hidden="true"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="hero-core"><span>CQ</span></div><div className="floating-chip chip-top"><Clapperboard size={15}/> MOVIES</div><div className="floating-chip chip-bottom"><BookOpen size={15}/> COMICS</div><div className="visual-caption">THE STORY<br/><b>CONTINUES.</b></div></div><div className="hero-bottom-line"/>
      </section>
      <section className="universe-section"><div className="section-intro"><span className="eyebrow">CHOOSE A SECTION</span><h2>Where do you want to <em>catch up?</em></h2><p>Each universe has its own library, timeline and story guides.</p></div>
        <div className="universe-grid">{universes.map(u => <UniverseTile key={u.id} item={u} onClick={openUniverse}/>)}</div>
      </section>
      <section className="character-directory"><div className="content-heading"><div><span className="eyebrow">GO BEYOND THE TITLES</span><h2>Explore characters.</h2><p>Follow a hero across the stories connected to them.</p></div></div><div className="character-grid">{characters.slice(0,4).map(item => <CharacterCard key={item.id} item={item} onOpen={openCharacter}/>)}</div></section>
      <section className="content-section" id="library"><div className="content-heading"><div><span className="eyebrow">START HERE</span><h2>Popular catch-ups.</h2><p>Jump straight into a movie or series summary.</p></div><button className="text-button" onClick={() => openUniverse('mcu')}>Explore Marvel library <ArrowUpRight size={15}/></button></div>
        <div className="project-grid">{projects.slice(0,4).map(item => <ProjectCard key={item.id} item={item} onOpen={openProject} saved={saved.includes(item.id)} onSave={toggleSaved}/>)}</div>
      </section>
      <section className="catchup-banner"><div className="banner-icon"><Sparkles size={21}/></div><div><span className="eyebrow">THE CATCHUPQUICK PROMISE</span><h2>More story. <em>Less scrolling.</em></h2><p>Get the context you need, then get to the good part.</p></div><div className="banner-stamp">CATCH UP<br/><b>QUICK.</b></div></section>
    </main>}
    <footer className="site-footer"><Brand onHome={goHome}/><span>Independent fan-made editorial guide. Not affiliated with Marvel, Disney or DC.</span><span>© 2026 CATCHUPQUICK</span></footer>
  </div>;
}
