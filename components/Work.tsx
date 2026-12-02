'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { projects } from '@/lib/data'

function onTilt(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  el.style.transform = `perspective(700px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateZ(10px)`
  el.style.transition = 'transform 0.06s ease'
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

function onUntilt(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget
  el.style.transform = ''
  el.style.transition = 'transform 0.5s ease, background 0.3s, box-shadow 0.3s'
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="work">
      <div className="sec-label reveal">02 / Work</div>
      <h2 className="sec-h reveal d1">Selected Projects</h2>

      <div ref={ref} className="projects-grid">
        {projects.map((p, i) => (
          <motion.div
            key={p.num}
            initial={{ opacity: 0, y: 48, scale: 0.96 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{
              type: 'spring', stiffness: 90, damping: 18,
              delay: i * 0.09,
            }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <a
              href={p.url ?? undefined}
              target={p.url ? '_blank' : undefined}
              rel={p.url ? 'noopener noreferrer' : undefined}
              style={{ textDecoration: 'none', display: 'block', cursor: p.url ? 'pointer' : 'default' }}
            >
              <div
                className="proj-card"
                onMouseMove={onTilt}
                onMouseLeave={onUntilt}
              >
                {p.live ? (
                  <div className="proj-header">
                    <div className="proj-num">{p.num}</div>
                    <span className="live-badge">
                      <span className="live-dot" />
                      Live
                    </span>
                  </div>
                ) : (
                  <div className="proj-num">{p.num}</div>
                )}

                <h3 className="proj-title">{p.title}</h3>
                <p className="proj-desc">{p.desc}</p>

                <div className="proj-tags">
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>

                <span className="proj-arrow">↗</span>
              </div>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
