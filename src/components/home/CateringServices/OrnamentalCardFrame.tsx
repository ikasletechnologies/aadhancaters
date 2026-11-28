interface OrnamentalCardFrameProps {
  className?: string
  isBorderDrawn?: boolean
}

/**
 * Ornamental arch card SVG matching the traditional crowned South Indian arch silhouette:
 * top-center semicircular cupola, delicate curved side shoulders, large rounded upper side
 * fillets, straight vertical sides, and smooth rounded bottom corners.
 * Uses pathLength="100" for resolution-independent stroke-draw animation.
 */
const ARCH_CARD_PATH = [
  'M 1.5 287',
  'L 1.5 78',
  'C 1.5 52, 20 33, 48 32',
  'C 66 31.5, 76 37, 84 37',
  'C 88 17, 103 2.5, 125 2.5',
  'C 147 2.5, 162 17, 166 37',
  'C 174 37, 184 31.5, 202 32',
  'C 230 33, 248.5 52, 248.5 78',
  'L 248.5 287',
  'C 248.5 301.4, 236.9 313, 222.5 313',
  'L 27.5 313',
  'C 13.1 313, 1.5 301.4, 1.5 287',
  'Z',
].join(' ')

export function OrnamentalCardFrame({
  className = '',
  isBorderDrawn = true,
}: OrnamentalCardFrameProps) {
  return (
    <svg
      className={`service-card__frame ${isBorderDrawn ? 'is-drawn' : ''} ${className}`.trim()}
      viewBox="0 0 250 315"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="service-card__frame-fill"
        d={ARCH_CARD_PATH}
        fill="#FFF7EC"
      />
      <path
        className="service-card__frame-stroke"
        d={ARCH_CARD_PATH}
        pathLength={100}
        stroke="#FF5900"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

