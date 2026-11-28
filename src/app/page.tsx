import Link from 'next/link'
import Button from '@/components/Button'
import HeroArt from '@/components/HeroArt'
import ScoreBoard from '@/components/ScoreBoard'
import { PROJECTS, SITE } from '@/lib/data'

export default function Page() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div>
            <p className="eyebrow rise"><span className="dot" aria-hidden="true" />{SITE.city}</p>
            <h1 id="hero-title" className="rise" style={{ '--d': '.08s' } as React.CSSProperties}>
              {SITE.name}
              <span className="soft">{SITE.role}</span>
            </h1>
            <p className="lead rise" style={{ '--d': '.16s' } as React.CSSProperties}>
              Saya membangun situs dan aplikasi web dengan bantuan AI (Claude Code / Codex), lalu meninjau kodenya, mengujinya di HP, dan mengukur kecepatannya sebelum rilis.
            </p>
            <div className="cta-row rise" style={{ '--d': '.24s' } as React.CSSProperties}>
              <Button href="/proyek/" internal>Lihat proyek <span className="arrow" aria-hidden="true">→</span></Button>
              <Button href={SITE.otherDemo.url} variant="ghost">{SITE.otherDemo.label}</Button>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>

      <section className="section alt" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <p className="kicker">Karya nyata</p>
            <h2 id="work-title">Yang sudah saya kerjakan</h2>
            <p>Semua tautan di bawah bisa dibuka langsung. Tidak ada klien atau testimoni karangan.</p>
          </div>
          <div className="cards">
            {PROJECTS.map((p, i) => (
              <div key={p.slug} data-reveal>
                <article className="card">
                  <span className="tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  {p.url ? (
                    <a className="more" href={p.url}>{p.urlLabel} <span aria-hidden="true">↗</span></a>
                  ) : (
                    <Link className="more" href="/proyek/">Detail <span aria-hidden="true">→</span></Link>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <p className="kicker">Cara kerja</p>
            <h2 id="how-title">AI menulis draf, saya yang bertanggung jawab</h2>
          </div>
          <div className="steps">
            {[
              ['Brief jelas', 'Tujuan halaman, isi, dan batasan ditulis dulu sebelum kode dibuat.'],
              ['Bangun dengan AI', 'Claude Code / Codex menyusun komponen; saya membaca dan merapikan hasilnya.'],
              ['Uji dan ukur', 'Dicek di lebar HP 390 px, keyboard, gerak dikurangi, lalu diukur dengan Lighthouse.'],
            ].map(([t, d], i) => (
              <div key={t} data-reveal>
                <div className="step">
                  <b>{i + 1}</b>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="perf-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <p className="kicker">Performa</p>
            <h2 id="perf-title">Skor Lighthouse demo ini</h2>
            <p>Halaman diekspor statis, GSAP dimuat setelah tampilan pertama, animasi hanya memakai transform dan opacity.</p>
          </div>
          <div data-reveal><ScoreBoard /></div>
        </div>
      </section>

      <section className="section" aria-labelledby="next-title">
        <div className="wrap">
          <div data-reveal>
            <div className="callout">
              <div>
                <h2 id="next-title">Bandingkan dengan versi React</h2>
                <p>Isi yang sama, dibangun dengan React + Vite dan Motion (Framer Motion) untuk semua animasi.</p>
              </div>
              <div className="cta-row" style={{ marginTop: 0 }}>
                <Button href={SITE.otherDemo.url}>Buka demo React <span className="arrow" aria-hidden="true">→</span></Button>
                <Button href={SITE.repo} variant="ghost">Kode Next.js</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
