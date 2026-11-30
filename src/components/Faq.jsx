import { useId, useState } from 'react';
import sphere from '../assets/images/sphere.png';
import avatar1 from '../assets/images/avatar-1.webp';
import avatar2 from '../assets/images/avatar-2.webp';
import avatar3 from '../assets/images/avatar-3.webp';
import { ArrowUpRight, Plus } from './Icons';
import { faqs } from '../data/content';
import './Faq.css';

export default function Faq({ items = faqs }) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <section id="faq" className="container section" aria-labelledby="faq-title">
      <div className="faq">
        <aside className="faq__side">
          <div className="faq__intro">
            <h2 id="faq-title" className="faq__title">
              FAQ
            </h2>
            <p className="faq__subtitle">
              Everything you
              <br />
              need to know.
            </p>
            <p className="body-sm faq__text">
              Creative design, modern development, and digital solutions focused on performance, user
              experience, and business growth built for brands that want to stand out.
            </p>
          </div>

          <div className="faq__help">
            <div className="faq__avatars" aria-hidden="true">
              <img src={avatar1} alt="" />
              <img src={avatar2} alt="" className="is-front" />
              <img src={avatar3} alt="" />
            </div>
            <p className="faq__help-title">Still Have Questions?</p>
            <a href="#contact" className="btn btn--primary">
              <span>Contact Us Now</span>
              <ArrowUpRight />
            </a>
          </div>

          <div className="faq__orb-wrap" aria-hidden="true">
            <img src={sphere} alt="" className="faq__orb orb-spin" loading="lazy" />
          </div>
        </aside>

        <ul className="faq__list">
          {items.map((item, i) => {
            const isOpen = open === i;
            const btnId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <li key={item.question} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    className="faq__question"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="trim">{item.question}</span>
                    <span className="faq__toggle" aria-hidden="true">
                      <Plus />
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={btnId} className="faq__answer">
                  <div>
                    <p className="body-sm">{item.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
