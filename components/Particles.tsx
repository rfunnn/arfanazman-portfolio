'use client'
import { useEffect, useRef } from 'react'

interface Dot {
  x: number; y: number
  vx: number; vy: number
  size: number
  baseOpacity: number
  pulseOffset: number
  pulseSpeed: number
  lime: boolean
}

export default function Particles({ count = 65 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let dots: Dot[] = []
    let W = 0
    let H = 0

    const init = () => {
      dots = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        size: Math.random() * 2 + 1.5,
        baseOpacity: Math.random() * 0.38 + 0.1,
        pulseOffset: Math.random() * Math.PI * 2,
        pulseSpeed: 0.002 + Math.random() * 0.004,
        lime: i % 6 === 0,
      }))
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = canvas.offsetWidth
      H = canvas.offsetHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (dots.length === 0) init()
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      const now = Date.now()

      // connection lines
      ctx.lineWidth = 0.5
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x
          const dy = dots[i].y - dots[j].y
          const distSq = dx * dx + dy * dy
          if (distSq < 110 * 110) {
            const alpha = (1 - Math.sqrt(distSq) / 110) * 0.11
            ctx.beginPath()
            ctx.moveTo(dots[i].x, dots[i].y)
            ctx.lineTo(dots[j].x, dots[j].y)
            ctx.strokeStyle = `rgba(200,255,65,${alpha})`
            ctx.stroke()
          }
        }
      }

      // dots
      for (const d of dots) {
        d.x += d.vx
        d.y += d.vy
        if (d.x < 0) d.x = W
        if (d.x > W) d.x = 0
        if (d.y < 0) d.y = H
        if (d.y > H) d.y = 0

        const op = Math.max(0.03, d.baseOpacity + Math.sin(now * d.pulseSpeed + d.pulseOffset) * 0.12)
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.size / 2, 0, Math.PI * 2)
        ctx.fillStyle = d.lime ? `rgba(200,255,65,${op})` : `rgba(255,255,255,${op})`
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [count])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 0,
      }}
    />
  )
}
