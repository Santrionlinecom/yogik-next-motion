export default function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#b4232f" />
      <path d="M6 30 L16 18 L22 24 L27 19 L34 30 Z" fill="#fff" opacity=".95" />
      <path d="M22 11.5c1.6-2.6 4.2-3.4 6-3.1-.5 2.3-2.6 4-6 3.1z" fill="#8fd3a8" />
      <circle cx="20.5" cy="15" r="3.2" fill="#fff" />
    </svg>
  )
}
