import type React from 'react'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'

interface ContactInformationProps {
  onViewMap: () => void
}

/**
 * Left column (30%): Get in Touch heading with golden flourish,
 * supporting description, and 3 verified business contact rows.
 */
export const ContactInformation: React.FC<ContactInformationProps> = ({ onViewMap }) => (
  <div className="cs-info">
    <div className="cs-heading-row">
      <h2 id="enquiry-title" className="cs-heading">
        Get in Touch
      </h2>
      <svg className="cs-flourish" width="66" height="20" viewBox="0 0 66 20" fill="none" aria-hidden="true">
        <path
          d="M2 10 C18 10, 28 4, 42 8 C54 12, 58 16, 62 12 C65 9, 62 5, 58 7"
          stroke="#F5B94C"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <circle cx="8" cy="10" r="2" fill="#F5B94C" />
      </svg>
    </div>

    <p className="cs-info__desc">
      Reach out to us for bookings, enquiries or customized menu requests.
    </p>

    <div className="cs-info__list">
      <div className="cs-info__item">
        <span className="cs-info__icon-box" aria-hidden="true">
          <Phone size={20} strokeWidth={2} />
        </span>
        <div className="cs-info__text">
          <a href="tel:+919344667423" className="cs-info__primary cs-info__link">
            +91 93446 67423
          </a>
          <span className="cs-info__secondary">Mon – Sat : 9:00 AM – 9:00 PM</span>
        </div>
      </div>

      <div className="cs-info__item">
        <span className="cs-info__icon-box" aria-hidden="true">
          <Mail size={20} strokeWidth={2} />
        </span>
        <div className="cs-info__text">
          <a href="mailto:info@aadhancaterers.in" className="cs-info__primary cs-info__link">
            info@aadhancaterers.in
          </a>
          <span className="cs-info__secondary">We&apos;ll reply within 24 hours.</span>
        </div>
      </div>

      <div className="cs-info__item">
        <span className="cs-info__icon-box" aria-hidden="true">
          <MapPin size={20} strokeWidth={2} />
        </span>
        <div className="cs-info__text">
          <p className="cs-info__primary">
            Dr Rajendra Prasad Rd, Varuthiangara Palayam, Seth Narang Das Layout, Tatabad, Coimbatore, Tamil Nadu 641012
          </p>
          <button
            type="button"
            className="cs-info__map-btn"
            onClick={onViewMap}
          >
            <span>View on Map</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </div>
)

