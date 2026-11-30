import { useEffect, useState } from 'react';
import { lockScroll, prefersReducedMotion } from './scroll';

const SEEN_KEY = 'bc-intro-seen';

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

// First-visit intro: brand mark + counter, then a blue curtain lifts away.
// Shown once per browser session; skipped for reduced motion.
export default function Preloader() {
  const [show] = useState(() => !prefersReducedMotion() && !hasSeenIntro());
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(!show);

  useEffect(() => {
    const root = document.documentElement;
    if (!show) {
      root.classList.remove('is-preloading');
      return undefined;
    }
    root.classList.add('is-preloading');
    lockScroll(true);
    const start = performance.now();
    const DURATION = 1400;
    let raf = 0;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / DURATION);
      setCount(Math.round((1 - (1 - p) ** 3) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        root.classList.remove('is-preloading');
        lockScroll(false);
        try {
          sessionStorage.setItem(SEEN_KEY, '1');
        } catch {
          /* private mode — intro will just show again next time */
        }
        setTimeout(() => setDone(true), 1100);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [show]);

  if (done) return null;
  return (
    <div className={`preloader ${leaving ? 'is-leaving' : ''}`} role="status" aria-label="Loading Blazin Code">
      <div className="preloader__panel preloader__panel--blue" />
      <div className="preloader__panel preloader__panel--white">
        <div className="preloader__brand">
          <svg viewBox="0 0 18 22" className="preloader__mark" aria-hidden="true">
            <path d="M12.3318 0H0V5.41088H10.7588L5.53672 10.7588H12.3318L17.8056 5.41088L12.3318 0Z" fill="#000DFF" />
            <path d="M12.3947 16.2956V10.8218L17.9314 10.7588V16.2956L12.3947 21.7064H5.34796V16.2956H12.3947Z" fill="#000DFF" />
            <path d="M0 10.7588L5.34796 5.4738V16.3585L0 21.7064V10.7588Z" fill="#000DFF" />
          </svg>
          <span className="preloader__word">
            {'Blazin Code'.split('').map((c, i) => (
              <span key={i} style={{ '--i': i }}>
                {c === ' ' ? ' ' : c}
              </span>
            ))}
          </span>
        </div>
        <div className="preloader__foot">
          <span>Your Vision. Our Code.</span>
          <span className="preloader__count">{String(count).padStart(3, '0')}</span>
        </div>
        <div className="preloader__bar" style={{ transform: `scaleX(${count / 100})` }} />
      </div>
    </div>
  );
}
