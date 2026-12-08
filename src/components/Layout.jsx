import { NavLink, Link, Outlet } from 'react-router-dom';
import { STYLES } from '../data/styles.js';
import { useSeo } from '../lib/useSeo.js';
import { AUTHOR, HIRE_URL } from '../data/author.js';

export default function Layout() {
  useSeo();
  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>
      <header className="masthead">
        <Link to="/" className="wordmark">
          Style<em>book</em>
        </Link>
        <span className="masthead__tag mono">A field guide to UI aesthetics · Vol. 01</span>
        <nav className="masthead__nav" aria-label="Main">
          <NavLink to="/" end>Index</NavLink>
          <NavLink to="/learn">Learn</NavLink>
          <NavLink to="/compare">Compare</NavLink>
          <NavLink to="/remix">Remix</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="colophon">
        <p className="colophon__big">
          {STYLES.length} styles. One interface. <em>Pure CSS.</em>
        </p>
        <div className="maker-line">
          <img className="avatar" src={AUTHOR.avatar} alt="" width="48" height="48" loading="lazy" />
          <p>
            Made by <Link to="/about#maker">{AUTHOR.name}</Link>, who also builds sites like
            this for clients. <a href={HIRE_URL} rel="noopener" target="_blank">Work with me →</a>
          </p>
        </div>
        <p className="mono colophon__links">
          <a href={AUTHOR.portfolio}>Portfolio</a> ·{' '}
          <a href={AUTHOR.github}>GitHub</a> ·{' '}
          <a href={AUTHOR.linkedin}>LinkedIn</a> ·{' '}
          <a href={AUTHOR.repo}>Source</a> · React + Vite
        </p>
      </footer>
    </div>
  );
}
