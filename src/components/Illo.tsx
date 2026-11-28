import type { IlloKind } from '@/lib/data'

const TONES = {
  red: { main: '#b4232f', soft: '#fbe9eb', mid: '#e8a3aa' },
  green: { main: '#1d6b45', soft: '#e6f3ec', mid: '#9fd0b4' },
  ink: { main: '#1b1d22', soft: '#eef0f3', mid: '#b9bec8' },
}

// Ilustrasi produk sederhana (SVG, beberapa ratus byte) sebagai pengganti foto.
export default function Illo({ kind, tone }: { kind: IlloKind; tone: keyof typeof TONES }) {
  const t = TONES[tone]
  const W = '#ffffff'
  return (
    <svg viewBox="0 0 200 150" className="illo" aria-hidden="true" focusable="false">
      <rect width="200" height="150" fill={t.soft} />
      <circle cx="150" cy="30" r="46" fill={W} opacity=".55" />
      <ellipse cx="100" cy="128" rx="62" ry="8" fill={t.main} opacity=".12" />
      {kind === 'cup' && (
        <g>
          <ellipse cx="100" cy="122" rx="48" ry="9" fill={W} stroke={t.mid} strokeWidth="2" />
          <path d="M66 70h68l-6 44a10 10 0 0 1-10 8H82a10 10 0 0 1-10-8z" fill={t.main} />
          <path d="M134 80c14 0 16 22 0 24" fill="none" stroke={t.main} strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="100" cy="70" rx="34" ry="6" fill="#c9a27a" />
          <path d="M88 52c-6-8 6-12 0-22M104 52c-6-8 6-12 0-22" stroke={t.mid} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )}
      {kind === 'glass' && (
        <g>
          <path d="M74 44h52l-8 78H82z" fill={W} stroke={t.mid} strokeWidth="2" />
          <path d="M77 66h46l-6 56H83z" fill="#cfe8a8" />
          <path d="M112 30l-6 60" stroke={t.main} strokeWidth="4" strokeLinecap="round" />
          <path d="M120 44a14 14 0 0 1 22 6l-22 4z" fill="#b4232f" />
          <path d="M122 46a10 10 0 0 1 16 4" fill="none" stroke="#fff" strokeWidth="2" />
        </g>
      )}
      {kind === 'tea' && (
        <g>
          <circle cx="98" cy="92" r="30" fill={t.main} />
          <rect x="84" y="56" width="28" height="9" rx="4" fill={t.main} />
          <circle cx="98" cy="54" r="5" fill={t.main} />
          <path d="M126 86c14-2 18-10 22-18" stroke={t.main} strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M70 80c-14 0-14 26 2 26" stroke={t.main} strokeWidth="6" fill="none" />
          <path d="M80 82c4-6 10-9 16-9" stroke={W} strokeWidth="3" strokeLinecap="round" opacity=".55" fill="none" />
        </g>
      )}
      {kind === 'pie' && (
        <g>
          <ellipse cx="100" cy="104" rx="56" ry="18" fill="#c58b55" />
          <ellipse cx="100" cy="96" rx="56" ry="18" fill="#e3b07c" />
          <path d="M60 92l70 14M70 84l66 16M88 80l52 12M60 100l40-20M80 108l44-26M108 110l30-18" stroke="#c58b55" strokeWidth="4" strokeLinecap="round" />
          <circle cx="146" cy="60" r="12" fill={t.main} />
          <path d="M146 48c2-6 7-8 10-8" stroke="#1d6b45" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )}
      {kind === 'roll' && (
        <g>
          <rect x="48" y="78" width="104" height="38" rx="19" fill="#e3b07c" />
          <path d="M70 80l-8 34M92 80l-8 34M114 80l-8 34M136 80l-8 34" stroke="#c58b55" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="97" r="13" fill="#f3d2a8" />
          <circle cx="60" cy="97" r="6" fill={t.main} opacity=".7" />
          <path d="M70 72c10-4 20-4 30 0" stroke={W} strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
      {kind === 'bag' && (
        <g>
          <path d="M70 46h60l6 76H64z" fill={t.main} />
          <path d="M70 46h60v8H70z" fill={W} opacity=".35" />
          <circle cx="100" cy="88" r="16" fill={W} />
          <circle cx="100" cy="90" r="9" fill={t.main} />
          <path d="M100 81c1-4 4-6 7-6" stroke="#1d6b45" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M78 110h44" stroke={W} strokeWidth="3" opacity=".6" strokeLinecap="round" />
        </g>
      )}
      {kind === 'jar' && (
        <g>
          <rect x="72" y="46" width="56" height="14" rx="4" fill={t.main} />
          <path d="M70 62h60v52a10 10 0 0 1-10 10H80a10 10 0 0 1-10-10z" fill="#e7a35c" />
          <rect x="76" y="80" width="48" height="24" rx="4" fill={W} />
          <circle cx="100" cy="92" r="6" fill="#b4232f" />
        </g>
      )}
      {kind === 'box' && (
        <g>
          <path d="M58 70l42-16 42 16v44l-42 14-42-14z" fill="#d9b48a" />
          <path d="M58 70l42 14 42-14M100 84v44" stroke="#b98b5c" strokeWidth="2" fill="none" />
          <path d="M79 62l42 16v18" stroke={t.main} strokeWidth="6" fill="none" />
          <circle cx="86" cy="104" r="6" fill={t.main} opacity=".8" />
        </g>
      )}
    </svg>
  )
}
