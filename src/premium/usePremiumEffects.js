import { useEffect, useLayoutEffect } from 'react';
import { getLenis, onScroll, prefersReducedMotion, scrollToTarget } from './scroll';

const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ------------------------------------------------------------------ */
/* Scroll reveal — auto-tags section content after every page render   */
/* ------------------------------------------------------------------ */

const REVEAL_GROUPS = [
  ['.eyebrow', 'up'],
  [
    '.h-xl, .h-lg, .about__title, .agrid__title, .faq__title, .contact__title, .agrid__subtitle, .quote__text, .ccard__title',
    'rise',
  ],
  ['.body-lg, .body-md, .services__intro .btn, .cases__head .btn, .about__content .btn', 'up'],
  [
    '.service, .case, .pcard, .member, .work__card, .principle, .ccard, .review, .stat, .agrid__tag, .chip, .field, .pform__group, .quote, .cta, .agrid__hero, .agrid__card, .agrid__specialty, .faq, .contact, .footer__col, .footer__brand, .cs-banner, .testimonials__dots',
    'up',
  ],
];
// these areas animate on page load instead (or not at all)
const SKIP = '.hero__stage, .hero__bottom, .phero, .header, .menu, .preloader';

export function useScrollReveal(key) {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const tagged = [];
    const seen = new Set();
    REVEAL_GROUPS.forEach(([selector, type]) => {
      document.querySelectorAll(`main ${selector}, footer ${selector}`).forEach((el) => {
        if (seen.has(el) || el.closest(SKIP) || el.classList.contains('is-in')) return;
        seen.add(el);
        // Re-observe elements tagged by a previous run too (React StrictMode runs this twice
        // in dev — skipping them left whole sections stuck at opacity 0).
        if (!el.dataset.reveal) el.dataset.reveal = type;
        tagged.push(el);
      });
    });
    // stagger siblings
    tagged.forEach((el) => {
      const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => c.dataset.reveal);
      const i = Math.max(0, sibs.indexOf(el));
      el.style.setProperty('--rd', `${Math.min(i, 6) * 0.08}s`);
    });

    const timers = [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          io.unobserve(el);
          el.classList.add('is-in');
          const delay = parseFloat(el.style.getPropertyValue('--rd')) || 0;
          // hand control back to the component's own transitions/hover states
          timers.push(
            setTimeout(() => {
              el.removeAttribute('data-reveal');
              el.classList.remove('is-in');
              el.style.removeProperty('--rd');
            }, 1300 + delay * 1000),
          );
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    tagged.forEach((el) => io.observe(el));

    // Safety net: never leave content hidden — anything still not revealed after a few
    // seconds while on screen (or if the observer never fires) is shown.
    const failSafe = setTimeout(() => {
      tagged.forEach((el) => {
        if (!el.isConnected || !el.dataset.reveal || el.classList.contains('is-in')) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in');
      });
    }, 3500);

    return () => {
      io.disconnect();
      clearTimeout(failSafe);
      timers.forEach(clearTimeout);
      // un-tag anything not revealed yet so the next run starts from a clean state
      tagged.forEach((el) => {
        if (!el.classList.contains('is-in')) {
          el.removeAttribute('data-reveal');
          el.style.removeProperty('--rd');
        }
      });
    };
  }, [key]);
}

/* ------------------------------------------------------------------ */
/* Global interaction layer                                            */
/* ------------------------------------------------------------------ */

