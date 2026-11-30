import { useEffect, useState } from 'react';
import { Star } from './Icons';
import { testimonials } from '../data/content';
import './Testimonials.css';

function useVisibleCount() {
  const get = () => {
    if (typeof window === 'undefined') return 3;
    if (window.matchMedia('(min-width: 1024px)').matches) return 3;
    if (window.matchMedia('(min-width: 768px)').matches) return 2;
    return 1;
  };
  const [count, setCount] = useState(get);
  useEffect(() => {
    const onResize = () => setCount(get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return count;
}

export default function Testimonials() {
  const total = testimonials.length;
  const visible = Math.min(useVisibleCount(), total);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-rotate (only useful when there are more reviews than visible cards)
  useEffect(() => {
    if (paused || total <= visible) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % total), 6000);
    return () => clearInterval(id);
  }, [paused, total, visible]);

  const shown = Array.from({ length: visible }, (_, i) => testimonials[(active + i) % total]);

  return (
    <section className="testimonials container section" aria-labelledby="testimonials-title">
      <div className="testimonials__head">
        <p className="eyebrow">Customer Testimonials</p>
        <h2 id="testimonials-title" className="h-xl">
          What Our Clients Say.
        </h2>
      </div>

      <div
        className="testimonials__body"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <ul className="testimonials__track" aria-live="polite">
          {shown.map((t) => (
            <li key={`${t.name}-${active}`} className="card review">
              <div className="review__stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <blockquote className="review__quote">
                <p>&quot;{t.quote}&quot;</p>
              </blockquote>
              <div className="review__author">
                <p className="review__name">{t.name}</p>
                <p className="review__role">{t.role}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="testimonials__dots" role="tablist" aria-label="Choose testimonial">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show testimonial ${i + 1}`}
              className={`dot ${i === active ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
