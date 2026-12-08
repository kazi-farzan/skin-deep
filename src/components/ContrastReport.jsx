import { useEffect, useState } from 'react';
import { measure, summarize } from '../lib/contrast.js';

/**
 * Measures text contrast inside a rendered specimen.
 * `targetRef` points at the element that contains the .demo.
 * `watch` re-runs the measurement when it changes (style id, remix CSS…).
 */
export default function ContrastReport({ targetRef, watch, onResult }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    let cancelled = false;
    // Wait two frames so new skin styles have applied.
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (cancelled) return;
        const r = measure(targetRef.current);
        setResults(r);
        onResult?.(r);
      })
    );
    return () => {
      cancelled = true;
      cancelAnimationFrame(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watch]);

  if (!results.length) return null;
  const { pass, total } = summarize(results);
  const score = total ? pass / total : 0;
  const grade = score === 1 ? 'good' : score >= 0.75 ? 'ok' : 'poor';

  return (
    <div className="contrast">
      <div className="contrast__head">
        <p className={`contrast__score contrast__score--${grade}`}>
          <strong>{pass}</strong>/{total}
          <span>pass WCAG AA</span>
        </p>
        <p className="muted small">
          Measured live from the specimen&apos;s computed styles. AA needs 4.5:1 for normal text and
          3:1 for large text (24px+, or 18.66px+ bold). Rows marked “estimated” sit on gradients,
          patterns or glass, so check those against the real background.
        </p>
      </div>
      <div className="table-wrap">
        <table className="contrast__table">
          <thead>
            <tr>
              <th scope="col">Element</th>
              <th scope="col">Colors</th>
              <th scope="col">Ratio</th>
              <th scope="col">AA</th>
              <th scope="col">AAA</th>
              <th scope="col">Note</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.label}>
                <th scope="row">
                  {r.label}
                  {r.large && <span className="tag">large</span>}
                </th>
                <td>
                  <span className="pair" title={`${r.fg ?? 'gradient'} on ${r.bg}`}>
                    <span style={{ background: r.bg, color: r.fg ?? 'inherit' }}>Aa</span>
                    <code>{r.fg ?? '—'} / {r.bg}</code>
                  </span>
                </td>
                <td className="mono">{r.ratio ? `${r.ratio.toFixed(2)}:1` : '—'}</td>
                <td>{r.ratio === null ? '—' : <Verdict ok={r.aa} />}</td>
                <td>{r.ratio === null ? '—' : <Verdict ok={r.aaa} />}</td>
                <td className="muted small">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Verdict({ ok }) {
  return <span className={`verdict ${ok ? 'verdict--ok' : 'verdict--no'}`}>{ok ? 'Pass' : 'Fail'}</span>;
}
