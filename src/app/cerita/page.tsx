import type { Metadata } from 'next'
import Split from '@/components/Split'
import { STORY, VALUES } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Cerita',
  description: 'Cerita (fiktif) kedai Lereng Merah: dari meja kecil di teras sampai rak oleh-oleh, dengan garis waktu yang terisi mengikuti scroll.',
  alternates: { canonical: '/cerita/' },
}

export default function CeritaPage() {
  return (
    <>
      <section className="page-head" data-guide="head">
        <div className="wrap">
          <p className="kicker">Cerita</p>
          <Split as="h1" mode="load" text="Dari meja kecil di teras" />
          <p className="lead">Cerita singkat kedai ini, ditulis sebagai contoh isi untuk merek fiktif.</p>
        </div>
      </section>
      <section className="section pt0" data-guide="timeline" aria-label="Garis waktu">
        <div className="wrap">
          <div className="timeline">
          <span className="tl-track" aria-hidden="true"><span className="tl-fill" data-scrub-line /></span>
          <ol className="tl-list">
            {STORY.map((s) => (
              <li key={s.title} className="tl-item" data-reveal>
                <span className="tl-dot" aria-hidden="true" />
                <p className="tl-when">{s.when}</p>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>
      <section className="section alt" data-guide="nilai" aria-labelledby="nilai-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Yang kami jaga</p>
            <Split text="Tiga hal yang tidak berubah" id="nilai-title" />
          </div>
          <ul className="vcards">
            {VALUES.map((v, i) => (
              <li key={v.title} data-reveal style={{ '--d': `${i * 90}ms` } as React.CSSProperties}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
