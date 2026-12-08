import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import DemoKit from '../components/DemoKit.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import ContrastReport from '../components/ContrastReport.jsx';
import { STYLES, getStyle } from '../data/styles.js';
import { DEFAULTS, PRESETS, FONTS, SHADOWS, buildCss, fromSkin, encode, decode } from '../lib/remix.js';

function Color({ label, value, onChange }) {
  return (
    <label className="ctl ctl--color">
      <span>{label}</span>
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} />
      <code>{value}</code>
    </label>
  );
}

function Range({ label, value, min, max, step = 1, unit = '', onChange }) {
  return (
    <label className="ctl ctl--range">
      <span>{label} <b className="mono">{value}{unit}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} />
    </label>
  );
}

function Select({ label, value, options, onChange }) {
  return (
    <label className="ctl">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.id ?? o} value={o.id ?? o}>{o.label ?? o}</option>
        ))}
      </select>
    </label>
  );
}

function Check({ label, value, onChange }) {
  return (
    <label className="ctl ctl--check">
      <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

export default function Remix() {
  const [params, setParams] = useSearchParams();
  const fromId = params.get('from');
  const [s, setS] = useState(() => decode(params.get('s') || '') || fromSkin(fromId) || DEFAULTS);
  const [origin, setOrigin] = useState(() => (params.get('s') ? null : getStyle(fromId)?.id ?? null));
  const [linkCopied, setLinkCopied] = useState(false);
  const frameRef = useRef(null);
  const css = useMemo(() => buildCss(s), [s]);
  const set = (k) => (v) => setS((prev) => ({ ...prev, [k]: v }));

  // Keep the URL shareable (debounced so sliders stay smooth).
  useEffect(() => {
    const t = setTimeout(() => setParams({ s: encode(s) }, { replace: true }), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/remix?s=${encode(s)}`);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([css], { type: 'text/css' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-style.css';
    a.click();
    URL.revokeObjectURL(url);
  };

  const base = getStyle(origin);

  return (
    <section className="remix">
      {/* Raw text, not {css}: the server renderer would HTML-escape the quotes in
          font names. Every value is validated by sanitize(); "<" is escaped anyway. */}
      <style dangerouslySetInnerHTML={{ __html: css.replace(/</g, '\\3C ') }} />
      <header className="remix__head">
        <p className="eyebrow">Remix mode</p>
        <h1 className="page-title">Build <em>your own</em> style</h1>
        <p className="muted">
          Every control below changes a design token. The CSS at the bottom is exactly what drives
          the preview, and the contrast check reruns as you go, so you can see what each
          decision costs.
          {base && <> Started from <Link to={`/styles/${base.id}`}>{base.name}</Link>&apos;s core tokens.</>}
        </p>
      </header>

      <div className="remix__layout">
        <form className="panel" onSubmit={(e) => e.preventDefault()} aria-label="Style controls">
          <fieldset>
            <legend className="eyebrow">Start from</legend>
            <div className="chips">
              {Object.keys(PRESETS).map((name) => (
                <button key={name} type="button" className="chip" onClick={() => { setS({ ...DEFAULTS, ...PRESETS[name] }); setOrigin(null); }}>
                  {name}
                </button>
              ))}
            </div>
            <Select
              label="…or a catalogue style"
              value=""
              options={[{ id: '', label: 'Choose a style' }, ...STYLES.map((x) => ({ id: x.id, label: x.name }))]}
              onChange={(id) => { if (id) { setS(fromSkin(id)); setOrigin(id); } }}
            />
          </fieldset>

          <fieldset>
            <legend className="eyebrow">Color</legend>
            <Color label="Background" value={s.bg} onChange={set('bg')} />
            <Color label="Surface" value={s.surface} onChange={set('surface')} />
            <Color label="Text" value={s.text} onChange={set('text')} />
            <Color label="Accent" value={s.accent} onChange={set('accent')} />
            <Check label="Gradient background" value={s.gradientBg} onChange={set('gradientBg')} />
          </fieldset>

          <fieldset>
            <legend className="eyebrow">Shape &amp; border</legend>
            <Range label="Corner radius" value={s.radius} min={0} max={40} unit="px" onChange={set('radius')} />
            <Check label="Pill-shaped buttons" value={s.pill} onChange={set('pill')} />
            <Range label="Border width" value={s.borderWidth} min={0} max={4} unit="px" onChange={set('borderWidth')} />
            <Color label="Border color" value={s.borderColor} onChange={set('borderColor')} />
          </fieldset>

          <fieldset>
            <legend className="eyebrow">Depth &amp; material</legend>
            <Select label="Shadow" value={s.shadow} options={SHADOWS} onChange={set('shadow')} />
            <Range label="Shadow size" value={s.shadowSize} min={1} max={20} unit="px" onChange={set('shadowSize')} />
            <Range label="Surface opacity" value={s.surfaceOpacity} min={5} max={100} unit="%" onChange={set('surfaceOpacity')} />
            <Range label="Backdrop blur" value={s.blur} min={0} max={30} unit="px" onChange={set('blur')} />
          </fieldset>

          <fieldset>
            <legend className="eyebrow">Type</legend>
            <Select label="Display font" value={s.display} options={FONTS} onChange={set('display')} />
            <Select label="Body font" value={s.body} options={FONTS} onChange={set('body')} />
            <Range label="Heading weight" value={s.headingWeight} min={300} max={900} step={100} onChange={set('headingWeight')} />
            <Range label="Letter-spacing" value={s.tracking} min={-0.06} max={0.2} step={0.01} unit="em" onChange={set('tracking')} />
            <Check label="Uppercase headings" value={s.uppercase} onChange={set('uppercase')} />
          </fieldset>
        </form>

        <div className="remix__stage">
          <div className="specimen__frame" ref={frameRef}>
            <DemoKit styleId="remix" />
          </div>

          <div className="remix__section">
            <h2 className="section-title">Contrast check</h2>
            <ContrastReport targetRef={frameRef} watch={css} />
          </div>

          <div className="remix__section">
            <h2 className="section-title">Export</h2>
            <div className="decisions__actions">
              <button type="button" className="btn" onClick={download}>Download my-style.css</button>
              <button type="button" className="btn btn--ghost" onClick={copyLink}>
                {linkCopied ? 'Link copied ✓' : 'Copy share link'}
              </button>
            </div>
            <CodeBlock code={css} filename="my-style.css" />
          </div>
        </div>
      </div>
    </section>
  );
}
