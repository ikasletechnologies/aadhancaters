import type React from 'react'

interface MenuSectionFlourishProps {
  className?: string
}

/** Golden ornamental flourish SVG for the menu section heading. */
export const MenuSectionFlourish: React.FC<MenuSectionFlourishProps> = ({ className = '' }) => (
  <svg
    className={className}
    width="38"
    height="20"
    viewBox="0 0 38 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M2 10 C6 4, 12 2, 18 10 C24 18, 30 16, 36 10"
      stroke="#D4A017"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M4 10 C8 6, 13 5, 18 10 C23 15, 28 14, 34 10"
      stroke="#E8A824"
      strokeWidth="1.2"
      strokeLinecap="round"
      fill="none"
      opacity="0.5"
    />
    {/* Leaf accent at the center */}
    <path
      d="M16 8 Q19 4 22 8 Q19 6 16 8Z"
      fill="#D4A017"
      opacity="0.8"
    />
  </svg>
)

