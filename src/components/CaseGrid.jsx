import case1 from '../assets/images/case-1.webp';
import case2 from '../assets/images/case-2.webp';
import case3 from '../assets/images/case-3.webp';
import fintech from '../assets/images/cs-fintech.webp';
import realEstate from '../assets/images/cs-real-estate.webp';
import ride from '../assets/images/cs-ride.webp';
import brand from '../assets/images/cs-brand.webp';
import ecommerce from '../assets/images/cs-ecommerce.webp';
import tech from '../assets/images/cs-tech.webp';
import saas from '../assets/images/cs-saas.webp';
import health from '../assets/images/cs-health.webp';
import social from '../assets/images/cs-social.webp';
import SmartLink from './SmartLink';
import { ArrowUpRight } from './Icons';
import './CaseStudies.css';

const images = {
  'case-1': case1,
  'case-2': case2,
  'case-3': case3,
  'cs-fintech': fintech,
  'cs-real-estate': realEstate,
  'cs-ride': ride,
  'cs-brand': brand,
  'cs-ecommerce': ecommerce,
  'cs-tech': tech,
  'cs-saas': saas,
  'cs-health': health,
  'cs-social': social,
};

// 3-column grid of case study cards (image, category, title, optional description, arrow).
export default function CaseGrid({ items, className = '' }) {
  return (
    <ul className={`cases__grid ${className}`}>
      {items.map((item) => {
        const inner = (
          <>
            <div className="case__media">
              <img src={images[item.image]} alt={item.title} loading="lazy" width="587" height="394" />
            </div>
            <div className={`case__meta ${item.description ? 'case__meta--desc' : ''}`}>
              <div className="case__text">
                <p className="eyebrow">{item.category}</p>
                <div className="case__copy">
                  <h3 className="case__title">{item.title}</h3>
                  {item.description && <p className="body-sm case__desc">{item.description}</p>}
                </div>
              </div>
              <span className="case__arrow" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </div>
          </>
        );
        return (
          <li key={item.title}>
            {/* TODO: individual case study pages — until then cards link to the contact section */}
            <SmartLink href={item.href || '#contact'} className="case">
              {inner}
            </SmartLink>
          </li>
        );
      })}
    </ul>
  );
}
