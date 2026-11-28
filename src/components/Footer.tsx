import Link from 'next/link'
import { BRAND, NAV, SITE } from '@/lib/data'
import Logo from '@/components/Logo'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <div className="foot-logo"><Logo size={30} /> <strong>{BRAND.name}</strong></div>
          <p>{BRAND.tagline}. {BRAND.address}.</p>
          <p className="fiction">
            <strong>Merek fiktif.</strong> Lereng Merah dibuat khusus untuk demo ini. Menu, harga, alamat, dan ilustrasi
            bukan milik usaha nyata, dan tidak ada testimoni atau angka penjualan yang dikarang.
          </p>
        </div>
        <nav aria-label="Navigasi kaki" className="foot-links">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
        <div className="credit">
          <p>
            Demo oleh <a href={SITE.devSite}>{SITE.dev}</a>, {SITE.devRole}.
          </p>
          <p>Dibangun dengan bantuan AI (Claude Code / Codex), ditinjau dan diuji sendiri. {SITE.stack}.</p>
          <div className="foot-links">
            <a href={SITE.linkedin}>LinkedIn</a>
            <a href={SITE.repo}>Kode demo ini (GitHub)</a>
            <a href={SITE.otherDemo.url}>{SITE.otherDemo.label}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
