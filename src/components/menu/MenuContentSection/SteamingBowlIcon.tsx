import type React from 'react'
import type { MenuIconVariant } from './menuContentData'

interface CategoryIconProps {
  variant: MenuIconVariant
  className?: string
}

/**
 * Renders category-specific outlined maroon & golden-orange SVG icons
 * matching the reference steaming bowl style (~58x58px).
 */
export const CategoryIcon: React.FC<CategoryIconProps> = ({ variant, className = '' }) => {
  const maroon = '#800009'
  const orange = '#F59E0B'

  if (variant === 'bowl') {
    return (
      <svg
        className={className}
        width="60"
        height="58"
        viewBox="0 0 60 58"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="mcs-steam-line mcs-steam-line--1"
          d="M21 20 C19 16, 23 12, 21 7"
          stroke={maroon}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          className="mcs-steam-line mcs-steam-line--2"
          d="M30 18 C28 14, 32 10, 30 5"
          stroke={maroon}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          className="mcs-steam-line mcs-steam-line--3"
          d="M39 20 C37 16, 41 12, 39 7"
          stroke={maroon}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <line
          x1="10"
          y1="26"
          x2="50"
          y2="26"
          stroke={maroon}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M11 26 C11 41, 19 48, 30 48 C41 48, 49 41, 49 26"
          stroke={maroon}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M33 43 C39 41, 43 36, 44 30"
          stroke={orange}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <line
          x1="21"
          y1="52"
          x2="39"
          y2="52"
          stroke={orange}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (variant === 'cloche') {
    return (
      <svg
        className={className}
        width="60"
        height="58"
        viewBox="0 0 60 58"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="mcs-steam-line mcs-steam-line--1"
          d="M23 16 C21 12, 25 9, 23 5"
          stroke={maroon}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          className="mcs-steam-line mcs-steam-line--2"
          d="M37 16 C35 12, 39 9, 37 5"
          stroke={maroon}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="30" cy="19" r="3" stroke={orange} strokeWidth="2.4" />
        <path
          d="M10 42 C10 28, 19 22, 30 22 C41 22, 50 28, 50 42 Z"
          stroke={maroon}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M36 27 C41 29, 44 33, 45 38"
          stroke={orange}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <line x1="6" y1="47" x2="54" y2="47" stroke={orange} strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  }

  if (variant === 'sweet') {
    return (
      <svg
        className={className}
        width="60"
        height="58"
        viewBox="0 0 60 58"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="mcs-steam-line mcs-steam-line--1"
          d="M24 18 C22 14, 26 10, 24 6"
          stroke={maroon}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          className="mcs-steam-line mcs-steam-line--2"
          d="M36 18 C34 14, 38 10, 36 6"
          stroke={maroon}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="25" r="4.5" stroke={orange} strokeWidth="2.2" />
        <circle cx="35" cy="25" r="4.5" stroke={orange} strokeWidth="2.2" />
        <circle cx="30" cy="20" r="4.5" stroke={maroon} strokeWidth="2.2" />
        <line x1="11" y1="29" x2="49" y2="29" stroke={maroon} strokeWidth="2.5" strokeLinecap="round" />
        <path
          d="M12 29 C12 42, 20 48, 30 48 C40 48, 48 42, 48 29"
          stroke={maroon}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line x1="21" y1="52" x2="39" y2="52" stroke={orange} strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg
      className={className}
      width="58"
      height="58"
      viewBox="0 0 58 58"
      fill="none"
      aria-hidden="true"
    >
      <rect x="11" y="24" width="36" height="24" rx="3" stroke={maroon} strokeWidth="2.5" />
      <rect x="8" y="18" width="42" height="7" rx="2" stroke={maroon} strokeWidth="2.5" />
      <line x1="29" y1="18" x2="29" y2="48" stroke={orange} strokeWidth="2.5" />
      <path d="M29 18 C24 11, 17 12, 20 17 C22 18, 26 18, 29 18 Z" stroke={orange} strokeWidth="2.2" />
      <path d="M29 18 C34 11, 41 12, 38 17 C36 18, 32 18, 29 18 Z" stroke={orange} strokeWidth="2.2" />
    </svg>
  )
}
