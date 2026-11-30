import { experiences } from '@/lib/data'

export default function Experience() {
  return (
    <section id="experience">
      <div className="sec-label reveal">04 / Experience</div>
      <h2 className="sec-h reveal d1">Where I&apos;ve Worked</h2>

      <div className="timeline">
        {experiences.map((e, i) => (
          <div
            key={i}
            className={`tl-item reveal${e.active ? ' active' : ''}${i > 0 ? ` d${Math.min(i, 4)}` : ''}`}
          >
            <div className="tl-dot" />
            <div className="tl-period">{e.period}</div>
            <div className="tl-role">{e.role}</div>
            <div className="tl-company">{e.company}</div>
            <p className="tl-desc">{e.desc}</p>
            {e.active && (
              <div className="tl-status">
                <span className="dot" />
                Currently here
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
