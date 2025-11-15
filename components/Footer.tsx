export function Footer() {
  return (
    <footer
      style={{
        padding: '3rem 0 4rem',
        background: 'rgba(4, 6, 12, 0.9)',
        borderTop: '1px solid rgba(191,160,106,0.12)'
      }}
    >
      <div className="shell" style={{ display: 'grid', gap: '1.4rem' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.4rem',
            fontFamily: 'var(--font-serif)',
            letterSpacing: '0.14em',
            textTransform: 'uppercase'
          }}
        >
          <span>Accrue Flow</span>
          <span style={{ fontSize: '0.7rem', color: 'var(--color-ink-muted)' }}>
            Digital Private Bank
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1.8rem',
            color: 'var(--color-ink-muted)',
            fontSize: '0.85rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase'
          }}
        >
          <a href="#vision">Vision</a>
          <a href="#architecture">Architecture</a>
          <a href="#guardianship">Guardianship</a>
          <a href="#order">Onboarding</a>
        </div>
        <div style={{ color: 'var(--color-ink-muted)', fontSize: '0.8rem' }}>
          © {new Date().getFullYear()} Accrue Flow. Transitioning private banking into precise,
          digital stewardship.
        </div>
      </div>
    </footer>
  );
}
