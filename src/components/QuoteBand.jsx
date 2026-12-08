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
        <p>
          “The best celebrations feel{' '}
          <br />
          like <em>they belong to you.</em>”
        </p>
        <span className="quote-byline">Kamal Function Hall · Pipliya Kala</span>
      </Reveal>
    </section>
  );
}
