import { Mail, MapPin, Phone } from 'lucide-react';
import { venue } from '../data/site.js';

export default function Topline() {
  return (
    <div className="topline">
      <div className="container topline-inner">
        <span className="topline-note">Padharo Sa · A Rajasthani welcome</span>
        <div className="topline-contacts" aria-label="Quick contact">
          <a href={venue.phoneHref}>
            <Phone size={12} strokeWidth={1.8} aria-hidden="true" />
            <span>{venue.phone}</span>
          </a>
          <a className="topline-email" href={`mailto:${venue.email}`}>
            <Mail size={12} strokeWidth={1.8} aria-hidden="true" />
            <span>{venue.email}</span>
          </a>
        </div>
        <span className="topline-location">
          <MapPin size={12} strokeWidth={1.8} aria-hidden="true" />
          {venue.locality} · {venue.region}
        </span>
      </div>
    </div>
  );
}
