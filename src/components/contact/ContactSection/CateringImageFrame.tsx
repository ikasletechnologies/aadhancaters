import type React from 'react'

/**
 * Middle column (25%): Traditional Indian scalloped arch-shaped portrait frame
 * with thin golden-orange double border, small cream gap, and catering buffet photo.
 */
export const CateringImageFrame: React.FC = () => (
  <div className="cs-image-col">
    <div className="cs-arch-frame">
      <svg width="0" height="0" className="cs-clip-svg" aria-hidden="true">
        <defs>
          <clipPath id="cs-scallop-arch-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.5 0.015 C 0.62 0.015, 0.72 0.055, 0.77 0.095 Q 0.82 0.135, 0.89 0.155 Q 0.96 0.18, 0.98 0.255 L 0.98 0.785 Q 0.98 0.855, 0.91 0.885 Q 0.84 0.915, 0.79 0.955 Q 0.72 0.985, 0.5 0.985 Q 0.28 0.985, 0.21 0.955 Q 0.16 0.915, 0.09 0.885 Q 0.02 0.855, 0.02 0.785 L 0.02 0.255 Q 0.04 0.18, 0.11 0.155 Q 0.18 0.135, 0.23 0.095 C 0.28 0.055, 0.38 0.015, 0.5 0.015 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Outer & inner golden-orange ornamental double border */}
      <svg className="cs-arch-border" viewBox="0 0 320 380" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M 160 4 C 198 4, 232 20, 248 35 Q 264 50, 286 58 Q 308 67, 314 96 L 314 298 Q 314 326, 292 337 Q 270 348, 254 363 Q 232 376, 160 376 Q 88 376, 66 363 Q 50 348, 28 337 Q 6 326, 6 298 L 6 96 Q 12 67, 34 58 Q 56 50, 72 35 C 88 20, 122 4, 160 4 Z"
          stroke="#F5B94C"
          strokeWidth="1.6"
        />
        <path
          d="M 160 11 C 195 11, 227 26, 242 40 Q 257 54, 278 62 Q 299 70, 305 97 L 305 296 Q 305 321, 285 331 Q 264 341, 249 355 Q 228 368, 160 368 Q 92 368, 71 355 Q 56 341, 35 331 Q 15 321, 15 296 L 15 97 Q 21 70, 42 62 Q 63 54, 78 40 C 93 26, 125 11, 160 11 Z"
          stroke="#FF8A00"
          strokeWidth="1.1"
          opacity="0.7"
        />
      </svg>

      <div className="cs-arch-photo-wrap">
        <img
          src="/images/gallery/buffet-setup.jpg"
          alt="Traditional South Indian catering buffet with golden brass vessels, floral arrangements and warm hall lighting"
          className="cs-arch-photo"
          loading="eager"
        />
      </div>
    </div>
  </div>
)

