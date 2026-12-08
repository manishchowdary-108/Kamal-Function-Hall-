import { ArrowUpRight } from 'lucide-react';
import Lotus from './Lotus.jsx';
import Reveal from './Reveal.jsx';

function RotatingSeal() {
  return (
    <div className="seal" aria-hidden="true">
      <svg className="seal-ring" viewBox="0 0 200 200">
        <defs>
          <path
            id="seal-path"
            d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"
          />
        </defs>
        <text>
          <textPath href="#seal-path" textLength="474" lengthAdjust="spacing">
            Padharo Sa · Kamal Function Hall · Pipliya Kala · Rajasthan ·
          </textPath>
        </text>
      </svg>
      <span className="seal-inner">
        <Lotus className="seal-lotus" />
        <span className="seal-word">KFH</span>
      </span>
    </div>
  );
}

export default function Intro() {
  return (
    <section className="intro section" id="story" aria-labelledby="story-title">
      <div className="container intro-grid">
        <div className="intro-kicker">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              Our space · Pipliya Kala
            </p>
          </Reveal>
          <Reveal delay={0.1} className="intro-kicker-rule">
            <span />
          </Reveal>
          <span className="intro-index" aria-hidden="true">01</span>
        </div>

        <div className="intro-copy">
          <Reveal>
            <h2 id="story-title">
              Some days deserve
              <br />
              a place of their <em>own.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              In Rajasthan, a celebration is never just an event. It is a homecoming — the
              courtyard filling with colour, the dhol starting up, and everyone you love
              arriving at once.
            </p>
            <p>
              Kamal Function Hall is a local gathering place in Pipliya Kala, ready to hold
              your next celebration with the warmth of Rajasthani hospitality.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <a className="text-link" href="#inquiry">
              Tell us what you’re celebrating
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>

      <Reveal className="intro-seal" delay={0.2} amount={0.4}>
        <RotatingSeal />
      </Reveal>
    </section>
  );
}
