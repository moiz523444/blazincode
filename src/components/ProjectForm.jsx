import { useState } from 'react';
import SectionHeading from './SectionHeading';
import { ArrowUpRight } from './Icons';
import { budgetOptions, projectServiceOptions, salesEmail, timelineOptions } from '../data/content';
import { sendForm } from '../lib/sendForm';
import './Contact.css';
import './ProjectForm.css';

const initial = {
  name: '',
  email: '',
  phone: '',
  details: '',
  services: ['Website Development'],
  budget: '',
  timeline: '',
  project: '',
  consent: false,
};

// The Figma shows two blocks ("your details" + "your project"), each with a Submit button.
// They are one form here: either button submits everything, and the browser's required-field
// check guides the visitor to anything still missing in the other block.
export default function ProjectForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [honey, setHoney] = useState('');

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const toggleService = (s) =>
    setForm({
      ...form,
      services: form.services.includes(s) ? form.services.filter((x) => x !== s) : [...form.services, s],
    });

  // Sends everything straight to sales@blazincode.com (see lib/sendForm.js)
  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await sendForm(
        `New project inquiry from ${form.name}`,
        {
          Name: form.name,
          email: form.email,
          Phone: form.phone,
          'About Them': form.details,
          'Services Needed': form.services.join(', ') || '-',
          Budget: form.budget || '-',
          Timeline: form.timeline || '-',
          'Project Description': form.project,
          'Agreed To Privacy Policy': form.consent ? 'Yes' : 'No',
        },
        honey,
      );
      setStatus('sent');
      setForm(initial);
    } catch {
      setStatus('error');
    }
  };

  const submitButton = (
    <button type="submit" className="btn btn--primary pform__submit" disabled={status === 'sending'}>
      <span>{status === 'sending' ? 'Sending…' : 'Submit Inquiry'}</span>
      <ArrowUpRight />
    </button>
  );

  return (
    <form onSubmit={submit} className="pform">
      {/* id="contact" so every "#contact" link on the site lands here on this page */}
      <section id="contact" className="container section psection" aria-labelledby="details-title">
        <SectionHeading
          id="details-title"
          eyebrow="Start Your Project"
          title="Tell us about your details."
          text="Share a little about yourself, your business, and what you're looking to achieve. Our team will help you find the right digital solution."
          textWidth="77.1rem"
        />
        <div className="pform__fields">
          <div className="pform__row">
            <label className="field field--outline">
              <span className="field__label trim">Name*</span>
              <input name="name" required autoComplete="name" placeholder="Enter Your Full Name" value={form.name} onChange={update} />
            </label>
            <label className="field field--outline">
              <span className="field__label trim">Email*</span>
              <input name="email" type="email" required autoComplete="email" placeholder="Enter Your Email" value={form.email} onChange={update} />
            </label>
          </div>
          <label className="field field--outline">
            <span className="field__label trim">Phone Number*</span>
            <input name="phone" type="tel" required autoComplete="tel" placeholder="Enter Phone Number" value={form.phone} onChange={update} />
          </label>
          <label className="field field--outline field--area">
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
          {submitButton}
        </div>
      </section>

      <section className="container section psection" aria-labelledby="project-title">
        <h2 id="project-title" className="h-lg">
          Tell us about your project.
        </h2>

        <fieldset className="pform__chips">
          <legend className="sr-only">Services you need</legend>
          {projectServiceOptions.map((s) => {
            const on = form.services.includes(s);
            return (
              <button
                key={s}
                type="button"
                className={`chip ${on ? 'is-on' : ''}`}
                aria-pressed={on}
                onClick={() => toggleService(s)}
              >
                <span className="trim">{s}</span>
              </button>
            );
          })}
        </fieldset>

        <div className="pform__fields pform__fields--lg">
          <label className="pform__group">
            <span className="pform__label trim">Estimated Project Budget</span>
            <span className="select">
              <select name="budget" value={form.budget} onChange={update} className={form.budget ? '' : 'is-empty'}>
                <option value="">Select your budget</option>
                {budgetOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </span>
          </label>

          <label className="pform__group">
            <span className="pform__label trim">Expected Timeline</span>
            <span className="select">
              <select name="timeline" value={form.timeline} onChange={update} className={form.timeline ? '' : 'is-empty'}>
                <option value="">Select your timeline</option>
                {timelineOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </span>
          </label>

          <div className="pform__group">
            <label className="pform__group">
              <span className="pform__label trim">Tell us about your project*</span>
              <textarea
              data-lenis-prevent
                name="project"
                required
                className="pform__textarea"
                placeholder="Share your ideas, goals, and project requirements"
                value={form.project}
                onChange={update}
              />
            </label>
            <label className="consent">
              <input type="checkbox" name="consent" required checked={form.consent} onChange={update} />
              <span className="consent__box" aria-hidden="true" />
              <span className="trim">I agree to the Privacy Policy.</span>
            </label>
          </div>

          {submitButton}
          {/* honeypot: hidden from people, bots fill it in */}
          <input
            type="text"
            name="_honey"
            value={honey}
            onChange={(e) => setHoney(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="sr-only"
            aria-hidden="true"
          />
          <p className={`pform__sent ${status === 'error' ? 'is-error' : ''}`} role="status" aria-live="polite">
            {status === 'sent' && "Thank you! Your project details have been sent — we'll get back to you shortly."}
            {status === 'error' && (
              <>
                Sorry, something went wrong. Please try again or email us at{' '}
                <a href={`mailto:${salesEmail}`}>{salesEmail}</a>.
              </>
            )}
          </p>
        </div>
      </section>
    </form>
  );
}
