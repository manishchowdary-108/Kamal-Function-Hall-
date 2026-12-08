import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Drum, Flower2, HandHeart } from 'lucide-react';
import { welcomeRituals } from '../data/site.js';
import blurs from '../data/photo-blurs.json';
import Jharokha from './Jharokha.jsx';
import Photo from './Photo.jsx';
import Reveal from './Reveal.jsx';
import Toran from './Toran.jsx';

const ICONS = [HandHeart, Drum, Flower2];
const EASE = [0.22, 1, 0.36, 1];

export default function Welcome() {
  const reduce = useReducedMotion();

  return (
    <section className="welcome section" id="welcome" aria-labelledby="welcome-title">
      <Toran className="welcome-toran" />

      <div className="container welcome-grid">
        <motion.div
          className="welcome-media"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <Jharokha className="welcome-jharokha">
            <Photo
              src="/images/welcome.webp"
              blur={blurs.welcome}
              alt="A marigold-covered palace archway with a red carpet, dressed for a Rajasthani welcome"
              className="welcome-photo"
              sizes="(max-width: 920px) 100vw, 42vw"
              width={1200}
              height={1600}
            />
          </Jharokha>
          <div className="welcome-seal" aria-hidden="true">
            <span className="devanagari">पधारो सा</span>
            <small>Padharo Sa</small>
          </div>
        </motion.div>

        <div className="welcome-copy">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              The Rajasthani welcome
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 id="welcome-title">
              The welcome is part of the <em>celebration.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p>
              In Rajasthan, hospitality is not a formality. It is a tilak at the door, a
              marigold around the neck, a drumbeat that pulls everyone into the courtyard.
              Bring that feeling to your celebration at Kamal Function Hall.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <a className="text-link" href="#inquiry">
              Plan your welcome
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>

      <div className="container welcome-rituals">
        {welcomeRituals.map((ritual, index) => {
          const Icon = ICONS[index];
          return (
            <Reveal key={ritual.title} delay={index * 0.08} y={18}>
              <article className="welcome-ritual">
                <span className="welcome-ritual-icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.5} />
                </span>
                <h3>{ritual.title}</h3>
                <p>{ritual.detail}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
