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
            Your day · Your way · Kamal Function Hall · Pipliya Kala ·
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
              A little more meaningful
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
              From the first welcome to the last goodbye, a celebration is made of the small
              things — familiar faces, shared laughter, and room to be together. Kamal Function
              Hall is a local gathering place in Pipliya Kala, ready to be part of your next
              special day.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <a className="text-link" href="#inquiry">
              Tell us what you’re planning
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
