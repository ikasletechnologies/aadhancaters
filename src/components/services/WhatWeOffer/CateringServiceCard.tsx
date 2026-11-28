import type { CSSProperties, MouseEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import type { OfferIconType, WhatWeOfferItem } from './whatWeOfferData'

export interface CateringServiceCardProps {
  service: WhatWeOfferItem
  index: number
  onNavigate?: (event: MouseEvent<HTMLAnchorElement>, href: string) => void
}

function ServiceGlyph({ type }: { type: OfferIconType }) {
  const commonProps = {
    className: 'offer-card__svg-icon',
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: '#800009',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    focusable: false as const,
  }

  switch (type) {
    case 'rings':
      return (
        <svg {...commonProps}>
          <circle className="offer-card__svg-path" pathLength={100} cx="18.5" cy="27.5" r="10.5" />
          <circle className="offer-card__svg-path" pathLength={100} cx="30" cy="27.5" r="10.5" />
          <path
            className="offer-card__svg-path"
            pathLength={100}
            d="M25.5 14 L30 9.5 L34.5 14 L30 17.5 Z"
          />
          <path className="offer-card__svg-path" pathLength={100} d="M23.5 9.5 L22 7.5 M36.5 9.5 L38 7.5" />
        </svg>
      )
    case 'cake':
      return (
        <svg {...commonProps}>
          <path className="offer-card__svg-path" pathLength={100} d="M8 38 H40" />
          <rect
            className="offer-card__svg-path"
            pathLength={100}
            x="11"
            y="29"
            width="26"
            height="9"
            rx="2"
          />
          <rect
            className="offer-card__svg-path"
            pathLength={100}
            x="15"
            y="21"
            width="18"
            height="8"
            rx="1.8"
          />
          <rect
            className="offer-card__svg-path"
            pathLength={100}
            x="19"
            y="14"
            width="10"
            height="7"
            rx="1.5"
          />
          <path className="offer-card__svg-path" pathLength={100} d="M24 14 V10.5 M24 8.2 C24 8.2 25.5 9.6 24 10.6 C22.5 9.6 24 8.2 24 8.2 Z" />
          <path
            className="offer-card__svg-path"
            pathLength={100}
            d="M12 33.5 C15 35.5, 18 32, 21 33.8 C24 35.5, 27 32, 30 33.8 C33 35.5, 35 32.5, 36.5 33.5"
          />
        </svg>
      )
    case 'calendar':
      return (
        <svg {...commonProps}>
          <rect
            className="offer-card__svg-path"
            pathLength={100}
            x="10"
            y="12"
            width="28"
            height="26"
            rx="3.5"
          />
          <path className="offer-card__svg-path" pathLength={100} d="M10 20 H38 M17 8.5 V14 M24 8.5 V14 M31 8.5 V14" />
          <path
            className="offer-card__svg-path"
            pathLength={100}
            d="M24 23.5 L25.6 27.2 L29.6 27.5 L26.5 30 L27.5 33.8 L24 31.7 L20.5 33.8 L21.5 30 L18.4 27.5 L22.4 27.2 Z"
          />
        </svg>
      )
    case 'briefcase':
      return (
        <svg {...commonProps}>
          <rect
            className="offer-card__svg-path"
            pathLength={100}
            x="9"
            y="16.5"
            width="30"
            height="21.5"
            rx="3.5"
          />
          <path
            className="offer-card__svg-path"
            pathLength={100}
            d="M18 16.5 V12.5 C18 11.4 18.9 10.5 20 10.5 H28 C29.1 10.5 30 11.4 30 12.5 V16.5"
          />
          <path
            className="offer-card__svg-path"
            pathLength={100}
            d="M9 24.5 C17 27.5, 31 27.5, 39 24.5"
          />
          <rect className="offer-card__svg-path" pathLength={100} x="22" y="25" width="4" height="3.5" rx="0.8" />
        </svg>
      )
    case 'cloche':
      return (
        <svg {...commonProps}>
          <path
            className="offer-card__svg-path"
            pathLength={100}
            d="M10 33.5 C10 24.5, 16.2 18, 24 18 C31.8 18, 38 24.5, 38 33.5 Z"
          />
          <circle className="offer-card__svg-path" pathLength={100} cx="24" cy="14.5" r="2.2" />
          <path className="offer-card__svg-path" pathLength={100} d="M7.5 34 H40.5 M11 37.5 H37" />
        </svg>
      )
    case 'leaves':
      return (
        <svg {...commonProps}>
          <path
            className="offer-card__svg-path"
            pathLength={100}
            d="M11 35 C11 22, 19 14, 34 12 C34 25, 25 34, 11 35 Z"
          />
          <path className="offer-card__svg-path" pathLength={100} d="M8.5 37.5 C15 31, 21.5 24, 28.5 17.5" />
          <path
            className="offer-card__svg-path"
            pathLength={100}
            d="M21 36 C25.5 36.5, 35 33, 37.5 21 C31 21, 24.5 25, 21 36 Z"
          />
        </svg>
      )
  }
}

export function CateringServiceCard({ service, index, onNavigate }: CateringServiceCardProps) {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      onNavigate(event, service.href)
      return
    }

    if (
      service.href.startsWith('/') &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      event.preventDefault()
      window.history.pushState(null, '', service.href)
      window.dispatchEvent(new PopStateEvent('popstate'))

      if (service.href.includes('#')) {
        const targetId = service.href.split('#')[1]
        window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  return (
    <article
      className="offer-card"
      style={{ '--offer-card-index': index } as CSSProperties}
    >
      <div className="offer-card__media-stage">
        <div className="offer-card__media">
          <img
            src={service.image}
            alt={service.alt}
            width={840}
            height={460}
            className="offer-card__img"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="offer-card__icon-badge" aria-hidden="true">
          <ServiceGlyph type={service.icon} />
        </div>
      </div>

      <div className="offer-card__body">
        <h3 className="offer-card__title">{service.title}</h3>

        <div className="offer-card__footer">
          <p className="offer-card__description">{service.description}</p>

          <a
            href={service.href}
            className="offer-card__arrow-btn"
            aria-label={`Explore and enquire about ${service.title}`}
            onClick={handleLinkClick}
          >
            <ArrowRight className="offer-card__arrow-icon" aria-hidden="true" strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </article>
  )
}

