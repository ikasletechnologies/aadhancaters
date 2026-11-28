import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react'
import {
  GALLERY_FILTER_TABS,
  GALLERY_IMAGES,
  type GalleryCategoryId,
  type GalleryImageItem,
} from './galleryData'
import { GalleryHero } from './GalleryHero'
import { TraditionalDecorations } from './TraditionalDecorations'
import { GalleryCategoryFilters } from './GalleryCategoryFilters'
import { GalleryGrid } from './GalleryGrid'
import { GalleryPagination } from './GalleryPagination'
import { GalleryLightbox } from './GalleryLightbox'
import './GalleryPage.css'

const IMAGES_PER_PAGE = 6
const REVEALED_CLASS = 'gal-page--revealed'

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all')
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const pageRef = useRef<HTMLDivElement>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)

  const revealPage = useCallback(() => {
    pageRef.current?.classList.add(REVEALED_CLASS)
  }, [])

  useEffect(() => {
    const el = pageRef.current
    if (!el) return

    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      el.classList.add(REVEALED_CLASS)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealPage()
          observer.disconnect()
        }
      },
      { threshold: 0.05 },
    )

    const timer = window.setTimeout(() => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
        revealPage()
      } else {
        observer.observe(el)
      }
    }, 40)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [revealPage])

  const filteredImages = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_IMAGES
    return GALLERY_IMAGES.filter((img) => img.category === activeCategory)
  }, [activeCategory])

  const totalPages = Math.max(1, Math.ceil(filteredImages.length / IMAGES_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedImages = useMemo(() => {
    const start = (safePage - 1) * IMAGES_PER_PAGE
    return filteredImages.slice(start, start + IMAGES_PER_PAGE)
  }, [filteredImages, safePage])

  const handleSelectCategory = (cat: GalleryCategoryId) => {
    setActiveCategory(cat)
    setCurrentPage(1)
    setLightboxIndex(null)
  }

  const handleOpenImage = (item: GalleryImageItem, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl
    const idx = filteredImages.findIndex((it) => it.id === item.id)
    if (idx !== -1) setLightboxIndex(idx)
  }

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null)
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus()
    })
  }, [])

  return (
    <div ref={pageRef} className="gal-page">
      <GalleryHero />

      <section className="gal-main-section" aria-label="Gallery collection">
        <TraditionalDecorations />

        <div className="gal-container">
          <GalleryCategoryFilters
            tabs={GALLERY_FILTER_TABS}
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
          />

          <GalleryGrid
            items={paginatedImages}
            gridKey={`${activeCategory}-${safePage}`}
            onOpenImage={handleOpenImage}
          />

          <GalleryPagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>

      <GalleryLightbox
        items={filteredImages}
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={setLightboxIndex}
      />
    </div>
  )
}

