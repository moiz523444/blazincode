import './Services.css';

// Bordered numbered rows (title left, description + tags right) with blue hover fill.
// variant="compact" = narrower right column used on the Services page (427px in Figma).
export default function ServiceList({ items, variant = 'default', className = '' }) {
  return (
    <ol className={`services__list services__list--${variant} ${className}`}>
      {items.map((item, i) => (
        <li key={item.title} className="service">
          <div className="service__name">
            <span className="service__num trim">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="service__title">{item.title}</h3>
          </div>
          <div className="service__body">
            <p className="service__desc">{item.description}</p>
            <ul className="service__tags">
              {item.tags.map((tag) => (
                <li key={tag} className="pill">
                  <span>{tag}</span>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
