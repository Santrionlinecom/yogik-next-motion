# yogik-next-motion

Demo portofolio **Next.js (App Router, static export)** dengan **GSAP ScrollTrigger** untuk animasi scroll dan **Motion** untuk transisi halaman dan menu.

- Live: https://yogik-next-motion.pages.dev/
- Versi React + Vite (isi sama, semua animasi dengan Motion): https://yogik-react-motion.pages.dev/ · [repo](https://github.com/Santrionlinecom/yogik-react-motion)

## Yang didemokan
- Scroll reveal dengan `ScrollTrigger.batch`, progress bar scroll, parallax hero (scrub)
- Transisi halaman lewat `app/template.tsx` + Motion
- Menu hamburger seluler beranimasi (`AnimatePresence`), tombol dengan efek hover/tekan
- GSAP dimuat lewat `import()` setelah tampilan pertama, konten tetap terlihat bila JS gagal
- Hanya `transform` dan `opacity` yang dianimasikan
- `prefers-reduced-motion`: `gsap.matchMedia()` hanya menjalankan animasi saat `no-preference`, plus `MotionConfig reducedMotion="user"` dan CSS
- `output: 'export'` → HTML statis di `out/`, font sistem

## Jalankan
```bash
npm install
npm run dev
npm run build    # out/
```

Dibangun dengan bantuan AI (Claude Code / Codex), ditinjau dan diuji oleh Yogik Pratama Aprilian.
