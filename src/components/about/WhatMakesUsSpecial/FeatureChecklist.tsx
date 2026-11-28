import type { CSSProperties } from 'react'

interface FeatureChecklistProps {
  items: readonly string[]
}

export function FeatureChecklist({ items }: FeatureChecklistProps) {
  return (
    <ul className="special-checklist">
      {items.map((text, index) => (
        <li
          key={text}
          className="special-checklist__item"
          style={{ '--check-index': index } as CSSProperties}
        >
          <span className="special-checklist__badge" aria-hidden="true">
            <svg
              className="special-checklist__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={2.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path
                className="special-checklist__tick"
                pathLength={100}
                d="M5.5 12.6L9.8 16.9L18.5 7.6"
              />
            </svg>
          </span>

          <span className="special-checklist__text">{text}</span>
        </li>
      ))}
    </ul>
  )
}
