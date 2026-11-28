import type React from 'react'

interface LeafBulletProps {
  className?: string
}

/** Small green leaf SVG bullet icon for menu item lists. */
export const LeafBullet: React.FC<LeafBulletProps> = ({ className = '' }) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="7.5" fill="#438A08" />
    <path
      d="M5 8.5 C5 5, 8 3.5, 12 4 C12 8, 10 10.5, 5 8.5Z"
      fill="#ffffff"
      opacity="0.9"
    />
    <path
      d="M7 9 Q9 7 11 5"
      stroke="#438A08"
      strokeWidth="0.8"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
)

