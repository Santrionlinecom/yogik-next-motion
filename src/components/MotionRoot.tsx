'use client'
import { LazyMotion, MotionConfig } from 'motion/react'

// domMax (termasuk animasi layout) dimuat asinkron setelah render pertama.
const loadFeatures = () => import('motion/react').then((mod) => mod.domMax)

export default function MotionRoot({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
