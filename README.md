# yogik-next-motion

Situs contoh untuk klien **fiktif** "Lereng Merah" (kedai kopi & olahan apel di Batu), dibangun dengan **Next.js 16 App Router (static export)**, **GSAP ScrollTrigger**, dan **Motion**. Ilustrasi karakter pemilik (Yogik) berperan sebagai pemandu "Mode tur developer" yang menjelaskan pilihan desain dan gerak di tiap bagian.

- Live: https://demo-next.santrionline.com/
- Versi React + Vite: https://demo-react.santrionline.com/ · [repo](https://github.com/Santrionlinecom/yogik-react-motion)

> Lereng Merah adalah merek fiktif. Menu, harga, alamat, dan ilustrasi bukan milik usaha nyata.

## Rute
`/` Beranda · `/menu/` · `/cerita/` · `/galeri/` · `/kontak/` · `/proses/` (cara kerja dengan AI + skor PageSpeed)

## Yang didemokan
- **Hero bercerita**: GSAP ScrollTrigger `pin` + `scrub` tiga babak (apel → diiris → jadi selai & kopi). Hanya di-pin bila muat satu layar; tanpa JS / gerak dikurangi tampil sebagai daftar.
- **Teks per kata** (`Split`): kata naik berurutan; dirender di server sehingga tetap terbaca tanpa JS.
- **Filter menu**: Motion `layout` + `AnimatePresence mode="popLayout"`, chip aktif dengan `layoutId`.
- **Kartu miring** mengikuti kursor (hanya mouse), efek tekan di layar sentuh.
- **Galeri**: deretan scroll-snap (geser jari, tombol panah, keyboard, seret mouse) + lightbox shared layout (`layoutId`), Esc menutup, fokus kembali.
- **Transisi halaman**: tirai + fade lewat `app/template.tsx`; menu HP beranimasi, tombol magnet.
- **Pemandu tur** (`src/components/Guide.tsx`, naskah di `src/lib/guide.ts`): 14 pose WebP (±12 KB), ganti pose & kalimat per bagian (IntersectionObserver), menunjuk ke arah isi, bereaksi saat disentuh/di-hover, `aria-live`, bisa disembunyikan (tombol × / "Mode tur" di header, tersimpan di localStorage). Ia memeriksa posisi semua tombol yang terlihat dan menutup gelembung, pindah sisi, atau menyingkir agar tidak menutupi tombol.
- Hanya `transform` dan `opacity` yang dianimasikan; `prefers-reduced-motion` mematikan pin/scrub/miring/bob, pemandu tetap jalan tanpa gerak.
- GSAP dan fitur Motion dimuat asinkron; pemandu dipasang saat browser idle.

## Jalankan & uji
```bash
npm install
npm run build                     # out/
python3 -m http.server 8817 --directory out
python3 scripts/qa.py http://localhost:8817   # Playwright: 6 rute × 1366/390 × normal/reduced-motion
```

Dibangun dengan bantuan AI (Claude Code / Codex), ditinjau dan diuji oleh Yogik Pratama Aprilian.
