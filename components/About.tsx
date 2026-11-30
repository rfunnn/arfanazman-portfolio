import { skills } from '@/lib/data'

export default function About() {
  return (
    <section id="about">
      <div className="sec-label reveal">03 / About</div>

      <div className="about-grid">
        <div>
          <h2 className="about-h reveal">
            I build things<br />that <em>matter.</em>
          </h2>
          <p className="about-p reveal d1">
            Software Engineer with over 5 years of experience across full-stack development,
            IoT integration, edge computing, and enterprise system delivery. I take ownership
            of the full lifecycle — from requirement gathering to production deployment.
          </p>
          <p className="about-p reveal d2">
            From real-time production monitoring on an aerospace shop floor to traffic management
            systems deployed across six live sites — I focus on reliability, performance, and
            measurable impact.
          </p>
          <blockquote className="about-quote reveal d3">
            &ldquo;Good software is invisible when it works, and obvious when it doesn&apos;t. I aim for invisible.&rdquo;
          </blockquote>
        </div>

        <div className="skills">
          {skills.map((s, i) => (
            <div key={s.idx} className={`skill reveal${i > 0 ? ` d${Math.min(i, 4)}` : ''}`}>
              <div className="skill-head">
                <span className="skill-name">{s.name}</span>
                <span className="skill-idx">{s.idx}</span>
              </div>
              <div className="stags">
                {s.tags.map(t => <span key={t} className="stag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
