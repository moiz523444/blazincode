import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Cursor from '../premium/Cursor';
import Preloader from '../premium/Preloader';
import { scrollToTarget, startSmoothScroll, stopSmoothScroll } from '../premium/scroll';
import { usePremiumEffects, useScrollReveal } from '../premium/usePremiumEffects';

const titles = {
  '/': 'Blazin Code — Your Vision. Our Code.',
  '/services': 'Services — Blazin Code',
  '/about': 'About Us — Blazin Code',
  '/contact': 'Contact Us — Blazin Code',
  '/case-studies': 'Case Studies — Blazin Code',
};

const curtainWords = {
  '/': 'Blazin Code',
  '/services': 'Services',
  '/about': 'About Us',
  '/contact': 'Contact Us',
  '/case-studies': 'Case Studies',
};

export default function Layout() {
  const { pathname, hash } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    startSmoothScroll();
    return () => stopSmoothScroll();
  }, []);

  // new page → jump to top (or to the #section) before the reveal animations run
  useLayoutEffect(() => {
    document.title = titles[pathname] || titles['/'];
    if (!hash) scrollToTarget(0, { immediate: true, offset: 0 });
  }, [pathname, hash]);

  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => scrollToTarget(decodeURIComponent(hash), { immediate: false }), 450);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  useEffect(() => {
    firstRender.current = false;
  }, []);

  useScrollReveal(pathname);
  usePremiumEffects(pathname);

  return (
    <div className="page" id="top">
      <Preloader />
      <Cursor />
      <div className="scroll-progress" aria-hidden="true" />
      {!firstRender.current && (
        <div key={pathname} className="curtain" aria-hidden="true">
          <span className="curtain__word">{curtainWords[pathname] || 'Blazin Code'}</span>
        </div>
      )}
      <div className="grid-lines" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <Header />
      {/* room for the fixed header is padding *inside* <main> (see premium.css), so the
          page's own white surface covers it — a separate transparent spacer let the
          sticky footer show through as a black bar on short screens */}
      <main key={pathname} className={firstRender.current ? '' : 'page-enter'}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
