import type React from 'react'

interface OrnamentalMenuBorderProps {
  className?: string
}

/**
 * SVG ornamental border with rounded corners and a scalloped right edge.
 * Rendered as a full-size overlay around the food photo + menu items panel.
 */
export const OrnamentalMenuBorder: React.FC<OrnamentalMenuBorderProps> = ({ className = '' }) => (
  <svg
    className={`ornamental-menu-border ${className}`}
    viewBox="0 0 800 320"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="borderGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#D4890A" />
        <stop offset="50%" stopColor="#E8A824" />
        <stop offset="100%" stopColor="#D4890A" />
      </linearGradient>
    </defs>
    {/* Main rounded rectangle path with scalloped right edge */}
    <path
      d={`
        M 20 2
        L 740 2
        Q 760 2 775 10
        C 780 30 778 50 775 70
        C 780 90 778 110 775 130
        C 780 150 778 170 775 190
        C 780 210 778 230 775 250
        C 780 270 778 290 775 310
        Q 760 318 740 318
        L 20 318
        Q 2 318 2 300
        L 2 20
        Q 2 2 20 2
        Z
      `}
      stroke="url(#borderGrad)"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Corner accents */}
    <circle cx="20" cy="20" r="3" fill="#D4890A" opacity="0.5" />
    <circle cx="20" cy="300" r="3" fill="#D4890A" opacity="0.5" />
  </svg>
)

