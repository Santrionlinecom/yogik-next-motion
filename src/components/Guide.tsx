'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { GREETING, POINTS_LEFT, POSE_W, REACTIONS, SCRIPTS, type Line, type Pose } from '@/lib/guide'
import { setTour, useTour } from '@/lib/tourStore'

type Side = 'right' | 'left'

// Elemen yang tidak boleh tertutup pemandu (tombol, kontrol form, filter).
const GUARD = 'a.btn, button.btn, [data-cta], .chip, .car-btn, input, textarea, select, .tile, .foot-links a'
// Elemen yang boleh tertutup figur kecil, tapi tidak oleh gelembung teks.
const SOFT = 'h1, label, .err'

const hit = (a: DOMRect, b: { left: number; right: number; top: number; bottom: number }, pad = 4) =>
  a.left < b.right + pad && a.right > b.left - pad && a.top < b.bottom + pad && a.bottom > b.top - pad

function visibleRects(sel: string, root: HTMLElement | null) {
  const vh = window.innerHeight
  const out: DOMRect[] = []
  document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
    if (root && root.contains(el)) return
    const r = el.getBoundingClientRect()
    if (r.width === 0 || r.bottom < 0 || r.top > vh) return
    out.push(r)
  })
  return out
}

export default function Guide() {
  const enabled = useTour()
  const pathname = usePathname()
  const [ready, setReady] = useState(false)
  const [line, setLine] = useState<Line>(GREETING)
  const [bubble, setBubble] = useState(false)
  const [side, setSide] = useState<Side>('right')
  const [tucked, setTucked] = useState(false)
  const [hoverPose, setHoverPose] = useState<Pose | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const figRef = useRef<HTMLDivElement>(null)
  const bubbleRef = useRef<HTMLDivElement>(null)
  const sectionLine = useRef<Line | null>(null)
  const holdUntil = useRef(0)
  const reactIdx = useRef(0)
  const closeTimer = useRef<number>(0)
  const userSaid = useRef(false)

  // Gelembung yang akan menutupi tombol/judul utama tidak ditampilkan (kecuali pengguna sendiri menyapa).
  const bubbleBlocked = (node: HTMLElement) => {
    const root = rootRef.current
    const br = node.getBoundingClientRect()
    return visibleRects(GUARD, root).some((g) => hit(g, br, 6)) || visibleRects(SOFT, root).some((g) => hit(g, br, 0))
  }
  const bubbleNode = (node: HTMLDivElement | null) => {
    bubbleRef.current = node
    if (!node) return
    const test = () => {
      if (node.isConnected && !userSaid.current && bubbleBlocked(node)) {
        node.style.visibility = 'hidden'
        setBubble(false)
      }
    }
    test()
    requestAnimationFrame(test)
    window.setTimeout(test, 160)
    window.setTimeout(test, 360)
  }

  // Muncul setelah halaman tenang, agar tidak membebani muatan awal (LCP/TBT).
  useEffect(() => {
    const go = () => setReady(true)
    const hasIdle = 'requestIdleCallback' in window
    const id = hasIdle ? window.requestIdleCallback(go, { timeout: 1800 }) : window.setTimeout(go, 900)
    return () => {
      if (hasIdle) window.cancelIdleCallback(id)
      else clearTimeout(id)
    }
  }, [])

  const say = useCallback((l: Line, ms?: number, user = false) => {
    userSaid.current = user
    setLine(l)
    setBubble(true)
    window.clearTimeout(closeTimer.current)
    const dur = ms ?? (window.innerWidth < 720 ? 5600 : 8000)
    closeTimer.current = window.setTimeout(() => setBubble(false), dur)
  }, [])

  // Sapaan pertama per sesi.
  useEffect(() => {
    if (!ready || !enabled) return
    let greeted = false
    try {
      greeted = sessionStorage.getItem('lm-sapa') === '1'
      sessionStorage.setItem('lm-sapa', '1')
    } catch {}
    if (!greeted) {
      holdUntil.current = Date.now() + 5200
      say(GREETING, 6500)
    }
  }, [ready, enabled, say])

  // Muat gambar pose untuk rute ini lebih dulu (kecil, ±12 KB per pose).
  useEffect(() => {
    if (!ready) return
    const script = SCRIPTS[pathname] ?? {}
    const poses = new Set<Pose>([...Object.values(script).map((l) => l.pose), ...REACTIONS.map((r) => r.pose), 'kanan'])
    poses.forEach((p) => {
      const i = new Image()
      i.src = `/guide/${p}.webp`
    })
  }, [ready, pathname])

  // Bagian aktif = bagian yang melewati tengah layar.
  useEffect(() => {
    if (!ready || !enabled) return
    const script = SCRIPTS[pathname]
    if (!script) return
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-guide]'))
    let current = ''
    let flashTimer = 0
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting)
        if (!vis.length) return
        const el = vis[vis.length - 1].target as HTMLElement
        const key = el.dataset.guide || ''
        if (key === current || !script[key]) return
        current = key
        sectionLine.current = script[key]
        el.classList.add('guided')
        window.clearTimeout(flashTimer)
        flashTimer = window.setTimeout(() => el.classList.remove('guided'), 1400)
        const wait = Math.max(0, holdUntil.current - Date.now())
        window.setTimeout(() => {
          if (sectionLine.current === script[key]) say(script[key])
        }, wait)
      },
      { rootMargin: '-38% 0px -42% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      clearTimeout(flashTimer)
    }
  }, [ready, enabled, pathname, say])

  // Jaga agar pemandu tidak menutupi tombol/kontrol: tutup gelembung, pindah sisi, atau menyingkir.
  const sideRef = useRef(side)
  sideRef.current = side
  const bubbleRefState = useRef(bubble)
  bubbleRefState.current = bubble
  useEffect(() => {
    if (!ready || !enabled) return
    let raf = 0
    const check = () => {
      raf = 0
      const fig = figRef.current
      if (!fig) return
      const root = rootRef.current
      const vw = document.documentElement.clientWidth
      const guards = visibleRects(GUARD, root)
      const fr = fig.getBoundingClientRect()
      const mirror = { left: vw - fr.right, right: vw - fr.left, top: fr.top, bottom: fr.bottom }
      const figHit = guards.some((g) => hit(g as DOMRect, fr))
      const bn = bubbleRef.current
      if (bubbleRefState.current && bn && bubbleBlocked(bn)) {
        bn.style.visibility = 'hidden'
        setBubble(false)
      }
      if (!figHit) {
        setTucked(false)
        // kembali ke kanan bila sisi kanan sudah lega
        if (sideRef.current === 'left') {
          if (!guards.some((g) => hit(g, mirror as unknown as DOMRect))) setSide('right')
        }
        return
      }
      const mirrorFree = !guards.some((g) => hit(g, mirror as unknown as DOMRect))
      if (mirrorFree) {
        setSide((s) => (s === 'right' ? 'left' : 'right'))
        setTucked(false)
      } else setTucked(true)
    }
    const req = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    const onScroll = () => {
      userSaid.current = false
      req()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', req)
    const t = window.setInterval(req, 700)
    req()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', req)
      clearInterval(t)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ready, enabled, pathname])

  // Kembali ke kanan setiap pindah halaman.
  useEffect(() => {
    setSide('right')
    setTucked(false)
  }, [pathname])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  // Beri ruang di kaki halaman agar tautan terakhir tidak tertutup pemandu.
  useEffect(() => {
    const on = ready && enabled
    document.documentElement.classList.toggle('has-guide', on)
  }, [ready, enabled])

  const react = () => {
    const r = REACTIONS[reactIdx.current % REACTIONS.length]
    reactIdx.current++
    holdUntil.current = Date.now() + 3500
    say(r, 4500, true)
  }

  if (!ready) return null

  if (!enabled) {
    return (
      <button type="button" className="guide-pill" onClick={() => setTour(true)} aria-label="Tampilkan pemandu tur developer">
        <img src="/guide/sapa.webp" alt="" width={POSE_W.sapa} height={432} />
        <span>Tur</span>
      </button>
    )
  }

  let pose: Pose = hoverPose ?? line.pose
  if (side === 'left' && POINTS_LEFT.includes(pose)) pose = 'kanan'
  else if (side === 'right' && pose === 'kanan') pose = 'kiri'

  return (
    <div ref={rootRef} className="guide" data-side={side} data-tucked={tucked || undefined}>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {line.text}
      </p>
      <div className="guide-bubble-slot" aria-hidden="true">
        <AnimatePresence mode="wait">
          {bubble && (
            <m.div
              key={line.text}
              ref={bubbleNode}
              className="guide-bubble"
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <span className="guide-kicker">Tur developer</span>
              <p>{line.text}</p>
            </m.div>
          )}
        </AnimatePresence>
      </div>
      <div className="guide-fig" ref={figRef}>
        <button
          type="button"
          className="guide-char"
          aria-label="Sapa pemandu (Yogik)"
          onClick={react}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setHoverPose('dadah')
          }}
          onPointerLeave={() => setHoverPose(null)}
        >
          <span className="guide-plate" aria-hidden="true" />
          <span className="guide-bob">
            <AnimatePresence initial={false}>
              <m.img
                key={pose}
                src={`/guide/${pose}.webp`}
                alt=""
                width={POSE_W[pose]}
                height={432}
                decoding="async"
                draggable={false}
                initial={{ opacity: 0, y: 10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
              />
            </AnimatePresence>
          </span>
        </button>
        <button type="button" className="guide-close" aria-label="Sembunyikan pemandu tur" onClick={() => setTour(false)}>
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
      </div>
    </div>
  )
}
