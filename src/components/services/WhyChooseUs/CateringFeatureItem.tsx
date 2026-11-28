import type { CSSProperties } from 'react'
import type { CateringFeatureData, WhyChooseFeatureIcon } from './whyChooseUsData'

export interface CateringFeatureItemProps {
  feature: CateringFeatureData
  index: number
}

function FeatureOutlineSvg({ icon }: { icon: WhyChooseFeatureIcon }) {
  const svgProps = {
    className: 'why-feature__svg',
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 3.1,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    focusable: false as const,
  }

  switch (icon) {
    case 'chefHat':
      return (
        <svg {...svgProps}>
          <path
            className="why-feature__svg-path"
            pathLength={100}
            d="M17 38 C11.5 36.2, 9.5 29.8, 13.5 24.8 C15.2 22.6, 18 21.8, 20.6 22.2 C22.5 14.5, 41.5 14.5, 43.4 22.2 C46 21.8, 48.8 22.6, 50.5 24.8 C54.5 29.8, 52.5 36.2, 47 38 V48 C47 50.2, 45.2 52, 43 52 H21 C18.8 52, 17 50.2, 17 48 Z"
          />
          <path
            className="why-feature__svg-path why-feature__svg-path--secondary"
            pathLength={100}
            d="M18.5 43.5 H45.5"
          />
        </svg>
      )
    case 'leaves':
      return (
        <svg {...svgProps}>
          <path
            className="why-feature__svg-path"
            pathLength={100}
            d="M13 43 C11.5 28, 22 15, 48 13 C46 35, 34 45, 13 43 Z"
          />
          <path
            className="why-feature__svg-path why-feature__svg-path--secondary"
            pathLength={100}
            d="M10 47 C18 39, 28 30, 39 21"
          />
          <path
            className="why-feature__svg-path why-feature__svg-path--secondary"
            pathLength={100}
            d="M27 45 C36 47, 48 41, 51 25 C41 26, 33 32, 27 45 Z"
          />
        </svg>
      )
    case 'team':
      return (
        <svg {...svgProps}>
          <circle
            className="why-feature__svg-path"
            pathLength={100}
            cx="32"
            cy="21"
            r="7.2"
          />
          <path
            className="why-feature__svg-path"
            pathLength={100}
            d="M19 49 V45 C19 37.8, 24.8 33.5, 32 33.5 C39.2 33.5, 45 37.8, 45 45 V49 Z"
          />
          <circle
            className="why-feature__svg-path why-feature__svg-path--secondary"
            pathLength={100}
            cx="15.5"
            cy="26.5"
            r="5.2"
          />
          <path
            className="why-feature__svg-path why-feature__svg-path--secondary"
            pathLength={100}
            d="M7.5 49 V45.5 C7.5 40.2, 11.4 36.8, 16.5 36.8"
          />
          <circle
            className="why-feature__svg-path why-feature__svg-path--secondary"
            pathLength={100}
            cx="48.5"
            cy="26.5"
            r="5.2"
          />
          <path
            className="why-feature__svg-path why-feature__svg-path--secondary"
            pathLength={100}
            d="M56.5 49 V45.5 C56.5 40.2, 52.6 36.8, 47.5 36.8"
          />
        </svg>
      )
    case 'shieldCheck':
      return (
        <svg {...svgProps}>
          <path
            className="why-feature__svg-path"
            pathLength={100}
            d="M32 10 L49 16.5 V30.5 C49 41.8, 41.8 49.8, 32 54 C22.2 49.8, 15 41.8, 15 30.5 V16.5 Z"
          />
          <path
            className="why-feature__svg-path why-feature__svg-path--secondary"
            pathLength={100}
            d="M24 31.8 L29.6 37.4 L41 25.8"
          />
        </svg>
      )
    case 'awardStar':
      return (
        <svg {...svgProps}>
          <path
            className="why-feature__svg-path"
            pathLength={100}
            d="M32 11.5 C35 11.5, 37.2 13.5, 40 13.2 C42.8 12.9, 45.2 15.2, 45.5 18 C45.8 20.8, 48.2 22.8, 48.2 25.6 C48.2 28.4, 45.8 30.4, 45.5 33.2 C45.2 36, 42.8 38.3, 40 38 C37.2 37.7, 35 39.7, 32 39.7 C29 39.7, 26.8 37.7, 24 38 C21.2 38.3, 18.8 36, 18.5 33.2 C18.2 30.4, 15.8 28.4, 15.8 25.6 C15.8 22.8, 18.2 20.8, 18.5 18 C18.8 15.2, 21.2 12.9, 24 13.2 C26.8 13.5, 29 11.5, 32 11.5 Z"
          />
          <path
            className="why-feature__svg-path why-feature__svg-path--secondary"
            pathLength={100}
            d="M32 19.2 L33.9 23.1 L38.2 23.7 L35.1 26.7 L35.8 31 L32 29 L28.2 31 L28.9 26.7 L25.8 23.7 L30.1 23.1 Z"
          />
          <path
            className="why-feature__svg-path why-feature__svg-path--secondary"
            pathLength={100}
            d="M23 38.5 L20 53 L26.8 48.8 L30.8 53 L31.6 39.7"
          />
          <path
            className="why-feature__svg-path why-feature__svg-path--secondary"
            pathLength={100}
            d="M41 38.5 L44 53 L37.2 48.8 L33.2 53 L32.4 39.7"
          />
        </svg>
      )
  }
}

export function CateringFeatureItem({ feature, index }: CateringFeatureItemProps) {
  return (
    <div
      className="why-feature"
      style={{ '--why-feature-index': index } as CSSProperties}
    >
      <div className="why-feature__icon-wrap">
        <FeatureOutlineSvg icon={feature.icon} />
      </div>
      <h3 className="why-feature__title">
        <span>{feature.lineOne}</span>
        <span>{feature.lineTwo}</span>
      </h3>
    </div>
  )
}

