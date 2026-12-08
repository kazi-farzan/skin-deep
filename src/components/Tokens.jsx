import { useState } from 'react';
import { extractColors, extractFonts, extractToken } from '../lib/skins.js';

export default function Tokens({ css }) {
  const colors = extractColors(css);
  const fonts = extractFonts(css);
  const [copied, setCopied] = useState(null);

  const copy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(null), 1200);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="tokens">
      <div>
        <h4 className="eyebrow">Palette</h4>
        <ul className="swatches">
          {colors.map((hex) => (
            <li key={hex}>
              <button
                type="button"
                className="swatch"
                onClick={() => copy(hex)}
                aria-label={`Copy ${hex}`}
              >
                <span className="swatch__chip" style={{ background: hex }} />
                <span className="mono">{copied === hex ? 'copied' : hex}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dl className="token-list">
        <div>
          <dt className="eyebrow">Display font</dt>
          <dd style={{ fontFamily: fonts.display || 'inherit' }}>{fonts.display || 'System'}</dd>
        </div>
        <div>
          <dt className="eyebrow">Body font</dt>
          <dd style={{ fontFamily: fonts.body || 'inherit' }}>{fonts.body || 'System'}</dd>
        </div>
        <div>
          <dt className="eyebrow">Radius</dt>
          <dd className="mono small">{extractToken(css, 'radius')}</dd>
        </div>
        <div>
          <dt className="eyebrow">Shadow</dt>
          <dd className="mono small">{extractToken(css, 'shadow')}</dd>
        </div>
      </dl>
    </div>
  );
}
