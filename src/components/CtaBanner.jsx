import laptop from '../assets/images/laptop.webp';
import { ArrowUpRight } from './Icons';
import CountUp from '../premium/CountUp';
import { ctaStats } from '../data/content';
import './CtaBanner.css';

export default function CtaBanner() {
  return (
    <div className="container section">
      <section className="cta" aria-labelledby="cta-title">
        <div className="cta__content">
          <h2 id="cta-title" className="h-xl">
            Your Website.
            <br />
            Designed to Stand Out.
          </h2>
          <p className="body-md cta__text">
            From stunning visuals and intuitive interfaces to seamless functionality, we create websites
            that bring your brand to life. Our team combines creativity, strategy, and modern technology
            to build responsive, high-performing digital experiences that engage visitors and support
            business growth.
          </p>
          <ul className="cta__stats">
            {ctaStats.map((item) => (
              <li key={item.value} className="stat cta__stat">
                <span className="stat__value trim">
                  <CountUp value={item.value} />
                </span>
                <span className="stat__label trim">{item.label}</span>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn btn--white">
            <span>Start Your Project</span>
            <ArrowUpRight />
          </a>
        </div>

        <div className="cta__visual" aria-hidden="true" data-speed="0.06">
          <img src={laptop} alt="" className="cta__glow" loading="lazy" />
          <img src={laptop} alt="" className="cta__laptop" loading="lazy" />
        </div>
      </section>
    </div>
  );
}
