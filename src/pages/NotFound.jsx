import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="about">
      <p className="eyebrow">404</p>
      <h1 className="page-title">This page has <em>no style</em>.</h1>
      <p><Link to="/">Back to the index →</Link></p>
    </section>
  );
}
