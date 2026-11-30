import collab from '../assets/images/icon-collab.png';
import creative from '../assets/images/icon-creative.png';
import growth from '../assets/images/icon-growth.png';
import { workingMethod } from '../data/content';
import './WorkCards.css';

const icons = { 'icon-collab': collab, 'icon-creative': creative, 'icon-growth': growth };

export default function WorkCards() {
  return (
    <ul className="work">
      {workingMethod.map((item) => (
        <li key={item.title} className="card work__card">
          <img src={icons[item.icon]} alt="" className="work__icon" width="80" height="80" loading="lazy" />
          <div className="work__text">
            <h3 className="work__title">{item.title}</h3>
            <p className="body-sm">{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
