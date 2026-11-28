import type { CSSProperties } from 'react'
import type { WhoWeAreFeature, WhoWeAreIconType } from './whoWeAreData'

interface FeatureItemProps {
  feature: WhoWeAreFeature
  index: number
}

function FeatureOutlineIcon({ type }: { type: WhoWeAreIconType }) {
  const shared = {
    viewBox: '0 0 52 52',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'who-feature__icon-svg',
    'aria-hidden': true as const,
    focusable: 'false' as const,
  }

  switch (type) {
    case 'award':
      return (
        <svg {...shared}>
          {/* Scalloped certification seal */}
          <path
            className="who-feature__stroke"
            pathLength={100}
            d="M26 7.5c2.2 0 3.7 1.9 5.8 1.5 2-.4 3.1-2.5 5-1.5 1.8 1 1.6 3.5 3.3 4.8 1.7 1.3 4 .4 5.1 2.2 1.1 1.7-.7 3.7-.2 5.7.5 2 3 2.8 2.8 4.9-.2 2.1-2.6 2.8-3.2 4.8-.6 2 1.1 4.1 0 5.8-1.1 1.7-3.5.9-5.1 2.2-1.7 1.3-1.4 3.8-3.3 4.8-1.8 1-3-1.1-5-1.5-2.1-.4-3.6 1.5-5.8 1.5s-3.7-1.9-5.8-1.5c-2 .4-3.1 2.5-5 1.5-1.8-1-1.6-3.5-3.3-4.8-1.7-1.3-4-.4-5.1-2.2-1.1-1.7.7-3.7.2-5.7-.5-2-3-2.8-2.8-4.9.2-2.1 2.6-2.8 3.2-4.8.6-2-1.1-4.1 0-5.8 1.1-1.7 3.5-.9 5.1-2.2 1.7-1.3 1.4-3.8 3.3-4.8 1.8-1 3 1.1 5 1.5 2.1.4 3.6-1.5 5.8-1.5z"
            transform="translate(0 -3.5) scale(1 0.88)"
          />
          <circle className="who-feature__stroke" pathLength={100} cx="26" cy="19.5" r="8.2" />
          <path
            className="who-feature__stroke"
            pathLength={100}
            d="M19 32.5V46l7-4 7 4V32.5"
          />
        </svg>
      )

    case 'chef-hat':
      return (
        <svg {...shared}>
          {/* Classic puffy chef toque */}
          <path
            className="who-feature__stroke"
            pathLength={100}
            d="M15.5 34.5V28c-4.2-.8-7-4.1-7-8.1 0-4.4 3.5-7.9 7.9-7.9.9 0 1.8.2 2.6.5C20.5 9.3 23 7.5 26 7.5s5.5 1.8 7 5c.8-.3 1.7-.5 2.6-.5 4.4 0 7.9 3.5 7.9 7.9 0 4-2.8 7.3-7 8.1v6.5"
          />
          {/* Brim band & lower rim */}
          <rect
            className="who-feature__stroke"
            pathLength={100}
            x="14.5"
            y="34.5"
            width="23"
            height="8.5"
            rx="2"
          />
          <path className="who-feature__stroke" pathLength={100} d="M21 26.5v3.5" />
          <path className="who-feature__stroke" pathLength={100} d="M26 25.5v4.5" />
          <path className="who-feature__stroke" pathLength={100} d="M31 26.5v3.5" />
        </svg>
      )

    case 'team':
      return (
        <svg {...shared}>
          {/* Center team leader */}
          <circle className="who-feature__stroke" pathLength={100} cx="26" cy="18" r="5" />
          <path
            className="who-feature__stroke"
            pathLength={100}
            d="M17.5 39v-4.2a6.8 6.8 0 0 1 6.8-6.8h3.4a6.8 6.8 0 0 1 6.8 6.8V39z"
          />
          {/* Left team member */}
          <circle className="who-feature__stroke" pathLength={100} cx="13.5" cy="21" r="4" />
          <path
            className="who-feature__stroke"
            pathLength={100}
            d="M7 39v-3a5.5 5.5 0 0 1 5.5-5.5h3"
          />
          {/* Right team member */}
          <circle className="who-feature__stroke" pathLength={100} cx="38.5" cy="21" r="4" />
          <path
            className="who-feature__stroke"
            pathLength={100}
            d="M45 39v-3a5.5 5.5 0 0 0-5.5-5.5h-3"
          />
        </svg>
      )

    case 'leaves':
      return (
        <svg {...shared}>
          {/* Larger primary leaf curving up-right */}
          <path
            className="who-feature__stroke"
            pathLength={100}
            d="M12.5 37.5C12.5 22 21.5 11.5 40 10.5c-1 18-11 27.5-27.5 27z"
          />
          <path
            className="who-feature__stroke"
            pathLength={100}
            d="M9 40.5c7-8.5 15.5-17.5 28-26"
          />
          {/* Secondary companion lower-right leaf */}
          <path
            className="who-feature__stroke"
            pathLength={100}
            d="M27.5 34.5c4.5-6 11-8.5 18-7-1.5 7.5-7 13.5-15.5 14"
          />
          <path className="who-feature__stroke" pathLength={100} d="M26 39c5-3.5 10.5-6.5 17-9.5" />
        </svg>
      )
  }
}

export function FeatureItem({ feature, index }: FeatureItemProps) {
  const [line1, line2] = feature.titleLines

  return (
    <div
      className="who-feature"
      style={{ '--feature-index': index } as CSSProperties}
    >
      <div className="who-feature__icon" aria-hidden="true">
        <FeatureOutlineIcon type={feature.icon} />
      </div>
      <p className="who-feature__title">
        <span>{line1}</span>
        <span>{line2}</span>
      </p>
    </div>
  )
}

