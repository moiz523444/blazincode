import Lenis from 'lenis';

// Single Lenis instance for the whole app (smooth, inertial scrolling).
let lenis = null;
let rafId = 0;
const listeners = new Set();

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function startSmoothScroll() {
  if (lenis || typeof window === 'undefined' || prefersReducedMotion()) return lenis;
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
  });
  lenis.on('scroll', (e) => listeners.forEach((fn) => fn(e)));
  const raf = (time) => {
    lenis?.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);
  return lenis;
}

export function stopSmoothScroll() {
  cancelAnimationFrame(rafId);
  lenis?.destroy();
  lenis = null;
}

export const getLenis = () => lenis;

// Subscribe to scroll updates (works with or without Lenis). Returns unsubscribe.
export function onScroll(fn) {
  listeners.add(fn);
  const native = () => {
    if (!lenis) fn({ scroll: window.scrollY, velocity: 0, direction: 0 });
  };
  window.addEventListener('scroll', native, { passive: true });
  return () => {
    listeners.delete(fn);
    window.removeEventListener('scroll', native);
  };
}

export function scrollToTarget(target, { immediate = false, offset = -40 } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (lenis) {
    lenis.scrollTo(el ?? target, { offset, immediate, duration: 1.4 });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
  } else if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
  }
}

export function lockScroll(locked) {
  if (lenis) (locked ? lenis.stop() : lenis.start());
  document.documentElement.classList.toggle('scroll-locked', locked);
}
