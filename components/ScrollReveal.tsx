'use client'
import { useEffect } from 'react'

export default function ScrollReveal() {
  useEffect(() => {
    // IntersectionObserver for .reveal elements
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') }),
      { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
    )
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))

    // Hero entrance animation
    const els = document.querySelector('.hero-content')
      ?.querySelectorAll('.hero-eyebrow, h1, p, .hero-badge, .hero-actions')
    els?.forEach((el, i) => {
      const e = el as HTMLElement
      e.style.cssText = `opacity:0;transform:translateY(22px);transition:opacity .8s cubic-bezier(.16,1,.3,1) ${i * .12}s,transform .8s cubic-bezier(.16,1,.3,1) ${i * .12}s`
      requestAnimationFrame(() => requestAnimationFrame(() => {
        e.style.opacity = '1'; e.style.transform = 'none'
      }))
    })

    const photo = document.querySelector('.hero-photo') as HTMLElement | null
    if (photo) {
      photo.style.cssText = 'opacity:0;transform:translateX(20px);transition:opacity 1s cubic-bezier(.16,1,.3,1) .36s,transform 1s cubic-bezier(.16,1,.3,1) .36s'
      requestAnimationFrame(() => requestAnimationFrame(() => {
        photo.style.opacity = '1'; photo.style.transform = 'none'
      }))
    }

    return () => obs.disconnect()
  }, [])

  return null
}
