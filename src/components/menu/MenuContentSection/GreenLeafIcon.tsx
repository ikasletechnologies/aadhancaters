import type React from 'react'

interface GreenLeafIconProps {
  className?: string
}

/**
 * Natural curved green leaf SVG icon (#458B16) with diagonal vein detail,
 * matching the reference menu list bullets.
 */
export const GreenLeafIcon: React.FC<GreenLeafIconProps> = ({ className = '' }) => (
  <svg
    className={`green-leaf-icon ${className}`}
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M19.5 4.5C13.5 4.5 7.2 7.4 5.2 13.5C4.5 15.6 4.7 17.6 5.5 19.2C7.1 20 9.1 20.1 11.2 19.4C17.3 17.4 19.8 11.1 19.5 4.5Z"
      fill="#458B16"
    />
    <path
      d="M4.2 20.2C7.8 16.5 12.2 12.2 17.2 7.5"
      stroke="#FFF8EF"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M9.5 15.2L8.2 11.8M13.2 11.6L12.1 8.5M11.6 13.2L15.1 13.9"
      stroke="#FFF8EF"
      strokeWidth="1.15"
      strokeLinecap="round"
      opacity="0.85"
    />
  </svg>
)

