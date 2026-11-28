// Naskah "Mode tur developer": pemandu menjelaskan pilihan desain & gerak
// di tiap bagian. Kunci = nilai atribut data-guide pada elemen halaman.

export type Pose =
  | 'salam' | 'sapa' | 'kiri' | 'kanan' | 'silakan' | 'ide' | 'laptop'
  | 'ponsel' | 'pikir' | 'jempol' | 'dadah' | 'tawa' | 'teh' | 'ok'

// Lebar asli WebP (tinggi semua 432 px) supaya <img> punya rasio yang benar.
export const POSE_W: Record<Pose, number> = {
  salam: 250, sapa: 315, kiri: 359, kanan: 304, silakan: 365, ide: 292, laptop: 297,
  ponsel: 279, pikir: 250, jempol: 319, dadah: 268, tawa: 257, teh: 289, ok: 286,
}

// Pose yang menunjuk ke kiri layar; dicerminkan ke pose "kanan" bila pemandu pindah ke sisi kiri.
export const POINTS_LEFT: Pose[] = ['kiri', 'silakan']

export type Line = { pose: Pose; text: string }

export const GREETING: Line = {
  pose: 'salam',
  text: 'Assalamu’alaikum, saya Yogik. Ini situs contoh untuk kedai fiktif. Gulir pelan, saya jelaskan pilihan gerak di tiap bagian.',
}

export const REACTIONS: Line[] = [
  { pose: 'jempol', text: 'Siap. Lanjut gulir, saya ikut di pojok ini.' },
  { pose: 'tawa', text: 'Hehe, saya cuma ilustrasi, tapi senang disapa.' },
  { pose: 'dadah', text: 'Halo juga! Tombol × di sebelah saya untuk menyembunyikan tur.' },
  { pose: 'ok', text: 'Kalau HP Anda meminta gerak dikurangi, saya tetap muncul, hanya tanpa gerakan.' },
]

export const SCRIPTS: Record<string, Record<string, Line>> = {
  '/': {
    hero: { pose: 'kiri', text: 'Bagian atas ini di-pin dengan GSAP ScrollTrigger. Ceritanya maju mengikuti scroll Anda, bukan diputar otomatis.' },
    unggulan: { pose: 'silakan', text: 'Kartu produk sedikit miring mengikuti kursor. Di HP efek miring dimatikan, cukup efek tekan saat diketuk.' },
    nilai: { pose: 'ide', text: 'Judul muncul per kata supaya mata membaca berurutan. Yang dianimasikan hanya transform dan opacity, jadi tetap ringan.' },
    kunjungi: { pose: 'jempol', text: 'Tombol utama punya efek magnet kecil di desktop. Saya pastikan saya tidak menutupi tombol ini di layar 390 px.' },
  },
  '/menu/': {
    head: { pose: 'kiri', text: 'Halaman menu. Filternya memakai animasi layout dari Motion: kartu bergeser ke posisi baru, tidak melompat.' },
    grid: { pose: 'ok', text: 'Coba pilih “Minuman”. Urutan fokus keyboard tetap mengikuti urutan kartu yang terlihat.' },
    catatan: { pose: 'teh', text: 'Menu dan harga di sini fiktif, hanya contoh isi untuk demo.' },
  },
  '/cerita/': {
    head: { pose: 'pikir', text: 'Halaman cerita memakai garis waktu. Garisnya terisi mengikuti scroll, jadi pembaca tahu sudah sampai mana.' },
    timeline: { pose: 'kiri', text: 'Isi tiap babak sudah ada di HTML sejak awal. Animasinya hanya menambah, jadi tetap terbaca kalau JavaScript gagal.' },
    nilai: { pose: 'ide', text: 'Tiga kartu nilai muncul bergantian dengan jeda pendek. Jedanya kecil supaya tidak terasa menunggu.' },
  },
  '/galeri/': {
    head: { pose: 'ponsel', text: 'Deretan di bawah bisa digeser dengan jari. Di desktop ada tombol panah, dan bisa juga diseret dengan mouse.' },
    grid: { pose: 'silakan', text: 'Ketuk satu gambar: ia membesar dari posisinya sendiri (shared layout Motion). Tekan Esc untuk menutup.' },
  },
  '/kontak/': {
    head: { pose: 'sapa', text: 'Formulir ini demo: pesan tidak dikirim ke mana pun. Validasinya berjalan di peramban.' },
    form: { pose: 'kiri', text: 'Pesan kesalahan muncul di bawah kolomnya dan ikut dibacakan pembaca layar.' },
    info: { pose: 'ok', text: 'Jam buka dan alamat ditulis sebagai teks biasa, bukan gambar, supaya bisa disalin dan terbaca mesin pencari.' },
  },
  '/proses/': {
    head: { pose: 'laptop', text: 'Ini cara saya membuat situs ini dengan bantuan AI, dari brief sampai rilis.' },
    langkah: { pose: 'kiri', text: 'AI menulis draf kode, tapi setiap perubahan saya baca dan uji sendiri sebelum dipakai.' },
    uji: { pose: 'ponsel', text: 'Sebelum rilis saya cek di lebar 390 px dan dengan mode gerak dikurangi.' },
    skor: { pose: 'jempol', text: 'Angka ini hasil ukur PageSpeed sungguhan pada beranda yang sudah live, bukan angka karangan.' },
    kredit: { pose: 'dadah', text: 'Terima kasih sudah ikut tur. Tautan kode dan kontak saya ada di bagian ini.' },
  },
}

export const ALL_POSES = Object.keys(POSE_W) as Pose[]
