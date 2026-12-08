import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, Menu, Phone, X } from 'lucide-react';
import { navLinks, venue } from '../data/site.js';
import { useActiveSection } from '../hooks/useActiveSection.js';

const SECTION_IDS = ['home', 'story', 'welcome', 'celebrations', 'couple', 'gallery', 'inquiry'];
const EASE = [0.22, 1, 0.36, 1];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const active = useActiveSection(SECTION_IDS);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (value) => {
    setScrolled(value > 20);
  });

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const query = window.matchMedia('(min-width: 921px)');
    const onBreakpoint = (event) => {
      if (event.matches) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    query.addEventListener('change', onBreakpoint);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      query.removeEventListener('change', onBreakpoint);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="Kamal Function Hall home" onClick={() => setOpen(false)}>
          <span className="brand-mark">
            <img src="/brand/mark.webp" alt="" width="900" height="652" decoding="async" />
          </span>
          <span className="brand-name">
            Kamal
            <small>Function Hall</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${active === id ? 'is-active' : ''}`}
                aria-current={active === id ? 'true' : undefined}
              >
                {link.label}
              </a>
            );
          })}
          <a className="nav-cta" href="#inquiry">
            Plan your celebration
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? 'close' : 'open'}
              initial={reduce ? false : { rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={reduce ? undefined : { rotate: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <nav className="mobile-menu-nav" aria-label="Mobile navigation">
              {[...navLinks, { href: '#inquiry', label: 'Plan your celebration' }].map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={reduce ? false : { opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * index + 0.08, duration: 0.4, ease: EASE }}
                >
                  <span className="mobile-menu-index">0{index + 1}</span>
                  <span>{link.label}</span>
                  <ArrowUpRight size={20} strokeWidth={1.4} aria-hidden="true" />
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu-contact">
              <a href={venue.phoneHref}>
                <Phone size={15} aria-hidden="true" /> {venue.phone}
              </a>
              <a href={`mailto:${venue.email}`}>
                <Mail size={15} aria-hidden="true" /> {venue.email}
              </a>
              <span>{venue.locality} · {venue.region}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
