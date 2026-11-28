import type React from 'react'

interface GoldenFlourishProps {
  className?: string
}

/** Traditional golden ornamental flourish SVG placed immediately after the heading. */
export const GoldenFlourish: React.FC<GoldenFlourishProps> = ({ className = '' }) => (
  <svg
    className={`golden-flourish ${className}`}
    width="76"
    height="26"
    viewBox="0 0 76 26"
    fill="none"
    aria-hidden="true"
  >
    <path
      className="golden-flourish-path"
      d="M 4 15 C 14 15, 22 19, 34 14 C 46 9, 54 4, 64 7 C 71 9, 73 16, 67 19 C 62 21, 58 17, 61 13 C 63 11, 66 12, 65 15"
      stroke="#F59E0B"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      className="golden-flourish-accent"
      d="M 28 16 C 36 15, 44 12, 51 9"
      stroke="#FF7900"
      strokeWidth="1.3"
      strokeLinecap="round"
      fill="none"
      opacity="0.65"
    />
  </svg>
)

