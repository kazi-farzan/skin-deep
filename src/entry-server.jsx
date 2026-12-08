// Build-time only: renders a route to HTML for scripts/prerender.js.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}

export { getMeta, headTags, allRoutes, SITE_URL } from './lib/seo.js';
