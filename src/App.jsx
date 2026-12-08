import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import StylePage from './pages/StylePage.jsx';
import Compare from './pages/Compare.jsx';
import About from './pages/About.jsx';
import Learn from './pages/Learn.jsx';
import Remix from './pages/Remix.jsx';
import NotFound from './pages/NotFound.jsx';

/** Scroll to the top on navigation, or to the #hash target when there is one. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    let target = null;
    if (hash.length > 1) {
      // getElementById, not querySelector: the hash is user input, not a selector.
      try {
        target = document.getElementById(decodeURIComponent(hash.slice(1)));
      } catch {
        target = null;
      }
    }
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="styles/:id" element={<StylePage />} />
          <Route path="learn" element={<Learn />} />
          <Route path="compare" element={<Compare />} />
          <Route path="remix" element={<Remix />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
