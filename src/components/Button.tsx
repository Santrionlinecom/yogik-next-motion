'use client'
import Link from 'next/link'
import * as m from 'motion/react-m'

const MLink = m.create(Link)
const tap = { scale: 0.96 }
const hover = { y: -2 }
const spring = { type: 'spring' as const, stiffness: 420, damping: 26 }

type Props = { href: string; internal?: boolean; variant?: 'primary' | 'ghost'; children: React.ReactNode }

export default function Button({ href, internal, variant = 'primary', children }: Props) {
  const cls = `btn btn-${variant}`
  if (internal)
    return <MLink href={href} className={cls} whileHover={hover} whileTap={tap} transition={spring}>{children}</MLink>
  return <m.a href={href} className={cls} whileHover={hover} whileTap={tap} transition={spring}>{children}</m.a>
}
