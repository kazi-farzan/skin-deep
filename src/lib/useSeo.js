import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getMeta, canonicalUrl } from './seo.js';

function setAttr(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/**
 * Indexable pages get a canonical link and no robots tag; noindex pages get the
 * reverse. Both are added or removed, since the first page loaded may have
 * been either kind (for example, landing on the 404 and then navigating on).
 */
function setIndexing(noindex, url) {
  let robots = document.head.querySelector('meta[name="robots"]');
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (noindex) {
    canonical?.remove();
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', 'noindex');
    return;
  }
  robots?.remove();
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);
}

/** Replace, add or remove the route's JSON-LD block so it never goes stale. */
function setJsonLd(data) {
  let el = document.getElementById('ld-json');
  if (!data) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = 'ld-json';
    document.head.appendChild(el);
  }
  // textContent never parses markup, and a data block is never executed.
  el.textContent = JSON.stringify(data);
}

/**
 * Keeps <head> in step with the route during client-side navigation.
 * The first load already has the right tags, written by the prerender.
 */
export function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getMeta(pathname);
    const url = canonicalUrl(meta.path);

    document.title = meta.title;
    setAttr('meta[name="description"]', 'content', meta.description);
    setIndexing(Boolean(meta.noindex), url);
    setAttr('meta[property="og:url"]', 'content', url);
    setAttr('meta[property="og:type"]', 'content', meta.type || 'website');
    for (const sel of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      setAttr(sel, 'content', meta.title);
    }
    for (const sel of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      setAttr(sel, 'content', meta.description);
    }
    setJsonLd(meta.jsonLd);
  }, [pathname]);
}
