'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { SITE } from '@/lib/data'

const LINKS = [
  { href: '/', label: 'Beranda' },
  { href: '/proyek/', label: 'Proyek' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, '')))

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const all = [...LINKS.map((l) => ({ ...l, ext: false })), { href: SITE.otherDemo.url, label: SITE.otherDemo.label, ext: true }, { href: SITE.repo, label: 'GitHub', ext: true }]

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Beranda Yogik Pratama Aprilian">
          <span className="brand-mark" aria-hidden="true">YP</span>
          <span>Yogik P. A.</span>
        </Link>
        <nav className="nav-desktop" aria-label="Navigasi utama">
          {all.map((l) =>
            l.ext ? (
              <a key={l.href} className="nav-link" href={l.href}>{l.label}</a>
            ) : (
              <Link key={l.href} href={l.href} className="nav-link" aria-current={isActive(l.href) ? 'page' : undefined}>{l.label}</Link>
            ),
          )}
        </nav>
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="burger-lines" aria-hidden="true"><span /><span /><span /></span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, y: -12, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.98 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <m.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}>
              {all.map((l) => (
                <m.li key={l.href} variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}>
                  {l.ext ? <a href={l.href}>{l.label}</a> : <Link href={l.href} aria-current={isActive(l.href) ? 'page' : undefined}>{l.label}</Link>}
                </m.li>
              ))}
            </m.ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
