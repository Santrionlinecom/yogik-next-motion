import type { Metadata } from 'next'
import MenuGrid from '@/components/MenuGrid'
import Split from '@/components/Split'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Menu Lereng Merah (kedai fiktif): jus dan teh apel, kopi lereng, pai dan strudel, serta oleh-oleh keripik, selai, dan dodol apel.',
  alternates: { canonical: '/menu/' },
}

export default function MenuPage() {
  return (
    <>
      <section className="page-head" data-guide="head">
        <div className="wrap">
          <p className="kicker">Menu</p>
          <Split as="h1" mode="load" text="Sedikit pilihan, semuanya dari dapur sendiri" />
          <p className="lead">Minuman, camilan, dan oleh-oleh berbahan apel Batu. Pilih kategori untuk menyaring.</p>
        </div>
      </section>
      <section className="section pt0" data-guide="grid" aria-label="Daftar menu">
        <div className="wrap">
          <MenuGrid />
        </div>
      </section>
      <section className="section pt0" data-guide="catatan" aria-labelledby="note-title">
        <div className="wrap">
          <div className="notice" data-reveal>
            <h2 id="note-title">Catatan</h2>
            <p>Lereng Merah adalah kedai fiktif untuk demo. Nama menu, deskripsi, dan harga adalah contoh isi, bukan daftar harga usaha nyata.</p>
          </div>
        </div>
      </section>
    </>
  )
}
