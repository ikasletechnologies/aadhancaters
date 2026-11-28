import React, { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryImageItem } from './galleryData'

interface GalleryLightboxProps {
  items: GalleryImageItem[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (newIndex: number) => void
}

/**
 * Fullscreen image lightbox with keyboard navigation (Escape, Left, Right),
 * mobile swipe gestures, image counter, and background scroll lock.
 */
export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const touchStartX = useRef<number | null>(null)

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined

  useEffect(() => {
    if (!isOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight' && items.length > 1 && activeIndex !== null) {
        onNavigate((activeIndex + 1) % items.length)
      } else if (e.key === 'ArrowLeft' && items.length > 1 && activeIndex !== null) {
        onNavigate((activeIndex - 1 + items.length) % items.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, activeIndex, items.length, onClose, onNavigate])

  if (!isOpen || activeIndex === null) return null

  const current = items[activeIndex]

  return (
    <div
      className="gal-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Image preview lightbox"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null || items.length <= 1) return
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
        const delta = endX - touchStartX.current
        touchStartX.current = null
        if (delta < -45) onNavigate((activeIndex + 1) % items.length)
        else if (delta > 45) onNavigate((activeIndex - 1 + items.length) % items.length)
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        className="gal-lightbox__close"
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
        aria-label="Close image preview"
      >
        <X size={24} />
      </button>

      {items.length > 1 && (
        <button
          type="button"
          className="gal-lightbox__nav gal-lightbox__nav--prev"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate((activeIndex - 1 + items.length) % items.length)
          }}
          aria-label="Previous image"
        >
          <ChevronLeft size={28} />
        </button>
      )}

      <div className="gal-lightbox__stage" onClick={(e) => e.stopPropagation()}>
        <img
          src={current.src}
          alt={current.alt}
          className="gal-lightbox__img"
        />
        <div className="gal-lightbox__meta">
          <span className="gal-lightbox__caption">{current.alt}</span>
          <span className="gal-lightbox__counter">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>

      {items.length > 1 && (
        <button
          type="button"
          className="gal-lightbox__nav gal-lightbox__nav--next"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate((activeIndex + 1) % items.length)
          }}
          aria-label="Next image"
        >
          <ChevronRight size={28} />
        </button>
      )}
    </div>
  )
}

