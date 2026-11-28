import type { CSSProperties } from 'react'
import type { MissionVisionEntry, MissionVisionIconType } from './missionVisionData'

interface MissionVisionItemProps {
  item: MissionVisionEntry
  index: number
}

function MissionVisionIcon({ type }: { type: MissionVisionIconType }) {
  if (type === 'target') {
    return (
      <svg
        className="mv-item__icon-svg mv-item__icon-svg--target"
        viewBox="0 0 96 96"
        fill="none"
        stroke="currentColor"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        {/* Outer target ring broken symmetrically along upper-right arrow path */}
        <path
          className="mv-item__stroke"
          pathLength={100}
          d="M 57.7 26.1 A 28 28 0 1 0 69.9 38.3"
        />
        {/* Middle concentric ring broken on upper-right */}
        <path
          className="mv-item__stroke"
          pathLength={100}
          d="M 51.9 33.8 A 18.5 18.5 0 1 0 62.2 44.1"
        />
        {/* Bullseye inner ring */}
        <circle className="mv-item__stroke" pathLength={100} cx="45" cy="51" r="8.6" />

        {/* Arrow moving diagonally into bullseye with classic feathered fletching */}
        <g className="mv-item__arrow">
          <path className="mv-item__stroke" pathLength={100} d="M 75 21 L 45 51" />
          <path
            className="mv-item__stroke"
            pathLength={100}
            d="M 66.5 29.5 L 66.5 22 L 73 15.5 L 73 23"
          />
          <path
            className="mv-item__stroke"
            pathLength={100}
            d="M 66.5 29.5 L 74 29.5 L 80.5 23 L 73 23"
          />
        </g>
      </svg>
    )
  }

  return (
    <svg
      className="mv-item__icon-svg mv-item__icon-svg--eye"
      viewBox="0 0 96 96"
      fill="none"
      stroke="currentColor"
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* Almond eye upper & lower eyelid curves */}
      <path
        className="mv-item__stroke"
        pathLength={100}
        d="M 11 48 C 21 29, 34 21, 48 21 C 62 21, 75 29, 85 48 C 75 67, 62 75, 48 75 C 34 75, 21 67, 11 48 Z"
      />
      {/* Outer iris circle */}
      <circle className="mv-item__stroke" pathLength={100} cx="48" cy="48" r="15.5" />
      {/* Center circular pupil */}
      <circle
        className="mv-item__stroke mv-item__pupil"
        pathLength={100}
        cx="48"
        cy="48"
        r="7"
      />
    </svg>
  )
}

export function MissionVisionItem({ item, index }: MissionVisionItemProps) {
  const headingId = `mv-heading-${item.id}`

  return (
    <article
      className={`mv-item mv-item--${item.direction}`}
      style={{ '--mv-index': index } as CSSProperties}
      aria-labelledby={headingId}
    >
      <div className="mv-item__icon-box" aria-hidden="true">
        <div className="mv-item__icon">
          <MissionVisionIcon type={item.icon} />
        </div>
      </div>

      <div className="mv-item__content">
        <h2 id={headingId} className="mv-item__heading">
          {item.heading}
        </h2>
        <p className="mv-item__description">{item.description}</p>
      </div>
    </article>
  )
}
