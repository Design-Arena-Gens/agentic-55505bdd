'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useCallback } from 'react';

type MotionTileProps = {
  title: string;
  body: string;
  accent: string;
  index: number;
};

function MotionTile({ title, body, accent, index }: MotionTileProps) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const intensity = 12;
  const shadow = useTransform([rotateX, rotateY], (values) => {
    const [x, y] = values as [number, number];
    return `0 ${-x / 4}px ${Math.abs(y) + 24}px rgba(5, 7, 15, 0.65)`;
  });
  const gradient = useTransform([rotateX, rotateY], (values) => {
    const [x, y] = values as [number, number];
    const anchorX = 50 + y;
    const anchorY = 50 - x;
    return `radial-gradient(500px circle at ${anchorX}% ${anchorY}%, rgba(191,160,106,0.25), transparent 70%)`;
  });

  const onPointerMove = useCallback(
    (event: React.PointerEvent) => {
      const bounds = event.currentTarget.getBoundingClientRect();
      const offsetX = event.clientX - bounds.left;
      const offsetY = event.clientY - bounds.top;
      const normalizedX = (offsetX / bounds.width) * 2 - 1;
      const normalizedY = (offsetY / bounds.height) * 2 - 1;
      rotateY.set(normalizedX * intensity);
      rotateX.set(-normalizedY * intensity);
    },
    [rotateX, rotateY]
  );

  const reset = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{
        perspective: 1200,
        transformStyle: 'preserve-3d',
        rotateX,
        rotateY,
        boxShadow: shadow
      }}
    >
      <div
        className="card"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background:
            'linear-gradient(160deg, rgba(8, 12, 20, 0.92), rgba(5, 7, 15, 0.7) 60%, rgba(8, 12, 20, 0.65))'
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            background: gradient,
            opacity: 0.45,
            mixBlendMode: 'screen'
          }}
        />
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            color: 'rgba(191,160,106,0.78)',
            fontSize: '0.82rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase'
          }}
        >
          <span
            style={{
              width: '0.55rem',
              height: '0.55rem',
              borderRadius: '999px',
              background: 'rgba(191,160,106,0.78)'
            }}
          />
          {accent}
        </div>
        <h3 style={{ marginBottom: '1.4rem' }}>{title}</h3>
        <p style={{ color: 'var(--color-ink-soft)' }}>{body}</p>
      </div>
    </motion.article>
  );
}

export function MotionDepthSection() {
  const tiles: MotionTileProps[] = [
    {
      title: 'Responsive Wealth Theatre',
      body: 'A cinematic data layer renders performance, liquidity, and risk posture with volumetric depth. The stage adapts to persona—directors, founders, and CIOs see only what is essential to their mandate.',
      accent: 'Cinematic Analytics',
      index: 0
    },
    {
      title: 'Tactile Execution Surfaces',
      body: 'Micro-interactions mimic the physicality of vault keys. Gestures decluster complex steps into elegant sequences that feel ceremonial, making every transfer and authorization a considered act.',
      accent: 'Ceremonial UX',
      index: 1
    },
    {
      title: 'Living Due Diligence',
      body: 'Interactive dossiers reveal lineage of every asset. High-definition scans, strategic commentary, and video diligence live beside real-time telemetry, ensuring no narrative is divorced from proof.',
      accent: 'Video-First Narrative',
      index: 2
    }
  ];

  return (
    <section id="depth" className="section">
      <div className="shell">
        <div style={{ maxWidth: '720px', marginBottom: '3.5rem' }}>
          <span className="pill">Motion & Depth</span>
          <h2
            className="headline"
            style={{
              fontSize: 'clamp(2rem, 1.4vw + 2.1rem, 3rem)',
              marginTop: '1.5rem',
              marginBottom: '1rem'
            }}
          >
            Depth that feels alive, never excessive.
          </h2>
          <p className="subline">
            We choreograph motion with the restraint of a conservator. Depth is expressed through
            parallax, atmospheric lighting, and ceremony—always anchoring the user in objective
            truth.
          </p>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {tiles.map((tile) => (
            <MotionTile key={tile.title} {...tile} />
          ))}
        </div>
      </div>
    </section>
  );
}
