import BrandMark from './BrandMark';
import CountUp from '../premium/CountUp';
import { heroHighlights } from '../data/content';

// Big interactive blue "B" above the four highlight tiles (Services, About, Contact, Case Studies heroes).
export default function BrandPanel() {
  return (
    <div className="brand-panel">
      <BrandMark className="brand-panel__mark" style={{ '--ld': '0.6s' }} />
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
