import type { Metadata } from 'next'
import Button from '@/components/Button'
import { PROJECTS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Proyek · Yogik Pratama Aprilian (demo Next.js)',
  description: 'Detail proyek Yogik Pratama Aprilian: SantriOnline, situs layanan, plugin open-source hermes-memory-tidy, dan juara 1 lomba SEO 2019.',
  alternates: { canonical: '/proyek/' },
  openGraph: { url: 'https://yogik-next-motion.pages.dev/proyek/' },
}

export default function Page() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div data-reveal>
            <p className="kicker">Proyek</p>
            <h1>Detail pekerjaan</h1>
            <p>Ringkasan tiap proyek: apa itu, apa yang saya kerjakan, dan teknologi yang dipakai.</p>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 8 }}>
        <div className="wrap">
          {PROJECTS.map((p) => (
            <article className="project" key={p.slug} data-reveal>
              <div className="meta">{p.tag}</div>
              <div>
                <h2>{p.title}</h2>
                <p>{p.summary}</p>
                <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <div className="stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                {p.url ? <a href={p.url}>{p.urlLabel} ↗</a> : <span className="meta">{p.urlLabel}</span>}
              </div>
            </article>
          ))}
          <div className="cta-row">
            <Button href="/" internal>← Kembali ke beranda</Button>
          </div>
        </div>
      </section>
    </>
  )
}
