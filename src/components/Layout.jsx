import { NavLink, Link, Outlet } from 'react-router-dom';
import { STYLES } from '../data/styles.js';

export default function Layout() {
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
        <p className="mono">
          Designed &amp; built by Farzan Kazi · React + Vite ·{' '}
          <a href="https://github.com/kazi-farzan/skin-deep/">Source on GitHub</a>
        </p>
      </footer>
    </div>
  );
}
