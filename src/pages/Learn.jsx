import { Link } from 'react-router-dom';
import { TRACKS } from '../data/learning.js';
import { getStyle, styleIndex } from '../data/styles.js';
import MiniPreview from '../components/MiniPreview.jsx';
import { AREAS, FUNDAMENTALS } from '../data/system.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Learn() {
  return (
    <section className="learn">
      <header>
        <p className="eyebrow">Learning path</p>
        <h1 className="page-title">Study in <em>order</em></h1>
        <div className="learn__intro">
          <p>
            You don&apos;t need to study every style. <strong>12 beginner styles</strong> cover
            the fundamentals: hierarchy, type, grids, color and borders. The{' '}
            <strong>16 intermediate styles</strong> add depth, light, translucency, texture and
            cultural reference.
          </p>
          <p className="muted">
            For each style: look at the specimen, read the case-study notes and the design-system
            breakdown, check the contrast results, then rebuild the look in <Link to="/remix">Remix</Link> without peeking at the
            CSS. Then compare it with its rival (for example, Skeuomorphism vs Flat).
          </p>
        </div>
      </header>

      <section className="fundamentals" aria-labelledby="fundamentals-title">
        <div className="track__head">
          <h2 className="track__title" id="fundamentals-title">The four fundamentals</h2>
          <p className="muted">
            Every style page breaks its look down into sizing, spacing, structure and color, with
            measured values and the reasoning behind them. These styles teach each one most
            clearly, so start with them.
          </p>
        </div>
        <ul className="fundamentals__grid">
          {AREAS.map(({ id, label, blurb }) => (
            <li key={id}>
              <h3>{label}</h3>
              <p className="muted small">{blurb}</p>
              <ul>
                {FUNDAMENTALS[id].map((sid) => {
                  const s = getStyle(sid);
                  return s ? (
                    <li key={sid}>
                      <Link to={`/styles/${sid}#system-${id}`}>{s.name}</Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {TRACKS.map((track) => (
        <div key={track.id} className="track">
          <div className="track__head">
            <h2 className="track__title">
              <span className={`level level--${track.id}`}>{track.id}</span> {track.title}
            </h2>
            <p className="muted">{track.blurb}</p>
          </div>
          <ol className="track__list">
            {track.ids.map((id, n) => {
              const s = getStyle(id);
              if (!s) return null;
              return (
                <li key={id}>
                  <Link to={`/styles/${id}`} className="step">
                    <span className="step__n mono">{pad(n + 1)}</span>
                    <div className="step__thumb"><MiniPreview styleId={id} /></div>
                    <div>
                      <h3 className="step__name">{s.name}</h3>
                      <p className="step__teaches">{s.teaches}</p>
                      <p className="mono muted small">Catalogue No. {pad(styleIndex(id) + 1)} · {s.era}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </section>
  );
}
