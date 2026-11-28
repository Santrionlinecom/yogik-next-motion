'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { useMotionValue, useSpring } from 'motion/react'
import * as m from 'motion/react-m'

const MLink = m.create(Link)
const spring = { stiffness: 300, damping: 20, mass: 0.4 }

type Props = {
  href: string
  internal?: boolean
  variant?: 'primary' | 'ghost' | 'light'
  magnetic?: boolean
  children: React.ReactNode
}

// Tombol dengan efek tekan; di perangkat ber-mouse bisa "magnet" mengikuti kursor sedikit.
export default function Button({ href, internal, variant = 'primary', magnetic, children }: Props) {
  const x = useSpring(useMotionValue(0), spring)
  const y = useSpring(useMotionValue(0), spring)
  const ok = useRef<boolean | null>(null)
  const allow = () => {
    if (ok.current === null)
      ok.current = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches
    return ok.current
  }
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!magnetic || e.pointerType !== 'mouse' || !allow()) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3)
  }
  const onLeave = () => {
    x.set(0)
    y.set(0)
  }
  const common = {
    className: `btn btn-${variant}`,
    style: { x, y },
    whileTap: { scale: 0.95 },
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    'data-cta': '',
  }
  if (internal) return <MLink href={href} {...common}>{children}</MLink>
  return <m.a href={href} {...common}>{children}</m.a>
}
