import type React from 'react'
import { Maximize2 } from 'lucide-react'
import type { GalleryImageItem } from './galleryData'

interface GalleryImageCardProps {
  item: GalleryImageItem
  index: number
  onOpen: (item: GalleryImageItem, triggerEl: HTMLButtonElement) => void
}

/**
 * Landscape gallery image card (2.15:1) with rounded golden border,
 * inner scale hover, subtle dark overlay, and centered white expand icon.
 */
export const GalleryImageCard: React.FC<GalleryImageCardProps> = ({ item, index, onOpen }) => (
  <button
    type="button"
    className="gal-card"
    style={{ '--card-delay': `${index * 90}ms` } as React.CSSProperties}
    onClick={(e) => onOpen(item, e.currentTarget)}
    aria-label={`View larger: ${item.alt}`}
  >
    <img
      src={item.src}
      alt={item.alt}
      className="gal-card__img"
      loading={index < 3 ? 'eager' : 'lazy'}
    />
    <span className="gal-card__caption">{item.title}</span>
    <span className="gal-card__overlay" aria-hidden="true">
      <span className="gal-card__expand-badge">
        <Maximize2 size={20} strokeWidth={2.2} />
      </span>
    </span>
  </button>
)

