'use client'
import { useRef, useEffect } from 'react'
import Image from 'next/image'
import AnimatedName from './AnimatedName'
import Particles from './Particles'
import TypewriterText from './TypewriterText'

export default function Hero() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!glowRef.current) return
      const x = (e.clientX / window.innerWidth - 0.5) * 72
      const y = (e.clientY / window.innerHeight - 0.5) * 52
      glowRef.current.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
      glowRef.current.style.transition = 'transform 0.35s ease'
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section id="hero">
      <Particles />

      {/* ambient green glow — drifts toward cursor */}
      <div ref={glowRef} className="hero-glow" />

      <div className="hero-inner">

        {/* ── LEFT: text content ── */}
        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="hero-dot" />
            Software Developer
          </div>

          <div className="hero-name-block">
            <div className="hero-hi">HI, I&apos;M</div>
            <div className="hero-name">
              <AnimatedName />
            </div>
          </div>

          <div className="hero-typewriter">
            <span>I BUILD</span>
            <TypewriterText />
          </div>

          <p className="hero-desc">
            Software Engineer with 5+ years building enterprise systems, IoT integrations,
            and scalable web applications — from shop floor to server, with precision and purpose.
          </p>

          <p className="hero-company">
            Currently building software at CTRM Aero Composites.
          </p>
        </div>

        {/* ── RIGHT: photo + buttons ── */}
        <div className="hero-photo">
          <div className="hero-circle">
            <div className="hero-circle-glow" />
            <Image
              src="/profile-image.jpeg"
              alt="Arfan Azman"
              fill
              sizes="(max-width: 768px) 200px, 290px"
              className="hero-profile-img"
              priority
            />
          </div>

          <div className="hero-btns">
            <a href="#work" className="btn-pill-primary">View My Work</a>
            <a href="#contact" className="btn-pill-secondary">Let&apos;s Talk</a>
          </div>
        </div>

      </div>

      <div className="scroll-ind">
        <div className="scroll-line" />
        SCROLL
      </div>
    </section>
  )
}
