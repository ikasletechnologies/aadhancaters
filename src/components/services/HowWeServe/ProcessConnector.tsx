import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'

export interface ProcessConnectorProps {
  index: number
}

/**
 * Horizontal golden dashed connector with centered maroon directional arrow
 * between process icon circles (adapts cleanly into vertical timeline connector
 * on narrow viewports).
 */
export function ProcessConnector({ index }: ProcessConnectorProps) {
  return (
    <div
      className="serve-connector"
      style={{ '--serve-connector-index': index } as CSSProperties}
      aria-hidden="true"
    >
      <svg
        className="serve-connector__line serve-connector__line--desktop"
        viewBox="0 0 240 6"
        preserveAspectRatio="none"
        fill="none"
        focusable="false"
      >
        <line
          x1="0"
          y1="3"
          x2="240"
          y2="3"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
      </svg>

      <svg
        className="serve-connector__line serve-connector__line--mobile"
        viewBox="0 0 6 80"
        preserveAspectRatio="none"
        fill="none"
        focusable="false"
      >
        <line
          x1="3"
          y1="0"
          x2="3"
          y2="80"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />
      </svg>

      <span className="serve-connector__arrow-pill">
        <ArrowRight className="serve-connector__arrow" strokeWidth={2.5} />
      </span>
    </div>
  )
}

