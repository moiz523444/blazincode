import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import logo from '../assets/icons/logo-dark.svg';
import SmartLink from './SmartLink';
import { ArrowDownLeft, ArrowUpRight, WhatsApp } from './Icons';
import { contactEmail, menuLinks, whatsappUrl } from '../data/content';
import { lockScroll } from '../premium/scroll';
import './Header.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    lockScroll(open);
    document.documentElement.classList.toggle('menu-open', open);
    if (open) document.documentElement.classList.remove('header-hidden');
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // close the menu whenever the page changes
  useEffect(() => setOpen(false), [pathname]);

  const menu = (
    <div id="site-menu" className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open} data-lenis-prevent>
      <div className="menu__top container">
        <img src={logo} alt="" width="154" height="22" className="menu__logo" />
        <button type="button" className="btn btn--white" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
          <span>Close</span>
        </button>
      </div>
      <div className="menu__body container">
        <nav className="menu__nav" aria-label="Main">
          {menuLinks.map((link, i) => {
            const active = link.href === pathname;
            return (
              <SmartLink
                key={link.label}
                href={link.href}
                className={`menu__link ${active ? 'is-active' : ''}`}
                style={{ transitionDelay: open ? `${0.06 * i + 0.25}s` : '0s' }}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                aria-current={active ? 'page' : undefined}
              >
                <span className="menu__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="menu__text">{link.label}</span>
                <ArrowUpRight />
              </SmartLink>
            );
          })}
        </nav>
        <aside className="menu__aside" style={{ transitionDelay: open ? '0.6s' : '0s' }}>
          <p className="eyebrow">Get in touch</p>
          <a href={`mailto:${contactEmail}`} className="menu__contact" tabIndex={open ? 0 : -1}>
            {contactEmail}
          </a>
          <p className="menu__tag">Your Vision. Our Code.</p>
        </aside>
      </div>
    </div>
  );

  return (
    <>
      <header className="header container">
        <SmartLink href="/" className="header__logo" aria-label="Blazin Code — home">
          <img src={logo} alt="Blazin Code" width="154" height="22" />
        </SmartLink>

        <div className="header__actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="header__whatsapp"
            aria-label="Chat with us on WhatsApp"
          >
            <WhatsApp />
          </a>
          <a href="#contact" className="btn btn--outline header__touch">
            <span>Get In Touch</span>
            <ArrowUpRight />
          </a>
          <button
            type="button"
            className="btn btn--primary"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            <span>Menu</span>
            <ArrowDownLeft />
          </button>
        </div>
      </header>
      {typeof document !== 'undefined' && createPortal(menu, document.body)}
    </>
  );
}
