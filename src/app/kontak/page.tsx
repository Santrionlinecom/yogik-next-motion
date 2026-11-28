import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'
import Split from '@/components/Split'
import { BRAND } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Kontak',
  description: 'Jam buka, alamat contoh, dan formulir demo Lereng Merah (kedai fiktif di Batu).',
  alternates: { canonical: '/kontak/' },
}

export default function KontakPage() {
  return (
    <>
      <section className="page-head" data-guide="head">
        <div className="wrap">
          <p className="kicker">Kontak</p>
          <Split as="h1" mode="load" text="Tanya dulu, atau langsung mampir" />
          <p className="lead">Untuk pesanan rombongan atau oleh-oleh dalam jumlah banyak, kirim pesan lewat formulir di bawah.</p>
        </div>
      </section>
      <section className="section pt0">
        <div className="wrap contact-grid">
          <div data-guide="form">
            <h2 className="h3">Kirim pesan</h2>
            <ContactForm />
          </div>
          <aside className="info" data-guide="info" aria-labelledby="info-title">
            <h2 id="info-title" className="h3">Jam buka</h2>
            <dl className="hours">
              {BRAND.hours.map(([d, h]) => (
                <div key={d}><dt>{d}</dt><dd>{h}</dd></div>
              ))}
            </dl>
            <h2 className="h3">Alamat</h2>
            <p>{BRAND.address} <span className="muted">(alamat contoh)</span></p>
            <div className="mapcard" aria-hidden="true">
              <svg viewBox="0 0 300 160">
                <rect width="300" height="160" fill="#eef0f3" />
                <path d="M0 110 Q90 70 160 100 T300 80" stroke="#fff" strokeWidth="14" fill="none" />
                <path d="M120 0 L140 160" stroke="#fff" strokeWidth="10" />
                <path d="M0 40 L300 60" stroke="#fff" strokeWidth="6" />
                <circle cx="150" cy="78" r="16" fill="#b4232f" opacity=".18" />
                <path d="M150 54c-9 0-15 7-15 15 0 11 15 24 15 24s15-13 15-24c0-8-6-15-15-15z" fill="#b4232f" />
                <circle cx="150" cy="69" r="5" fill="#fff" />
              </svg>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
