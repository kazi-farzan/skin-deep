// Every file in src/skins is (1) applied as a stylesheet and
// (2) imported as raw text so the style page can show the real CSS.
// One source of truth: edit a skin and the specimen and the code view both update.

import.meta.glob('../skins/*.css', { eager: true });

const raw = import.meta.glob('../skins/*.css', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export const skinCss = Object.fromEntries(
  Object.entries(raw).map(([path, css]) => [path.split('/').pop().replace('.css', ''), css])
);

/** Unique hex colors in order of appearance. */
export function extractColors(css = '', max = 8) {
  const found = css.match(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g) || [];
  return [...new Set(found.map((c) => c.toLowerCase()))].slice(0, max);
}

/** Display and body font families from the --font-* tokens. */
export function extractFonts(css = '') {
  const pick = (token) => {
    const m = css.match(new RegExp(`--font-${token}:\\s*([^;]+);`));
    return m ? m[1].split(',')[0].replace(/["']/g, '').trim() : null;
  };
  return { display: pick('display'), body: pick('body') };
}

/** A token value such as --radius. */
export function extractToken(css = '', name) {
  const m = css.match(new RegExp(`--${name}:\\s*([^;]+);`));
  return m ? m[1].trim() : '—';
}
