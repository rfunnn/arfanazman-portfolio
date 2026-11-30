'use client'
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const curRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mx = useRef(0)
  const my = useRef(0)
  const rx = useRef(0)
  const ry = useRef(0)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.current = e.clientX
      my.current = e.clientY
      if (curRef.current) {
        curRef.current.style.left = `${e.clientX}px`
        curRef.current.style.top  = `${e.clientY}px`
      }
    }
    document.addEventListener('mousemove', onMove)

    let raf: number
    const loop = () => {
      rx.current += (mx.current - rx.current) * 0.1
      ry.current += (my.current - ry.current) * 0.1
      if (ringRef.current) {
        ringRef.current.style.left = `${rx.current}px`
        ringRef.current.style.top  = `${ry.current}px`
      }
      raf = requestAnimationFrame(loop)
    }
    loop()

    const grow = () => {
      if (!curRef.current || !ringRef.current) return
      curRef.current.style.width  = curRef.current.style.height  = '14px'
      ringRef.current.style.width = ringRef.current.style.height = '52px'
      ringRef.current.style.borderColor = 'rgba(200,255,65,.55)'
    }
    const shrink = () => {
      if (!curRef.current || !ringRef.current) return
      curRef.current.style.width  = curRef.current.style.height  = '8px'
      ringRef.current.style.width = ringRef.current.style.height = '36px'
      ringRef.current.style.borderColor = 'rgba(200,255,65,.35)'
    }
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div id="cursor" ref={curRef} />
      <div id="cursor-ring" ref={ringRef} />
    </>
  )
}
