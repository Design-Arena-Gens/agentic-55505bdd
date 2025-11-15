'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={clsx('nav-shell', { 'nav-shell--scrolled': scrolled })}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 20,
        padding: '1.4rem min(3.5vw, 2.1rem)',
        transition: 'background var(--transition-slow), border var(--transition-slow)'
      }}
    >
      <div
        className="shell"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem'
        }}
      >
        <a
          href="#"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.15rem',
            fontFamily: 'var(--font-serif)',
            fontSize: '1.1rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase'
          }}
        >
          <span>Accrue Flow</span>
          <span
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'var(--color-ink-muted)'
            }}
          >
            Digital Private Bank
          </span>
        </a>

        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.6rem',
            fontSize: '0.92rem'
          }}
        >
          {[
            { href: '#vision', label: 'Vision' },
            { href: '#architecture', label: 'Architecture' },
            { href: '#guardianship', label: 'Guardianship' },
            { href: '#order', label: 'Onboarding' }
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{
                color: 'var(--color-ink-soft)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase'
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#order"
            className="button-outline"
            style={{
              paddingBlock: '0.65rem',
              paddingInline: '1.4rem',
              fontSize: '0.84rem'
            }}
          >
            Order
          </a>
        </nav>
      </div>
    </header>
  );
}
