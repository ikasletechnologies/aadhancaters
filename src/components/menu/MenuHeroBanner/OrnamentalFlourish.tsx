export interface OrnamentalFlourishProps {
  direction: 'left' | 'right'
  className?: string
}

export function OrnamentalFlourish({ direction, className = '' }: OrnamentalFlourishProps) {
  const isLeft = direction === 'left'

  return (
    <svg
      className={`menu-hero-banner__flourish menu-hero-banner__flourish--${direction} ${className}`.trim()}
      viewBox="0 0 96 28"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g transform={isLeft ? 'translate(96, 0) scale(-1, 1)' : undefined}>
        {/* Primary flowing S-scroll calligraphic path drawn outward from the heading edge */}
        <path
          className="menu-hero-banner__flourish-path menu-hero-banner__flourish-path--main"
          pathLength={100}
          d="M 4 14.5 C 16 19.5, 29 19, 41 12 C 52 5.5, 65 5, 76 11.5 C 85 16.5, 91 12.5, 89.5 7.5 C 88 3.5, 81.5 3.5, 79.5 8 C 78 11.5, 81 14, 83.5 13"
          stroke="#F59E0B"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Delicate inner accent scroll echo */}
        <path
          className="menu-hero-banner__flourish-path menu-hero-banner__flourish-path--accent"
          pathLength={100}
          d="M 55 15 C 58.5 21, 65.5 21.5, 69 17.5"
          stroke="#F59E0B"
          strokeWidth={2}
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}

