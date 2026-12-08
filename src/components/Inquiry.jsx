import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { eventOptions, venue } from '../data/site.js';
import Reveal from './Reveal.jsx';

const ENDPOINT = typeof __FORMSPREE_ENDPOINT__ === 'string' ? __FORMSPREE_ENDPOINT__ : '';

const INITIAL_NOTE = 'Your inquiry will be sent securely through Formspree.';

export default function Inquiry() {
  const [status, setStatus] = useState('idle');
  const [note, setNote] = useState(INITIAL_NOTE);
  const formRef = useRef(null);
  const reduce = useReducedMotion();
  const today = new Date().toISOString().slice(0, 10);

  const resetForm = () => {
    formRef.current?.reset();
    setStatus('idle');
    setNote(INITIAL_NOTE);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!ENDPOINT) {
      setStatus('error');
      setNote('The inquiry form is not configured yet. Please contact the venue by phone or email.');
      return;
    }

    setStatus('sending');
    setNote('Sending your inquiry…');

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error('Form submission failed');

      form.reset();
      setStatus('success');
      setNote('Thank you! Your inquiry has been sent. We’ll be in touch soon.');
    } catch {
      setStatus('error');
      setNote('Sorry, your inquiry could not be sent. Please try again in a moment.');
    }
  };

  return (
    <section className="inquiry section" id="inquiry" aria-labelledby="inquiry-title">
      <div className="container inquiry-grid">
        <div className="inquiry-copy">
          <Reveal>
            <p className="eyebrow light">
              <span className="eyebrow-rule" />
              Padharo Sa · Let’s begin
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="inquiry-title">
              Tell us about
              <br />
              your <em>celebration.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="inquiry-intro">
              Share a few details and we’ll help you plan a day with the warmth of Rajasthan at
              Kamal Function Hall, Pipliya Kala.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="location-card">
              <iframe
                className="location-map"
                title="Map showing Pipliya Kala, Pali district, Rajasthan"
                src={venue.mapEmbed}
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="location-summary">
                <span className="location-pin" aria-hidden="true">
                  <MapPin size={18} strokeWidth={1.7} />
                </span>
                <div>
                  <b>Find us in Rajasthan</b>
                  <span>{venue.locality}, Pali district</span>
                  <a
                    className="location-map-link"
                    href={venue.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps
                    <ArrowUpRight size={12} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="inquiry-contact">
              <a href={venue.phoneHref}>
                <Phone size={14} strokeWidth={1.7} aria-hidden="true" />
                <span>Prefer to talk? {venue.phone}</span>
              </a>
              <a href={`mailto:${venue.email}`}>
                <Mail size={14} strokeWidth={1.7} aria-hidden="true" />
                <span>{venue.email}</span>
              </a>
            </div>
          </Reveal>
        </div>

        <motion.div
          className="inquiry-form-wrap"
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {status === 'success' ? (
            <div className="inquiry-form form-success" role="status" aria-live="polite">
              <span className="form-success-icon" aria-hidden="true">
                <Check size={26} strokeWidth={2} />
              </span>
              <h3>Thank you — we’ve got it.</h3>
              <p>
                Your inquiry is on its way. We’ll be in touch soon. If it’s urgent, call us
                directly at <a href={venue.phoneHref}>{venue.phone}</a>.
              </p>
              <button type="button" className="form-reset" onClick={resetForm}>
                Send another inquiry
                <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          ) : (
          <form
            className="inquiry-form"
            id="inquiry-form"
            ref={formRef}
            onSubmit={handleSubmit}
            aria-busy={status === 'sending'}
          >
            <div className="form-row">
              <label>
                Your name
                <input name="name" autoComplete="name" placeholder="Name" required />
              </label>
              <label>
                Event type
                <select name="event" required defaultValue="">
                  <option value="" disabled>
                    Select one
                  </option>
                  {eventOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="form-row">
              <label>
                Phone number <span className="form-required" aria-hidden="true">*</span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="Your phone number"
                  required
                />
              </label>
              <label>
                Email address <span className="form-optional">(optional)</span>
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              </label>
            </div>

            <div className="form-row">
              <label>
                Approx. guest count
                <input name="guests" inputMode="numeric" placeholder="e.g. 100" />
              </label>
              <label>
                Preferred date
                <input name="date" type="date" min={today} />
              </label>
            </div>

            <label>
              A note about your plans
              <textarea
                name="message"
                rows="3"
                placeholder="Tell us about your celebration, rituals or the mood you have in mind."
              />
            </label>

            <input type="hidden" name="_subject" value="New inquiry — Kamal Function Hall website" />
            <input type="hidden" name="source" value="kamalfunctionhall website" />
            <input
              type="text"
              name="_gotcha"
              className="honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <button
              className="button button-light form-submit"
              type="submit"
              disabled={status === 'sending'}
            >
              <span className="button-label">
                {status === 'sending' ? 'Sending…' : 'Send inquiry'}
              </span>
              {status === 'sending' ? (
                <Loader2 className="button-icon spin" size={17} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Send className="button-icon" size={17} strokeWidth={1.7} aria-hidden="true" />
              )}
            </button>

            <p className={`form-note is-${status}`} id="form-note" aria-live="polite" role="status">
              {status === 'success' && <Check size={14} strokeWidth={2} aria-hidden="true" />}
              {status === 'error' && <AlertCircle size={14} strokeWidth={2} aria-hidden="true" />}
              {status === 'sending' && <Loader2 className="spin" size={14} strokeWidth={2} aria-hidden="true" />}
              {status === 'idle' && <ShieldCheck size={14} strokeWidth={1.9} aria-hidden="true" />}
              <span>{note}</span>
            </p>
          </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
