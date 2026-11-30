'use client'
import { useState, useEffect } from 'react'
import type { Project, Experience } from '@/lib/data'

type ProjectForm = Omit<Project, 'tags'> & { tags: string }
type ExpForm    = Experience

const BLANK_PROJECT: ProjectForm = { num: '', title: '', desc: '', tags: '', live: false, url: '' }
const BLANK_EXP: ExpForm        = { period: '', role: '', company: '', desc: '', active: false, isEdu: false }

export default function ConfigPage() {
  const [tab, setTab]           = useState<'projects' | 'experience'>('projects')
  const [projects, setProjects] = useState<ProjectForm[]>([])
  const [exps, setExps]         = useState<ExpForm[]>([])
  const [editPIdx, setEditPIdx] = useState<number | null>(null)
  const [editEIdx, setEditEIdx] = useState<number | null>(null)
  const [form, setForm]         = useState<ProjectForm>(BLANK_PROJECT)
  const [expForm, setExpForm]   = useState<ExpForm>(BLANK_EXP)
  const [status, setStatus]     = useState('')
  const [saving, setSaving]     = useState(false)

  useEffect(() => {
    fetch('/api/config')
      .then(r => r.json())
      .then(d => {
        setProjects((d.projects ?? []).map((p: Project) => ({ ...p, tags: p.tags.join(', '), url: p.url ?? '' })))
        setExps((d.experiences ?? []).map((e: Experience) => ({ ...e, isEdu: e.isEdu ?? false })))
      })
  }, [])

  /* ── project helpers ── */
  const startAddProject = () => { setEditPIdx(null); setForm({ ...BLANK_PROJECT, num: String(projects.length + 1).padStart(2, '0') }) }
  const startEditProject = (i: number) => { setEditPIdx(i); setForm(projects[i]) }
  const cancelProject = () => setEditPIdx(-2)   // -2 = form closed
  const deleteProject = (i: number) => {
    const updated = projects.filter((_, j) => j !== i).map((p, j) => ({ ...p, num: String(j + 1).padStart(2, '0') }))
    setProjects(updated); setEditPIdx(-2)
  }
  const saveProject = () => {
    if (!form.title.trim()) return
    if (editPIdx === null) {
      setProjects(prev => [...prev, form])
    } else {
      setProjects(prev => prev.map((p, i) => i === editPIdx ? form : p))
    }
    setEditPIdx(-2)
  }

  /* ── experience helpers ── */
  const startAddExp = () => { setEditEIdx(null); setExpForm({ ...BLANK_EXP }) }
  const startEditExp = (i: number) => { setEditEIdx(i); setExpForm(exps[i]) }
  const cancelExp = () => setEditEIdx(-2)
  const deleteExp = (i: number) => { setExps(e => e.filter((_, j) => j !== i)); setEditEIdx(-2) }
  const saveExp = () => {
    if (!expForm.role.trim()) return
    if (editEIdx === null) {
      setExps(prev => [...prev, expForm])
    } else {
      setExps(prev => prev.map((e, i) => i === editEIdx ? expForm : e))
    }
    setEditEIdx(-2)
  }

  /* ── global save ── */
  const saveAll = async () => {
    setSaving(true); setStatus('')
    try {
      const payload = {
        projects: projects.map(p => ({
          num: p.num, title: p.title, desc: p.desc,
          tags: p.tags.split(',').map(t => t.trim()).filter(Boolean),
          live: p.live,
          ...(p.url ? { url: p.url } : {}),
        })),
        experiences: exps.map(e => ({
          period: e.period, role: e.role, company: e.company,
          desc: e.desc, active: e.active,
          ...(e.isEdu ? { isEdu: true } : {}),
        })),
        skills: await fetch('/api/config').then(r => r.json()).then(d => d.skills),
      }
      const res = await fetch('/api/config', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      setStatus(res.ok ? '✓ Saved — refresh the main page to see your changes.' : '✗ Error saving. Are you in dev mode?')
    } catch {
      setStatus('✗ Request failed.')
    }
    setSaving(false)
  }

  const isProjectFormOpen = editPIdx === null || (editPIdx !== null && editPIdx !== -2)
  const isExpFormOpen     = editEIdx === null || (editEIdx !== null && editEIdx !== -2)

  return (
    <div style={{ minHeight: '100vh', background: '#0d0d0d', color: '#f0f0f0', fontFamily: 'monospace', padding: '2rem', cursor: 'auto' }}>
      <div style={{ maxWidth: 820, margin: '0 auto' }}>

        {/* header */}
        <div style={{ marginBottom: '2rem', borderBottom: '1px solid #252525', paddingBottom: '1.5rem' }}>
          <div style={{ fontSize: '.7rem', letterSpacing: '.2em', color: '#5a5a5a', marginBottom: '.4rem' }}>PORTFOLIO CONFIG</div>
          <h1 style={{ fontFamily: 'sans-serif', fontSize: '1.6rem', fontWeight: 800, margin: 0 }}>Content Manager</h1>
          <p style={{ color: '#5a5a5a', fontSize: '.75rem', marginTop: '.4rem' }}>
            Dev-only — changes write directly to <code style={{ color: '#c8ff41' }}>lib/portfolio-data.json</code>
          </p>
        </div>

        {/* tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: '1.8rem' }}>
          {(['projects', 'experience'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: '.5rem 1.2rem', border: 'none', cursor: 'pointer', fontSize: '.72rem',
              fontFamily: 'monospace', letterSpacing: '.1em', textTransform: 'uppercase',
              background: tab === t ? '#c8ff41' : '#1a1a1a', color: tab === t ? '#0d0d0d' : '#a0a0a0',
              transition: 'background .2s, color .2s',
            }}>{t}</button>
          ))}
        </div>

        {/* ── PROJECTS TAB ── */}
        {tab === 'projects' && (
          <div>
            {/* list */}
            {projects.map((p, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1rem 0', borderBottom: '1px solid #1a1a1a' }}>
                <span style={{ color: '#c8ff41', fontSize: '.65rem', minWidth: 24 }}>{p.num}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'sans-serif', fontWeight: 700, marginBottom: '.2rem' }}>{p.title}</div>
                  <div style={{ fontSize: '.72rem', color: '#5a5a5a', marginBottom: '.3rem' }}>{p.tags}</div>
                  {p.live && <span style={{ fontSize: '.6rem', color: '#4ade80', border: '1px solid rgba(74,222,128,.3)', padding: '.1rem .4rem' }}>LIVE</span>}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <Btn onClick={() => startEditProject(i)}>Edit</Btn>
                  <Btn danger onClick={() => deleteProject(i)}>Delete</Btn>
                </div>
              </div>
            ))}

            {/* add button */}
            {!isProjectFormOpen && (
              <button onClick={startAddProject} style={addBtnStyle}>+ Add Project</button>
            )}

            {/* project form */}
            {isProjectFormOpen && (
              <div style={formBoxStyle}>
                <div style={formTitle}>{editPIdx === null ? 'Add Project' : 'Edit Project'}</div>
                <Field label="Number" value={form.num} onChange={v => setForm(f => ({ ...f, num: v }))} placeholder="01" />
                <Field label="Title" value={form.title} onChange={v => setForm(f => ({ ...f, title: v }))} placeholder="Project name" />
                <Field label="Description" value={form.desc} onChange={v => setForm(f => ({ ...f, desc: v }))} textarea placeholder="Short description..." />
                <Field label="Tags (comma-separated)" value={form.tags} onChange={v => setForm(f => ({ ...f, tags: v }))} placeholder="Next.js, TypeScript, MongoDB" />
                <Field label="URL (optional)" value={form.url ?? ''} onChange={v => setForm(f => ({ ...f, url: v }))} placeholder="https://..." />
                <label style={{ display: 'flex', alignItems: 'center', gap: '.5rem', fontSize: '.72rem', color: '#a0a0a0', marginTop: '.5rem' }}>
                  <input type="checkbox" checked={form.live} onChange={e => setForm(f => ({ ...f, live: e.target.checked }))} />
                  Live project
                </label>
                <div style={{ display: 'flex', gap: 8, marginTop: '1rem' }}>
                  <Btn primary onClick={saveProject}>Save</Btn>
                  <Btn onClick={cancelProject}>Cancel</Btn>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── EXPERIENCE TAB ── */}
        {tab === 'experience' && (
          <div>
            {exps.map((e, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1rem 0', borderBottom: '1px solid #1a1a1a' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '.6rem', color: '#c8ff41', letterSpacing: '.1em', marginBottom: '.2rem' }}>{e.period}</div>
                  <div style={{ fontFamily: 'sans-serif', fontWeight: 700, marginBottom: '.15rem' }}>{e.role}</div>
                  <div style={{ fontSize: '.72rem', color: '#a0a0a0' }}>{e.company}</div>
                  {e.isEdu && <span style={{ fontSize: '.6rem', color: '#60a5fa', border: '1px solid rgba(96,165,250,.3)', padding: '.1rem .4rem', marginTop: '.3rem', display: 'inline-block' }}>EDUCATION</span>}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <Btn onClick={() => startEditExp(i)}>Edit</Btn>
                  <Btn danger onClick={() => deleteExp(i)}>Delete</Btn>
                </div>
              </div>
            ))}

            {!isExpFormOpen && (
              <button onClick={startAddExp} style={addBtnStyle}>+ Add Experience</button>
            )}

            {isExpFormOpen && (
              <div style={formBoxStyle}>
                <div style={formTitle}>{editEIdx === null ? 'Add Experience' : 'Edit Experience'}</div>
                <Field label="Period" value={expForm.period} onChange={v => setExpForm(f => ({ ...f, period: v }))} placeholder="Jan 2024 — Present" />
                <Field label="Role / Title" value={expForm.role} onChange={v => setExpForm(f => ({ ...f, role: v }))} placeholder="Full Stack Developer" />
                <Field label="Company / Institution" value={expForm.company} onChange={v => setExpForm(f => ({ ...f, company: v }))} placeholder="Company Name — City" />
                <Field label="Description" value={expForm.desc} onChange={v => setExpForm(f => ({ ...f, desc: v }))} textarea placeholder="What did you do here?" />
                <div style={{ display: 'flex', gap: '1.5rem', marginTop: '.5rem' }}>
                  <label style={checkLabel}>
                    <input type="checkbox" checked={expForm.active} onChange={e => setExpForm(f => ({ ...f, active: e.target.checked }))} />
                    Current position
                  </label>
                  <label style={checkLabel}>
                    <input type="checkbox" checked={expForm.isEdu ?? false} onChange={e => setExpForm(f => ({ ...f, isEdu: e.target.checked }))} />
                    Education entry
                  </label>
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: '1rem' }}>
                  <Btn primary onClick={saveExp}>Save</Btn>
                  <Btn onClick={cancelExp}>Cancel</Btn>
                </div>
              </div>
            )}
          </div>
        )}

        {/* global save bar */}
        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid #252525', display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
          <button onClick={saveAll} disabled={saving} style={{
            background: '#c8ff41', color: '#0d0d0d', border: 'none', padding: '.7rem 2rem',
            fontFamily: 'monospace', fontWeight: 700, fontSize: '.75rem', letterSpacing: '.08em',
            textTransform: 'uppercase', cursor: saving ? 'not-allowed' : 'pointer',
            opacity: saving ? .6 : 1, transition: 'opacity .2s',
          }}>
            {saving ? 'Saving…' : 'Save All Changes'}
          </button>
          {status && (
            <span style={{ fontSize: '.72rem', color: status.startsWith('✓') ? '#4ade80' : '#f87171' }}>
              {status}
            </span>
          )}
        </div>

        <p style={{ marginTop: '1rem', fontSize: '.65rem', color: '#3a3a3a' }}>
          After saving, the Next.js dev server will hot-reload automatically.
        </p>
      </div>
    </div>
  )
}

