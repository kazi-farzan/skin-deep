import { AREAS, BASE_DEFAULTS } from '../data/system.js';
import { paletteRoles, formatRatio } from '../lib/palette.js';

/** Verdict for a token pair, as text and a modifier class. */
export function verdict(c) {
  if (c.aa) return ['AA', 'ok'];
  if (c.aaLarge) return ['AA large only', 'mid'];
  return ['Fails AA', 'no'];
}

export function SystemValues({ values }) {
  return (
    <dl className="sys__values">
      {values.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function RoleSwatches({ roles, notes = {}, compact = false }) {
  return (
    <ul className={`roles${compact ? ' roles--compact' : ''}`}>
      {roles.map((r) => {
        const v = r.contrast && verdict(r.contrast);
        return (
          <li key={r.id} className="role">
            <span className="role__chip" style={{ background: r.hex }} aria-hidden="true" />
            <span className="role__name">{r.label}</span>
            <code className="role__hex">{r.hex}</code>
            {v && (
              <span className={`verdict verdict--${v[1]}`}>
                {r.contrast.estimated ? '≈ ' : ''}
                {formatRatio(r.contrast.ratio)} · {v[0]}
                <span className="visually-hidden">
                  {` on ${r.contrast.on}${r.contrast.estimated ? ', estimated through transparency' : ''}`}
                </span>
              </span>
            )}
            {!compact && notes[r.id] && <span className="role__note">{notes[r.id]}</span>}
          </li>
        );
      })}
    </ul>
  );
}

function Panel({ id, label, children, why, bend }) {
  return (
    <article className="sys__panel" id={`system-${id}`} aria-labelledby={`system-${id}-h`}>
      <h3 className="sys__title" id={`system-${id}-h`}>{label}</h3>
      {children}
      <p className="sys__why">{why}</p>
      <p className="sys__bend">
        <span className="eyebrow">Bend the rule</span> {bend}
      </p>
    </article>
  );
}

export default function DesignSystem({ style, css }) {
  const sys = style.system;
  if (!sys) return null;
  const roles = paletteRoles(css);

  return (
    <div className="sys">
      <div className="sys__intro">
        <p className="muted">
          Measured from this skin&apos;s CSS. Every style starts from the same neutral base
          layout; the values below are what {style.name} keeps or overrides, and why.
        </p>
        <dl className="sys__base mono small" aria-label="Base layout defaults">
          {BASE_DEFAULTS.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>

      <div className="sys__grid">
        {AREAS.map(({ id, label }) => {
          const a = sys[id];
          return (
            <Panel key={id} id={id} label={label} why={a.why} bend={a.bend}>
              {id === 'color' ? (
                <>
                  <RoleSwatches roles={roles} notes={a.notes} />
                  <p className="muted small">
                    Ratios are for the skin&apos;s token pairs. ≈ marks a translucent or gradient
                    surface, estimated over the page background. The{' '}
                    <a href="#contrast">contrast check</a> above measures the rendered specimen.
                  </p>
                </>
              ) : (
                <SystemValues values={a.values} />
              )}
            </Panel>
          );
        })}
      </div>
    </div>
  );
}

/** Markdown for the case-study export. */
export function systemMarkdown(style, css) {
  const sys = style.system;
  if (!sys) return [];
  const cell = (t) => String(t).replace(/\|/g, '\\|');
  const lines = ['## Design system'];
  for (const { id, label } of AREAS) {
    const a = sys[id];
    lines.push('', `### ${label}`);
    if (id === 'color') {
      lines.push('| Role | Color | Contrast | Note |', '| --- | --- | --- | --- |');
      for (const r of paletteRoles(css)) {
        const c = r.contrast
          ? `${r.contrast.estimated ? '≈ ' : ''}${formatRatio(r.contrast.ratio)} on ${r.contrast.on} (${verdict(r.contrast)[0]})`
          : '—';
        lines.push(`| ${r.label} | ${r.hex} | ${cell(c)} | ${cell(a.notes[r.id] || '')} |`);
      }
    } else {
      lines.push('| Property | Value |', '| --- | --- |');
      a.values.forEach(([k, v]) => lines.push(`| ${cell(k)} | ${cell(v)} |`));
    }
    lines.push('', `**Why:** ${a.why}`, '', `**Bend the rule:** ${a.bend}`);
  }
  return lines;
}
