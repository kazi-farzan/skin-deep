import { skinCss, extractFonts, extractToken } from './skins.js';

export const FONTS = [
  'Inter', 'Inter Tight', 'Space Grotesk', 'Nunito', 'Nunito Sans', 'Roboto', 'Lato', 'Jost', 'Rubik',
  'Fraunces', 'Georgia', 'JetBrains Mono', 'Orbitron', 'Caveat', 'Special Elite', 'Press Start 2P', 'system-ui',
];

export const SHADOWS = [
  { id: 'none', label: 'None' },
  { id: 'soft', label: 'Soft drop' },
  { id: 'hard', label: 'Hard offset' },
  { id: 'neumorphic', label: 'Neumorphic' },
  { id: 'glow', label: 'Accent glow' },
];

export const DEFAULTS = {
  bg: '#f5f5f7', surface: '#ffffff', text: '#1d1d1f', accent: '#3b5bfd',
  radius: 14, pill: false, borderWidth: 1, borderColor: '#e3e3e3',
  shadow: 'soft', shadowSize: 8, blur: 0, surfaceOpacity: 100, gradientBg: false,
  display: 'Inter Tight', body: 'Inter', headingWeight: 700, uppercase: false, tracking: 0,
};

export const PRESETS = {
  Clean: {},
  Brutal: { bg: '#fff4d6', surface: '#ffffff', text: '#000000', accent: '#ff5c8a', radius: 6, borderWidth: 3, borderColor: '#000000', shadow: 'hard', shadowSize: 6, display: 'Space Grotesk', body: 'Space Grotesk', uppercase: true },
  'Soft UI': { bg: '#e4e9f0', surface: '#e4e9f0', text: '#3d4a5c', accent: '#5b7cfa', radius: 24, borderWidth: 0, shadow: 'neumorphic', shadowSize: 9, display: 'Nunito', body: 'Nunito', headingWeight: 800 },
  Glass: { bg: '#1b1240', surface: '#ffffff', text: '#ffffff', accent: '#ff6ec4', radius: 22, borderWidth: 1, borderColor: '#8f86b8', shadow: 'soft', shadowSize: 10, blur: 18, surfaceOpacity: 14, gradientBg: true, display: 'Inter', body: 'Inter', headingWeight: 600 },
  Swiss: { bg: '#f2f2f2', surface: '#f2f2f2', text: '#111111', accent: '#e30613', radius: 0, borderWidth: 0, shadow: 'none', headingWeight: 800, tracking: -0.03 },
  'Neon dark': { bg: '#05060f', surface: '#10121f', text: '#f2f3ff', accent: '#8b7bff', radius: 16, borderWidth: 1, borderColor: '#2a2d45', shadow: 'glow', shadowSize: 12 },
  Editorial: { bg: '#fbfaf7', surface: '#fbfaf7', text: '#1a1a1a', accent: '#b3261e', radius: 0, borderWidth: 1, borderColor: '#1a1a1a', shadow: 'none', display: 'Fraunces', body: 'Georgia' },
};

// ── color helpers ────────────────────────────────────────
const norm = (hex) => {
  const h = hex.replace('#', '');
  return h.length === 3 ? h.split('').map((c) => c + c).join('') : h.slice(0, 6);
};
const rgb = (hex) => {
  const h = norm(hex);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const hex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
export const mix = (a, b, t) => hex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * t));
const rgba = (h, a) => `rgba(${rgb(h).join(', ')}, ${+a.toFixed(2)})`;
const lum = (h) => {
  const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const [r, g, b] = rgb(h);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
const isHex = (v) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v || '');
const font = (f) => (f === 'system-ui' ? 'system-ui' : `"${f}"`);

