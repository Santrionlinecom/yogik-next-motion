'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// 1) Reveal & teks per kata: IntersectionObserver + kelas CSS (tanpa GSAP, sangat ringan).
// 2) GSAP ScrollTrigger (dimuat dinamis setelah render): bilah progres, parallax, garis waktu yang di-scrub.
// Isi selalu terlihat tanpa JS; kelas html.motion-ok hanya dipasang bila gerak diizinkan.
export default function ScrollFx() {
  const pathname = usePathname()

  useEffect(() => {
    ;(window as Window & { __fx?: boolean }).__fx = true
    const root = document.documentElement
    if (!root.classList.contains('motion-ok')) return
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal], .split-scroll')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [pathname])

  useEffect(() => {
    let cleanup = () => {}
    let cancelled = false
    ;(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('.progress', { scaleX: 0 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
        })
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
          const amt = Number(el.dataset.parallax) || 10
          gsap.fromTo(el, { yPercent: amt / 2 }, { yPercent: -amt / 2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
        })
        gsap.utils.toArray<HTMLElement>('[data-scrub-line]').forEach((line) => {
          const track = line.parentElement!
          gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: track, start: 'top 70%', end: 'bottom 60%', scrub: 0.4 } })
        })
      })
      // Tinggi halaman berubah setelah hero di-pin; segarkan posisi trigger.
      requestAnimationFrame(() => ScrollTrigger.refresh())
      cleanup = () => mm.revert()
    })()
    return () => {
      cancelled = true
      cleanup()
    }
  }, [pathname])

  return <div className="progress" aria-hidden="true" />
}
