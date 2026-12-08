import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { venue } from '../data/site.js';
import Reveal from './Reveal.jsx';

export default function ContactStrip() {
  return (
    <section className="contact-strip" id="contact" aria-labelledby="contact-title">
      <div className="container contact-strip-inner">
        <Reveal className="contact-heading">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            We’d love to hear from you
          </p>
          <h2 id="contact-title">Contact us</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <a className="contact-link" href={venue.phoneHref}>
            <span className="contact-icon">
              <Phone size={17} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span className="contact-text">
              <small>Call us</small>
              <b>{venue.phone}</b>
            </span>
            <ArrowUpRight className="contact-arrow" size={17} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal delay={0.14}>
          <a className="contact-link" href={`mailto:${venue.email}`}>
            <span className="contact-icon">
              <Mail size={17} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span className="contact-text">
              <small>Email us</small>
              <b>{venue.email}</b>
            </span>
            <ArrowUpRight className="contact-arrow" size={17} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
