'use client'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import SceneArt from '@/components/SceneArt'
import { GALLERY, type Shot } from '@/lib/data'

// Grid galeri + lightbox dengan shared layout (layoutId): gambar membesar dari posisinya sendiri.
export default function GalleryGrid() {
  const [open, setOpen] = useState<Shot | null>(null)
  const lastBtn = useRef<HTMLButtonElement | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'Tab') {
        e.preventDefault()
        closeRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    document.documentElement.classList.add('lb-open')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('lb-open')
      lastBtn.current?.focus()
    }
  }, [open])

  return (
    <>
      <ul className="ggrid">
        {GALLERY.map((s) => (
          <li key={s.id} className={s.wide ? 'wide' : undefined}>
            <button
              type="button"
              className="tile"
              onClick={(e) => {
                lastBtn.current = e.currentTarget
                setOpen(s)
              }}
              aria-label={`Perbesar: ${s.title}`}
            >
              <m.div layoutId={`shot-${s.id}`} className="tile-art">
                <SceneArt scene={s.scene} />
              </m.div>
              <span className="tile-cap">{s.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {open && (
          <m.div
            className="lb"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lb-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <div className="lb-inner" onClick={(e) => e.stopPropagation()}>
              <m.div layoutId={`shot-${open.id}`} className="lb-art" transition={{ type: 'spring', stiffness: 260, damping: 30 }}>
                <SceneArt scene={open.scene} />
              </m.div>
              <div className="lb-cap">
                <div>
                  <h2 id="lb-title">{open.title}</h2>
                  <p>{open.caption} <span className="muted">Ilustrasi, bukan foto.</span></p>
                </div>
                <button ref={closeRef} type="button" className="btn btn-ghost lb-close" onClick={() => setOpen(null)}>Tutup</button>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
