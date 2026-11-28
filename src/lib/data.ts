// Lereng Merah adalah merek FIKTIF untuk keperluan demo. Menu, harga, alamat,
// dan ilustrasi bukan milik usaha nyata.

export const SITE = {
  base: 'https://demo-next.santrionline.com',
  dev: 'Yogik Pratama Aprilian',
  devRole: 'Web developer berbantuan AI, Batu',
  devSite: 'https://masyogik.santrionline.com/',
  linkedin: 'https://www.linkedin.com/in/yogik-pratama',
  repo: 'https://github.com/Santrionlinecom/yogik-next-motion',
  otherDemo: { label: 'Demo React', url: 'https://demo-react.santrionline.com/' },
  otherRepo: 'https://github.com/Santrionlinecom/yogik-react-motion',
  stack: 'Next.js 16 App Router (static export), GSAP ScrollTrigger, Motion',
}

export const BRAND = {
  name: 'Lereng Merah',
  tagline: 'Kopi lereng & olahan apel Batu',
  address: 'Jl. Contoh Lereng No. 12, Kota Batu',
  hours: [
    ['Selasa – Jumat', '10.00 – 21.00'],
    ['Sabtu – Minggu', '08.00 – 22.00'],
    ['Senin', 'Tutup'],
  ] as [string, string][],
}

export const NAV = [
  { href: '/', label: 'Beranda' },
  { href: '/menu/', label: 'Menu' },
  { href: '/cerita/', label: 'Cerita' },
  { href: '/galeri/', label: 'Galeri' },
  { href: '/kontak/', label: 'Kontak' },
  { href: '/proses/', label: 'Proses' },
]

export type Category = 'minuman' | 'camilan' | 'oleh-oleh'
export type IlloKind = 'cup' | 'glass' | 'tea' | 'pie' | 'roll' | 'bag' | 'jar' | 'box'

export type MenuItem = {
  id: string
  name: string
  cat: Category
  price: number
  desc: string
  illo: IlloKind
  tone: 'red' | 'green' | 'ink'
}

export const CATEGORIES: { id: Category | 'semua'; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'minuman', label: 'Minuman' },
  { id: 'camilan', label: 'Camilan' },
  { id: 'oleh-oleh', label: 'Oleh-oleh' },
]

export const MENU: MenuItem[] = [
  { id: 'jus', name: 'Jus Apel Manalagi', cat: 'minuman', price: 18000, desc: 'Diperas saat dipesan, tanpa tambahan gula.', illo: 'glass', tone: 'green' },
  { id: 'kopi', name: 'Kopi Susu Lereng', cat: 'minuman', price: 22000, desc: 'Robusta lereng Arjuno, susu segar, gula aren terpisah.', illo: 'cup', tone: 'ink' },
  { id: 'teh', name: 'Teh Apel Kayu Manis', cat: 'minuman', price: 16000, desc: 'Irisan apel kering diseduh bersama kayu manis.', illo: 'tea', tone: 'red' },
  { id: 'pai', name: 'Pai Apel Panggang', cat: 'camilan', price: 25000, desc: 'Kulit renyah, isi apel anna yang sedikit asam.', illo: 'pie', tone: 'red' },
  { id: 'strudel', name: 'Strudel Apel', cat: 'camilan', price: 28000, desc: 'Dilipat tipis, disajikan hangat dengan kayu manis.', illo: 'roll', tone: 'green' },
  { id: 'keripik', name: 'Keripik Apel 100 g', cat: 'oleh-oleh', price: 20000, desc: 'Digoreng vakum, renyah tanpa terlalu manis.', illo: 'bag', tone: 'red' },
  { id: 'selai', name: 'Selai Apel 200 ml', cat: 'oleh-oleh', price: 32000, desc: 'Dimasak pelan, cocok untuk roti dan yoghurt.', illo: 'jar', tone: 'green' },
  { id: 'dodol', name: 'Dodol Apel', cat: 'oleh-oleh', price: 24000, desc: 'Kenyal, dibungkus satu-satu, tahan sampai rumah.', illo: 'box', tone: 'ink' },
]

export const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID')

export const CHAPTERS = [
  { n: '01', title: 'Dipetik pagi', text: 'Apel manalagi dan anna dipetik dari kebun mitra sebelum matahari tinggi.' },
  { n: '02', title: 'Diolah hari itu', text: 'Dicuci, diiris, lalu jadi jus, selai, dan keripik di dapur belakang kedai.' },
  { n: '03', title: 'Sampai di mejamu', text: 'Disajikan bersama kopi lereng, atau dibungkus rapi untuk oleh-oleh.' },
]

