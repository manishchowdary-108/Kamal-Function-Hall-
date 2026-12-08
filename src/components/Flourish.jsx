import { motion, useReducedMotion } from 'framer-motion';
import Lotus from './Lotus.jsx';

export default function Flourish({ className = '', tone = 'gold' }) {
  const reduce = useReducedMotion();
  const draw = reduce
    ? {}
    : {
        initial: { pathLength: 0, opacity: 0 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, amount: 0.6 },
        transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <div className={`flourish flourish-${tone} ${className}`} aria-hidden="true">
      <motion.svg viewBox="0 0 160 24" fill="none" preserveAspectRatio="none">
        <motion.path d="M2 12h56" stroke="currentColor" strokeWidth="1" {...draw} />
        <motion.path d="M102 12h56" stroke="currentColor" strokeWidth="1" {...draw} />
        <motion.circle cx="63" cy="12" r="1.6" fill="currentColor" {...draw} />
        <motion.circle cx="97" cy="12" r="1.6" fill="currentColor" {...draw} />
      </motion.svg>
      <Lotus className="flourish-lotus" />
    </div>
  );
}
