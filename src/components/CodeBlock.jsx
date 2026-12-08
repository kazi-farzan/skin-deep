import { useState } from 'react';

export default function CodeBlock({ code, filename }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <figure className="code">
      <figcaption className="code__bar">
        <span className="mono">{filename}</span>
        <button type="button" className="btn btn--small" onClick={copy} aria-live="polite">
          {copied ? 'Copied ✓' : 'Copy CSS'}
        </button>
      </figcaption>
      <pre className="code__body">
        <code>{code.trim()}</code>
      </pre>
    </figure>
  );
}
