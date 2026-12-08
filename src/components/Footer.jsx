import { ArrowUp } from 'lucide-react';
import { navLinks, venue } from '../data/site.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <a className="brand footer-brand" href="#home" aria-label="Kamal Function Hall home">
          <span className="brand-mark">
            <img src="/brand/mark.webp" alt="" width="900" height="652" decoding="async" />
          </span>
          <span className="brand-name">
            Kamal
            <small>Function Hall</small>
          </span>
        </a>

        <p className="footer-tagline">Padharo Sa. Your celebration, our honour.</p>

        <nav className="footer-nav" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href="#inquiry">Inquiry</a>
        </nav>

        <a className="back-top" href="#home">
          Back to top
          <span className="back-top-icon">
            <ArrowUp size={15} strokeWidth={1.7} aria-hidden="true" />
          </span>
        </a>
      </div>

      <div className="container footer-bottom">
        <span>© {year} Kamal Function Hall</span>
        <span>
          {venue.locality} · {venue.region}
        </span>
        <span>Palace and wedding photography is illustrative.</span>
      </div>
    </footer>
  );
}
