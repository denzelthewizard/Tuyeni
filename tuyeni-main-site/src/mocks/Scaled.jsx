import { useEffect, useRef, useState } from 'react';

/** Renders children at a fixed design width and scales them to fit the container. */
export default function Scaled({ width, height, children, className = "", max = 1 }) {
  const ref = useRef(null);
  const [s, setS] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([e]) => setS(Math.min(max, e.contentRect.width / width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} className={`relative w-full ${className}`} style={{ height: height * s }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width, height, transform: `scale(${s})` }}>
        {children}
      </div>
    </div>
  );
}
