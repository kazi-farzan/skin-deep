import { useEffect, useLayoutEffect, useRef } from 'react';
import DemoKit from './DemoKit.jsx';

const STAGE_WIDTH = 820;

// useLayoutEffect warns when the page is prerendered on the server.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** A scaled-down, non-interactive specimen for index cards. */
export default function MiniPreview({ styleId }) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => el.style.setProperty('--mini-scale', el.clientWidth / STAGE_WIDTH);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="mini" ref={ref}>
      <div className="mini__stage">
        <DemoKit styleId={styleId} interactive={false} />
      </div>
    </div>
  );
}