export function usePremiumEffects(key) {
  // header state, scroll progress, parallax, ribbon speed
  useEffect(() => {
    const root = document.documentElement;
    const progress = document.querySelector('.scroll-progress');
    let lastY = window.scrollY;
    let ribbonRate = 1;
    let ticking = false;
    let velocity = 0;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;

      root.classList.toggle('is-scrolled', y > 20);
      if (!root.classList.contains('menu-open')) {
        if (y > lastY + 4 && y > 300) root.classList.add('header-hidden');
        else if (y < lastY - 4 || y < 300) root.classList.remove('header-hidden');
      }
      lastY = y;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

      if (!prefersReducedMotion()) {
        // cinematic hero: progress 0 → 1 while the hero scrolls out of view
        const hero = document.querySelector('.hero, .phero');
        if (hero) {
          const h = hero.offsetHeight || vh;
          const p = Math.min(1, Math.max(0, y / h));
          hero.style.setProperty('--hp', p.toFixed(4));
          document.documentElement.style.setProperty('--hero-p', p.toFixed(4));
        }

        // scroll parallax only on wide layouts — on phones/tablets everything stacks in
        // one column and a moving image would slide over the text next to it
        const wide = window.innerWidth >= 1024;
        document.querySelectorAll('[data-speed]').forEach((el) => {
          if (!wide) {
            if (el.style.translate) el.style.translate = '';
            return;
          }
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const speed = parseFloat(el.dataset.speed) || 0;
          const offset = (r.top + r.height / 2 - vh / 2) * speed;
          el.style.translate = `0 ${(-offset).toFixed(1)}px`;
        });

        // ribbons speed up with scroll velocity
        const target = 1 + Math.min(Math.abs(velocity) * 0.12, 5);
        ribbonRate += (target - ribbonRate) * 0.15;
        document.querySelectorAll('.ribbon__track').forEach((t) => {
          t.getAnimations().forEach((a) => {
            a.playbackRate = ribbonRate;
          });
        });
      }
    };
    const request = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const off = onScroll((e) => {
      velocity = e.velocity || 0;
      request();
    });
    // keep easing ribbons back to normal speed when scrolling stops
    const idle = setInterval(() => {
      velocity *= 0.8;
      if (Math.abs(ribbonRate - 1) > 0.02) request();
    }, 100);
    window.addEventListener('resize', request);
    request();
    return () => {
      off();
      clearInterval(idle);
      window.removeEventListener('resize', request);
    };
  }, [key]);

  // same-page "#anchor" links → smooth scroll
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      scrollToTarget(el);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // pointer effects: magnetic elements, button fill origin, card tilt, mouse parallax
  useEffect(() => {
    if (prefersReducedMotion() || !finePointer()) return undefined;

    const MAGNET = '.btn, .header__whatsapp, .case__arrow, .chip, .ccard__pill, .dot';
    const TILT = '.case__media, .member, .ccard, .work__card, .principle, .review';
    const magnets = new Map(); // el -> {x,y,tx,ty}
    let raf = 0;
    let activeMagnet = null;
    let activeTilt = null;

    const loop = () => {
      raf = 0;
      let moving = false;
      magnets.forEach((m, el) => {
        m.x += (m.tx - m.x) * 0.18;
        m.y += (m.ty - m.y) * 0.18;
        el.style.translate = `${m.x.toFixed(2)}px ${m.y.toFixed(2)}px`;
        if (Math.abs(m.tx - m.x) > 0.1 || Math.abs(m.ty - m.y) > 0.1) moving = true;
        else if (m.tx === 0 && m.ty === 0) {
          el.style.translate = '';
          magnets.delete(el);
        }
      });
      if (moving || magnets.size) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const setMagnet = (el, tx, ty) => {
      const m = magnets.get(el) ?? { x: 0, y: 0, tx: 0, ty: 0 };
      m.tx = tx;
      m.ty = ty;
      magnets.set(el, m);
      kick();
    };

    const onMove = (e) => {
      // magnetic pull
      const mag = e.target.closest?.(MAGNET);
      if (activeMagnet && activeMagnet !== mag) {
        setMagnet(activeMagnet, 0, 0);
        activeMagnet = null;
      }
      if (mag && !mag.closest('.menu')) {
        const r = mag.getBoundingClientRect();
        const strength = mag.matches('.btn') ? 0.25 : 0.35;
        setMagnet(mag, (e.clientX - (r.left + r.width / 2)) * strength, (e.clientY - (r.top + r.height / 2)) * strength);
        activeMagnet = mag;
        if (mag.matches('.btn')) {
          mag.style.setProperty('--mx', `${e.clientX - r.left}px`);
          mag.style.setProperty('--my', `${e.clientY - r.top}px`);
        }
      }

      // 3D tilt
      const tilt = e.target.closest?.(TILT);
      if (activeTilt && activeTilt !== tilt) {
        activeTilt.style.transform = '';
        activeTilt.classList.remove('is-tilting');
        activeTilt = null;
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        const max = tilt.matches('.case__media') ? 7 : 4;
        tilt.classList.add('is-tilting');
        tilt.style.transform = `perspective(1100px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-0.4rem)`;
        tilt.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(1)}%`);
        tilt.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(1)}%`);
        activeTilt = tilt;
      }

      // mouse parallax for [data-depth]
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      document.querySelectorAll('[data-depth]').forEach((el) => {
        const d = parseFloat(el.dataset.depth) || 0;
        el.style.translate = `${(nx * d).toFixed(1)}px ${(ny * d).toFixed(1)}px`;
      });

      // true 3D rotation that follows the mouse ([data-rotate3d] = max degrees)
      const strength = Math.min(1, Math.hypot(nx, ny) * 2);
      document.querySelectorAll('[data-rotate3d]').forEach((el) => {
        const max = parseFloat(el.dataset.rotate3d) || 25;
        if (strength < 0.001) return;
        el.style.rotate = `${(-ny).toFixed(3)} ${nx.toFixed(3)} 0 ${(strength * max).toFixed(2)}deg`;
      });
    };

    // button fill starts where the pointer entered and leaves where it exits
    const onOver = (e) => {
      const btn = e.target.closest?.('.btn');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', `${e.clientX - r.left}px`);
      btn.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    const onLeaveWindow = () => {
      document.querySelectorAll('[data-rotate3d]').forEach((el) => {
        el.style.rotate = '';
      });
      if (activeMagnet) setMagnet(activeMagnet, 0, 0);
      if (activeTilt) activeTilt.style.transform = '';
      activeMagnet = null;
      activeTilt = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerout', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeaveWindow);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeaveWindow);
      cancelAnimationFrame(raf);
    };
  }, []);
}

export { getLenis };
