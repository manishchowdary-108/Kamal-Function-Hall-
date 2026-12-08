import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { occasions } from '../data/site.js';
import blurs from '../data/photo-blurs.json';
import ActionLink from './ActionLink.jsx';
import Photo from './Photo.jsx';
import Reveal from './Reveal.jsx';

export default function Celebrations() {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  return (
    <section className="feature" id="celebrations" ref={sectionRef} aria-labelledby="celebrations-title">
      <div className="feature-media">
        <motion.div
          className="feature-media-inner"
          style={reduce ? undefined : { y: imageY }}
        >
          <Photo
            src="/images/feature.webp"
            blur={blurs.feature}
            alt="The ornate facade of a Rajasthani palace, with carved arches and domes"
            className="feature-photo"
            sizes="(max-width: 900px) 100vw, 50vw"
            width={1500}
            height={1001}
          />
        </motion.div>
        <span className="feature-frame" aria-hidden="true" />
        <motion.img
          className="feature-badge"
          src="/brand/emblem.webp"
          alt=""
          width="900"
          height="900"
          loading="lazy"
          decoding="async"
          initial={reduce ? false : { opacity: 0, scale: 0.8, rotate: -8 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="feature-panel">
        <div className="feature-panel-inner">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              The celebration
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="celebrations-title">
              Every occasion,
              <br />
              a <em>royal affair.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="feature-copy">
              A wedding, a sangeet, a family milestone — bring the scale and spirit of Rajasthan
              to the day, with a setting that already feels like an occasion.
            </p>
          </Reveal>

          <div className="occasion-list">
            {occasions.map((occasion, index) => (
              <Reveal key={occasion.title} delay={0.14 + index * 0.08} y={16}>
                <a className="occasion-row" href="#inquiry">
                  <span className="occasion-index">0{index + 1}</span>
                  <span className="occasion-text">
                    <span className="occasion-title">{occasion.title}</span>
                    <span className="occasion-detail">{occasion.detail}</span>
                  </span>
                  <ArrowUpRight className="occasion-arrow" size={17} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <ActionLink href="#inquiry" variant="dark">
              Plan your celebration
            </ActionLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
