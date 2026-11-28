import Button from '@/components/Button'

export default function NotFound() {
  return (
    <section className="page-head">
      <div className="wrap">
        <h1>Halaman tidak ditemukan</h1>
        <p className="lead">Alamat ini tidak ada di demo Lereng Merah.</p>
        <Button href="/" internal>← Kembali ke beranda</Button>
      </div>
    </section>
  )
}
