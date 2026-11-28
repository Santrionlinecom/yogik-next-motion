import type { Metadata } from 'next'
import Split from '@/components/Split'
import ScoreBoard from '@/components/ScoreBoard'
import { PROCESS, SITE } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Proses',
  description: 'Cara Yogik Pratama Aprilian membuat demo ini dengan bantuan AI: brief, struktur halaman, kode dengan Claude Code/Codex, tinjauan kode, uji di HP dan reduced motion, ukur PageSpeed, rilis.',
  alternates: { canonical: '/proses/' },
}

const TESTS = [
  'Lebar 390 px (HP) dan 1366 px (laptop) di setiap rute, dengan Playwright.',
  'Tidak ada geser ke samping, tidak ada error di konsol.',
  'Menu HP bisa dibuka dan ditutup, termasuk dengan tombol Esc.',
  'Pemandu tur tidak menutupi tombol: posisinya dicek terhadap semua tombol yang terlihat.',
  'Mode gerak dikurangi (prefers-reduced-motion): pin, scrub, dan miring dimatikan; isi tetap lengkap.',
  'Buka langsung tiap alamat (bukan hanya dari menu) harus menjawab 200.',
]

const MOTION = [
  ['Hero bercerita', 'GSAP ScrollTrigger: pin + scrub tiga babak.'],
  ['Judul per kata', 'Kata-kata naik berurutan saat masuk layar (CSS + IntersectionObserver).'],
  ['Filter menu', 'Motion layout + AnimatePresence: kartu bergeser, tidak melompat.'],
  ['Galeri', 'Shared layout (layoutId) untuk lightbox, deretan geser dengan scroll-snap.'],
  ['Transisi halaman', 'Tirai dan fade lewat template.tsx di App Router.'],
  ['Tombol', 'Efek magnet (mouse) dan efek tekan (sentuh).'],
  ['Pemandu tur', 'Ganti pose sesuai bagian, menunjuk ke arah isi, bereaksi saat disapa.'],
]

export default function ProsesPage() {
  return (
    <>
      <section className="page-head" data-guide="head">
        <div className="wrap">
          <p className="kicker">Proses · di balik demo</p>
          <Split as="h1" mode="load" text="Cara saya membuat situs ini dengan AI" />
          <p className="lead">
            Saya {SITE.dev}, web developer dari Batu. AI menulis draf kode; saya yang menentukan struktur, membaca setiap perubahan, menguji di HP, dan bertanggung jawab atas hasilnya.
          </p>
        </div>
      </section>

      <section className="section pt0" data-guide="langkah" aria-labelledby="steps-title">
        <div className="wrap">
          <h2 id="steps-title" className="sr-only">Langkah kerja</h2>
          <ol className="psteps">
            {PROCESS.map((p, i) => (
              <li key={p.title} data-reveal>
                <span className="ps-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section alt" data-guide="uji" aria-labelledby="test-title">
        <div className="wrap split-cols">
          <div className="section-head">
            <p className="kicker">Uji di HP</p>
            <Split text="Yang saya cek sebelum rilis" id="test-title" />
          </div>
          <ul className="checks">
            {TESTS.map((t) => (
              <li key={t} data-reveal>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="motion-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Peta gerak</p>
            <Split text="Gerak apa dipakai di mana" id="motion-title" />
            <p data-reveal>Semua animasi hanya mengubah transform dan opacity, supaya tetap halus di HP kelas menengah.</p>
          </div>
          <dl className="mtable">
            {MOTION.map(([k, v]) => (
              <div key={k} data-reveal><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section alt" data-guide="skor" aria-labelledby="score-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Performa</p>
            <Split text="Skor PageSpeed beranda" id="score-title" />
          </div>
          <ScoreBoard />
        </div>
      </section>

      <section className="section" data-guide="kredit" aria-labelledby="credit-title">
        <div className="wrap">
          <div className="credit-card" data-reveal>
            <div>
              <h2 id="credit-title">Demo oleh {SITE.dev}</h2>
              <p>Lereng Merah adalah merek fiktif. Kode demo ini terbuka di GitHub.</p>
            </div>
            <div className="cta-row">
              <a className="btn btn-primary" href={SITE.linkedin} data-cta="">LinkedIn</a>
              <a className="btn btn-ghost" href={SITE.devSite} data-cta="">masyogik.santrionline.com</a>
              <a className="btn btn-ghost" href={SITE.repo} data-cta="">Kode di GitHub</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
