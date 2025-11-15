export function StrategicSection() {
  const pillars = [
    {
      title: 'Clarity as a Weapon',
      subtitle: 'We eliminate cognitive overload.',
      body: 'Interfaces are meticulously edited so that every interaction accelerates conviction. Unnecessary ornamentation is removed, leaving only deliberate hierarchy and unambiguous next steps.',
      stats: ['0.7s avg. time to insight', 'All actions logged & notarized', 'Guided flows by mandate']
    },
    {
      title: 'Discreet Authority',
      subtitle: 'Trust is felt before it is proven.',
      body: 'Our aesthetic is one of considered restraint. We deploy motion sparingly to direct attention, and we speak in the calm cadence of expertise that has compounded across decades.',
      stats: ['Controlled animations < 300ms', 'Curated tone library', 'Institutional typography system']
    },
    {
      title: 'Objective Truth',
      subtitle: 'Data has lineage, provenance, and texture.',
      body: 'Visualizations respond in real-time to portfolio posture, yet every bar, ledger, and watermark leads back to a verified source. Confidence is engineered through evidentiary depth.',
      stats: ['6 independent data custodians', 'AI-attested anomaly detection', 'Immutable audit layers']
    }
  ];

  return (
    <section id="architecture" className="section" style={{ paddingTop: '0' }}>
      <div className="shell">
        <div style={{ textAlign: 'center', marginBottom: '3.2rem' }}>
          <span className="pill">Strategic Contrast</span>
          <h2
            className="headline"
            style={{
              fontSize: 'clamp(2.2rem, 1.6vw + 2rem, 3.2rem)',
              marginTop: '1.5rem',
              marginBottom: '1rem'
            }}
          >
            Frictionless, discreet, and unmistakably institutional.
          </h2>
          <p
            className="subline"
            style={{ margin: '0 auto', maxWidth: '760px' }}
          >
            Accrue Flow stands apart by translating the discipline of private banking into a digital
            experience that feels inevitable. We orchestrate contrast: calm yet kinetic, minimal yet
            richly dimensional.
          </p>
        </div>

        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {pillars.map((pillar) => (
            <div key={pillar.title} className="card">
              <div className="blur-glow" />
              <div
                style={{
                  fontSize: '0.78rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'rgba(191,160,106,0.78)',
                  marginBottom: '1.2rem'
                }}
              >
                {pillar.subtitle}
              </div>
              <h3 style={{ marginBottom: '1.3rem' }}>{pillar.title}</h3>
              <p>{pillar.body}</p>
              <hr className="divider" style={{ marginBlock: '2.2rem 1.6rem' }} />
              <div
                style={{
                  display: 'grid',
                  gap: '0.7rem',
                  color: 'var(--color-ink-muted)',
                  fontSize: '0.86rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}
              >
                {pillar.stats.map((stat) => (
                  <span key={stat}>{stat}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
