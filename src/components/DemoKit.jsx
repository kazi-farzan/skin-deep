import { useState, useId } from 'react';

/**
 * The same small interface rendered for every style.
 * Only the `skin-<id>` class changes; all visual differences come from CSS.
 */
export default function DemoKit({ styleId, interactive = true }) {
  const [progress, setProgress] = useState(68);
  const [digest, setDigest] = useState(true);
  const [email, setEmail] = useState('');
  const uid = useId();

  const bump = () => setProgress((p) => (p >= 100 ? 20 : Math.min(100, p + 8)));

  return (
    <div
      className={`demo skin-${styleId}`}
      inert={interactive ? undefined : ''}
      aria-hidden={interactive ? undefined : true}
    >
      <div className="d-deco" aria-hidden="true">
        <i /><i /><i />
      </div>

      <nav className="d-nav">
        <span className="d-logo">Orbit</span>
        {['Dashboard', 'Projects', 'Settings'].map((label) =>
          // Previews sit inside a card link, and a link inside a link is invalid HTML.
          interactive ? (
            <a key={label} className="d-link" href="#" onClick={(e) => e.preventDefault()}>{label}</a>
          ) : (
            <span key={label} className="d-link">{label}</span>
          )
        )}
      </nav>

      <div className="d-grid">
        <article className="d-card d-card--a">
          <div className="d-head">
            <div className="d-avatar">M</div>
            <div>
              <h3 className="d-title">Morning focus</h3>
              <p className="d-text">Three tasks left before your 2pm review.</p>
            </div>
          </div>
          <span className="d-label" id={`${uid}-p`}>Progress · {progress}%</span>
          <div
            className="d-progress"
            role="progressbar"
            aria-labelledby={`${uid}-p`}
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
          <div className="d-row">
            <button className="d-btn" type="button" onClick={bump}>
              Start session
            </button>
            <button className="d-btn d-btn--ghost" type="button" onClick={() => setProgress(68)}>
              Snooze
            </button>
          </div>
        </article>

        <article className="d-card d-card--b">
          <h3 className="d-title">Stay in the loop</h3>
          <label className="d-label" htmlFor={`${uid}-email`}>Email</label>
          <input
            id={`${uid}-email`}
            className="d-input"
            type="email"
            placeholder="you@studio.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label className="d-toggle">
            <input type="checkbox" checked={digest} onChange={(e) => setDigest(e.target.checked)} />
            <span className="d-switch" aria-hidden="true" />
            Weekly digest
          </label>
          <div className="d-row">
            <span className="d-badge">Design</span>
            <span className="d-badge">Research</span>
            <span className="d-badge">New</span>
          </div>
        </article>

        <article className="d-card d-card--c">
          <span className="d-label">Revenue</span>
          <strong className="d-big">$24.8k</strong>
          <p className="d-text">+12% vs last week</p>
        </article>

        <article className="d-card d-card--d">
          <div>
            <h3 className="d-title">Try Pro free for 14 days</h3>
            <p className="d-text">Unlimited boards and exports.</p>
          </div>
          <button className="d-btn" type="button">Upgrade</button>
        </article>
      </div>
    </div>
  );
}
