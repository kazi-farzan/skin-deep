// Runs after `vite build` and the SSR build of src/entry-server.jsx.
// Writes a static HTML file per route (with its own <head> tags), a 404 page,
// and sitemap.xml, so crawlers and link previews get real content without JS.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const server = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, getMeta, headTags, allRoutes, SITE_URL } = server;

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const ROOT_DIV = '<div id="root"></div>';
if (!SEO_BLOCK.test(template) || !template.includes(ROOT_DIV)) {
  throw new Error('prerender: index.html is missing the seo markers or the empty #root div');
}

function page(url, metaPath = url) {
  return template
    .replace(SEO_BLOCK, () => headTags(getMeta(metaPath)))
    .replace(ROOT_DIV, () => `<div id="root">${render(url)}</div>`);
}

// "/" -> index.html, "/about" -> about.html, "/styles/x" -> styles/x.html.
// vercel.json's cleanUrls serves these at the extension-less URLs.
function write(file, html) {
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

const routes = allRoutes();
for (const url of routes) {
  write(url === '/' ? 'index.html' : `${url.slice(1)}.html`, page(url));
}
write('404.html', page('/404', '/404'));

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

console.log(`prerender: ${routes.length} routes + 404.html + sitemap.xml`);
