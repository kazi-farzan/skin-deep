// Color roles read from a skin's tokens, with WCAG contrast for each text pair.
// Pure string math, no DOM, so it runs in the prerender as well as the browser.
// The live "Contrast check" section measures the rendered specimen instead;
// these numbers describe the token pairs the skin is built on.

import { parseColor, ratio, toHex } from './contrast.js';

/** A custom property's value from the skin's first rule. */
function token(css, name) {
  const m = css.match(new RegExp(`(?:^|[\\s;{])--${name}:\\s*([^;]+);`));
  return m ? m[1].trim() : '';
}

export const ROLES = [
  { id: 'bg', token: 'bg', label: 'Background' },
  { id: 'surface', token: 'surface', label: 'Surface', over: 'bg' },
  { id: 'text', token: 'text', label: 'Text', over: 'surface', on: 'surface' },
  { id: 'muted', token: 'muted', label: 'Muted text', over: 'surface', on: 'surface' },
  { id: 'accent', token: 'accent', label: 'Accent', over: 'bg' },
  { id: 'accentText', token: 'accent-text', label: 'On accent', over: 'accent', on: 'accent' },
];

function parseHex(str) {
  const m = str.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(1);
}

const blend = (top, under) =>
  [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1);

/** Resolve a token value to an opaque RGB color, compositing over `under`. */
function resolve(value, under) {
  const v = (value || '').trim();
  if (!v) return null;
  if (v === 'transparent') return under ? { rgb: under, estimated: false } : null;
  const hex = parseHex(v);
  if (hex) return { rgb: hex, estimated: false };
  const rgba = v.startsWith('rgb') ? parseColor(v) : null;
  if (rgba) {
    if (rgba[3] >= 1) return { rgb: rgba, estimated: false };
    return under ? { rgb: blend(rgba, under), estimated: true } : null;
  }
  // Gradients: use the first stop as a stand-in.
  const stop = v.match(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b|rgba?\([^)]+\)/i);
  if (stop) {
    const r = resolve(stop[0], under);
    return r && { rgb: r.rgb, estimated: true };
  }
  return null;
}

/** The six color roles of a skin, each with its contrast against its pairing. */
export function paletteRoles(css = '') {
  const out = {};
  for (const role of ROLES) {
    const under = role.over ? out[role.over]?.rgb : [255, 255, 255, 1];
    const r = resolve(token(css, role.token), under);
    if (!r) continue;
    out[role.id] = { ...role, rgb: r.rgb, hex: toHex(r.rgb), estimated: r.estimated };
  }
  for (const role of Object.values(out)) {
    const pair = role.on && out[role.on];
    if (!pair) continue;
    const value = ratio(role.rgb, pair.rgb);
    role.contrast = {
      on: pair.label,
      ratio: value,
      aa: value >= 4.5,
      aaLarge: value >= 3,
      estimated: role.estimated || pair.estimated,
    };
  }
  return ROLES.map((r) => out[r.id]).filter(Boolean);
}

export const formatRatio = (n) => `${n.toFixed(2)}:1`;
