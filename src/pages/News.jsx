import { useState } from 'react';
import { Cta, Meta, PageHero } from '../components/ui.jsx';
import { NewsCard } from '../components/sections.jsx';
import news from '../data/news.json';

const tabs = ['All', 'Materials', 'Lighting', 'Color Palettes', 'Layout & Planning'];
const [featured, ...rest] = news;

export default function News() {
  const [tab, setTab] = useState('All');
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const items = rest.filter((n) => (tab === 'All' || n.category === tab) && (!q || `${n.title} ${n.category}`.toLowerCase().includes(q)));
  return (
    <main>
      <Meta
        title="News — Luneo Interior Design Studio"
        description="A collection of ideas and perspectives on creating spaces that feel personal, considered, and timeless."
      />
      <section className="page-hero">
        <PageHero
          chip="Studio News"
          title="Exploring The Art Of Living Well"
          text="A collection of ideas and perspectives on creating spaces that feel personal, considered, and timeless."
        >
          <hr />
        </PageHero>
        <NewsCard post={featured} large />
      </section>
      <section className="sec news-list">
        <div className="tabs">
          <hr />
          <div className="news-tools">
            <label className="search">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <input type="search" placeholder="Search…" aria-label="Search articles" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <div className="tab-row" role="group" aria-label="Filter articles by topic">
              {tabs.map((t) => (
                <button key={t} className="tab" aria-pressed={t === tab} onClick={() => setTab(t)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="ngrid">
          {items.map((n) => (
            <NewsCard key={n.slug} post={n} />
          ))}
        </div>
        {!items.length && (
          <p className="muted empty" role="status">
            No articles match your search.
          </p>
        )}
      </section>
      <Cta num="07" />
    </main>
  );
}
