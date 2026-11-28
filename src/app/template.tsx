'use client'
import { useEffect } from 'react'
import * as m from 'motion/react-m'

// Transisi halaman: App Router memasang ulang template.tsx tiap navigasi.
// Halaman pertama (HTML statis) tampil langsung; navigasi berikutnya memakai tirai + fade.
let hasNavigated = false

export default function Template({ children }: { children: React.ReactNode }) {
  const animateIn = hasNavigated
  useEffect(() => {
    hasNavigated = true
    if (animateIn) {
      window.scrollTo(0, 0)
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [animateIn])
  return (
    <>
      {animateIn && (
        <m.div
          className="curtain"
          aria-hidden="true"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1] }}
        />
      )}
      <m.main
        id="main"
        tabIndex={-1}
        initial={animateIn ? { opacity: 0, y: 24 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: animateIn ? 0.12 : 0, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {children}
      </m.main>
    </>
  )
}
