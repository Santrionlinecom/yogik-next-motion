import { Fragment, createElement } from 'react'

// Teks dipecah per kata di server. Tanpa JS / dengan gerak dikurangi, teks tampil biasa.
// Dengan gerak diizinkan, kata-kata naik berurutan saat masuk layar (CSS + IntersectionObserver).
type Props = { text: string; as?: 'h1' | 'h2' | 'h3' | 'p'; className?: string; id?: string; mode?: 'scroll' | 'load' }

export default function Split({ text, as = 'h2', className = '', id, mode = 'scroll' }: Props) {
  const words = text.split(' ')
  return createElement(
    as,
    { id, className: `split split-${mode} ${className}`.trim(), 'aria-label': text },
    words.map((w, i) => (
      <Fragment key={i}>
        <span className="w" aria-hidden="true" style={{ '--i': i } as React.CSSProperties}>{w}</span>
        {i < words.length - 1 ? ' ' : null}
      </Fragment>
    )),
  )
}
