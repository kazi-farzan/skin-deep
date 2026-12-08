import { Link, useSearchParams } from 'react-router-dom';
import { STYLES, getStyle, categoryLabel } from '../data/styles.js';
import { skinCss, extractColors, extractFonts, extractToken } from '../lib/skins.js';
import DemoKit from '../components/DemoKit.jsx';
import { SystemValues, RoleSwatches } from '../components/DesignSystem.jsx';
import { AREAS } from '../data/system.js';
import { paletteRoles } from '../lib/palette.js';

function SystemCell({ style, area }) {
  const sys = style.system?.[area];
  if (!sys) return <span className="muted">—</span>;
  if (area === 'color') return <RoleSwatches roles={paletteRoles(skinCss[style.id] || '')} compact />;
  return <SystemValues values={sys.values} />;
}

function SystemTable({ a, b }) {
  return (
    <section className="compare__system" aria-labelledby="compare-system">
      <h2 className="section-title" id="compare-system">Design system, side by side</h2>
      <p className="muted">
        Sizing, spacing, structure and color, measured from each skin. Open either style for the
        reasoning behind every value.
      </p>
      <div className="table-wrap">
        <table className="decisions__table">
          <thead>
            <tr>
              <th scope="col">Area</th>
              <th scope="col">{a.name}</th>
              <th scope="col">{b.name}</th>
            </tr>
          </thead>
          <tbody>
            {AREAS.map(({ id, label, blurb }) => (
              <tr key={id}>
                <th scope="row">
                  {label}
                  <span className="muted small compare__blurb">{blurb}</span>
                </th>
                <td><SystemCell style={a} area={id} /></td>
                <td><SystemCell style={b} area={id} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Picker({ label, value, onChange }) {
  return (
    <label className="picker">
      <span className="eyebrow">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {STYLES.map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>
    </label>
  );
}

function Side({ style }) {
  const css = skinCss[style.id] || '';
  const fonts = extractFonts(css);
  return (
    <div className="side">
      <div className="specimen__frame">
        <DemoKit styleId={style.id} />
      </div>
      <dl className="side__facts">
        <div><dt className="eyebrow">Category</dt><dd>{categoryLabel(style.category)}</dd></div>
        <div><dt className="eyebrow">Era</dt><dd>{style.era}</dd></div>
        <div><dt className="eyebrow">Level</dt><dd><span className={`level level--${style.level}`}>{style.level}</span></dd></div>
        <div><dt className="eyebrow">Goal</dt><dd>{style.decisions?.goal}</dd></div>
        <div><dt className="eyebrow">Type</dt><dd>{fonts.display || 'System'} / {fonts.body || 'System'}</dd></div>
        <div><dt className="eyebrow">Radius</dt><dd className="mono small">{extractToken(css, 'radius')}</dd></div>
        <div>
          <dt className="eyebrow">Palette</dt>
          <dd className="mini-swatches">
            {extractColors(css, 6).map((c) => (
              <span key={c} title={c} style={{ background: c }} />
            ))}
          </dd>
        </div>
      </dl>
      <Link className="btn btn--ghost btn--small" to={`/styles/${style.id}`}>
        Read about {style.name} →
      </Link>
    </div>
  );
}

export default function Compare() {
  const [params, setParams] = useSearchParams();
  const a = getStyle(params.get('a')) || getStyle('skeuomorphism');
  const b = getStyle(params.get('b')) || getStyle('flat');

  const set = (key, val) => {
    const next = { a: a.id, b: b.id, [key]: val };
    setParams(next, { replace: true });
  };
  const swap = () => setParams({ a: b.id, b: a.id }, { replace: true });
  const shuffle = () => {
    const pool = [...STYLES].sort(() => Math.random() - 0.5);
    setParams({ a: pool[0].id, b: pool[1].id }, { replace: true });
  };

  return (
    <section className="compare">
      <header className="compare__head">
        <p className="eyebrow">Side by side</p>
        <h1 className="page-title">Compare <em>two</em> styles</h1>
        <p className="muted">
          Same markup, same content. Try historic rivals like Skeuomorphism vs Flat or
          Neumorphism vs Neubrutalism to see how each one shows hierarchy and what can be
          clicked.
        </p>
        <div className="compare__controls">
          <Picker label="Left" value={a.id} onChange={(v) => set('a', v)} />
          <button type="button" className="btn btn--ghost" onClick={swap} aria-label="Swap sides">⇄</button>
          <Picker label="Right" value={b.id} onChange={(v) => set('b', v)} />
          <button type="button" className="btn" onClick={shuffle}>Shuffle</button>
        </div>
      </header>

      <div className="compare__grid">
        <Side style={a} />
        <Side style={b} />
      </div>

      <SystemTable a={a} b={b} />
    </section>
  );
}
