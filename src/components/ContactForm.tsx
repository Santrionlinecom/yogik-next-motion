'use client'
import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'

type Errors = Partial<Record<'nama' | 'kontak' | 'pesan', string>>

// Formulir demo: validasi di peramban, tidak mengirim data ke mana pun.
export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const nama = String(f.get('nama') || '').trim()
    const kontak = String(f.get('kontak') || '').trim()
    const pesan = String(f.get('pesan') || '').trim()
    const err: Errors = {}
    if (nama.length < 2) err.nama = 'Tulis nama Anda (minimal 2 huruf).'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontak) && !/^[0-9+ ()-]{8,}$/.test(kontak)) err.kontak = 'Tulis email atau nomor HP yang valid.'
    if (pesan.length < 10) err.pesan = 'Pesan minimal 10 karakter.'
    setErrors(err)
    if (Object.keys(err).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(err)[0]}"]`)
      first?.focus()
      setSent(false)
      return
    }
    setSent(true)
    e.currentTarget.reset()
  }

  const field = (name: keyof Errors, label: string, el: React.ReactNode) => (
    <div className={`field${errors[name] ? ' has-err' : ''}`}>
      <label htmlFor={`f-${name}`}>{label}</label>
      {el}
      <AnimatePresence>
        {errors[name] && (
          <m.p id={`e-${name}`} className="err" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {errors[name]}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  )

  const aria = (name: keyof Errors) => ({ 'aria-invalid': !!errors[name] || undefined, 'aria-describedby': errors[name] ? `e-${name}` : undefined })

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {field('nama', 'Nama', <input id="f-nama" name="nama" autoComplete="name" {...aria('nama')} />)}
      {field('kontak', 'Email atau nomor HP', <input id="f-kontak" name="kontak" autoComplete="email" inputMode="email" {...aria('kontak')} />)}
      {field('pesan', 'Pesan (pesanan rombongan, pertanyaan menu, dll.)', <textarea id="f-pesan" name="pesan" rows={4} {...aria('pesan')} />)}
      <div className="form-foot">
        <m.button type="submit" className="btn btn-primary" whileTap={{ scale: 0.95 }}>Kirim pesan</m.button>
        <p className="muted small">Demo: pesan tidak dikirim atau disimpan.</p>
      </div>
      <div role="status" aria-live="polite">
        <AnimatePresence>
          {sent && (
            <m.p className="ok-msg" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              Terima kasih. Di situs sungguhan pesan ini akan diteruskan ke pemilik kedai; di demo ini tidak ada yang dikirim.
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}
