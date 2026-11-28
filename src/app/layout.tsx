import type { Metadata, Viewport } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Motion from '@/components/MotionRoot'
import ScrollFx from '@/components/ScrollFx'

const BASE = 'https://yogik-next-motion.pages.dev'

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: 'Yogik Pratama Aprilian · Web developer berbantuan AI (demo Next.js)',
  description:
    'Portofolio Yogik Pratama Aprilian, web developer berbantuan AI dari Batu. Demo Next.js App Router dengan GSAP ScrollTrigger dan Motion: animasi scroll, transisi halaman, menu interaktif.',
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    url: BASE + '/',
    title: 'Yogik Pratama Aprilian · demo Next.js + GSAP',
    description: 'Portofolio web developer berbantuan AI dari Batu. Next.js, GSAP ScrollTrigger, Motion.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Yogik Pratama Aprilian, web developer berbantuan AI' }],
    locale: 'id_ID',
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <a className="skip" href="#main">Lewati ke konten</a>
        <Motion>
          <Header />
          {children}
          <Footer />
        </Motion>
        <ScrollFx />
      </body>
    </html>
  )
}
