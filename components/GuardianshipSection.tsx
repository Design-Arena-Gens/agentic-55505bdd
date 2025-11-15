export function GuardianshipSection() {
  const safeguards = [
    {
      title: 'Zero-Trust Perimeter',
      description:
        'Device posture, behavioral biometrics, and encrypted keys are validated before any surface is exposed. Every signature earns a notarized receipt stored across sovereign jurisdictions.'
    },
    {
      title: 'Institutional Compliance Fabric',
      description:
        'Realtime policy engines reconcile global directives across FATF, MiFID II, and bespoke family office mandates. Exceptions trigger cinematic briefings that include legal, fiduciary, and reputational vectors.'
    },
    {
      title: 'Resilience Command Center',
      description:
        'Our operations layer simulates crisis-grade scenarios weekly. From sovereign debt shocks to supply chain attrition, we pre-visualize the stabilization protocol long before it is required.'
    }
  ];

  const proofPoints = [
    {
      label: 'Encryption & Privacy',
      items: ['Post-quantum safe key exchanges', 'Private compute enclaves', 'Differential privacy reporting']
    },
    {
      label: 'Operational Governance',
      items: ['Dual-auth execution rituals', 'Biometric vault admission', 'Immutable lineage for every asset']
    },
    {
      label: 'Continuity Assurance',
      items: ['Active-active multi-region core', 'Hourly disaster recovery drills', 'Contractual RPO < 60s']
    }
  ];

  return (
    <section id="guardianship" className="section" style={{ paddingBottom: 'clamp(80px, 14vw, 180px)' }}>
      <div className="shell">
        <div
          className="card"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(2.2rem, 5vw, 3rem)',
            alignItems: 'start'
          }}
        >
          <div>
            <div className="blur-glow" />
            <span className="pill" style={{ marginBottom: '1.6rem' }}>
              Guardianship
            </span>
            <h2
              className="headline"
              style={{
                fontSize: 'clamp(2rem, 1.5vw + 2rem, 3.1rem)',
                marginBottom: '1.4rem'
              }}
            >
              Security you feel before the first credential is issued.
            </h2>
            <p className="subline">
              Accrue Flow treats guardianship as a living covenant. Trust is choreographed through
              rituals, attestations, and constant verification that never burdens the client. We
              assume breach, design for sovereignty, and dramatize the proof of protection.
            </p>
            <hr className="divider" style={{ marginBlock: '2.4rem 1.8rem' }} />
            <div style={{ display: 'grid', gap: '1.4rem' }}>
              {safeguards.map((item) => (
                <div key={item.title}>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.1rem',
                      marginBottom: '0.5rem'
                    }}
                  >
                    {item.title}
                  </div>
                  <p style={{ color: 'var(--color-ink-muted)', lineHeight: 1.75 }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              display: 'grid',
              gap: '1.6rem',
              background: 'linear-gradient(180deg, rgba(8,12,20,0.75), rgba(8,12,20,0.55))',
              borderRadius: 'calc(var(--radius-lg) - 12px)',
              padding: '2.4rem',
              border: '1px solid rgba(191,160,106,0.12)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: '-20% -10% auto',
                height: '50%',
                background:
                  'radial-gradient(200px circle at 50% 20%, rgba(138,167,255,0.28), transparent)',
                filter: 'blur(18px)'
              }}
            />
            {proofPoints.map((column) => (
              <div key={column.label} style={{ position: 'relative' }}>
                <div
                  style={{
                    fontSize: '0.78rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'rgba(191,160,106,0.78)',
                    marginBottom: '0.9rem'
                  }}
                >
                  {column.label}
                </div>
                <div style={{ display: 'grid', gap: '0.8rem', color: 'var(--color-ink-soft)' }}>
                  {column.items.map((item) => (
                    <div key={item} style={{ display: 'flex', gap: '0.75rem' }}>
                      <span
                        style={{
                          width: '0.45rem',
                          height: '0.45rem',
                          borderRadius: '999px',
                          background: 'rgba(191,160,106,0.65)',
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
        </div>
      </div>
    </section>
  );
}
