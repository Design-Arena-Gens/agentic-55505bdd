export function VisionSection() {
  return (
    <section id="vision" className="section">
      <div className="shell">
        <div
          style={{
            display: 'grid',
            gap: 'clamp(2rem, 4vw, 3rem)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))'
          }}
        >
          <div>
            <span className="pill">The Vision</span>
            <h2
              className="headline"
              style={{
                fontSize: 'clamp(2rem, 2vw + 1.6rem, 3rem)',
                marginTop: '1.4rem',
                marginBottom: '1rem',
                lineHeight: 1.2
              }}
            >
              We orchestrate certainty for capital that cannot afford doubt.
            </h2>
            <p className="subline">
              Our mandate is to digitize the private bank without compromising the reverence of the
              institution. Accrue Flow dissolves friction, reveals clarity, and enforces
              discretionary guardrails that honor the legacy of the families we serve.
            </p>
          </div>
          <div className="card">
            <div className="blur-glow" />
            <h3>Timeless Authority</h3>
            <p>
              We communicate trust with the restraint of an institution that has nothing to prove.
              From typography to motion, every artifact conveys order, permanence, and a disciplined
              investment worldview.
            </p>
            <hr className="divider" style={{ marginBlock: '2rem' }} />
            <div style={{ display: 'grid', gap: '1rem' }}>
              {[
                'Institutional-grade vaulting with zero-compromise multi-region redundancy.',
                'A concierge governance layer that makes each action feel considered, not rushed.',
                'Dynamic reporting renders the narrative of wealth in language worthy of its scale.'
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.9rem',
                    color: 'var(--color-ink-soft)',
                    lineHeight: 1.7
                  }}
                >
                  <span
                    style={{
                      width: '0.55rem',
                      height: '0.55rem',
                      borderRadius: '999px',
                      marginTop: '0.55rem',
                      background:
                        'linear-gradient(135deg, rgba(191, 160, 106, 0.8), rgba(191, 160, 106, 0.3))'
                    }}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
