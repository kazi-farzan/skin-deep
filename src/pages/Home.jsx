import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { STYLES, CATEGORIES, categoryLabel } from '../data/styles.js';
import { LEVELS } from '../data/learning.js';
import MiniPreview from '../components/MiniPreview.jsx';
import { AUTHOR, HIRE_URL } from '../data/author.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Home() {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('all');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STYLES.map((s, i) => ({ ...s, no: i + 1 })).filter(
      (s) =>
        (cat === 'all' || s.category === cat) &&
        (level === 'all' || s.level === level) &&
        (!q ||
          [s.name, s.summary, s.origin, ...s.traits].join(' ').toLowerCase().includes(q))
    );
  }, [cat, level, query]);

  return (
    <>
      <section className="hero">
        <p className="eyebrow">An interactive catalogue</p>
        <h1 className="hero__title">
          {STYLES.length} ways to dress <em>the same</em> interface.
        </h1>
        <div className="hero__aside">
          <p>
            Every specimen below is the same React component with the same markup: a nav, a
            progress card, a form and a stat. Only one CSS class changes. Use it to study how
            borders, shadows, color and type create a style, and to see what each one does to
            usability.
          </p>
          <div className="hero__actions">
            <Link className="btn" to={`/styles/${STYLES[0].id}`}>Start at No. 01 →</Link>
            <Link className="btn btn--ghost" to="/learn">Follow the learning path</Link>
            <Link className="btn btn--ghost" to="/remix">Remix your own</Link>
          </div>
        </div>
      </section>

      <section className="index" aria-labelledby="index-h">
        <div className="index__bar">
          <h2 id="index-h" className="eyebrow">Index · {list.length} shown</h2>
          <div className="chips" role="group" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip ${cat === c.id ? 'is-on' : ''}`}
                aria-pressed={cat === c.id}
                onClick={() => setCat(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="chips" role="group" aria-label="Filter by level">
            {LEVELS.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`chip chip--level ${level === l.id ? 'is-on' : ''}`}
                aria-pressed={level === l.id}
                onClick={() => setLevel(l.id)}
              >
                {l.label}
              </button>
            ))}
          </div>
          <label className="search">
            <span className="visually-hidden">Search styles</span>
            <input
              type="search"
              placeholder="Search: shadow, retro, grid…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>

        {list.length === 0 ? (
          <p className="empty">No styles match “{query}”.</p>
        ) : (
          <ol className="grid">
            {list.map((s) => (
              <li key={s.id}>
                <Link to={`/styles/${s.id}`} className="card">
                  <MiniPreview styleId={s.id} />
                  <div className="card__meta mono">
                    <span>No. {pad(s.no)}</span>
                    <span>{categoryLabel(s.category)}</span>
                    <span className={`level level--${s.level}`}>{s.level}</span>
                  </div>
                  <h3 className="card__name">{s.name}</h3>
                  <p className="card__summary">{s.summary}</p>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>

      <aside className="maker-card" aria-label="About the maker">
        <img className="avatar avatar--lg" src={AUTHOR.avatar} alt="" width="96" height="96" loading="lazy" />
        <div>
          <p className="eyebrow">Built by {AUTHOR.name}</p>
          <p className="maker-card__text">
            Like what you see? I make sites like this for clients, in whatever style suits you.
          </p>
        </div>
        <div className="maker-card__actions">
          <a className="btn" href={HIRE_URL} rel="noopener" target="_blank">Work with me →</a>
          <Link className="btn btn--ghost" to="/about#maker">About me</Link>
        </div>
      </aside>
    </>
  );
}
