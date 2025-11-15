'use client';

import { motion } from 'framer-motion';

export function OrderSection() {
  return (
    <section
      id="order"
      className="section"
      style={{ paddingBottom: 'clamp(100px, 14vw, 220px)' }}
    >
      <div className="shell">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="card"
          style={{
            padding: 'clamp(2.4rem, 5vw, 3.6rem)',
            position: 'relative',
            overflow: 'hidden',
            background:
              'linear-gradient(135deg, rgba(8, 12, 20, 0.92), rgba(6, 10, 18, 0.78) 45%, rgba(8, 12, 22, 0.65))'
          }}
        >
          <motion.div
            animate={{ opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 8, repeat: Infinity }}
            style={{
              position: 'absolute',
              inset: '-20% -40%',
              background:
                'radial-gradient(60% 60% at 50% 20%, rgba(191,160,106,0.25), transparent 70%)',
              filter: 'blur(60px)'
            }}
          />
          <div style={{ display: 'grid', gap: '2.2rem' }}>
            <div style={{ maxWidth: '720px' }}>
              <span className="pill">Order Onboarding</span>
              <h2
                className="headline"
                style={{
                  fontSize: 'clamp(2.3rem, 2vw + 2rem, 3.3rem)',
                  margin: '1.6rem 0 1rem',
                  lineHeight: 1.18
                }}
              >
                Secure your private onboarding dossier.
              </h2>
              <p className="subline">
                Commission an onboarding experience that mirrors the discretion of a private bank.
                Our concierge team will orchestrate access rituals, bespoke reporting surfaces, and
                continuity controls calibrated to your governance charter.
              </p>
            </div>
            <div
              style={{
                display: 'grid',
                gap: '1.4rem',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))'
              }}
            >
              {[
                {
                  label: 'What you receive',
                  items: [
                    'Custom brand-aligned environment',
                    'Institutional compliance mapping',
                    'Motion & depth design system kit'
                  ]
                },
                {
                  label: 'Engagement protocol',
                  items: [
                    'Encrypted intake (under NDA)',
                    'Four-week iterative ceremonies',
                    'Executive sign-off dramaturgy'
                  ]
                },
                {
                  label: 'Investment',
                  items: [
                    'USD 15,000 onboarding retainer',
                    'Deployment within 30 business days',
                    'Option to extend into stewardship'
                  ]
                }
              ].map((column) => (
                <div key={column.label} style={{ display: 'grid', gap: '0.7rem' }}>
                  <div
                    style={{
                      fontSize: '0.78rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'rgba(191,160,106,0.78)'
                    }}
                  >
                    {column.label}
                  </div>
                  <div style={{ display: 'grid', gap: '0.65rem', color: 'var(--color-ink-soft)' }}>
                    {column.items.map((item) => (
                      <div key={item} style={{ display: 'flex', gap: '0.75rem' }}>
                        <span
                          style={{
                            width: '0.45rem',
                            height: '0.45rem',
                            borderRadius: '999px',
                            background: 'rgba(191,160,106,0.6)',
                            marginTop: '0.45rem'
                          }}
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                alignItems: 'flex-start'
              }}
            >
              <a
                href="mailto:concierge@accrueflow.com?subject=Accrue%20Flow%20Private%20Onboarding"
                className="button-primary"
                style={{ fontSize: '1rem', paddingInline: '2.6rem' }}
              >
                Order private onboarding
              </a>
              <div style={{ color: 'var(--color-ink-muted)', fontSize: '0.85rem' }}>
                Direct concierge line: +1 (646) 809-9930 — encrypted channels by request.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
