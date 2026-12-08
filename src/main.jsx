import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/app.css';
import './styles/demo-base.css';
import './lib/skins.js';

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

const root = document.getElementById('root');

// Pages are prerendered without a query string. Compare and Remix read their
// state from it, so with one present render fresh instead of hydrating.
if (root.hasChildNodes() && !window.location.search) {
  ReactDOM.hydrateRoot(root, app);
} else {
  root.textContent = '';
  ReactDOM.createRoot(root).render(app);
}
