import { ArrowUpRight } from './Icons';
import { contactDetails, contactEmail } from '../data/content';
import './ContactCards.css';

// Placeholder icons — the Figma icon images couldn't be exported yet (API limit).
// Replace the <svg> with the exported image when available.
const icons = {
  email: (
    <path d="M10 18h60v44H10zM10 20l30 22 30-22" />
  ),
  phone: (
    <path d="M24 10l10 16-7 7c4 9 11 16 20 20l7-7 16 10-4 12c-26 1-51-24-50-50z" />
  ),
  office: (
    <>
      <path d="M40 70S16 46 16 31a24 24 0 0 1 48 0c0 15-24 39-24 39z" />
      <circle cx="40" cy="31" r="9" />
    </>
  ),
  meeting: (
    <>
      <path d="M12 18h56v50H12zM12 32h56M26 10v14M54 10v14" />
      <path d="M30 50l7 7 14-14" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 80 80" className="ccard__icon" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactDetails.address)}`;

const cards = [
  {
    icon: 'email',
    title: 'Email Us',
    text: 'Have a project or general inquiry? Drop us an email.',
    pill: contactDetails.email,
    href: `mailto:${contactDetails.email}`,
  },
  {
    icon: 'phone',
    title: 'Call Us',
    text: "Let's connect and discuss your next digital project.",
    pill: contactDetails.phone,
    href: `tel:${contactDetails.phone.replace(/[^\d+]/g, '')}`,
  },
  {
    icon: 'office',
    title: 'Visit Our Office',
    text: contactDetails.address,
    button: 'Get Directions',
    href: mapsUrl,
    external: true,
  },
  {
    icon: 'meeting',
    title: 'Book a Meeting',
    text: 'Schedule a free consultation to discuss your business goals and project requirements.',
    button: 'Schedule a Call',
    href: `mailto:${contactEmail}?subject=${encodeURIComponent('Schedule a free consultation')}`,
  },
];

export default function ContactCards() {
  return (
    <section className="container section" aria-label="Ways to reach us">
      <ul className="ccards">
        {cards.map((c) => (
          <li key={c.title} className="card ccard">
            <Icon name={c.icon} />
            <div className="ccard__text">
              <h2 className="ccard__title">{c.title}</h2>
              <p className="body-sm ccard__desc">{c.text}</p>
            </div>
            {c.pill ? (
              <a href={c.href} className="ccard__pill">
                <span className="trim">{c.pill}</span>
              </a>
            ) : (
              <a
                href={c.href}
                className="btn btn--primary"
                {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span>{c.button}</span>
                <ArrowUpRight />
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
