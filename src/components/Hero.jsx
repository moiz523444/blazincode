import sphere from '../assets/images/sphere.png';
import ActionLinks from './ActionLinks';
import SplitText from '../premium/SplitText';
import CountUp from '../premium/CountUp';
import { heroHighlights } from '../data/content';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero__stage">
        {/* spheres spin continuously like wheels (see .hero__orb in premium.css) */}
        <img src={sphere} alt="" className="hero__orb hero__orb--sm" style={{ '--ld': '0.5s' }} />
        <img src={sphere} alt="" className="hero__orb hero__orb--md" style={{ '--ld': '0.65s' }} />

        <p className="hero__label hero__label--left load-in" style={{ '--ld': '0.9s' }}>
          Strategy
          <br />
          Creative
          <br />
          Branding
        </p>

        <div className="hero__center">
          <div className="hero__orb-3d">
            <img src={sphere} alt="" className="hero__orb hero__orb--lg" style={{ '--ld': '0.1s' }} />
          </div>
          <h1 id="hero-title" className="hero__title">
            <SplitText lines={['Blazin', 'Code']} baseDelay={0.2} step={0.05} />
          </h1>
        </div>

        <p className="hero__label hero__label--right load-in" style={{ '--ld': '1s' }}>
          Design
          <br />
          Development
          <br />
          Websites
        </p>
      </div>

      <div className="hero__bottom">
        <div className="hero__intro">
          <ul className="hero__cards">
            {heroHighlights.map((item, i) => (
              <li key={item.value} className="stat load-in" style={{ '--ld': `${0.9 + i * 0.08}s` }}>
                <span className="stat__value trim">
                  <CountUp value={item.value} />
                </span>
                <span className="stat__label trim">{item.label}</span>
              </li>
            ))}
          </ul>
          <p className="body-md hero__text load-in" style={{ '--ld': '1.2s' }}>
            We are Blazin Code, a creative digital agency specializing in web development, branding,
            UI/UX design, mobile applications, and digital marketing. We turn ambitious ideas into
            powerful digital experiences.
          </p>
        </div>

        <div className="load-in" style={{ '--ld': '1.25s' }}>
          <ActionLinks
            buttons={[
              { label: 'Explore Our Work', href: '/case-studies' },
              { label: 'Services', href: '/services' },
              { label: 'Get In Touch', href: '#contact' },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
