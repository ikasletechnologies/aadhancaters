import { useId } from 'react'

export interface DecorativeSectionHeadingProps {
  id: string
  title: string
  subtitle?: string
  className?: string
}

function HeadingFlourish({
  side,
  gradientId,
}: {
  side: 'left' | 'right'
  gradientId: string
}) {
  return (
    <svg
      className={`what-we-offer__flourish what-we-offer__flourish--${side}`}
      viewBox="0 0 112 34"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#E68A00" />
          <stop offset="48%" stopColor="#FFB000" />
          <stop offset="84%" stopColor="#FFD26A" />
          <stop offset="100%" stopColor="#FF7900" />
        </linearGradient>
      </defs>

      <path
        className="what-we-offer__flourish-path"
        pathLength={100}
        d="M108 18.2 C91 21.6, 78 10.2, 60 11 C44 11.7, 34 22.8, 20.5 22.2 C10.5 21.7, 6 15.2, 10.8 10.3 C14.6 6.4, 21.8 8.6, 20.6 14 C19.8 17.6, 15.4 18.2, 13.8 15.4 C17.5 16.4, 18.6 13, 16.5 11.3 C13.5 9.2, 9 13, 10.6 18.4 C12.8 24.8, 22 26.8, 34 24 C49.5 20.2, 62 13.8, 78 14.3 C90 14.6, 99 18.6, 108 18.2 Z"
        fill={`url(#${gradientId})`}
      />

      <path
        className="what-we-offer__flourish-stroke"
        pathLength={100}
        d="M106 17.8 C91 14.8, 79 8, 62 8.8 C45 9.6, 33 19.2, 20 19.8"
        stroke="#FF7900"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  )
}

/**
 * Reusable centered Cormorant Garamond italic serif heading flanked by
 * symmetrical curved golden ornamental flourishes and supporting subtitle.
 */
export function DecorativeSectionHeading({
  id,
  title,
  subtitle,
  className = '',
}: DecorativeSectionHeadingProps) {
  const uid = useId().replace(/:/g, '')

  return (
    <header className={`what-we-offer__header ${className}`.trim()}>
      <div className="what-we-offer__title-row">
        <HeadingFlourish side="left" gradientId={`offer-flourish-l-${uid}`} />
        <h2 id={id} className="what-we-offer__heading">
          <span className="what-we-offer__heading-mask">
            <span className="what-we-offer__heading-text">{title}</span>
          </span>
        </h2>
        <HeadingFlourish side="right" gradientId={`offer-flourish-r-${uid}`} />
      </div>

      {subtitle ? <p className="what-we-offer__subtitle">{subtitle}</p> : null}
    </header>
  )
}

