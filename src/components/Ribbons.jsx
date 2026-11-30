import sphere from '../assets/images/sphere.png';
import './Ribbons.css';

function Band({ words, direction }) {
  // words repeated so the scrolling track is always longer than the band
  const loop = [...words, ...words, ...words];
  return (
    <div className={`ribbon ribbon--${direction}`}>
      <div className="ribbon__track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="ribbon__list" aria-hidden={copy === 1}>
            {loop.map((w, i) => (
              <li key={`${w}-${i}`}>{w}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

// Two blue bands crossing at ±10° with scrolling words, and the 3D orb in the middle.
export default function Ribbons({ words, label }) {
  return (
    <section className="ribbons section" aria-label={label}>
      <Band words={words} direction="down" />
      <Band words={words} direction="up" />
      <img src={sphere} alt="" className="ribbons__orb orb-spin" loading="lazy" />
    </section>
  );
}
