import challenge from '../assets/images/cs-icon-challenge.png';
import experience from '../assets/images/cs-icon-experience.png';
import solution from '../assets/images/cs-icon-solution.png';
import value from '../assets/images/cs-icon-value.png';
import { projectPrinciples } from '../data/content';
import './Principles.css';

const icons = {
  'cs-icon-challenge': challenge,
  'cs-icon-experience': experience,
  'cs-icon-solution': solution,
  'cs-icon-value': value,
};

// "More than just good design." — four 432px cards: icon, two-line title, text at the bottom.
export default function Principles() {
  return (
    <ul className="principles">
      {projectPrinciples.map((p) => (
        <li key={p.icon} className="card principle">
          <img src={icons[p.icon]} alt="" className="principle__icon" width="80" height="80" loading="lazy" />
          <h3 className="principle__title">
            {p.title[0]}
            <br />
            {p.title[1]}
          </h3>
          <p className="body-sm principle__text">{p.text}</p>
        </li>
      ))}
    </ul>
  );
}
