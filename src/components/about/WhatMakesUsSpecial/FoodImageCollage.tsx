import type { CSSProperties } from 'react'
import type { SpecialCollagePhoto } from './whatMakesUsSpecialData'

interface FoodImageCollageProps {
  photos: readonly SpecialCollagePhoto[]
}

export function FoodImageCollage({ photos }: FoodImageCollageProps) {
  const topRow = photos.filter((p) => p.slot.startsWith('top-'))
  const bottomRow = photos.filter((p) => p.slot.startsWith('bottom-'))

  const renderTile = (photo: SpecialCollagePhoto, tileIndex: number) => (
    <div
      key={photo.id}
      className={`special-collage__tile special-collage__tile--${photo.slot}`}
      style={{ '--tile-index': tileIndex } as CSSProperties}
    >
      <div className="special-collage__reveal">
        <div className="special-collage__parallax">
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            className="special-collage__img"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  )

  return (
    <div className="special-collage" aria-label="Traditional South Indian catering collage">
      <div className="special-collage__row special-collage__row--top">
        {topRow.map((photo, idx) => renderTile(photo, idx))}
      </div>
      <div className="special-collage__row special-collage__row--bottom">
        {bottomRow.map((photo, idx) => renderTile(photo, topRow.length + idx))}
      </div>
    </div>
  )
}
