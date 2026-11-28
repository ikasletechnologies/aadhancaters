import type React from 'react'

interface MenuFoodImageProps {
  src: string
  alt: string
}

/**
 * Left-side photorealistic South Indian food platter clipped to match
 * the traditional stepped-scalloped ornamental left corners.
 */
export const MenuFoodImage: React.FC<MenuFoodImageProps> = ({ src, alt }) => (
  <div className="mcs-food-photo-wrap">
    {/* Inline SVG clipPath using objectBoundingBox so it scales cleanly at any height/width */}
    <svg width="0" height="0" className="mcs-clip-svg" aria-hidden="true">
      <defs>
        <clipPath id="mcs-food-ornamental-clip" clipPathUnits="objectBoundingBox">
          <path d="M 0.16 0 L 0.96 0 Q 1 0 1 0.06 L 1 0.94 Q 1 1 0.96 1 L 0.16 1 Q 0.10 1 0.086 0.958 Q 0.072 0.916 0.038 0.898 Q 0 0.875 0 0.805 L 0 0.195 Q 0 0.125 0.038 0.102 Q 0.072 0.084 0.086 0.042 Q 0.10 0 0.16 0 Z" />
        </clipPath>
      </defs>
    </svg>
    <div className="mcs-food-photo-clip">
      <img src={src} alt={alt} className="mcs-food-photo" loading="eager" />
    </div>
  </div>
)

