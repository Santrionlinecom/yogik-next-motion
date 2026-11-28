'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// GSAP + ScrollTrigger are loaded after first paint (dynamic import) so they never block rendering.
// Content is visible by default; GSAP only hides-and-reveals when motion is allowed.
export default function ScrollFx() {
  const pathname = usePathname()

  useEffect(() => {
    let cleanup = () => {}
    let cancelled = false
    ;(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-reveal]').filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9)
        gsap.set(items, { opacity: 0, y: 32 })
        ScrollTrigger.batch(items, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, overwrite: true }),
        })
        gsap.to('.progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
        })
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
          gsap.to(el, { yPercent: -12, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
        })
      })
      cleanup = () => mm.revert()
    })()
    return () => {
      cancelled = true
      cleanup()
    }
  }, [pathname])

  return <div className="progress" aria-hidden="true" />
}
