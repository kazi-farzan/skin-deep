// WCAG 2.x contrast, measured on the *rendered* specimen.
// Reads computed styles, composites semi-transparent layers, and flags
// places where a gradient, image or blur makes the result an estimate.

export const CHECKS = [
  ['Logo', '.d-logo'],
  ['Nav link', '.d-nav a'],
  ['Card title', '.d-card--a .d-title'],
  ['Body text', '.d-card--a .d-text'],
  ['Label', '.d-card--a .d-label'],
  ['Primary button', '.d-card--a .d-btn:not(.d-btn--ghost)'],
  ['Secondary button', '.d-btn--ghost'],
  ['Input text', '.d-input'],
  ['Badge', '.d-badge'],
  ['Big number', '.d-card--c .d-big'],
  ['Stat caption', '.d-card--c .d-text'],
  ['Banner text', '.d-card--d .d-text'],
  ['Banner button', '.d-card--d .d-btn'],
];

export function parseColor(str) {
  if (!str) return null;
  const m = str.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  if (parts.length < 3 || parts.some(Number.isNaN)) return null;
  return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1];
}

const blend = (top, bottom) => {
  const a = top[3];
  return [0, 1, 2].map((i) => top[i] * a + bottom[i] * (1 - a)).concat(1);
};

function luminance([r, g, b]) {
  const f = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

export function ratio(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

export const toHex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

/** Average of the colors in a gradient, ignoring mostly-transparent stops. */
function gradientColor(bgImage) {
  const found = (bgImage.match(/rgba?\([^)]+\)/g) || []).map(parseColor).filter(Boolean);
  if (!found.length) return null;
  const solid = found.filter((c) => c[3] > 0.5);
  const use = solid.length ? solid : found;
  const avg = [0, 1, 2, 3].map((i) => use.reduce((s, c) => s + c[i], 0) / use.length);
  return avg;
}

/** Walk up from the element, stacking background layers until one is opaque. */
function effectiveBackground(el) {
  const layers = [];
  let estimate = null;
  let node = el;
  while (node && node.nodeType === 1) {
    const cs = getComputedStyle(node);
    const color = parseColor(cs.backgroundColor);
    const hasImage = cs.backgroundImage && cs.backgroundImage !== 'none';
    const hasBlur = cs.backdropFilter && cs.backdropFilter !== 'none';

    if (color && color[3] >= 1) {
      if (hasImage && !estimate) estimate = 'pattern';
      layers.push(color);
      break;
    }
    if (hasImage) {
      estimate = estimate || 'gradient';
      const g = gradientColor(cs.backgroundImage);
      if (g) {
        layers.push(g);
        if (g[3] >= 0.99) break;
      }
    }
    if (color && color[3] > 0) {
      layers.push(color);
      if (hasBlur) estimate = estimate || 'translucent';
    }
    if (node.classList.contains('demo')) break;
    node = node.parentElement;
  }
  let result = [255, 255, 255, 1];
  for (let i = layers.length - 1; i >= 0; i--) result = blend(layers[i], result);
  if (layers.some((l) => l[3] < 1) && !estimate) estimate = 'translucent';
  return { color: result, estimate };
}

export function measure(root) {
  if (!root) return [];
  const out = [];
  for (const [label, selector] of CHECKS) {
    const el = root.querySelector(selector);
    if (!el || el.offsetParent === null) continue;
    const cs = getComputedStyle(el);
    const fill = cs.webkitTextFillColor || cs.color;
    let fg = parseColor(fill && fill !== 'currentcolor' ? fill : cs.color);
    const size = parseFloat(cs.fontSize);
    const weight = parseInt(cs.fontWeight, 10) || 400;
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    const bg = effectiveBackground(el);

    if (!fg || fg[3] === 0) {
      out.push({ label, large, fg: null, bg: toHex(bg.color), ratio: null, note: 'Gradient text: check by eye' });
      continue;
    }
    if (fg[3] < 1) fg = blend(fg, bg.color);
    const r = ratio(fg, bg.color);
    out.push({
      label,
      large,
      fg: toHex(fg),
      bg: toHex(bg.color),
      ratio: r,
      aa: r >= (large ? 3 : 4.5),
      aaa: r >= (large ? 4.5 : 7),
      note: bg.estimate
        ? { gradient: 'Over a gradient: estimated', pattern: 'Over a pattern: estimated', translucent: 'Translucent layer: estimated' }[bg.estimate]
        : '',
    });
  }
  return out;
}

export function summarize(results) {
  const scored = results.filter((r) => r.ratio !== null);
  const pass = scored.filter((r) => r.aa).length;
  return { pass, total: scored.length, failing: scored.filter((r) => !r.aa) };
}
