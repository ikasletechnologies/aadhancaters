import type { CSSProperties } from 'react'
import { AnimatedCounter } from './AnimatedCounter'
import type { OurJourneyIconType, OurJourneyStatItem } from './ourJourneyData'

interface StatisticItemProps {
  item: OurJourneyStatItem
  index: number
  isTriggered: boolean
  prefersReducedMotion: boolean
}

function JourneyStatIcon({ type }: { type: OurJourneyIconType }) {
  const shared = {
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.15,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'stat-item__icon-svg',
    'aria-hidden': true as const,
    focusable: 'false' as const,
  }

  switch (type) {
    case 'calendar-star':
      return (
        <svg {...shared}>
          {/* Binder rings */}
          <path className="stat-item__stroke" pathLength={100} d="M21 9.5v8" />
          <path className="stat-item__stroke" pathLength={100} d="M43 9.5v8" />
          {/* Rounded calendar frame */}
          <rect
            className="stat-item__stroke"
            pathLength={100}
            x="10.5"
            y="13.5"
            width="43"
            height="39"
            rx="5.5"
          />
          {/* Top header bar */}
          <path className="stat-item__stroke" pathLength={100} d="M10.5 24.5h43" />
          {/* Centered five-point star inside body */}
          <path
            className="stat-item__stroke"
            pathLength={100}
            d="M32 29.5l2.5 5.4 5.9.8-4.3 4.1 1 5.9-5.1-2.8-5.1 2.8 1-5.9-4.3-4.1 5.9-.8z"
          />
        </svg>
      )

    case 'cloche':
      return (
        <svg {...shared}>
          {/* Top handle knob */}
          <circle className="stat-item__stroke" pathLength={100} cx="32" cy="14" r="3" />
          {/* Dome lid */}
          <path
            className="stat-item__stroke"
            pathLength={100}
            d="M11 41.5c0-13.2 9.4-23.5 21-23.5s21 10.3 21 23.5H11z"
          />
          {/* Subtle highlight curve inside dome */}
          <path
            className="stat-item__stroke"
            pathLength={100}
            d="M17.5 34.5c1.5-5.6 5.4-9.5 10.6-10.7"
          />
          {/* Serving platter rim */}
          <path className="stat-item__stroke" pathLength={100} d="M6.5 45.5h51" />
          <path
            className="stat-item__stroke"
            pathLength={100}
            d="M9.5 45.5l3.2 4h38.6l3.2-4"
          />
        </svg>
      )

    case 'people':
      return (
        <svg {...shared}>
          {/* Center front person */}
          <circle className="stat-item__stroke" pathLength={100} cx="32" cy="21" r="6.8" />
          <path
            className="stat-item__stroke"
            pathLength={100}
            d="M20.5 48.5v-5.2a9.5 9.5 0 0 1 9.5-9.5h4a9.5 9.5 0 0 1 9.5 9.5v5.2z"
          />
          {/* Left guest silhouette */}
          <circle className="stat-item__stroke" pathLength={100} cx="16.2" cy="24.8" r="5" />
          <path
            className="stat-item__stroke"
            pathLength={100}
            d="M7.5 48.5v-4.2a7.5 7.5 0 0 1 7.5-7.5h4"
          />
          {/* Right guest silhouette */}
          <circle className="stat-item__stroke" pathLength={100} cx="47.8" cy="24.8" r="5" />
          <path
            className="stat-item__stroke"
            pathLength={100}
            d="M56.5 48.5v-4.2a7.5 7.5 0 0 0-7.5-7.5h-4"
          />
        </svg>
      )

    case 'star':
      return (
        <svg {...shared}>
          <path
            className="stat-item__stroke"
            pathLength={100}
            d="M32 9.5l6.8 14.5 16 2.1-11.7 11.1 3 15.8L32 45.3 17.9 53l3-15.8L9.2 26.1l16-2.1L32 9.5z"
          />
        </svg>
      )
  }
}

export function StatisticItem({
  item,
  index,
  isTriggered,
  prefersReducedMotion,
}: StatisticItemProps) {
  return (
    <div
      className="stat-item"
      style={{ '--stat-index': index } as CSSProperties}
    >
      <div className="stat-item__icon" aria-hidden="true">
        <JourneyStatIcon type={item.icon} />
      </div>

      <div className="stat-item__value">
        <AnimatedCounter
          target={item.target}
          suffix={item.suffix}
          isTriggered={isTriggered}
          prefersReducedMotion={prefersReducedMotion}
          delayMs={index * 150}
          durationMs={2000}
        />
      </div>

      <p className="stat-item__label">{item.label}</p>
    </div>
  )
}

