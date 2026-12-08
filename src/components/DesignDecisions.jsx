import { useState } from 'react';
import { categoryLabel } from '../data/styles.js';
import { summarize } from '../lib/contrast.js';
import { systemMarkdown } from './DesignSystem.jsx';
import { AUTHOR } from '../data/author.js';
import { SITE_URL } from '../lib/seo.js';

/** Builds Markdown notes a student can paste straight into a case study. */
export function toMarkdown(style, contrast = [], css = '') {
  const d = style.decisions;
  const lines = [
    `# ${style.name}: case-study notes`,
    '',
    `- **Category:** ${categoryLabel(style.category)}`,
    `- **Era:** ${style.era}`,
    `- **Origin:** ${style.origin}`,
    `- **Level:** ${style.level}`,
    `- **Teaches:** ${style.teaches}`,
    '',
    '## Design goal',
    d.goal,
    '',
    '## Key decisions',
    '| Area | Decision | Why |',
    '| --- | --- | --- |',
    ...d.choices.map(([a, dec, why]) => `| ${a} | ${dec} | ${why} |`),
    '',
    '## Trade-offs',
    ...d.tradeoffs.map((t) => `- ${t}`),
    '',
    '## Accessibility',
    style.a11y,
  ];
  if (contrast.length) {
    const { pass, total, failing } = summarize(contrast);
    lines.push('', `**Contrast check:** ${pass}/${total} text elements pass WCAG AA.`);
    failing.forEach((f) => lines.push(`- ${f.label}: ${f.ratio.toFixed(2)}:1 (${f.fg} on ${f.bg})`));
  }
  lines.push('', ...systemMarkdown(style, css));
  lines.push(
    '',
    '## Takeaway',
    d.takeaway,
    '',
    '## My notes',
    '- What would I change for my own product?',
    '- Which decision would I keep, and which would I drop?',
    '',
    '---',
    `*Notes from [Stylebook](${SITE_URL}/styles/${style.id}) by [${AUTHOR.name}](${AUTHOR.portfolio}).*`,
    ''
  );
  return lines.join('\n');
}

export default function DesignDecisions({ style, contrast, css }) {
  const [copied, setCopied] = useState(false);
  const d = style.decisions;
  if (!d) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(toMarkdown(style, contrast, css));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  const download = () => {
    const blob = new Blob([toMarkdown(style, contrast, css)], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${style.id}-case-study.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="decisions">
      <div className="decisions__goal">
        <p className="eyebrow">Design goal</p>
        <p className="decisions__goal-text">{d.goal}</p>
      </div>

      <div className="table-wrap">
        <table className="decisions__table">
          <thead>
            <tr>
              <th scope="col">Area</th>
              <th scope="col">Decision</th>
              <th scope="col">Why</th>
            </tr>
          </thead>
          <tbody>
            {d.choices.map(([area, decision, why]) => (
              <tr key={area}>
                <th scope="row">{area}</th>
                <td>{decision}</td>
                <td className="muted">{why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="decisions__foot">
        <div>
          <p className="eyebrow">Trade-offs</p>
          <ul className="decisions__list">
            {d.tradeoffs.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <div className="decisions__takeaway">
          <p className="eyebrow">Takeaway</p>
          <p>{d.takeaway}</p>
        </div>
      </div>

      <div className="decisions__actions">
        <button type="button" className="btn" onClick={copy}>
          {copied ? 'Copied ✓' : 'Copy notes as Markdown'}
        </button>
        <button type="button" className="btn btn--ghost" onClick={download}>
          Download .md
        </button>
        <span className="muted small">Includes the design-system breakdown and this page&apos;s live contrast results.</span>
      </div>
    </div>
  );
}
