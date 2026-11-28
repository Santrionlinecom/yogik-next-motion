import type { Metadata, Viewport } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MotionRoot from '@/components/MotionRoot'
import ScrollFx from '@/components/ScrollFx'
import Guide from '@/components/Guide'
import { SITE } from '@/lib/data'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.base),
  title: { default: 'Lereng Merah · Kopi lereng & olahan apel Batu (demo Next.js)', template: '%s · Lereng Merah (demo)' },
  description:
    'Situs contoh untuk kedai fiktif Lereng Merah di Batu. Dibuat Yogik Pratama Aprilian dengan Next.js, GSAP ScrollTrigger, dan Motion: hero bercerita, filter menu beranimasi, galeri, transisi halaman, dan pemandu tur interaktif.',
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    url: SITE.base + '/',
    siteName: 'Lereng Merah (demo)',
    title: 'Lereng Merah · demo situs klien Next.js + GSAP + Motion',
    description: 'Situs contoh kedai fiktif di Batu, dengan pemandu tur interaktif. Oleh Yogik Pratama Aprilian.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Lereng Merah, demo situs klien oleh Yogik Pratama Aprilian' }],
    locale: 'id_ID',
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1 }

// Kelas awal: "motion-ok" hanya bila gerak diizinkan; dilepas lagi bila skrip efek tidak jalan dalam 4 detik.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{if(matchMedia('(prefers-reduced-motion: no-preference)').matches){d.classList.add('motion-ok');setTimeout(function(){if(!window.__fx)d.classList.remove('motion-ok')},4000)}}catch(e){}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip" href="#main">Lewati ke konten</a>
        <MotionRoot>
          <Header />
          {children}
          <Footer />
          <Guide />
        </MotionRoot>
        <ScrollFx />
      </body>
    </html>
  )
}