/* ── small helpers ── */
function Field({ label, value, onChange, placeholder, textarea }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; textarea?: boolean
}) {
  const style: React.CSSProperties = {
    width: '100%', background: '#111', border: '1px solid #252525', color: '#f0f0f0',
    padding: '.55rem .75rem', fontFamily: 'monospace', fontSize: '.75rem',
    resize: textarea ? 'vertical' : undefined, minHeight: textarea ? 90 : undefined,
    outline: 'none', boxSizing: 'border-box', cursor: 'text',
  }
  return (
    <div style={{ marginBottom: '.75rem' }}>
      <label style={{ display: 'block', fontSize: '.62rem', color: '#5a5a5a', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: '.3rem' }}>{label}</label>
      {textarea
        ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={style} rows={4} />
        : <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={style} />
      }
    </div>
  )
}

function Btn({ onClick, children, primary, danger }: {
  onClick: () => void; children: React.ReactNode; primary?: boolean; danger?: boolean
}) {
  return (
    <button onClick={onClick} style={{
      padding: '.4rem .9rem', border: `1px solid ${danger ? '#7f1d1d' : primary ? '#c8ff41' : '#252525'}`,
      background: danger ? 'rgba(127,29,29,.3)' : primary ? '#c8ff41' : 'transparent',
      color: primary ? '#0d0d0d' : danger ? '#f87171' : '#a0a0a0',
      fontFamily: 'monospace', fontSize: '.68rem', cursor: 'pointer',
      transition: 'background .15s, border-color .15s',
    }}>{children}</button>
  )
}

const formBoxStyle: React.CSSProperties = {
  background: '#111', border: '1px solid #252525', padding: '1.4rem', marginTop: '1rem',
}
const formTitle: React.CSSProperties = {
  fontFamily: 'sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: '1.2rem',
}
const addBtnStyle: React.CSSProperties = {
  marginTop: '1rem', padding: '.55rem 1.2rem', background: 'transparent',
  border: '1px dashed #333', color: '#5a5a5a', fontFamily: 'monospace',
  fontSize: '.72rem', cursor: 'pointer', letterSpacing: '.08em',
}
const checkLabel: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: '.4rem',
  fontSize: '.72rem', color: '#a0a0a0', cursor: 'pointer',
}
