import type React from 'react'

/** Four-column bottom benefits strip with golden-orange outline icons and vertical dividers. */
export const CateringBenefitsStrip: React.FC = () => (
  <section className="cmp-benefits-strip" aria-label="Catering benefits">
    <div className="cmp-benefit-item" style={{ '--benefit-delay': '0ms' } as React.CSSProperties}>
      <svg className="cmp-benefit-icon" width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
        <path
          d="M34 8 C21 8, 10 13, 7 24 C6 28, 7 32, 9 34 C12 36, 16 36, 20 35 C31 32, 35 21, 34 8 Z"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M8 35 C14 29, 21 22, 30 13" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span className="cmp-benefit-text">100% Veg Options</span>
    </div>

    <div className="cmp-benefit-divider" aria-hidden="true" />

    <div className="cmp-benefit-item" style={{ '--benefit-delay': '90ms' } as React.CSSProperties}>
      <svg className="cmp-benefit-icon" width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
        <path
          d="M11 24 C6.5 24, 4 20.5, 4 16 C4 12, 7 9, 10.5 9 C12.5 5.5, 16.5 3.5, 21 3.5 C25.5 3.5, 29.5 5.5, 31.5 9 C35 9, 38 12, 38 16 C38 20.5, 35.5 24, 31 24"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M10.5 24 V33.5 C10.5 35, 11.5 36, 13 36 H29 C30.5 36, 31.5 35, 31.5 33.5 V24" stroke="#F59E0B" strokeWidth="2" />
        <line x1="10.5" y1="30" x2="31.5" y2="30" stroke="#F59E0B" strokeWidth="1.8" />
      </svg>
      <span className="cmp-benefit-text">Authentic South Indian Taste</span>
    </div>

    <div className="cmp-benefit-divider" aria-hidden="true" />

    <div className="cmp-benefit-item" style={{ '--benefit-delay': '180ms' } as React.CSSProperties}>
      <svg className="cmp-benefit-icon" width="44" height="42" viewBox="0 0 44 42" fill="none" aria-hidden="true">
        <circle cx="22" cy="14" r="4.5" stroke="#F59E0B" strokeWidth="2" />
        <path d="M13 33 C13 27, 17 23.5, 22 23.5 C27 23.5, 31 27, 31 33" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <circle cx="11" cy="17" r="3.5" stroke="#F59E0B" strokeWidth="1.8" />
        <path d="M5 33 C5 28.5, 8 25.5, 11.5 25.5" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="33" cy="17" r="3.5" stroke="#F59E0B" strokeWidth="1.8" />
        <path d="M39 33 C39 28.5, 36 25.5, 32.5 25.5" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span className="cmp-benefit-text">Custom Menu for All Occasions</span>
    </div>

    <div className="cmp-benefit-divider" aria-hidden="true" />

    <div className="cmp-benefit-item" style={{ '--benefit-delay': '270ms' } as React.CSSProperties}>
      <svg className="cmp-benefit-icon" width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
        <path d="M11 9 H31 L37 17 L21 35 L5 17 L11 9 Z" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round" />
        <line x1="5" y1="17" x2="37" y2="17" stroke="#F59E0B" strokeWidth="1.8" />
        <path d="M15 9 L18 17 L21 35 L24 17 L27 9" stroke="#F59E0B" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span className="cmp-benefit-text">Flexible &amp; Budget Friendly</span>
    </div>
  </section>
)

