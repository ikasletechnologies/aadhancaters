import type React from 'react'

interface TraditionalOrnamentalBorderProps {
  className?: string
  isAnimated?: boolean
}

/**
 * Traditional Indian stepped-scallop ornamental border surrounding
 * both the left food photography and right two-column menu list.
 */
export const TraditionalOrnamentalBorder: React.FC<TraditionalOrnamentalBorderProps> = ({
  className = '',
}) => (
  <svg
    className={`traditional-ornamental-border ${className}`}
    viewBox="0 0 920 340"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      className="tob-stroke-path"
      d="M 68 2 L 852 2 Q 878 2 884 16 Q 890 30 904 36 Q 918 44 918 66 L 918 274 Q 918 296 904 304 Q 890 310 884 324 Q 878 338 852 338 L 68 338 Q 42 338 36 324 Q 30 310 16 304 Q 2 296 2 274 L 2 66 Q 2 44 16 36 Q 30 30 36 16 Q 42 2 68 2 Z"
      stroke="#FF7900"
      strokeWidth="1.4"
      vectorEffect="non-scaling-stroke"
      fill="#FFF8EF"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

