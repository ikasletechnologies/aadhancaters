import type { MouseEvent } from 'react'
import { OrnamentalCardFrame } from './OrnamentalCardFrame'
import type { CateringServiceItem, ServiceIconType } from './cateringServicesData'

interface ServiceCardProps {
  service: CateringServiceItem
  index: number
}

function ServiceOutlineIcon({ type }: { type: ServiceIconType }) {
  const sharedProps = {
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.65,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'service-card__icon-svg',
    'aria-hidden': true as const,
    focusable: 'false' as const,
  }

  switch (type) {
    case 'rings':
      return (
        <svg {...sharedProps}>
          {/* Faceted diamond crest */}
          <path d="M17 11.5h8l2.5 3.2L21 20l-6.5-5.3L17 11.5z" />
          <path d="M14.5 14.7h13" />
          <path d="M19 14.7l2 5.3 2-5.3" />
          <path d="M21 6.5v2" />
          <path d="M14.5 8l1.4 1.4" />
          <path d="M27.5 8l-1.4 1.4" />
          {/* Left ring */}
          <circle cx="20.5" cy="30" r="10.2" />
          <circle cx="20.5" cy="30" r="7.4" />
          {/* Interlocked right ring */}
          <path d="M28 21.8a9.8 9.8 0 1 1-4.8 17.5" />
          <path d="M29.4 24.4a7.1 7.1 0 1 1-3.4 12.6" />
        </svg>
      )

    case 'cake':
      return (
        <svg {...sharedProps}>
          {/* Finial topper */}
          <path d="M24 14.5v-3" />
          <path d="M24 7c1.6 1.5 1.8 3.2 0 4.5-1.8-1.3-1.6-3 0-4.5z" />
          {/* Top tier */}
          <path d="M18.5 21.5v-5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v5" />
          <path d="M18.5 18.2c1.4 1.2 2.8 1.2 4.1 0 1.4 1.2 2.8 1.2 4.1 0 1 .9 1.9 1.1 2.8.5" />
          {/* Middle tier */}
          <path d="M14.5 29v-5.5a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2V29" />
          <path d="M14.5 25.3c1.6 1.3 3.2 1.3 4.7 0 1.6 1.3 3.2 1.3 4.8 0 1.6 1.3 3.2 1.3 4.8 0 1.5 1.2 3 1.2 4.7 0" />
          {/* Bottom tier */}
          <path d="M10.5 37.5V31a2 2 0 0 1 2-2h23a2 2 0 0 1 2 2v6.5" />
          <path d="M10.5 33.4c1.9 1.4 3.8 1.4 5.4 0 1.8 1.4 3.7 1.4 5.4 0 1.8 1.4 3.6 1.4 5.4 0 1.8 1.4 3.6 1.4 5.4 0 1.8 1.4 3.7 1.4 5.4 0" />
          {/* Platter stand */}
          <path d="M7.5 37.5h33" />
          <path d="M13 40.5h22" />
        </svg>
      )

    case 'gift':
      return (
        <svg {...sharedProps}>
          {/* Ribbon bow loops */}
          <path d="M24 15.5c-3.8-4.8-9.2-4.2-8.2-.8.7 2.2 4.6 1.4 8.2.8z" />
          <path d="M24 15.5c3.8-4.8 9.2-4.2 8.2-.8-.7 2.2-4.6 1.4-8.2.8z" />
          {/* Box lid */}
          <rect x="10.5" y="16" width="27" height="5.5" rx="1.4" />
          {/* Box body */}
          <path d="M13 21.5V37a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V21.5" />
          {/* Vertical ribbon */}
          <path d="M21.5 16v23" />
          <path d="M26.5 16v23" />
          {/* Horizontal ribbon */}
          <path d="M13 28.5h8.5" />
          <path d="M26.5 28.5H35" />
        </svg>
      )

    case 'briefcase':
      return (
        <svg {...sharedProps}>
          {/* Handle */}
          <path d="M18.5 15v-2.2a2.3 2.3 0 0 1 2.3-2.3h6.4a2.3 2.3 0 0 1 2.3 2.3V15" />
          {/* Case shell */}
          <rect x="9.5" y="15" width="29" height="22.5" rx="3" />
          {/* Flap closure curve */}
          <path d="M9.5 22.8c4.5 2.4 8.3 3.2 12 3.4" />
          <path d="M38.5 22.8c-4.5 2.4-8.3 3.2-12 3.4" />
          {/* Center buckle */}
          <rect x="21.5" y="23.5" width="5" height="5.2" rx="1" />
          <path d="M24 25.5v1.5" />
        </svg>
      )

    case 'cloche':
      return (
        <svg {...sharedProps}>
          {/* Top loop handle */}
          <path d="M21.3 18.2a2.7 2.7 0 0 1 5.4 0" />
          {/* Serving dome */}
          <path d="M10.5 32.5c0-8 5.9-14.2 13.5-14.2s13.5 6.2 13.5 14.2H10.5z" />
          {/* Dome gleam accent */}
          <path d="M15.5 27c.8-2.8 2.8-4.7 5.5-5.3" />
          {/* Serving tray */}
          <path d="M7.5 35.5h33" />
          <path d="M10.5 35.5l2.5 3h22l2.5-3" />
        </svg>
      )
  }
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const [line1, line2] = service.titleLines

  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const currentPath = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/'
    if (currentPath !== service.href) {
      event.preventDefault()
      window.history.pushState({}, '', service.href)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
  }

  return (
    <a
      href={service.href}
      onClick={handleNavigate}
      className="service-card"
      style={{ '--card-index': index } as React.CSSProperties}
      aria-label={`${line1} ${line2} - View service details`}
    >
      <OrnamentalCardFrame />

      <div className="service-card__content">
        <div className="service-card__top">
          <div className="service-card__icon" aria-hidden="true">
            <ServiceOutlineIcon type={service.icon} />
          </div>

          <h3 className="service-card__title">
            <span>{line1}</span>
            <span>{line2}</span>
          </h3>
        </div>

        <div className="service-card__media">
          <div className="service-card__media-reveal">
            <img
              src={service.image}
              alt={service.alt}
              className="service-card__image"
              loading="lazy"
              decoding="async"
              width={640}
              height={420}
            />
          </div>
        </div>
      </div>
    </a>
  )
}

