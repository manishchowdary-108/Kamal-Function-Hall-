import { motion, useReducedMotion } from 'framer-motion';
import Flourish from './Flourish.jsx';
import Lotus from './Lotus.jsx';
import Reveal from './Reveal.jsx';

export default function QuoteBand() {
  const reduce = useReducedMotion();

  return (
    <section className="quote-band" aria-label="A note from Kamal Function Hall">
      <motion.span
        className="quote-orbit"
        aria-hidden="true"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
      />
      <Lotus className="quote-lotus quote-lotus-left" />
      <Lotus className="quote-lotus quote-lotus-right" />

      <Reveal className="quote-inner" amount={0.4}>
        <Flourish className="quote-flourish" tone="light" />
        <span className="quote-devanagari devanagari" aria-hidden="true">
          पधारो सा
        </span>
        <p>
          “Padharo Sa. In Rajasthan,{' '}
          <br />
          a guest is never a <em>stranger.</em>”
        </p>
        <span className="quote-byline">A Rajasthani welcome · Kamal Function Hall</span>
      </Reveal>
    </section>
  );
}
