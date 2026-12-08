import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { galleryPhotos } from '../data/site.js';
import blurs from '../data/photo-blurs.json';
import Photo from './Photo.jsx';
import Reveal from './Reveal.jsx';

const EASE = [0.22, 1, 0.36, 1];

function GalleryCard({ photo, index, onOpen }) {
  const reduce = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), {
    stiffness: 150,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 150,
    damping: 18,
  });

  const handleMove = (event) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      className={`gallery-card gallery-${photo.span}`}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
    >
      <button
        type="button"
        className="gallery-button"
        onClick={() => onOpen(index)}
        aria-label={`Open larger image: ${photo.caption}`}
      >
        <Photo
          src={photo.src}
          blur={blurs[photo.key]}
          alt={photo.alt}
          className="gallery-photo"
          imgStyle={{ objectPosition: photo.focus }}
          sizes="(max-width: 720px) 100vw, (max-width: 1024px) 50vw, 33vw"
          width={photo.width}
          height={photo.height}
        />
        <span className="gallery-veil" aria-hidden="true" />
        <span className="gallery-expand" aria-hidden="true">
          <Expand size={16} strokeWidth={1.6} />
        </span>
        <span className="gallery-caption">
          <span className="gallery-caption-note">{photo.note}</span>
          <span className="gallery-caption-title">{photo.caption}</span>
        </span>
      </button>
    </motion.div>
  );
}

function Lightbox({ index, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const photo = galleryPhotos[index];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    const root = document.getElementById('root');

    document.body.style.overflow = 'hidden';
    if (root) root.inert = true;
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate(1);
      if (event.key === 'ArrowLeft') onNavigate(-1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (root) root.inert = false;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose, onNavigate]);

  return createPortal(
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.figure
        className="lightbox-figure"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.45, ease: EASE }}
        onClick={(event) => event.stopPropagation()}
      >
        <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />
        <figcaption>
          <span>{photo.caption}</span>
          <small>{photo.note}</small>
        </figcaption>
      </motion.figure>

      <button
        type="button"
        className="lightbox-button lightbox-close"
        onClick={onClose}
        aria-label="Close gallery viewer"
        ref={closeRef}
      >
        <X size={20} strokeWidth={1.6} />
      </button>
      <button
        type="button"
        className="lightbox-button lightbox-prev"
        onClick={(event) => {
          event.stopPropagation();
          onNavigate(-1);
        }}
        aria-label="Previous image"
      >
        <ChevronLeft size={22} strokeWidth={1.5} />
      </button>
      <button
        type="button"
        className="lightbox-button lightbox-next"
        onClick={(event) => {
          event.stopPropagation();
          onNavigate(1);
        }}
        aria-label="Next image"
      >
        <ChevronRight size={22} strokeWidth={1.5} />
      </button>
      <span className="lightbox-count" aria-hidden="true">
        0{index + 1} / 0{galleryPhotos.length}
      </span>
    </motion.div>,
    document.body,
  );
}

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const navigate = useCallback((direction) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + direction + galleryPhotos.length) % galleryPhotos.length;
    });
  }, []);

  return (
    <section className="gallery section" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="gallery-heading">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              A glimpse of Rajasthan
            </p>
            <h2 id="gallery-title">
              The palace, the bride, the <em>groom.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="gallery-intro">
            <p>
              Palace-inspired grandeur, the people at the centre of the day, and the details
              that make a Rajasthani wedding.
            </p>
          </Reveal>
        </div>

        <div className="gallery-grid">
          {galleryPhotos.map((photo, index) => (
            <Reveal
              key={photo.key}
              className={`gallery-cell gallery-cell-${index} gallery-cell-${photo.span}`}
              delay={index * 0.07}
              amount={0.15}
            >
              <GalleryCard photo={photo} index={index} onOpen={setActiveIndex} />
            </Reveal>
          ))}
        </div>

        <p className="gallery-note">
          Palace and wedding photography is illustrative of the Rajasthani setting. Contact us
          to discuss the venue and your event requirements.
        </p>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <Lightbox index={activeIndex} onClose={close} onNavigate={navigate} />
        )}
      </AnimatePresence>
    </section>
  );
}
