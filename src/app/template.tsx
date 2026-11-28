'use client'
import { useEffect } from 'react'
import * as m from 'motion/react-m'

// Page transition: App Router re-mounts template.tsx on every navigation.
// The first, statically exported page paints immediately (no JS wait);
// later client-side navigations fade/slide in.
let hasNavigated = false

export default function Template({ children }: { children: React.ReactNode }) {
  const animateIn = hasNavigated
  useEffect(() => {
    hasNavigated = true
    if (animateIn) window.scrollTo(0, 0)
  }, [animateIn])
  return (
    <m.main
      id="main"
      tabIndex={-1}
      style={{ outline: 'none' }}
      initial={animateIn ? { opacity: 0, y: 18 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </m.main>
  )
}
