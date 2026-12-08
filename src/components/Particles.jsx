import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function Particles({ className = '' }) {
  const canvasRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduce) return undefined;

    const context = canvas.getContext('2d');
    if (!context) return undefined;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let particles = [];
    let frameId = 0;
    let inView = true;

    const createParticle = (seeded = false) => ({
      x: Math.random() * width,
      y: seeded ? Math.random() * height : height + Math.random() * 40,
      radius: Math.random() * 1.6 + 0.5,
      rise: Math.random() * 0.22 + 0.06,
      drift: (Math.random() - 0.5) * 0.16,
      phase: Math.random() * Math.PI * 2,
      twinkle: Math.random() * 0.015 + 0.004,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(46, Math.max(14, width / 36)));
      particles = Array.from({ length: count }, () => createParticle(true));
    };

    const render = () => {
      context.clearRect(0, 0, width, height);
      for (const particle of particles) {
        particle.y -= particle.rise;
        particle.x += particle.drift + Math.sin(particle.phase) * 0.05;
        particle.phase += particle.twinkle;

        if (particle.y < -10 || particle.x < -10 || particle.x > width + 10) {
          Object.assign(particle, createParticle());
        }

        const alpha = 0.16 + Math.abs(Math.sin(particle.phase)) * 0.5;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(240, 199, 123, ${alpha})`;
        context.fill();
      }
      frameId = requestAnimationFrame(render);
    };

    const start = () => {
      if (!frameId) frameId = requestAnimationFrame(render);
    };
    const stop = () => {
      cancelAnimationFrame(frameId);
      frameId = 0;
    };

    resize();

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !document.hidden) start();
      else stop();
    });
    observer.observe(canvas);

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else if (inView) start();
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('resize', resize);

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', resize);
    };
  }, [reduce]);

  return <canvas ref={canvasRef} className={`hero-particles ${className}`} aria-hidden="true" />;
}
