import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { prefersReducedMotion } from './scroll';

// Two-part cursor: a precise dot + a lagging ring that grows over interactive elements
// and turns into a "View" bubble over case studies. Brand blue on light surfaces,
// white over blue/black ones. Mouse / trackpad only.
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);
  const cursorRoot = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    document.documentElement.classList.add('has-cursor');
    const pos = { x: -100, y: -100 };
    const lag = { x: -100, y: -100 };
    let raf = 0;
    let visible = false;

    const loop = () => {
      lag.x += (pos.x - lag.x) * 0.16;
      lag.y += (pos.y - lag.y) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${lag.x}px, ${lag.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const setState = (target) => {
      const r = ring.current;
      if (!r) return;
      const view = target?.closest?.('.case, [data-cursor="view"]');
      const text = target?.closest?.('input, textarea, select');
      const hover = target?.closest?.('a, button, label, [role="button"], .service, .chip');
      // over blue / black surfaces the cursor turns white
      const dark = target?.closest?.('.cta, .footer, .menu, .service, .btn--primary, .ccard__pill, .chip.is-on, .curtain');
      cursorRoot.current?.classList.toggle('on-dark', !!dark);
      r.classList.toggle('is-view', !!view);
      r.classList.toggle('is-hover', !view && !!hover);
      r.classList.toggle('is-text', !!text);
      if (label.current) label.current.textContent = view ? view.dataset.cursorLabel || 'View' : '';
    };

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        visible = true;
        lag.x = pos.x;
        lag.y = pos.y;
        document.documentElement.classList.add('cursor-visible');
      }
    };
    const onOver = (e) => setState(e.target);
    const onDown = () => ring.current?.classList.add('is-down');
    const onUp = () => ring.current?.classList.remove('is-down');
    const onLeave = () => {
      visible = false;
      document.documentElement.classList.remove('cursor-visible');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.documentElement.classList.remove('has-cursor', 'cursor-visible');
    };
  }, []);

  // Rendered straight into <body> so it sits above everything — including the full-screen
  // menu, which is also portalled to <body> (inside .page it ended up underneath the menu).
  return createPortal(
    <div ref={cursorRoot} className="cursor" aria-hidden="true">
      <div ref={ring} className="cursor__ring">
        <span ref={label} className="cursor__label" />
      </div>
      <div ref={dot} className="cursor__dot" />
    </div>,
    document.body,
  );
}
