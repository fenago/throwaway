// Signature brand illustration: a South Florida dawn breaking over a bridge and water.
// Pure SVG (no raster), using the brand dawn gradient.
export default function DawnBridge({ className = '' }) {
  return (
    <svg
      viewBox="0 0 600 460"
      className={className}
      role="img"
      aria-label="A South Florida dawn breaking over a bridge and calm water"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B1B3F" />
          <stop offset="45%" stopColor="#1D4ED8" />
          <stop offset="72%" stopColor="#F97316" />
          <stop offset="88%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#FCD9A6" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#0B1B3F" />
        </linearGradient>
        <radialGradient id="sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF6E0" />
          <stop offset="45%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#F97316" />
        </radialGradient>
        <linearGradient id="bridge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0B1B3F" />
          <stop offset="50%" stopColor="#102449" />
          <stop offset="100%" stopColor="#0B1B3F" />
        </linearGradient>
        <clipPath id="frame">
          <rect x="0" y="0" width="600" height="460" rx="24" />
        </clipPath>
      </defs>

      <g clipPath="url(#frame)">
        {/* Sky */}
        <rect x="0" y="0" width="600" height="300" fill="url(#sky)" />

        {/* Stars in the navy upper sky */}
        <g fill="#FFFFFF" opacity="0.7">
          <circle cx="70" cy="40" r="1.4" />
          <circle cx="150" cy="70" r="1" />
          <circle cx="240" cy="35" r="1.6" />
          <circle cx="430" cy="50" r="1.1" />
          <circle cx="520" cy="30" r="1.4" />
          <circle cx="350" cy="60" r="0.9" />
        </g>

        {/* Rising sun */}
        <circle cx="300" cy="240" r="70" fill="url(#sun)" opacity="0.95" />
        <circle cx="300" cy="240" r="100" fill="#FBBF24" opacity="0.18" />
        <circle cx="300" cy="240" r="140" fill="#F97316" opacity="0.08" />

        {/* Water */}
        <rect x="0" y="300" width="600" height="160" fill="url(#water)" />

        {/* Sun reflection on water */}
        <g fill="#FBBF24" opacity="0.5">
          <rect x="270" y="312" width="60" height="5" rx="2.5" />
          <rect x="262" y="328" width="76" height="5" rx="2.5" opacity="0.8" />
          <rect x="256" y="346" width="88" height="5" rx="2.5" opacity="0.6" />
          <rect x="248" y="366" width="104" height="6" rx="3" opacity="0.4" />
        </g>

        {/* Bridge — main span arc */}
        <path
          d="M-10 300 C 120 230, 200 215, 300 215 C 400 215, 480 230, 610 300"
          fill="none"
          stroke="url(#bridge)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Towers */}
        <rect x="180" y="150" width="12" height="160" rx="3" fill="#0B1B3F" />
        <rect x="408" y="150" width="12" height="160" rx="3" fill="#0B1B3F" />
        {/* Cables from towers */}
        <path d="M186 150 L 60 300 M186 150 L 300 222 M414 150 L 300 222 M414 150 L 540 300"
          fill="none" stroke="#0B1B3F" strokeWidth="2.5" opacity="0.85" />
        {/* Vertical suspenders */}
        <g stroke="#0B1B3F" strokeWidth="2" opacity="0.7">
          <path d="M100 268 v -8" />
          <path d="M140 246 v -14" />
          <path d="M230 220 v -16" />
          <path d="M270 217 v -16" />
          <path d="M330 217 v -16" />
          <path d="M370 220 v -16" />
          <path d="M460 246 v -14" />
          <path d="M500 268 v -8" />
        </g>
        {/* Deck */}
        <rect x="-10" y="296" width="620" height="8" fill="#0B1B3F" />

        {/* Palm silhouettes (South Florida) */}
        <g fill="#0B1B3F" opacity="0.92">
          <path d="M40 300 q -2 -40 -6 -52 q 12 6 14 16 q 4 -16 18 -18 q -12 8 -12 18 q 14 -8 24 -2 q -16 0 -22 10 q 12 0 16 8 q -16 -4 -22 4 q 1 8 2 16 Z" />
          <path d="M560 300 q -2 -34 -5 -44 q 10 5 12 13 q 3 -13 15 -15 q -10 7 -10 15 q 12 -7 20 -2 q -13 0 -18 8 q 10 0 13 7 q -13 -3 -18 3 q 1 7 1 14 Z" />
        </g>
      </g>
    </svg>
  )
}
