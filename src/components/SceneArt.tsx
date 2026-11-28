import type { Scene } from '@/lib/data'

// Ilustrasi suasana untuk galeri (pengganti foto). Komposisi sederhana dengan palet merek.
const R = '#b4232f'
const G = '#1d6b45'
const K = '#1b1d22'
const W = '#ffffff'

export default function SceneArt({ scene }: { scene: Scene }) {
  return (
    <svg viewBox="0 0 320 240" className="scene" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {scene === 'kebun' && (
        <g>
          <rect width="320" height="240" fill="#e9f4ee" />
          <circle cx="250" cy="60" r="26" fill={W} />
          <path d="M0 150 Q80 90 170 130 T320 110 V240 H0z" fill="#bfe0cb" />
          <path d="M0 190 Q100 140 200 175 T320 165 V240 H0z" fill="#8cc5a2" />
          {[40, 100, 160, 220, 280].map((x, i) => (
            <g key={x} transform={`translate(${x} ${168 - (i % 2) * 10})`}>
              <rect x="-3" y="10" width="6" height="26" fill="#6b4b2f" />
              <circle r="22" fill={G} />
              <circle cx="-8" cy="-4" r="4" fill={R} />
              <circle cx="7" cy="4" r="4" fill={R} />
              <circle cx="2" cy="-12" r="3.5" fill={R} />
            </g>
          ))}
        </g>
      )}
      {scene === 'dapur' && (
        <g>
          <rect width="320" height="240" fill="#eef0f3" />
          <rect x="0" y="150" width="320" height="90" fill="#d9dde3" />
          <rect x="30" y="40" width="110" height="70" rx="8" fill={W} />
          <path d="M44 60h80M44 76h60M44 92h70" stroke="#c5cad3" strokeWidth="6" strokeLinecap="round" />
          <rect x="170" y="120" width="120" height="16" rx="4" fill="#c58b55" />
          <circle cx="200" cy="112" r="12" fill={R} />
          <path d="M222 118a12 12 0 0 1 24 0z" fill={R} />
          <path d="M226 118h16" stroke="#f3d2a8" strokeWidth="4" />
          <path d="M260 96l18 22" stroke={K} strokeWidth="5" strokeLinecap="round" />
          <circle cx="90" cy="170" r="30" fill="#c5cad3" />
          <circle cx="90" cy="170" r="20" fill="#9aa1ad" />
        </g>
      )}
      {scene === 'meja' && (
        <g>
          <rect width="320" height="240" fill="#fbe9eb" />
          <ellipse cx="160" cy="170" rx="150" ry="50" fill="#e8c9a6" />
          <ellipse cx="120" cy="160" rx="40" ry="10" fill={W} />
          <path d="M96 120h48l-4 34a8 8 0 0 1-8 6h-24a8 8 0 0 1-8-6z" fill={K} />
          <ellipse cx="120" cy="120" rx="24" ry="5" fill="#c9a27a" />
          <ellipse cx="215" cy="165" rx="44" ry="12" fill={W} />
          <path d="M185 160l30-24 30 24z" fill="#e3b07c" />
          <path d="M192 156l46-0" stroke="#c58b55" strokeWidth="3" />
        </g>
      )}
      {scene === 'rak' && (
        <g>
          <rect width="320" height="240" fill="#f3f4f6" />
          {[70, 140, 210].map((y) => (
            <rect key={y} x="30" y={y} width="260" height="8" rx="3" fill="#c58b55" />
          ))}
          {[50, 90, 130, 170, 210, 250].map((x, i) => (
            <rect key={'a' + x} x={x} y={36} width="26" height="34" rx="4" fill={i % 2 ? R : G} />
          ))}
          {[55, 105, 155, 205, 255].map((x) => (
            <g key={'b' + x}>
              <rect x={x} y={110} width="28" height="30" rx="6" fill="#e7a35c" />
              <rect x={x} y={104} width="28" height="8" rx="3" fill={G} />
            </g>
          ))}
          {[45, 115, 185, 255].map((x) => (
            <rect key={'c' + x} x={x} y={176} width="50" height="34" rx="3" fill="#d9b48a" />
          ))}
        </g>
      )}
      {scene === 'seduh' && (
        <g>
          <rect width="320" height="240" fill="#1b1d22" />
          <circle cx="250" cy="50" r="60" fill="#2a2d34" />
          <rect x="0" y="180" width="320" height="60" fill="#2a2d34" />
          <path d="M130 70h60l-22 36h-16z" fill={W} opacity=".92" />
          <rect x="134" y="110" width="52" height="66" rx="10" fill="#cfd3da" opacity=".35" />
          <path d="M144 150h32v20h-32z" fill="#7a4a2a" />
          <path d="M160 108v30" stroke="#7a4a2a" strokeWidth="3" strokeDasharray="4 4" />
          <path d="M220 60c-30 0-36 14-40 20" stroke="#cfd3da" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="216" y="50" width="40" height="30" rx="8" fill="#cfd3da" />
        </g>
      )}
      {scene === 'oven' && (
        <g>
          <rect width="320" height="240" fill="#fbe9eb" />
          <rect x="60" y="40" width="200" height="160" rx="14" fill={K} />
          <rect x="80" y="70" width="160" height="100" rx="8" fill="#3a2a22" />
          <ellipse cx="160" cy="140" rx="56" ry="16" fill="#e3b07c" />
          <path d="M116 136l88 8M124 128l78 14M140 148l40-20" stroke="#c58b55" strokeWidth="4" strokeLinecap="round" />
          <path d="M100 60h120" stroke={R} strokeWidth="6" strokeLinecap="round" />
          <path d="M140 118c-4-8 4-12 0-20M168 118c-4-8 4-12 0-20" stroke="#e8a3aa" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )}
      {scene === 'teras' && (
        <g>
          <rect width="320" height="240" fill="#fdecef" />
          <circle cx="220" cy="90" r="34" fill="#f4b6bd" />
          <path d="M0 160 L90 70 L150 120 L210 80 L320 160z" fill="#c9cfd8" />
          <path d="M0 175 L120 110 L200 150 L320 120 V240 H0z" fill="#8cc5a2" />
          <rect x="60" y="180" width="200" height="12" rx="4" fill="#8a5a36" />
          <rect x="74" y="192" width="8" height="30" fill="#8a5a36" />
          <rect x="238" y="192" width="8" height="30" fill="#8a5a36" />
        </g>
      )}
      {scene === 'kemas' && (
        <g>
          <rect width="320" height="240" fill="#e9f4ee" />
          <path d="M80 100l80-30 80 30v80l-80 28-80-28z" fill="#d9b48a" />
          <path d="M80 100l80 28 80-28M160 128v80" stroke="#b98b5c" strokeWidth="3" fill="none" />
          <path d="M120 86l80 30v34" stroke={R} strokeWidth="9" fill="none" />
          <circle cx="132" cy="160" r="10" fill={R} />
          <path d="M132 150c2-5 6-7 9-7" stroke={G} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  )
}
