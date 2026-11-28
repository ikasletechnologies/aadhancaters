import type React from 'react'

/** Centered Customise Menu heading with golden chef hat icon and ornamental flourishes. */
export const CustomMenuHeading: React.FC = () => (
  <header className="cmp-header">
    <div className="cmp-title-row">
      {/* Left Golden Flourish */}
      <svg className="cmp-flourish cmp-flourish--left" width="66" height="22" viewBox="0 0 66 22" fill="none" aria-hidden="true">
        <path
          d="M64 11 C50 11, 42 5, 30 9 C18 13, 12 18, 5 14 C1 11, 3 6, 8 7 C11 8, 11 11, 8 11"
          stroke="#F59E0B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="58" cy="11" r="2" fill="#F59E0B" />
      </svg>

      {/* Golden-Orange Outline Chef Hat */}
      <svg className="cmp-chef-hat-icon" width="44" height="40" viewBox="0 0 44 40" fill="none" aria-hidden="true">
        <path
          d="M12 24 C7 24, 4 20, 4 15.5 C4 11.5, 7 8.5, 11 8.5 C12.8 5, 17 3, 22 3 C27 3, 31.2 5, 33 8.5 C37 8.5, 40 11.5, 40 15.5 C40 20, 37 24, 32 24"
          stroke="#F59E0B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 24 L11 33 C11 34.5, 12.2 35.5, 13.5 35.5 L30.5 35.5 C31.8 35.5, 33 34.5, 33 33 L33 24"
          stroke="#F59E0B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="11" y1="30" x2="33" y2="30" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
      </svg>

      <h1 className="cmp-title">Customise Menu</h1>

      {/* Right Golden Flourish */}
      <svg className="cmp-flourish cmp-flourish--right" width="66" height="22" viewBox="0 0 66 22" fill="none" aria-hidden="true">
        <path
          d="M2 11 C16 11, 24 5, 36 9 C48 13, 54 18, 61 14 C65 11, 63 6, 58 7 C55 8, 55 11, 58 11"
          stroke="#F59E0B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="8" cy="11" r="2" fill="#F59E0B" />
      </svg>
    </div>

    <p className="cmp-subtitle">
      Create your own perfect menu by selecting dishes from our categories.
    </p>
  </header>
)

