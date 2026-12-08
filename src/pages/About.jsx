import { Link } from 'react-router-dom';

export default function About() {
  return (
    <section className="about">
      <p className="eyebrow">Colophon</p>
      <h1 className="page-title">Why <em>Stylebook</em> exists</h1>
      <div className="about__cols">
        <div className="prose">
          <p>
            UI styles are often taught as mood boards: screenshots that look good but don’t
            explain how they work. Stylebook takes the opposite approach. One small interface is
            rebuilt again and again, and the only thing that changes is a single stylesheet.
          </p>
          <p>
            Because the markup is fixed, the differences between Glassmorphism and Swiss, or
            Skeuomorphism and Flat, come down to concrete CSS: borders, shadows, radii, color and
            type. Each style page explains where the look came from, when it works and what it
            costs in accessibility.
          </p>
          <p>
            Each style page also has a live WCAG contrast check that measures the rendered
            specimen, and ready-made case-study notes (goal, decisions, trade-offs, takeaway) that
            you can copy as Markdown. Remix lets you change the tokens yourself and see the cost
            of each decision straight away.
          </p>
          <p>
            <Link to="/learn">Start the learning path →</Link>
          </p>
        </div>
        <dl className="stack">
          <div><dt className="eyebrow">Framework</dt><dd>React 18 + React Router</dd></div>
          <div><dt className="eyebrow">Tooling</dt><dd>Vite</dd></div>
          <div><dt className="eyebrow">Styling</dt><dd>Plain CSS with custom properties, container queries and one file per style</dd></div>
          <div><dt className="eyebrow">Specimen trick</dt><dd>Each skin is imported twice: once as a stylesheet and once as raw text, so the code you see is the code that runs</dd></div>
          <div><dt className="eyebrow">Contrast checker</dt><dd>Reads computed styles from the live specimen, composites translucent layers and applies the WCAG 2 luminance formula</dd></div>
          <div><dt className="eyebrow">Remix</dt><dd>Tokens → generated CSS injected into a &lt;style&gt; tag; state lives in the URL so remixes are shareable</dd></div>
          <div><dt className="eyebrow">Type</dt><dd>Fraunces, Inter, JetBrains Mono (site) and 17 specimen families via Google Fonts</dd></div>
        </dl>
      </div>
    </section>
  );
}
