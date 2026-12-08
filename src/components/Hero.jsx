import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Phone } from 'lucide-react';
import { venue } from '../data/site.js';
import blurs from '../data/photo-blurs.json';
import ActionLink from './ActionLink.jsx';
import Lotus from './Lotus.jsx';
import Particles from './Particles.jsx';
import Photo from './Photo.jsx';

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  const line = (index) => ({
    initial: reduce ? false : { y: '118%' },
    animate: { y: '0%' },
    transition: { duration: 1.05, delay: 0.28 + index * 0.11, ease: EASE },
  });

  return (
    <section className="hero" id="home" aria-labelledby="hero-title" ref={sectionRef}>
      <motion.div
        className="hero-media"
        style={reduce ? undefined : { y: mediaY, scale: mediaScale }}
      >
        <Photo
          src="/images/hero.webp"
          blur={blurs.hero}
          alt="A warmly lit banquet hall prepared for a celebration"
          className="hero-photo"
          loading="eager"
          fetchPriority="high"
          width={2000}
          height={1292}
          sizes="100vw"
        />
      </motion.div>

      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      <Particles />

      <motion.div
        className="hero-frame"
        aria-hidden="true"
        initial={reduce ? false : { opacity: 0, scale: 0.965 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, delay: 0.15, ease: EASE }}
      >
        <span className="hero-frame-inner" />
        <span className="hero-crest">
          <Lotus />
        </span>
      </motion.div>

      <motion.div
        className="container hero-inner"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.p
          className="eyebrow light"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
        >
          <span className="eyebrow-rule" />
          A place for your people
        </motion.p>

        <h1 id="hero-title">
          <span className="hero-line-mask">
            <motion.span className="hero-line" {...line(0)}>
              Make room
            </motion.span>
          </span>
          <span className="hero-line-mask">
            <motion.span className="hero-line" {...line(1)}>
              for <em>beautiful</em>
            </motion.span>
          </span>
          <span className="hero-line-mask">
            <motion.span className="hero-line" {...line(2)}>
              moments.
            </motion.span>
          </span>
        </h1>

        <motion.p
          className="hero-copy"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
        >
          A welcoming setting for the gatherings that stay with you — right here in Pipliya Kala.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.82, ease: EASE }}
        >
          <ActionLink href="#inquiry" variant="light">
            Plan your celebration
          </ActionLink>
          <a className="hero-call" href={venue.phoneHref}>
            <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
            <span>Call {venue.phone}</span>
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="container hero-caption"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
      >
        <span>01 — A setting made for togetherness</span>
        <span className="hero-caption-location">
          <MapPin size={12} strokeWidth={1.8} aria-hidden="true" />
          {venue.locality}, Rajasthan
        </span>
      </motion.div>

      <a className="hero-scroll" href="#story" aria-label="Scroll to explore the venue">
        <span className="hero-scroll-line" aria-hidden="true" />
        <span>Scroll to explore</span>
      </a>
    </section>
  );
}
