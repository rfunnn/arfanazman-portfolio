'use client'
import { useState, useEffect } from 'react'

const WORDS = [
  'enterprise systems',
  'web applications',
  'IoT integrations',
  'AI-powered tools',
  'mobile platforms',
  'scalable APIs',
]

export default function TypewriterText() {
  const [text, setText] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = WORDS[wordIdx]

    if (!deleting) {
      if (text.length < word.length) {
        const t = setTimeout(() => setText(word.slice(0, text.length + 1)), 70)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setDeleting(true), 2000)
        return () => clearTimeout(t)
      }
    } else {
      if (text.length > 0) {
        const t = setTimeout(() => setText(text.slice(0, -1)), 38)
        return () => clearTimeout(t)
      } else {
        setWordIdx(i => (i + 1) % WORDS.length)
        setDeleting(false)
      }
    }
  }, [text, wordIdx, deleting])

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
      <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{text}</span>
      <span className="type-cursor" />
    </span>
  )
}