export const STORY = [
  { when: 'Babak 1', title: 'Dari teras rumah', text: 'Dalam cerita demo ini, kedai bermula dari meja kecil di teras: jus apel dan pisang goreng untuk tetangga yang pulang dari kebun.' },
  { when: 'Babak 2', title: 'Dapur kecil, menu pendek', text: 'Menu sengaja dibuat pendek. Lebih baik delapan hal yang dibuat sungguh-sungguh daripada tiga puluh yang setengah hati.' },
  { when: 'Babak 3', title: 'Kerja sama dengan kebun', text: 'Apel dibeli langsung dari kebun sekitar. Apel yang kurang cantik untuk dijual utuh tetap terpakai untuk selai dan keripik.' },
  { when: 'Babak 4', title: 'Oleh-oleh yang tahan perjalanan', text: 'Kemasan diuji sederhana: dibawa naik motor ke Malang dan kembali, isinya harus tetap utuh.' },
]

export const VALUES = [
  { title: 'Bahan dekat', text: 'Apel dari kebun sekitar Batu, kopi dari lereng Arjuno.' },
  { title: 'Menu pendek', text: 'Sedikit pilihan, semuanya dibuat di dapur sendiri.' },
  { title: 'Tidak boros', text: 'Apel yang tidak cantik tetap diolah jadi selai dan keripik.' },
]

export type Scene = 'kebun' | 'dapur' | 'meja' | 'rak' | 'seduh' | 'oven' | 'teras' | 'kemas'
export type Shot = { id: string; title: string; caption: string; scene: Scene; wide?: boolean }

export const GALLERY: Shot[] = [
  { id: 'g1', title: 'Kebun pagi', caption: 'Barisan pohon apel di lereng, sebelum panen.', scene: 'kebun', wide: true },
  { id: 'g2', title: 'Dapur belakang', caption: 'Meja kerja tempat apel diiris dan dimasak.', scene: 'dapur' },
  { id: 'g3', title: 'Meja depan', caption: 'Kopi susu dan pai apel untuk satu orang.', scene: 'meja' },
  { id: 'g4', title: 'Rak oleh-oleh', caption: 'Keripik, selai, dan dodol di rak dekat kasir.', scene: 'rak' },
  { id: 'g5', title: 'Seduh manual', caption: 'Kopi lereng diseduh pelan di bar.', scene: 'seduh', wide: true },
  { id: 'g6', title: 'Keluar oven', caption: 'Pai apel yang baru matang.', scene: 'oven' },
  { id: 'g7', title: 'Teras sore', caption: 'Bangku kayu menghadap gunung.', scene: 'teras' },
  { id: 'g8', title: 'Siap dibawa', caption: 'Kemasan kardus untuk perjalanan.', scene: 'kemas' },
]

export const PROCESS = [
  { title: 'Brief', text: 'Saya tulis tujuan situs dalam satu halaman: siapa pengunjungnya, apa yang harus mereka lakukan (datang, lihat menu, bawa oleh-oleh), dan batasannya (cepat di HP, menghormati pengaturan gerak dikurangi).' },
  { title: 'Struktur halaman', text: 'Saya susun daftar rute dan bagian tiap halaman sebelum ada kode. Untuk demo ini: Beranda, Menu, Cerita, Galeri, Kontak, dan halaman Proses ini.' },
  { title: 'Prompt dan kode dengan AI', text: 'Saya minta Claude Code atau Codex menulis komponen per bagian dengan aturan yang jelas: hanya animasikan transform dan opacity, isi tetap ada di HTML, dan semua gerak punya versi diam.' },
  { title: 'Tinjau kode', text: 'Saya baca setiap perubahan sebelum dipakai. Yang sering saya buang: animasi yang menyembunyikan isi sebelum JavaScript jalan, efek yang berlebihan, dan dependensi yang tidak perlu.' },
  { title: 'Uji di HP dan mode gerak dikurangi', text: 'Tiap rute saya cek di lebar 390 px dan 1366 px dengan Playwright: tidak ada geser ke samping, tidak ada error di konsol, menu bisa dibuka, dan pemandu tidak menutupi tombol. Lalu saya ulangi dengan prefers-reduced-motion aktif.' },
  { title: 'Ukur PageSpeed', text: 'Setelah rilis saya ukur beranda di pagespeed.web.dev untuk mobile dan desktop. Kalau skornya turun, saya cari penyebabnya dulu sebelum menambah fitur.' },
  { title: 'Rilis', text: 'Kode masuk lewat cabang Git, digabung ke main, lalu situs statis diunggah ke Cloudflare Pages. Alamatnya tetap sama, jadi tautan yang sudah dibagikan tidak putus.' },
]

export type Scores = { performance: number; accessibility: number; bestPractices: number; seo: number }

// Diisi dari pengukuran nyata pada URL live.
export const MEASURED: { tool: string; date: string; mobile: Scores | null; desktop: Scores | null } = {
  tool: 'PageSpeed Insights (pagespeed.web.dev)',
  date: '28 November 2026',
  mobile: { performance: 99, accessibility: 100, bestPractices: 100, seo: 100 },
  desktop: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
}
