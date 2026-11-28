import type React from 'react'
import { Calendar, ChefHat, Users } from 'lucide-react'

/** Horizontal 4-column service benefits strip with maroon outline icons and golden separators. */
export const ContactBenefits: React.FC = () => (
  <div className="cs-benefits" aria-label="Catering service benefits">
    <div className="cs-benefit" style={{ '--benefit-delay': '0ms' } as React.CSSProperties}>
      <span className="cs-benefit__icon" aria-hidden="true">
        <svg width="34" height="30" viewBox="0 0 28 24" fill="none">
          <circle cx="14" cy="5.5" r="1.8" stroke="#800808" strokeWidth="1.9" />
          <path d="M4 17 C4 11.5, 8.5 7.5, 14 7.5 C19.5 7.5, 24 11.5, 24 17 Z" stroke="#800808" strokeWidth="1.9" strokeLinejoin="round" />
          <line x1="2" y1="20" x2="26" y2="20" stroke="#800808" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
      <div className="cs-benefit__text">
        <strong>Quick Response</strong>
        <span>Prompt assistance with your enquiries.</span>
      </div>
    </div>

    <div className="cs-benefit__divider" aria-hidden="true" />

    <div className="cs-benefit" style={{ '--benefit-delay': '80ms' } as React.CSSProperties}>
      <span className="cs-benefit__icon" aria-hidden="true">
        <Calendar size={30} strokeWidth={1.8} />
      </span>
      <div className="cs-benefit__text">
        <strong>Easy Booking</strong>
        <span>Simple &amp; hassle-free process.</span>
      </div>
    </div>

    <div className="cs-benefit__divider" aria-hidden="true" />

    <div className="cs-benefit" style={{ '--benefit-delay': '160ms' } as React.CSSProperties}>
      <span className="cs-benefit__icon" aria-hidden="true">
        <ChefHat size={30} strokeWidth={1.8} />
      </span>
      <div className="cs-benefit__text">
        <strong>Custom Menus</strong>
        <span>Tailored to your event.</span>
      </div>
    </div>

    <div className="cs-benefit__divider" aria-hidden="true" />

    <div className="cs-benefit" style={{ '--benefit-delay': '240ms' } as React.CSSProperties}>
      <span className="cs-benefit__icon" aria-hidden="true">
        <Users size={30} strokeWidth={1.8} />
      </span>
      <div className="cs-benefit__text">
        <strong>Dedicated Support</strong>
        <span>From enquiry to event day.</span>
      </div>
    </div>
  </div>
)

