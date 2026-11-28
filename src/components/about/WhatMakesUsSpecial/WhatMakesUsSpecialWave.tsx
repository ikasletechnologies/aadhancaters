import { useId } from 'react'

interface WhatMakesUsSpecialWaveProps {
  className?: string
}

/**
 * Full-width asymmetrical soft cream and light-golden background wave
 * smoothly transitioning into the Our Team section below.
 */
export function WhatMakesUsSpecialWave({ className = '' }: WhatMakesUsSpecialWaveProps) {
  const gradId = `special-wave-${useId().replace(/:/g, '')}`

  return (
    <svg
      className={`what-makes-special__bottom-wave ${className}`.trim()}
      viewBox="0 0 1440 145"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FBE2BC" stopOpacity="0.68" />
          <stop offset="60%" stopColor="#FDEFD8" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FFFAF2" stopOpacity="1" />
        </linearGradient>
      </defs>

      <path
        d="M0 78 C155 42, 310 120, 505 88 C680 60, 815 96, 1020 112 C1195 126, 1335 76, 1440 24 L1440 145 L0 145 Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  )
}
