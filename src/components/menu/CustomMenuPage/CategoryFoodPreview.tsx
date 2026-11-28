import type React from 'react'

interface CategoryFoodPreviewProps {
  src: string
  alt: string
  categoryKey: string
}

/**
 * Upper portion of the left card: clean transparent/WebP category food image
 * with subtle golden ornamental corner accents.
 */
export const CategoryFoodPreview: React.FC<CategoryFoodPreviewProps> = ({
  src,
  alt,
  categoryKey,
}) => (
  <div className="cmp-food-preview">
    <svg className="cmp-corner cmp-corner--tl" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M2 18 V6 Q2 2 6 2 H18" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    </svg>
    <svg className="cmp-corner cmp-corner--tr" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M4 2 H16 Q20 2 20 6 V18" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    </svg>
    <img
      key={categoryKey}
      src={src}
      alt={alt}
      className="cmp-food-preview-img"
      loading="eager"
    />
  </div>
)