// ── CSS generator ────────────────────────────────────────
export function buildCss(s) {
  const n = s.shadowSize;
  const muted = mix(s.text, s.bg, 0.35);
  const track = mix(s.text, s.surface, 0.88);
  const accentText = contrast('#ffffff', s.accent) >= contrast('#111111', s.accent) ? '#ffffff' : '#111111';
  const surface = s.surfaceOpacity < 100 ? rgba(s.surface, s.surfaceOpacity / 100) : s.surface;
  const border = s.borderWidth > 0 ? `${s.borderWidth}px solid ${s.borderColor}` : 'none';

  const shadow = {
    none: 'none',
    soft: `0 ${Math.round(n / 2)}px ${n * 2}px rgba(0, 0, 0, ${(0.06 + n * 0.008).toFixed(2)})`,
    hard: `${n}px ${n}px 0 ${s.text}`,
    neumorphic: `${n}px ${n}px ${n * 2}px ${mix(s.bg, '#000000', 0.16)}, -${n}px -${n}px ${n * 2}px ${mix(s.bg, '#ffffff', 0.75)}`,
    glow: `0 0 ${n * 3}px ${rgba(s.accent, 0.35)}`,
  }[s.shadow];
  const m = Math.max(2, Math.round(n * 0.6));
  const btnShadow = {
    none: 'none',
    soft: 'none',
    hard: `${m}px ${m}px 0 ${s.text}`,
    neumorphic: `${m}px ${m}px ${m * 2}px ${mix(s.bg, '#000000', 0.16)}, -${m}px -${m}px ${m * 2}px ${mix(s.bg, '#ffffff', 0.75)}`,
    glow: `0 6px ${n * 2}px ${rgba(s.accent, 0.45)}`,
  }[s.shadow];

  let css = `/* Generated in Stylebook Remix. Rename .skin-remix to use it. */
.skin-remix {
  --bg: ${s.bg};
  --surface: ${surface};
  --text: ${s.text};
  --muted: ${muted};
  --accent: ${s.accent};
  --accent-text: ${accentText};
  --border: ${border};
  --radius: ${s.radius}px;
  --shadow: ${shadow};
  --btn-radius: ${s.pill ? '999px' : `${s.radius}px`};
  --btn-shadow: ${btnShadow};
  --track: ${track};
  --input-bg: ${s.surfaceOpacity < 100 ? rgba('#ffffff', 0.1) : s.surface};
  --font-display: ${font(s.display)}, system-ui, sans-serif;
  --font-body: ${font(s.body)}, system-ui, sans-serif;${
    s.gradientBg ? `\n  background: linear-gradient(135deg, ${s.bg}, ${mix(s.bg, s.accent, 0.55)});` : ''
  }
}
.skin-remix .d-title,
.skin-remix .d-big {
  font-weight: ${s.headingWeight};
  letter-spacing: ${s.tracking}em;${s.uppercase ? '\n  text-transform: uppercase;' : ''}
}
.skin-remix .d-input { border: ${border}; }
`;
  if (s.blur > 0) {
    css += `.skin-remix .d-card {
  -webkit-backdrop-filter: blur(${s.blur}px) saturate(150%);
  backdrop-filter: blur(${s.blur}px) saturate(150%);
}
`;
  }
  if (s.shadow === 'hard') {
    css += `.skin-remix .d-btn { border: ${s.borderWidth || 2}px solid ${s.text}; }
.skin-remix .d-btn:hover { filter: none; transform: translate(-2px, -2px); }
.skin-remix .d-btn:active { transform: translate(${m}px, ${m}px); box-shadow: none; }
`;
  }
  if (s.shadow === 'neumorphic') {
    css += `.skin-remix .d-btn { background: var(--surface); color: var(--accent); }
.skin-remix .d-btn:active { transform: none; box-shadow: inset ${m}px ${m}px ${m * 2}px ${mix(s.bg, '#000000', 0.16)}, inset -${m}px -${m}px ${m * 2}px ${mix(s.bg, '#ffffff', 0.75)}; }
.skin-remix .d-input { box-shadow: inset 3px 3px 6px ${mix(s.bg, '#000000', 0.16)}, inset -3px -3px 6px ${mix(s.bg, '#ffffff', 0.75)}; }
`;
  }
  return css;
}

// ── start a remix from an existing skin's tokens ─────────
export function fromSkin(id) {
  const css = skinCss[id];
  if (!css) return null;
  const pick = (name) => {
    const v = extractToken(css, name);
    return isHex(v) ? '#' + norm(v) : null;
  };
  const fonts = extractFonts(css);
  const r = parseInt(extractToken(css, 'radius'), 10);
  const out = { ...DEFAULTS };
  for (const k of ['bg', 'surface', 'text', 'accent']) {
    const v = pick(k === 'bg' ? 'bg' : k);
    if (v) out[k] = v;
  }
  if (!Number.isNaN(r)) out.radius = Math.min(40, r);
  const b = extractToken(css, 'border');
  if (b === 'none') out.borderWidth = 0;
  const bm = b.match(/(\d+)px solid (#[0-9a-f]{3,6})/i);
  if (bm) {
    out.borderWidth = Math.min(4, +bm[1]);
    out.borderColor = '#' + norm(bm[2]);
  }
  if (fonts.display && FONTS.includes(fonts.display)) out.display = fonts.display;
  if (fonts.body && FONTS.includes(fonts.body)) out.body = fonts.body;
  const sh = extractToken(css, 'shadow');
  out.shadow = sh === 'none' ? 'none' : /\d+px \d+px 0 /.test(sh) ? 'hard' : 'soft';
  return out;
}

// ── share links ──────────────────────────────────────────
export const encode = (s) => btoa(JSON.stringify(s));

// Share links come from the URL, so treat them as untrusted: every value ends up
// interpolated into a <style> tag. Accept only known keys with valid values;
// anything else falls back to the default.
const num = (min, max) => (v) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : undefined);
const SCHEMA = {
  bg: isHex, surface: isHex, text: isHex, accent: isHex, borderColor: isHex,
  // Ranges match the sliders on the Remix page.
  radius: num(0, 40), borderWidth: num(0, 4), shadowSize: num(1, 20), blur: num(0, 30),
  surfaceOpacity: num(5, 100), headingWeight: num(300, 900), tracking: num(-0.06, 0.2),
  pill: 'boolean', gradientBg: 'boolean', uppercase: 'boolean',
  shadow: SHADOWS.map((x) => x.id),
  display: FONTS, body: FONTS,
};
export function sanitize(raw) {
  const out = { ...DEFAULTS };
  if (!raw || typeof raw !== 'object') return out;
  for (const [key, rule] of Object.entries(SCHEMA)) {
    const v = raw[key];
    if (rule === 'boolean') {
      if (typeof v === 'boolean') out[key] = v;
    } else if (Array.isArray(rule)) {
      if (rule.includes(v)) out[key] = v;
    } else if (rule === isHex) {
      if (isHex(v)) out[key] = '#' + norm(v).toLowerCase();
    } else {
      const n = rule(v);
      if (n !== undefined) out[key] = n;
    }
  }
  return out;
}

export function decode(str) {
  if (!str || str.length > 2000) return null;
  try {
    return sanitize(JSON.parse(atob(str)));
  } catch {
    return null;
  }
}
