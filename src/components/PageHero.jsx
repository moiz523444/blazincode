import SplitText from '../premium/SplitText';
import './PageHero.css';

// Inner-page hero: eyebrow + 200px title + intro text on the left, anything on the right.
// Title letters rise in one by one; the rest fades up in sequence after the page curtain.
export default function PageHero({ eyebrow, title, text, children, aside, align = 'center' }) {
  return (
    <section className={`phero phero--${align} container section`} aria-labelledby="page-title">
      <div className="phero__main">
        <div className="phero__intro">
          <div className="phero__heading">
            <p className="eyebrow load-in" style={{ '--ld': '0.45s' }}>
              {eyebrow}
            </p>
            <h1 id="page-title" className="phero__title">
              <SplitText lines={title} baseDelay={0.4} step={0.045} />
            </h1>
          </div>
          <p className="body-lg phero__text load-in" style={{ '--ld': '0.85s' }}>
            {text}
          </p>
        </div>
        {children && (
          <div className="load-in" style={{ '--ld': '1s' }}>
            {children}
          </div>
        )}
      </div>
      {aside && (
        <div className="phero__aside load-in" style={{ '--ld': '0.7s' }}>
          {aside}
        </div>
      )}
    </section>
  );
}
