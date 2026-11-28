import type React from 'react'
import { MapPin, Navigation } from 'lucide-react'

const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d244.7665114032857!2d76.95671528577805!3d11.018794741002859!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8591048828b5b%3A0x7c44ccb03d88fb56!2sAadhan%20Caterers!5e0!3m2!1sen!2sin!4v1792155403413!5m2!1sen!2sin'

const GOOGLE_MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Aadhan+Caterers,+Dr+Rajendra+Prasad+Rd,+Tatabad,+Coimbatore,+Tamil+Nadu+641012'

/**
 * Our Location section: Left 25% verified Coimbatore address + Get Directions button,
 * vertical golden divider, and Right 75% interactive Google Maps iframe.
 */
export const LocationMap: React.FC = () => (
  <div id="our-location" className="cs-location-card">
    <div className="cs-location__left">
      <div className="cs-location__heading-row">
        <MapPin size={22} className="cs-location__pin" aria-hidden="true" />
        <h2 className="cs-location__heading">Our Location</h2>
        <svg className="cs-location__flourish" width="52" height="16" viewBox="0 0 66 20" fill="none" aria-hidden="true">
          <path
            d="M2 10 C18 10, 28 4, 42 8 C54 12, 58 16, 62 12 C65 9, 62 5, 58 7"
            stroke="#F5B94C"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="8" cy="10" r="2" fill="#F5B94C" />
        </svg>
      </div>

      <p className="cs-location__address">
        Dr Rajendra Prasad Rd, Varuthiangara Palayam, Seth Narang Das Layout, Tatabad, Coimbatore, Tamil Nadu 641012
      </p>

      <a
        href={GOOGLE_MAPS_DIRECTIONS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="cs-location__directions-btn"
      >
        <Navigation size={15} aria-hidden="true" />
        <span>Get Directions</span>
      </a>
    </div>

    <div className="cs-location__divider" aria-hidden="true" />

    <div className="cs-location__map-wrap">
      <iframe
        title="Aadhan Caterers location on Google Maps"
        src={GOOGLE_MAPS_EMBED_URL}
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="cs-location__iframe"
      />
    </div>
  </div>
)

