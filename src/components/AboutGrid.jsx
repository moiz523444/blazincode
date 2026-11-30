import sphere from '../assets/images/sphere.png';
import CountUp from '../premium/CountUp';
import { aboutStats, techTags } from '../data/content';
import './AboutGrid.css';

export default function AboutGrid() {
  return (
    <section id="about-more" className="agrid container section" aria-labelledby="agrid-title">
      <div className="agrid__cols">
        <div className="agrid__col">
          <div className="card agrid__hero">
            <p className="eyebrow">About Us</p>
            <h2 id="agrid-title" className="agrid__title">
              We
              <br />
              Design
              <br />
              Digital
              <br />
              Futures.
            </h2>
          </div>
          <div className="card agrid__card agrid__card--center">
            <p className="body-lg">
              We combine creativity and modern technology to build meaningful digital experiences that
              inspire, engage, and drive growth. From branding and UI/UX design to website development,
              mobile applications, and digital marketing, we transform ambitious ideas into powerful
              digital solutions. Our approach blends innovative thinking, strategic planning, and
              technical expertise to create visually striking and functional products.
            </p>
          </div>
        </div>

        <div className="agrid__col">
          <div className="card agrid__card">
            <p className="body-lg agrid__lead">
              Blazin Code is a creative digital agency bringing ideas to life through modern design,
              powerful technology, and innovative digital solutions. We create websites, applications,
              and brand experiences that help businesses stand out.
            </p>
          </div>
          <div className="card agrid__specialty">
            <img src={sphere} alt="" className="agrid__orb orb-spin" loading="lazy" />
            <div className="agrid__specialty-text">
              <p className="eyebrow">Specialty</p>
              <h3 className="agrid__subtitle">3D Experiences on the Web.</h3>
              <p className="body-sm agrid__desc">
                We create immersive 3D visuals and interactive web experiences that bring brands to
                life, engage audiences, and make every digital interaction unforgettable.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="agrid__cols agrid__cols--bottom">
        <ul className="agrid__stats">
          {aboutStats.map((item) => (
            <li key={item.value} className="stat agrid__stat">
              <span className="stat__value trim">
                <CountUp value={item.value} />
              </span>
              <span className="stat__label trim">{item.label}</span>
            </li>
          ))}
        </ul>

        <div className="agrid__tags-wrap">
          <p className="eyebrow">Technology &amp; Expertise Tags</p>
          <ul className="agrid__tags">
            {techTags.map((tag) => (
              <li key={tag} className="agrid__tag">
                <span className="trim">{tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
