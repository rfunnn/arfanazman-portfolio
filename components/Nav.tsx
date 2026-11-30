'use client'
import { useState, useEffect } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const links = [
    { label: 'Work',       href: '#work' },
    { label: 'About',      href: '#about' },
    { label: 'Experience', href: '#experience' },
  ]

  return (
    <>
      {/* floating pill nav */}
      <nav style={{
        position: 'fixed', top: '1rem', left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 2.5rem)', maxWidth: 1100,
        zIndex: 100,
        padding: '.8rem 1.6rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(30,30,30,.62)' : 'rgba(22,22,22,.44)',
        backdropFilter: 'blur(18px)',
        border: '1px solid rgba(255,255,255,.18)',
        borderRadius: 60,
        transition: 'background .3s',
      }}>

        {/* logo */}
        <a href="#hero" style={{
          fontFamily: 'var(--font-syne), sans-serif',
          fontSize: '1rem', fontWeight: 800, letterSpacing: '.18em',
          textTransform: 'uppercase', color: 'var(--text)', textDecoration: 'none', cursor: 'none',
        }}>
          Arfan<span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        {/* desktop links */}
        <ul className="nav-pill-links">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} className="nav-link">{l.label}</a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="#contact" className="btn-nav-pill">Let&apos;s Talk</a>

        {/* hamburger – mobile only */}
        <button
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
          style={{
            display: 'none',
            background: 'none', border: 'none', cursor: 'none',
            flexDirection: 'column', gap: 5, padding: 4,
          }}
          className="nav-hamburger"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', width: 22, height: 1, background: 'var(--text)',
              transition: 'transform .3s, opacity .3s',
              transform: open ? (i === 0 ? 'translateY(6px) rotate(45deg)' : i === 2 ? 'translateY(-6px) rotate(-45deg)' : 'none') : 'none',
              opacity: open && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </nav>

      {/* mobile overlay */}
      {open && (
        <div style={{
          position: 'fixed', inset: 0, background: 'var(--bg)', zIndex: 99,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '2.5rem',
        }}>
          {[...links, { label: "Let's Talk", href: '#contact' }].map(l => (
            <a key={l.label} href={l.href}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: 'var(--font-syne), sans-serif',
                fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-.02em',
                color: 'var(--text)', textDecoration: 'none', transition: 'color .2s', cursor: 'pointer',
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--accent)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text)')}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  )
}
