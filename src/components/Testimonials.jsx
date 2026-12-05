import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Star } from './Icons';
import { testimonials } from '../data/content';
import { prefersReducedMotion } from '../premium/scroll';
import './Testimonials.css';

const INTERVAL = 3000; // auto-advance every 3 seconds
const CLONES = 3; // copies of the first cards appended for a seamless infinite loop

export default function Testimonials() {
  const total = testimonials.length;
  const slides = [...testimonials, ...testimonials.slice(0, CLONES)];
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [offset, setOffset] = useState(0);

  // slide position = left edge of the target card inside the track
  const measure = useCallback(() => {
    const card = trackRef.current?.children[index];
    setOffset(card ? card.offsetLeft : 0);
  }, [index]);
  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  // auto-play (paused on hover / keyboard focus, when the tab is hidden, or for reduced motion)
  useEffect(() => {
    if (paused || prefersReducedMotion()) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => i + 1);
    }, INTERVAL);
    return () => clearInterval(id);
  }, [paused]);

  // after sliding onto the cloned first card, jump back to the real one without animating
  const onTransitionEnd = (e) => {
    if (e.target !== trackRef.current) return;
    if (index >= total) {
      setAnimate(false);
      setIndex(index - total);
    }
  };
  useEffect(() => {
    if (animate) return undefined;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  const active = index % total;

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
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="testimonials__viewport">
          <ul
            ref={trackRef}
            className="testimonials__track"
            style={{
              transform: `translate3d(${-offset}px, 0, 0)`,
              transition: animate ? undefined : 'none',
            }}
            onTransitionEnd={onTransitionEnd}
            aria-live={paused ? 'polite' : 'off'}
          >
            {slides.map((t, i) => (
              <li key={i} className="card review" aria-hidden={i >= total || undefined}>
                <div className="review__stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star key={s} />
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
        </div>

        <div className="testimonials__dots" role="tablist" aria-label="Choose testimonial">
          {testimonials.map((t, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show testimonial ${i + 1}`}
              className={`dot ${i === active ? 'is-active' : ''}`}
              onClick={() => {
                setAnimate(true);
                setIndex(i);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
