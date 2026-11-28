'use client'
import { useRef } from 'react'
import Illo from '@/components/Illo'
import { rupiah, type MenuItem } from '@/lib/data'

// Kartu dengan efek miring mengikuti kursor (hanya mouse + gerak diizinkan). Hanya transform via variabel CSS.
export default function ProductCard({ item, headingLevel = 3 }: { item: MenuItem; headingLevel?: 2 | 3 }) {
  const ref = useRef<HTMLElement>(null)
  const allowed = useRef<boolean | null>(null)
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    if (allowed.current === null) allowed.current = !matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!allowed.current || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.setProperty('--ry', `${px * 10}deg`)
    ref.current.style.setProperty('--rx', `${-py * 10}deg`)
    ref.current.style.setProperty('--gx', `${(px + 0.5) * 100}%`)
    ref.current.style.setProperty('--gy', `${(py + 0.5) * 100}%`)
  }
  const onLeave = () => {
    ref.current?.style.setProperty('--rx', '0deg')
    ref.current?.style.setProperty('--ry', '0deg')
  }
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article ref={ref} className="pcard" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="pcard-art">
        <Illo kind={item.illo} tone={item.tone} />
      </div>
      <div className="pcard-body">
        <span className="pcard-cat">{item.cat === 'oleh-oleh' ? 'Oleh-oleh' : item.cat === 'minuman' ? 'Minuman' : 'Camilan'}</span>
        <H className="pcard-name">{item.name}</H>
        <p>{item.desc}</p>
        <p className="pcard-price">{rupiah(item.price)}</p>
      </div>
    </article>
  )
}
