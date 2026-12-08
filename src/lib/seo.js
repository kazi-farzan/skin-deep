// Per-route <head> metadata: one source for the build-time prerender
// (scripts/prerender.js) and for client-side navigation (useSeo in Layout).

import { STYLES, getStyle } from '../data/styles.js';
import { AUTHOR as PERSON } from '../data/author.js';

export const SITE_URL = 'https://stylebook.farzankazi.com';
export const SITE_NAME = 'Stylebook';
export const OG_IMAGE = `${SITE_URL}/og-image.png`;

const AUTHOR = {
  '@type': 'Person',
  name: PERSON.name,
  url: PERSON.portfolio,
  jobTitle: PERSON.role,
  sameAs: [PERSON.github, PERSON.linkedin],
};
const WEBSITE = { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url: `${SITE_URL}/` };

const DEFAULT_DESCRIPTION =
  `A field guide to UI design styles: live specimens, sizing, spacing and color decisions, accessibility notes and copyable CSS for ${STYLES.length} styles.`;

const PAGES = {
  '/': {
    title: 'Stylebook — a field guide to UI design styles, with CSS',
    description: DEFAULT_DESCRIPTION,
  },
  '/learn': {
    title: 'Learn UI design styles in order | Stylebook',
    description:
      'Learn UI design styles in order: the four fundamentals (sizing, spacing, structure, color), 12 beginner styles, then 16 intermediate ones.',
  },
  '/compare': {
    title: 'Compare UI design styles side by side | Stylebook',
    description:
      'Put two UI design styles side by side on the same interface and compare their sizing, spacing, structure, color palette and contrast.',
  },
  '/remix': {
    title: 'Remix a UI style: build your own design tokens | Stylebook',
    description:
      'Start from any UI design style, tweak its colors, radius, shadows and fonts, and export the CSS for your own style.',
  },
  '/about': {
    title: 'About Stylebook',
    description:
      'Why Stylebook exists, and who made it: one interface dressed in every major UI design style, by frontend developer Farzan Kazi.',
  },
};

const NOT_FOUND = {
  title: 'Page not found | Stylebook',
  description: DEFAULT_DESCRIPTION,
  noindex: true,
};

function clip(text, max = 160) {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(' ', max - 1)) + '…';
}

export const canonicalUrl = (path) => SITE_URL + (path === '/' ? '/' : path);

/**
 * JSON-LD as text that is safe inside <script type="application/ld+json">.
 * Escaping <, > and & means no string in the data can close the element or open
 * a comment. U+2028/2029 are escaped for older JavaScript parsers.
 * Data blocks are never executed, so the script-src CSP does not apply to them.
 */
export function jsonLdText(data) {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function styleJsonLd(style, url, description) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        headline: `${style.name}: sizing, spacing, structure and color`,
        description,
        url,
        image: OG_IMAGE,
        inLanguage: 'en',
        author: AUTHOR,
        isPartOf: { '@id': WEBSITE['@id'] },
        about: { '@type': 'Thing', name: `${style.name} (UI design style)` },
        educationalLevel: style.level,
        keywords: [style.name, 'UI design style', 'design system', 'sizing', 'spacing', 'color palette', 'CSS'].join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Index', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: style.name, item: url },
        ],
      },
      WEBSITE,
    ],
  };
}

/** Metadata for a pathname (query string and hash are ignored). */
export function getMeta(pathname = '/') {
  const path = pathname.replace(/\/+$/, '') || '/';

  const styleMatch = path.match(/^\/styles\/([^/]+)$/);
  if (styleMatch) {
    const style = getStyle(styleMatch[1]);
    if (!style) return { ...NOT_FOUND, path };
    const description = clip(
      `${style.summary} Live specimen, sizing, spacing and color decisions, and CSS.`
    );
    return {
      path,
      title: `${style.name}: UI style history, examples & CSS | Stylebook`,
      description,
      type: 'article',
      jsonLd: styleJsonLd(style, canonicalUrl(path), description),
    };
  }

  const page = PAGES[path];
  if (!page) return { ...NOT_FOUND, path };
  if (path === '/') {
    return {
      ...page,
      path,
      jsonLd: { '@context': 'https://schema.org', ...WEBSITE, description: page.description, inLanguage: 'en', author: AUTHOR },
    };
  }
  return { ...page, path };
}

export const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The <head> tags for a route, as HTML (used by the prerender). */
export function headTags(meta) {
  const url = canonicalUrl(meta.path);
  const e = escapeHtml;
  return [
    `<title>${e(meta.title)}</title>`,
    `<meta name="description" content="${e(meta.description)}" />`,
    meta.noindex
      ? '<meta name="robots" content="noindex" />'
      : `<link rel="canonical" href="${e(url)}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="${meta.type || 'website'}" />`,
    `<meta property="og:title" content="${e(meta.title)}" />`,
    `<meta property="og:description" content="${e(meta.description)}" />`,
    `<meta property="og:url" content="${e(url)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="Stylebook — a field guide to UI design styles" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${e(meta.title)}" />`,
    `<meta name="twitter:description" content="${e(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    meta.jsonLd && `<script type="application/ld+json" id="ld-json">${jsonLdText(meta.jsonLd)}</script>`,
  ].filter(Boolean).join('\n    ');
}

/** Every URL to prerender and list in the sitemap. */
export function allRoutes() {
  return [...Object.keys(PAGES), ...STYLES.map((s) => `/styles/${s.id}`)];
}
