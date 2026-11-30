import { Star } from './Icons';
import './QuoteCard.css';

export default function QuoteCard({
  quote,
  author = 'Blazin Code',
  role = 'Your Creative Digital Partner',
  rating = '5.0',
  textWidth = '167.9rem',
}) {
  return (
    <section className="container section">
      <figure className="card quote">
        <div className="quote__meta">
          <div className="quote__stars" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} color="currentColor" />
            ))}
          </div>
          <p className="quote__rating">
            <strong>{rating}</strong>
            <span className="eyebrow">Customer Review</span>
          </p>
        </div>
        <blockquote className="quote__text" style={{ maxWidth: textWidth }}>
          <p>“{quote}”</p>
        </blockquote>
        <figcaption className="quote__author">
          <span className="quote__name trim">{author}</span>
          <span className="quote__role trim">{role}</span>
        </figcaption>
      </figure>
    </section>
  );
}
