'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { NAV } from '@/lib/data'
import { setTour, useTour } from '@/lib/tourStore'
import Logo from '@/components/Logo'

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const tour = useTour()
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, '')))

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.documentElement.classList.add('menu-open')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('menu-open')
    }
  }, [open])

  const tourBtn = (
    <button type="button" className="tour-toggle" aria-pressed={tour} onClick={() => setTour(!tour)}>
      <span className="tour-dot" aria-hidden="true" />
      Mode tur
    </button>
  )

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Lereng Merah, beranda">
          <Logo />
          <span className="brand-text">Lereng Merah</span>
        </Link>
        <nav className="nav-desktop" aria-label="Navigasi utama">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link" aria-current={isActive(l.href) ? 'page' : undefined}>
              {isActive(l.href) && <m.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className="nav-label">{l.label}</span>
            </Link>
          ))}
        </nav>
        <div className="head-actions">
          {tourBtn}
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
      </div>
      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <m.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.045, delayChildren: 0.06 } } }}>
              {NAV.map((l, i) => (
                <m.li key={l.href} variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}>
                  <Link href={l.href} aria-current={isActive(l.href) ? 'page' : undefined}>
                    <span className="mm-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    {l.label}
                  </Link>
                </m.li>
              ))}
            </m.ul>
            <div className="mm-foot">
              <p className="mm-hours"><strong>Buka Selasa – Minggu</strong> · Senin tutup</p>
              <p className="mm-note">Lereng Merah adalah merek fiktif untuk demo.</p>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
