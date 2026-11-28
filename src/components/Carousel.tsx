'use client'
import { useEffect, useRef, useState } from 'react'
import SceneArt from '@/components/SceneArt'
import { GALLERY } from '@/lib/data'

// Deretan geser: scroll-snap bawaan (sentuh), tombol panah, keyboard, dan seret mouse.
export default function Carousel() {
  const track = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const upd = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
    upd()
    el.addEventListener('scroll', upd, { passive: true })
    window.addEventListener('resize', upd)
    return () => {
      el.removeEventListener('scroll', upd)
      window.removeEventListener('resize', upd)
    }
  }, [])

  const go = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * step, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div className="carousel">
      <ul
        ref={track}
        className="car-track"
        tabIndex={0}
        aria-label="Suasana Lereng Merah, geser ke samping"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
        }}
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse' || !track.current) return
          drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false }
          track.current.classList.add('dragging')
        }}
        onPointerMove={(e) => {
          const d = drag.current
          if (!d || !track.current) return
          const dx = e.clientX - d.x
          if (Math.abs(dx) > 4) d.moved = true
          track.current.scrollLeft = d.left - dx
        }}
        onPointerUp={() => {
          drag.current = null
          track.current?.classList.remove('dragging')
        }}
        onPointerLeave={() => {
          drag.current = null
          track.current?.classList.remove('dragging')
        }}
      >
        {GALLERY.map((s, i) => (
          <li key={s.id} className="car-item">
            <figure>
              <div className="car-art"><SceneArt scene={s.scene} /></div>
              <figcaption><b>{String(i + 1).padStart(2, '0')}</b> {s.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="car-ctrl">
        <button type="button" className="car-btn" onClick={() => go(-1)} disabled={edge.start} aria-label="Geser ke kiri">←</button>
        <button type="button" className="car-btn" onClick={() => go(1)} disabled={edge.end} aria-label="Geser ke kanan">→</button>
      </div>
    </div>
  )
}
