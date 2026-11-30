import SmartLink from './SmartLink';
import { ArrowUpRight } from './Icons';
import './ActionLinks.css';

// Row of outline pill buttons + the grey "Contact / Privacy / Terms" pill used in every page hero.
export default function ActionLinks({ buttons, align = 'end' }) {
  return (
    <div className={`actions actions--${align}`}>
      <div className="actions__buttons">
        {buttons.map((b) => (
          <SmartLink key={b.label} href={b.href} className="btn btn--outline actions__btn">
            <span>{b.label}</span>
            <ArrowUpRight />
          </SmartLink>
        ))}
      </div>
      <nav className="actions__legal" aria-label="Legal">
        <a href="#contact">Contact</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms &amp; Conditions</a>
      </nav>
    </div>
  );
}
