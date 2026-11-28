import Link from 'next/link'
import Button from '@/components/Button'
import HeroStory from '@/components/HeroStory'
import ProductCard from '@/components/ProductCard'
import Split from '@/components/Split'
import { BRAND, MENU, VALUES } from '@/lib/data'

const FEATURED = ['jus', 'pai', 'keripik']

export default function Page() {
  return (
    <>
      <HeroStory />

      <section className="section" data-guide="unggulan" aria-labelledby="fav-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Yang paling sering dipesan</p>
            <Split text="Tiga pilihan untuk kunjungan pertama" id="fav-title" />
            <p data-reveal>Kalau baru pertama datang, mulai dari sini. Semua dibuat di dapur kedai pada hari yang sama.</p>
          </div>
          <ul className="pgrid three">
            {MENU.filter((i) => FEATURED.includes(i.id)).map((it, i) => (
              <li key={it.id} data-reveal style={{ '--d': `${i * 80}ms` } as React.CSSProperties}>
                <ProductCard item={it} />
              </li>
            ))}
          </ul>
          <p className="more-row" data-reveal>
            <Link href="/menu/" className="text-link">Lihat semua menu <span aria-hidden="true">→</span></Link>
          </p>
        </div>
      </section>

      <section className="section alt" data-guide="nilai" aria-labelledby="val-title">
        <div className="wrap split-cols">
          <div className="section-head">
            <p className="kicker">Cara kami bekerja</p>
            <Split text="Kecil, dekat kebun, dan tidak buru-buru" id="val-title" />
            <p data-reveal>Lereng Merah sengaja tetap kecil supaya setiap gelas dan setiap pai bisa diperhatikan.</p>
          </div>
          <ol className="values">
            {VALUES.map((v, i) => (
              <li key={v.title} data-reveal style={{ '--d': `${i * 90}ms` } as React.CSSProperties}>
                <span className="v-n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" data-guide="kunjungi" aria-labelledby="visit-title">
        <div className="wrap">
          <div className="visit" data-reveal>
            <div className="visit-art" aria-hidden="true" data-parallax="16">
              <svg viewBox="0 0 300 200">
                <path d="M0 150 L80 60 L140 110 L200 50 L300 150z" fill="#ffffff" opacity=".18" />
                <path d="M0 170 Q90 120 170 150 T300 140 V200 H0z" fill="#ffffff" opacity=".28" />
                <circle cx="230" cy="54" r="20" fill="#ffffff" opacity=".5" />
              </svg>
            </div>
            <div className="visit-copy">
              <Split text="Mampir sore ini?" id="visit-title" className="on-dark" />
              <p>{BRAND.address}. Buka Selasa sampai Minggu, Senin tutup.</p>
            </div>
            <div className="cta-row">
              <Button href="/kontak/" internal variant="light" magnetic>Lihat jam buka <span className="arrow" aria-hidden="true">→</span></Button>
              <Button href="/galeri/" internal variant="ghost">Intip suasana</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
