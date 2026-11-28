import { useId } from 'react'

export function HeroBottomWave() {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maroonGradId = `menu-wave-maroon-${rawId}`
  const goldGradId = `menu-wave-gold-${rawId}`
  const goldClipId = `menu-wave-gold-clip-${rawId}`

  return (
    <div className="menu-hero-banner__wave-wrap" aria-hidden="true">
      <svg
        className="menu-hero-banner__wave"
        viewBox="0 0 1440 124"
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient id={maroonGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#800009" />
            <stop offset="65%" stopColor="#650008" />
            <stop offset="100%" stopColor="#A50819" />
          </linearGradient>
          <linearGradient id={goldGradId} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="52%" stopColor="#FFB82E" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <clipPath id={goldClipId}>
            <rect
              className="menu-hero-banner__wave-clip-rect"
              x="0"
              y="0"
              width="1440"
              height="124"
            />
          </clipPath>
        </defs>

        {/* Layer 02: Continuous golden curved border tapering left -> wide rising ribbon on right */}
        <path
          clipPath={`url(#${goldClipId})`}
          d="M 0,53 C 115,42 205,57 295,69 C 460,70 575,52 695,56 C 885,62 1045,89 1210,63 C 1318,46 1388,22 1440,6 L 1440,30 C 1388,48 1318,72 1210,87 C 1045,109 885,74 695,63 C 575,57 460,73 295,71 C 205,59 115,44 0,55 Z"
          fill={`url(#${goldGradId})`}
        />

        {/* Layer 01: Traditional deep maroon left accent sweeping gently into center-left ribbon */}
        <path
          className="menu-hero-banner__wave-maroon"
          d="M 0,14 C 102,38 202,58 296,70 C 204,58 114,43 0,55 Z"
          fill={`url(#${maroonGradId})`}
        />

        {/* Layer 03: Warm cream foreground matching next menu section canvas with zero gaps */}
        <path
          d="M 0,54 C 115,43 205,58 295,70 C 460,72 575,56 695,62 C 885,73 1045,108 1210,86 C 1318,71 1388,47 1440,29 L 1440,124 L 0,124 Z"
          fill="#FFF9EE"
        />
      </svg>
    </div>
  )
}

