import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { STYLES, getStyle, styleIndex, categoryLabel } from '../data/styles.js';
import { skinCss } from '../lib/skins.js';
import DemoKit from '../components/DemoKit.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import Tokens from '../components/Tokens.jsx';
import ContrastReport from '../components/ContrastReport.jsx';
import DesignDecisions from '../components/DesignDecisions.jsx';
import DesignSystem from '../components/DesignSystem.jsx';
import NotFound from './NotFound.jsx';

const pad = (n) => String(n).padStart(2, '0');

export default function StylePage() {
  const { id } = useParams();
  const frameRef = useRef(null);
  const [contrast, setContrast] = useState([]);
  const style = getStyle(id);
  if (!style) return <NotFound />;

  const i = styleIndex(id);
  const prev = STYLES[(i - 1 + STYLES.length) % STYLES.length];
  const next = STYLES[(i + 1) % STYLES.length];
  const css = skinCss[id] || '';

  return (
    <article className="entry">
      <header className="entry__head">
        <p className="entry__no" aria-hidden="true">{pad(i + 1)}</p>
        <div>
          <p className="eyebrow">
            <Link to="/">Index</Link> / {categoryLabel(style.category)}
          </p>
          <h1 className="entry__title">{style.name}</h1>
          <p className="entry__lead">{style.summary}</p>
          <dl className="facts mono">
            <div><dt>Era</dt><dd>{style.era}</dd></div>
            <div><dt>Origin</dt><dd>{style.origin}</dd></div>
            <div>
              <dt>Level</dt>
              <dd><Link to="/learn" className={`level level--${style.level}`}>{style.level}</Link></dd>
            </div>
            <div><dt>Teaches</dt><dd>{style.teaches}</dd></div>
          </dl>
        </div>
      </header>

      <nav className="toc mono" aria-label="On this page">
        <a href="#specimen">Specimen</a>
        <a href="#contrast">Contrast</a>
        <a href="#context">Context</a>
        <a href="#decisions">Case-study notes</a>
        <a href="#system">Design system</a>
        <a href="#tokens">Tokens</a>
        <a href="#css">CSS</a>
      </nav>

      <section id="specimen" className="specimen" aria-label={`${style.name} live specimen`}>
        <div className="specimen__bar mono">
          <span>Live specimen · try the buttons, input and toggle</span>
          <span className="specimen__links">
            <Link to={`/remix?from=${id}`}>Remix these tokens →</Link>
            <Link to={`/compare?a=${id}&b=${next.id}`}>Compare →</Link>
          </span>
        </div>
        <div className="specimen__frame" ref={frameRef}>
          <DemoKit key={id} styleId={id} />
        </div>
      </section>

      <section id="contrast" className="entry__section">
        <h2 className="section-title">Contrast check</h2>
        <ContrastReport targetRef={frameRef} watch={id} onResult={setContrast} />
      </section>

      <div id="context" className="entry__body">
        <section className="prose">
          <h2 className="section-title">History</h2>
          <p>{style.history}</p>

          <h2 className="section-title">Signature traits</h2>
          <ul className="traits">
            {style.traits.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        <aside className="usage">
          <div className="usage__col usage__col--yes">
            <h2 className="section-title">Use it for</h2>
            <ul>{style.use.map((u) => <li key={u}>{u}</li>)}</ul>
          </div>
          <div className="usage__col usage__col--no">
            <h2 className="section-title">Think twice for</h2>
            <ul>{style.avoid.map((u) => <li key={u}>{u}</li>)}</ul>
          </div>
          <div className="a11y">
            <h2 className="section-title">Accessibility</h2>
            <p>{style.a11y}</p>
          </div>
        </aside>
      </div>

      <section id="decisions" className="entry__section">
        <h2 className="section-title">Design decisions · case-study notes</h2>
        <DesignDecisions style={style} contrast={contrast} css={css} />
      </section>

      <section id="system" className="entry__section" aria-labelledby="system-heading">
        <h2 className="section-title" id="system-heading">Design system · sizing, spacing, structure &amp; color</h2>
        <DesignSystem style={style} css={css} />
      </section>

      <section id="tokens" className="entry__tokens">
        <h2 className="section-title">Tokens</h2>
        <Tokens css={css} />
      </section>

      <section id="css" className="entry__code">
        <h2 className="section-title">The CSS</h2>
        <p className="muted">
          This is the complete skin for the specimen above. It sits on top of a neutral base
          (<code>demo-base.css</code>) that handles layout, so everything here is purely
          aesthetic.
        </p>
        <CodeBlock code={css} filename={`skins/${id}.css`} />
      </section>

      <nav className="pager" aria-label="More styles">
        <Link to={`/styles/${prev.id}`} className="pager__link">
          <span className="mono">← No. {pad(styleIndex(prev.id) + 1)}</span>
          <span className="pager__name">{prev.name}</span>
        </Link>
        <Link to={`/styles/${next.id}`} className="pager__link pager__link--next">
          <span className="mono">No. {pad(styleIndex(next.id) + 1)} →</span>
          <span className="pager__name">{next.name}</span>
        </Link>
      </nav>
    </article>
  );
}
