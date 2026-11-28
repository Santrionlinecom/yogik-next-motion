import type { Metadata } from 'next'
import Carousel from '@/components/Carousel'
import GalleryGrid from '@/components/GalleryGrid'
import Split from '@/components/Split'

export const metadata: Metadata = {
  title: 'Galeri',
  description: 'Galeri suasana Lereng Merah (kedai fiktif): deretan geser dan grid yang membesar dengan animasi shared layout.',
  alternates: { canonical: '/galeri/' },
}

export default function GaleriPage() {
  return (
    <>
      <section className="page-head" data-guide="head">
        <div className="wrap">
          <p className="kicker">Galeri</p>
          <Split as="h1" mode="load" text="Suasana kebun, dapur, dan teras" />
          <p className="lead">Semua gambar di halaman ini adalah ilustrasi pengganti foto, karena kedainya fiktif.</p>
        </div>
      </section>
      <section className="section pt0" aria-label="Deretan suasana">
        <div className="wrap">
          <Carousel />
        </div>
      </section>
      <section className="section alt" data-guide="grid" aria-labelledby="grid-title">
        <div className="wrap">
          <div className="section-head">
            <Split text="Ketuk untuk memperbesar" id="grid-title" />
          </div>
          <GalleryGrid />
        </div>
      </section>
    </>
  )
}
