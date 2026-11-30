import logo from '../assets/icons/logo-light.svg';
import SmartLink from './SmartLink';
import { ArrowUpRight } from './Icons';
import { footerColumns } from '../data/content';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__top">
          <div className="footer__brand">
            <img src={logo} alt="Blazin Code" className="footer__logo" width="431" height="61" loading="lazy" />
            <div className="footer__about">
              <p className="footer__tagline">Your Vision. Our Code.</p>
              <p className="body-sm footer__desc">
                An independent creative digital agency combining strategy, design, and technology to
                build meaningful digital experiences for ambitious brands worldwide.
              </p>
            </div>
            {/* TODO: replace the placeholders with real contact details */}
            <ul className="footer__contact">
              <li className="trim">Official Business Email</li>
              <li className="trim">Business Contact Number</li>
              <li className="trim">www.blazincode.com</li>
              <li className="trim">address@blazincode.com</li>
            </ul>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.title} className="footer__col" aria-label={col.title}>
              <p className="footer__heading">{col.title}</p>
              <ul className="footer__links">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <SmartLink href={link.href} className="footer__link">
                      <span className="trim">{link.label}</span>
                      <ArrowUpRight />
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Blazin Code. All rights reserved.</p>
          <p>Location will be here</p>
        </div>
      </div>
    </footer>
  );
}
