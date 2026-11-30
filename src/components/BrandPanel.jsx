import logoMark from '../assets/icons/logo-mark.svg';
import CountUp from '../premium/CountUp';
import { heroHighlights } from '../data/content';

// Big blue "B" mark above the four highlight tiles (About, Contact, Case Studies heroes).
export default function BrandPanel() {
  return (
    <div className="brand-panel">
      <img src={logoMark} alt="" className="brand-panel__mark" width="296" height="360" style={{ '--ld': '0.6s' }} />
      <ul className="brand-panel__cards">
        {heroHighlights.map((item) => (
          <li key={item.value} className="stat">
            <span className="stat__value trim">
              <CountUp value={item.value} />
            </span>
            <span className="stat__label trim">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
