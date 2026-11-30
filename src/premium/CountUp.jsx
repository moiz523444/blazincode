import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './scroll';

// Counts numeric stat values up when they scroll into view ("15+", "06", "360°", "100%").
// Non-numeric values ("WEB", "24/7", "SEO") render as-is.
export default function CountUp({ value, duration = 1600 }) {
  const match = /^(\d+)(\D*)$/.exec(String(value));
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!match || prefersReducedMotion()) return undefined;
    const target = parseInt(match[1], 10);
    const digits = match[1].length;
    const suffix = match[2];
    const fmt = (n) => String(n).padStart(digits, '0') + suffix;
    setDisplay(fmt(0));
    let raf = 0;
    const el = ref.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - 2 ** (-10 * p);
          setDisplay(fmt(Math.round(target * (p === 1 ? 1 : eased))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    if (el) io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  return (
    <span ref={ref} aria-label={String(value)}>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
