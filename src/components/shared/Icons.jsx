// Line icons, 1.8px stroke, currentColor. Brand-specific marks (bridge/sunrise) included.

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const Clock = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
)

export const Runaround = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M3 12a9 9 0 1 0 3-6.7" />
    <path d="M3 4v4h4" />
  </svg>
)

export const Warning = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M12 3 2 20h20L12 3Z" />
    <path d="M12 10v4" />
    <path d="M12 17h.01" />
  </svg>
)

export const Check = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const X = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)

export const Arrow = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const Phone = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z" />
  </svg>
)

export const Upload = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="M17 8l-5-5-5 5M12 3v12" />
  </svg>
)

export const Lock = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
)

export const Handshake = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="m11 17 2 2a1 1 0 0 0 1.5 0l3-3" />
    <path d="M14.5 13.5 17 16" />
    <path d="m3 9 4-4 4 3 3-1 6 4v6l-3 2-4-3" />
    <path d="m3 9 4 4 2-1" />
  </svg>
)

export const MapPin = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

export const Shield = (p) => (
  <svg viewBox="0 0 24 24" {...stroke} {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

export const Star = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.3l6.5-.9L12 2.5Z" />
  </svg>
)

// Brand mark: bridge arc + rising sun in the dawn gradient.
export const BridgeMark = ({ className = '', gradientId = 'bm-dawn' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id={gradientId} x1="0" y1="48" x2="48" y2="0">
        <stop offset="0%" stopColor="#0B1B3F" />
        <stop offset="35%" stopColor="#1D4ED8" />
        <stop offset="60%" stopColor="#F97316" />
        <stop offset="80%" stopColor="#FBBF24" />
        <stop offset="100%" stopColor="#14B8A6" />
      </linearGradient>
    </defs>
    {/* rising sun */}
    <circle cx="24" cy="20" r="7" fill={`url(#${gradientId})`} />
    {/* bridge arc */}
    <path
      d="M4 34c6-9 14-9 20-9s14 0 20 9"
      fill="none"
      stroke={`url(#${gradientId})`}
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* suspension cables */}
    <path d="M10 31v6M18 27v10M30 27v10M38 31v6" stroke={`url(#${gradientId})`} strokeWidth="2" strokeLinecap="round" />
    {/* deck / water line */}
    <path d="M3 41h42" stroke="#14B8A6" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
)
