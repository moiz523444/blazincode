import { useState } from 'react';
import { ArrowUpRight } from './Icons';
import { contactEmail } from '../data/content';
import './Contact.css';

const initial = { name: '', email: '', phone: '', details: '' };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [sent, setSent] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // No backend yet: opens the visitor's email app with the enquiry pre-filled.
  // Swap this for an API call (Formspree, EmailJS, your own endpoint…) when ready.
  const submit = (e) => {
    e.preventDefault();
    const subject = `Project inquiry from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nProject details:\n${form.details}`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setForm(initial);
  };

  return (
    <section id="contact" className="container section" aria-labelledby="contact-title">
      <div className="card contact">
        <div className="contact__info">
          <h2 id="contact-title" className="contact__title">
            Let&apos;s get in touch!
          </h2>

          <div className="contact__details">
            <div className="contact__write">
              <p className="contact__subtitle">Or Write To Us</p>
              <a href={`mailto:${contactEmail}`} className="contact__email trim">
                {contactEmail}
              </a>
            </div>
            <p className="body-sm">
              For your first message, a brief introduction to your business and project is enough. Tell
              us what you&apos;re planning to build, redesign, or improve. Whether it&apos;s a website,
              mobile application, brand identity, or digital marketing campaign, sharing your main goals
              will help us understand your requirements.
            </p>
            <p className="body-sm">
              If you already have a website, design reference, project brief, or technical
              documentation, feel free to include it. You can also mention your expected timeline,
              estimated budget, and target audience. The more context you provide, the better we can
              understand your vision and recommend an effective approach.
            </p>
            <p className="body-sm">
              Our team will review your message and get back to you to discuss the next steps. Depending
              on your requirements, we may suggest an initial consultation, a project review, or a
              detailed proposal. Let us know your preferred communication method and time zone so we can
              connect conveniently.
            </p>
            <a href={`mailto:${contactEmail}?subject=Book%20a%20call`} className="btn btn--primary">
              <span>Book A Call</span>
              <ArrowUpRight />
            </a>
          </div>
        </div>

        <form className="contact__form" onSubmit={submit}>
          <div className="contact__row">
            <label className="field">
              <span className="field__label trim">Name*</span>
              <input name="name" required autoComplete="name" placeholder="Enter Your Full Name" value={form.name} onChange={update} />
            </label>
            <label className="field">
              <span className="field__label trim">Email*</span>
              <input name="email" type="email" required autoComplete="email" placeholder="Enter Your Email" value={form.email} onChange={update} />
            </label>
          </div>
          <label className="field">
            <span className="field__label trim">Phone Number*</span>
            <input name="phone" type="tel" required autoComplete="tel" placeholder="Enter Phone Number" value={form.phone} onChange={update} />
          </label>
          <label className="field field--area">
            <span className="field__label trim">Project Details*</span>
            <textarea
              data-lenis-prevent
              name="details"
              required
              placeholder="Tell us about your idea, requirements, timeline, or existing website..."
              value={form.details}
              onChange={update}
            />
          </label>
          <button type="submit" className="btn btn--primary contact__submit">
            <span>Submit Inquiry</span>
            <ArrowUpRight />
          </button>
          {sent && (
            <p className="contact__sent" role="status">
              Thank you! Your email app should open with your inquiry ready to send.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
