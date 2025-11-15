'use client';

import dynamic from 'next/dynamic';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

const Globe = dynamic(
  () =>
    import('./WorldCanvas').then(({ WorldCanvas }) => WorldCanvas, () => {
      throw new Error('Failed to load 3D canvas');
    }),
  {
    ssr: false,
    loading: () => <div className="world-canvas" aria-hidden="true" />
  }
);

export function HeroSection() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const dx = useSpring(x, { stiffness: 80, damping: 20 });
  const dy = useSpring(y, { stiffness: 80, damping: 20 });
  const rotateX = useTransform(dy, [-300, 300], [6, -6]);
  const rotateY = useTransform(dx, [-300, 300], [-8, 8]);

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      x.set(event.clientX - window.innerWidth / 2);
      y.set(event.clientY - window.innerHeight / 2);
    };
    window.addEventListener('pointermove', handler, { passive: true });
    return () => window.removeEventListener('pointermove', handler);
  }, [x, y]);

  return (
    <section className="section" style={{ paddingTop: 'clamp(120px, 16vw, 180px)' }}>
      <div className="shell">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(3rem, 6vw, 6rem)',
            alignItems: 'center'
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem' }}
          >
            <span className="pill">Digital Private Banking</span>
            <h1
              className="headline"
              style={{
                fontSize: 'clamp(2.8rem, 3vw + 1.8rem, 4.5rem)',
                margin: 0,
                lineHeight: 1.12
              }}
            >
              Timeless trust for modern wealth leaders.
            </h1>
            <p className="subline">
              Accrue Flow is the operating system for multi-generational wealth. Precision-crafted
              to reassure sophisticated capital that discretion, security, and clarity have been
              engineered into every interaction.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a className="button-primary" href="#order">
                Order Private Onboarding
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12h14m0 0-5-5m5 5-5 5"
                    stroke="#05070f"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a className="button-outline" href="#vision">
                Explore the Thesis
              </a>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: '1.2rem',
                marginTop: '0.8rem'
              }}
            >
              {[
                { label: 'Assets Reconciled Nightly', value: 'USD 174B+' },
                { label: 'Immutability Verification', value: 'Every 18 seconds' },
                { label: 'Client Retention', value: '99.4%' }
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    borderLeft: '1px solid rgba(191,160,106,0.25)',
                    paddingLeft: '1.1rem'
                  }}
                >
                  <div
                    style={{
                      color: 'var(--color-ink-muted)',
                      fontSize: '0.75rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      marginBottom: '0.45rem'
                    }}
                  >
                    {item.label}
                  </div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>{item.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <motion.div
              style={{
                perspective: 1200,
                transformStyle: 'preserve-3d',
                rotateX,
                rotateY,
                width: 'min(440px, 90vw)'
              }}
            >
              <div
                style={{
                  position: 'relative',
                  padding: '1.4rem',
                  borderRadius: 'var(--radius-lg)',
                  background: 'rgba(6, 10, 20, 0.72)',
                  border: '1px solid rgba(191, 160, 106, 0.12)',
                  boxShadow: '0 45px 90px rgba(5,7,15,0.65)'
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: '-30% -10% 10%',
                    background:
                      'radial-gradient(60% 60% at 50% 10%, rgba(191,160,106,0.32), transparent)',
                    filter: 'blur(50px)',
                    opacity: 0.5,
                    zIndex: -1
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: '5%',
                    borderRadius: 'inherit',
                    border: '1px solid rgba(191, 160, 106, 0.12)'
                  }}
                />
                <div
                  style={{
                    aspectRatio: '16 / 10',
                    borderRadius: 'calc(var(--radius-lg) - 12px)',
                    overflow: 'hidden',
                    position: 'relative',
                    marginBottom: '1.4rem'
                  }}
                >
                  <video
                    aria-hidden="true"
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.95 }}
                  >
                    <source
                      src="https://cdn.coverr.co/videos/coverr-financial-data-analytics-5465/1080p.mp4"
                      type="video/mp4"
                    />
                  </video>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(8, 10, 18, 0.15) 0%, rgba(8, 10, 18, 0.75) 100%)'
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: '1.2rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.82rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.18em',
                        color: 'rgba(245,245,250,0.68)',
                        marginBottom: '0.6rem'
                      }}
                    >
                      Market Integrity Feed
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.4rem',
                        lineHeight: 1.4
                      }}
                    >
                      Verifiable signals across public, private, and alternative markets in under
                      three seconds.
                    </div>
                  </div>
                </div>
                <Globe />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
