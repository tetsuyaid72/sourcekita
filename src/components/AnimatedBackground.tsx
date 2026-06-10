import React, { useEffect, useMemo, useRef, useState } from 'react';

const PARTICLE_COUNT = 18;

export const AnimatedBackground: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const particles = useMemo(() => {
    return Array.from({ length: PARTICLE_COUNT }, (_, index) => ({
      id: index,
      left: 6 + ((index * 19) % 88),
      top: 8 + ((index * 29) % 82),
      size: 3 + (index % 4),
      delay: -(index * 0.7),
      duration: 9 + (index % 6),
      opacity: 0.18 + (index % 4) * 0.04,
    }));
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(motionQuery.matches);
    updateMotion();
    motionQuery.addEventListener('change', updateMotion);
    return () => motionQuery.removeEventListener('change', updateMotion);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let frame = 0;
    const handlePointerMove = (event: PointerEvent) => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 2;
        const y = (event.clientY / window.innerHeight - 0.5) * 2;
        rootRef.current?.style.setProperty('--bg-parallax-x', `${x * 18}px`);
        rootRef.current?.style.setProperty('--bg-parallax-y', `${y * 18}px`);
        rootRef.current?.style.setProperty('--bg-glow-x', `${event.clientX}px`);
        rootRef.current?.style.setProperty('--bg-glow-y', `${event.clientY}px`);
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="animated-bg-layer" aria-hidden="true">
      <div className="animated-bg-glow" />
      <div className="animated-bg-orb animated-bg-orb-one" />
      <div className="animated-bg-orb animated-bg-orb-two" />
      <div className="animated-bg-code-rain">
        <span>{'<div />'}</span>
        <span>{'{ ready: true }'}</span>
        <span>{'npm run dev'}</span>
      </div>
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="animated-bg-particle"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        />
      ))}
    </div>
  );
};
