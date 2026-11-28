'use client'
import { useEffect, useRef } from 'react'
import Button from '@/components/Button'
import { CHAPTERS } from '@/lib/data'

const R = '#b4232f'
const G = '#1d6b45'

// Hero bercerita: di-pin dan di-scrub dengan GSAP ScrollTrigger (dimuat setelah render pertama).
// Tanpa JS atau dengan prefers-reduced-motion, ketiga babak tampil sebagai daftar biasa.
export default function HeroStory() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    let cancelled = false
    let revert = () => {}
    ;(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      const el = ref.current
      if (cancelled || !el) return
      gsap.registerPlugin(ScrollTrigger)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const pinEl = el.querySelector<HTMLElement>('.story-pin')!
        const headH = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 64
        const fits = pinEl.offsetHeight <= window.innerHeight - headH + 2
        if (!fits) {
          el.classList.add('story-static')
          return () => el.classList.remove('story-static')
        }
        const q = gsap.utils.selector(el)
        const chaps = q('.chap')
        const dots = q('.story-dots span')
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: el,
            start: `top ${headH}px`,
            end: '+=170%',
            pin: pinEl,
            scrub: 0.6,
            anticipatePin: 1,
            refreshPriority: 1,
            onUpdate: (st) => {
              const idx = Math.min(2, Math.floor(st.progress * 3))
              dots.forEach((d, i) => d.classList.toggle('on', i <= idx))
            },
          },
        })
        tl.to(q('.hill-back'), { y: 14, duration: 3 }, 0)
          .to(q('.hill-front'), { y: 28, duration: 3 }, 0)
          .to(q('.sun'), { y: 40, duration: 3 }, 0)
          // babak 1 -> 2: apel diiris
          .to(chaps[0], { opacity: 0, y: -16, duration: 0.3 }, 0.7)
          .fromTo(chaps[1], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.3 }, 0.95)
          .to(q('.apple'), { x: -46, rotate: -14, scale: 0.86, duration: 0.8 }, 0.6)
          .fromTo(q('.slice'), { opacity: 0, x: 0, y: 0, rotate: 0 }, {
            opacity: 1,
            x: (i: number) => [40, 66, 52][i],
            y: (i: number) => [-46, -4, 40][i],
            rotate: (i: number) => [-24, 8, 30][i],
            duration: 0.8,
            stagger: 0.06,
          }, 0.7)
          // babak 2 -> 3: jadi jus dan selai
          .to(chaps[1], { opacity: 0, y: -16, duration: 0.3 }, 1.75)
          .fromTo(chaps[2], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.3 }, 2.0)
          .to(q('.apple'), { x: -70, y: -40, scale: 0.6, duration: 0.8 }, 1.7)
          .to(q('.slice'), { x: (i: number) => [30, 36, 26][i], y: (i: number) => [44, 50, 40][i], rotate: 0, scale: 0.35, opacity: 0, duration: 0.7, stagger: 0.05 }, 1.9)
          .fromTo(q('.jar'), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.7 }, 1.85)
          .fromTo(q('.cup'), { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.7 }, 2.0)
          .fromTo(q('.story-bar i'), { scaleX: 0 }, { scaleX: 1, duration: 3 }, 0)
        requestAnimationFrame(() => ScrollTrigger.refresh())
        return () => {
          dots.forEach((d, i) => d.classList.toggle('on', i === 0))
        }
      })
      revert = () => mm.revert()
    })()
    return () => {
      cancelled = true
      revert()
    }
  }, [])

  return (
    <section ref={ref} className="story" data-guide="hero" aria-labelledby="hero-title">
      <div className="story-pin">
        <div className="wrap story-grid">
          <div className="story-copy">
            <p className="eyebrow"><span className="dot" aria-hidden="true" />Kedai &amp; oleh-oleh · Kota Batu</p>
            <h1 id="hero-title" className="hero-title">
              <span className="hl">Apel Batu,</span> <em className="hl">dipetik pagi,</em> <span className="hl">diseduh sore.</span>
            </h1>
            <p className="lead">
              Lereng Merah mengolah apel dari kebun sekitar jadi jus, pai, dan keripik, lalu menyajikannya bersama kopi dari lereng Arjuno.
            </p>
            <div className="cta-row">
              <Button href="/menu/" internal magnetic>Lihat menu <span className="arrow" aria-hidden="true">→</span></Button>
              <Button href="/kontak/" internal variant="ghost">Jam buka</Button>
            </div>
          </div>

          <div className="story-stage" aria-hidden="true">
            <svg viewBox="0 0 360 280" className="stage-svg">
              <circle className="sun" cx="270" cy="70" r="34" fill="#fde2e5" />
              <path className="hill-back" d="M-10 210 Q70 130 150 175 T370 150 V300 H-10z" fill="#d7ece0" />
              <path className="hill-front" d="M-10 240 Q100 185 190 222 T370 205 V300 H-10z" fill="#a9d4bb" />
              <ellipse className="apple-shadow" cx="181" cy="203" rx="48" ry="6" fill="#0f3d27" opacity=".18" />
              <g className="apple" style={{ transformOrigin: '180px 150px', transformBox: 'view-box' }}>
                <path d="M180 92c-16-12-58-14-64 30-5 38 24 76 46 74 8 0 12-4 18-4s10 4 18 4c22 2 51-36 46-74-6-44-48-42-64-30z" fill={R} />
                <path d="M150 112c-10 6-14 20-12 32" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".35" fill="none" />
                <path d="M180 92c0-10 2-18 8-24" stroke="#6b4b2f" strokeWidth="5" strokeLinecap="round" fill="none" />
                <path d="M190 74c8-12 22-14 30-12-4 12-16 18-30 12z" fill={G} />
              </g>
              <g className="slices">
                {[0, 1, 2].map((i) => (
                  <g key={i} className="slice" style={{ transformOrigin: '200px 150px', transformBox: 'view-box' }}>
                    <path d="M188 150a22 22 0 0 1 44 0z" fill="#f6e7c8" stroke={R} strokeWidth="4" />
                    <circle cx="204" cy="144" r="2" fill="#6b4b2f" />
                    <circle cx="216" cy="144" r="2" fill="#6b4b2f" />
                  </g>
                ))}
              </g>
              <g className="jar">
                <rect x="214" y="168" width="44" height="12" rx="4" fill={G} />
                <path d="M212 182h48v40a8 8 0 0 1-8 8h-32a8 8 0 0 1-8-8z" fill="#e7a35c" />
                <rect x="218" y="196" width="36" height="16" rx="3" fill="#fff" />
              </g>
              <g className="cup">
                <path d="M270 190h46l-5 34a8 8 0 0 1-8 6h-20a8 8 0 0 1-8-6z" fill="#1b1d22" />
                <path d="M316 198c11 0 12 18 0 19" stroke="#1b1d22" strokeWidth="5" fill="none" />
                <ellipse cx="293" cy="190" rx="23" ry="4" fill="#c9a27a" />
              </g>
            </svg>
          </div>

          <div className="story-chapters">
            <ol className="chapters">
              {CHAPTERS.map((c) => (
                <li key={c.n} className="chap">
                  <span className="chap-n">{c.n}</span>
                  <div>
                    <h2 className="chap-t">{c.title}</h2>
                    <p>{c.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="story-meta" aria-hidden="true">
              <div className="story-dots"><span className="on" /><span /><span /></div>
              <div className="story-bar"><i /></div>
              <span className="story-hint">Gulir untuk lanjut</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
