import { useId } from 'react'

export interface GoldenWaveProps {
  className?: string
}

/**
 * Subtle curved warm cream transition lip along the top boundary directly
 * beneath the sticky cream navigation header.
 */
export function ServicesHeroTopWave({ className = '' }: GoldenWaveProps) {
  return (
    <svg
      className={`services-hero__top-wave ${className}`.trim()}
      viewBox="0 0 1440 34"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 0 H1440 V7 C1310 24, 1140 28, 980 22 C820 15, 650 6, 480 12 C310 18, 165 28, 0 19 Z"
        fill="#FDF7EE"
      />
    </svg>
  )
}

/**
 * Signature asymmetrical golden organic wave separating the Services hero
 * from the warm cream section below:
 * - Downward curve on the left
 * - Gentle upward crest near center-left
 * - Broad shallow dip under the foreground brass biryani vessel
 * - Dramatic upward sweep rising along the right edge
 * Separate SVG path layers handle the thick golden gradient ribbon and
 * warm cream lower transition fill cleanly with preserveAspectRatio="none".
 */
export function GoldenWave({ className = '' }: GoldenWaveProps) {
  const uid = useId().replace(/:/g, '')
  const goldGradId = `services-gold-grad-${uid}`
  const creamGradId = `services-cream-grad-${uid}`

  return (
    <svg
      className={`services-hero__bottom-wave ${className}`.trim()}
      viewBox="0 0 1440 175"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={goldGradId} x1="0%" y1="50%" x2="100%" y2="25%">
          <stop offset="0%" stopColor="#E68A00" />
          <stop offset="28%" stopColor="#FFB000" />
          <stop offset="58%" stopColor="#FFE58A" />
          <stop offset="82%" stopColor="#FFB000" />
          <stop offset="100%" stopColor="#F5A623" />
        </linearGradient>

        <linearGradient id={creamGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FCF3E7" />
          <stop offset="65%" stopColor="#FCF5EB" />
          <stop offset="100%" stopColor="#FCF3E7" />
        </linearGradient>
      </defs>

      {/* Layer 1: Warm cream background wave matching CateringServices below */}
      <path
        className="services-hero__wave-cream"
        d="M0 78 C95 128, 185 152, 290 150 C385 148, 435 110, 520 110 C650 110, 815 162, 1020 154 C1195 147, 1340 84, 1440 24 L1440 175 L0 175 Z"
        fill={`url(#${creamGradId})`}
      />

      {/* Layer 2: Thick organic golden gradient wave widening on right sweep */}
      <path
        className="services-hero__wave-gold"
        d="M0 64 C95 116, 185 140, 290 138 C385 136, 435 98, 520 98 C650 98, 815 150, 1020 142 C1195 135, 1340 66, 1440 2 L1440 24 C1340 84, 1195 147, 1020 154 C815 162, 650 110, 520 110 C435 110, 385 148, 290 150 C185 152, 95 128, 0 78 Z"
        fill={`url(#${goldGradId})`}
      />
    </svg>
  )
}

