import type React from 'react'
import { GalleryImageCard } from './GalleryImageCard'
import type { GalleryImageItem } from './galleryData'

interface GalleryGridProps {
  items: GalleryImageItem[]
  gridKey: string
  onOpenImage: (item: GalleryImageItem, triggerEl: HTMLButtonElement) => void
}

/** Centered 3x2 desktop gallery grid with empty state fallback. */
export const GalleryGrid: React.FC<GalleryGridProps> = ({ items, gridKey, onOpenImage }) => {
  if (items.length === 0) {
    return (
      <div className="gal-empty" role="status">
        <p>No gallery photos found in this category yet.</p>
      </div>
    )
  }

  return (
    <div key={gridKey} className="gal-grid gal-grid--animate">
      {items.map((item, idx) => (
        <GalleryImageCard
          key={item.id}
          item={item}
          index={idx}
          onOpen={onOpenImage}
        />
      ))}
    </div>
  )
}

