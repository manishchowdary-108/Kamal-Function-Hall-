import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import blurs from '../data/photo-blurs.json';
import Jharokha from './Jharokha.jsx';
import Lotus from './Lotus.jsx';
import Photo from './Photo.jsx';
import Reveal from './Reveal.jsx';

const EASE = [0.22, 1, 0.36, 1];

export default function BrideGroom() {
  const reduce = useReducedMotion();

  return (
    <section className="couple section" id="couple" aria-labelledby="couple-title">
      <div className="container">
        <div className="couple-heading">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              The bride & the groom
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 id="couple-title">
              Two families.
              <br />
              <em>One celebration.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p>
              The bride in her red and gold. The groom in his safa and sherwani. And everyone
              who has come to witness the beginning of a new family.
            </p>
          </Reveal>
        </div>

        <div className="couple-grid">
          <motion.figure
            className="couple-portrait couple-portrait-bride"
            initial={reduce ? false : { opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, ease: EASE }}
          >
            <Jharokha className="couple-jharokha">
              <Photo
                src="/images/bride.webp"
                blur={blurs.bride}
                alt="A Rajasthani bride in a red and gold lehenga, standing in a warm interior"
                className="couple-photo"
                sizes="(max-width: 920px) 80vw, 30vw"
                width={1200}
                height={1600}
              />
            </Jharokha>
            <figcaption>
              <span>The bride</span>
              <small>Red, gold and a hundred promises</small>
            </figcaption>
          </motion.figure>

          <div className="couple-center">
            <span className="couple-amp" aria-hidden="true">
              &amp;
            </span>
            <Lotus className="couple-lotus" />
            <p>
              A Rajasthani wedding is a meeting of two families, two histories and two
              households — held together by music, ritual and a great deal of food.
            </p>
            <a className="text-link" href="#inquiry">
              Begin your celebration
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <motion.figure
            className="couple-portrait couple-portrait-groom"
            initial={reduce ? false : { opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.95, ease: EASE }}
          >
            <Jharokha className="couple-jharokha">
              <Photo
                src="/images/groom.webp"
                blur={blurs.groom}
                alt="A Rajasthani groom in a white sherwani and red safa"
                className="couple-photo"
                sizes="(max-width: 920px) 80vw, 30vw"
                width={1200}
                height={1600}
              />
            </Jharokha>
            <figcaption>
              <span>The groom</span>
              <small>The safa, the sherwani, the moment before</small>
            </figcaption>
          </motion.figure>
        </div>

        <Reveal className="couple-wide" delay={0.1}>
          <Photo
            src="/images/couple.webp"
            blur={blurs.couple}
            alt="A bride and groom exchanging marigold garlands at a Rajasthani wedding"
            className="couple-wide-photo"
            sizes="(max-width: 920px) 100vw, 88vw"
            width={1800}
            height={1100}
          />
          <div className="couple-wide-caption">
            <span>The varmala</span>
            <small>The moment two families become one</small>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
