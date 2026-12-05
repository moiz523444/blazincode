import { salesEmail } from '../data/content';

// Delivers website form submissions to sales@blazincode.com through FormSubmit
// (https://formsubmit.co) — no backend or API key needed, works on Vercel.
//
// ONE-TIME SETUP: the very first submission makes FormSubmit send an "Activate Form"
// email to sales@blazincode.com. Click the button in it once; from then on every
// submission arrives in that inbox. (Optional: after activating, FormSubmit gives a
// random alias you can put in FORM_ENDPOINT so the address isn't visible in the code.)
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${salesEmail}`;

/**
 * @param {string} subject  email subject line
 * @param {Record<string,string>} fields  form fields (an `email` field becomes the reply-to)
 * @param {string} [honeypot]  value of the hidden anti-spam field — bots fill it, people don't
 */
export async function sendForm(subject, fields, honeypot = '') {
  if (honeypot) return { success: true, skipped: true }; // silently drop bot submissions

  const res = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      ...fields,
    }),
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    /* non-JSON error page */
  }
  if (!res.ok || data.success === false || data.success === 'false') {
    throw new Error(data.message || `Could not send the form (HTTP ${res.status})`);
  }
  return data;
}
