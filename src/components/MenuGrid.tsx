'use client'
import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import ProductCard from '@/components/ProductCard'
import { CATEGORIES, MENU, type Category } from '@/lib/data'

// Filter menu dengan animasi layout Motion: kartu bergeser ke posisi baru, tidak melompat.
export default function MenuGrid() {
  const [cat, setCat] = useState<Category | 'semua'>('semua')
  const items = cat === 'semua' ? MENU : MENU.filter((i) => i.cat === cat)
  return (
    <>
      <div className="chips" role="group" aria-label="Saring menu">
        {CATEGORIES.map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
            {cat === c.id && <m.span layoutId="chip-bg" className="chip-bg" transition={{ type: 'spring', stiffness: 500, damping: 36 }} />}
            <span className="chip-label">{c.label}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{items.length} item ditampilkan</p>
      <m.ul layout className="pgrid">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((it) => (
            <m.li
              key={it.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            >
              <ProductCard item={it} headingLevel={2} />
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>
    </>
  )
}
