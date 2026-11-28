import React, { useRef } from 'react'
import { ChevronLeft, ChevronRight, CalendarDays, ChefHat, Sparkles } from 'lucide-react'
import type { MenuSlide } from './types'

interface MenuCarouselProps {
  slides: MenuSlide[]
  activeIdx: number
  onSelectSlide: (idx: number) => void
  onPrev: () => void
  onNext: () => void
  isPaused: boolean
  progressPercent: number
}

export const MenuCarousel: React.FC<MenuCarouselProps> = ({
  slides,
  activeIdx,
  onSelectSlide,
  onPrev,
  onNext,
  isPaused,
  progressPercent,
}) => {
  const currentSlide = slides[activeIdx]
  const touchStartX = useRef<number | null>(null)

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        onNext()
      } else {
        onPrev()
      }
    }
    touchStartX.current = null
  }

  return (
    <div
      className="menu-carousel-card"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Catering Food Menu Carousel"
    >
      {/* Auto-play Timer Progress Bar */}
      <div className="carousel-timer-bar-track" aria-hidden="true">
        <div
          className="carousel-timer-bar-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Card Header with Category & Pagination */}
      <div className="carousel-header">
        <span className="carousel-badge">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          {currentSlide.badge}
        </span>

        <div className="carousel-counter" aria-label={`Slide ${activeIdx + 1} of ${slides.length}`}>
          <span className="counter-curr">0{activeIdx + 1}</span>
          <span className="counter-sep">/</span>
          <span className="counter-total">0{slides.length}</span>
        </div>
      </div>

      {/* Featured Food Image Showcase */}
      <div className="carousel-featured-image-stage">
        <div className="featured-image-backdrop" />
        <img
          key={currentSlide.id}
          src={currentSlide.featuredImage}
          alt={currentSlide.title}
          className="carousel-featured-image"
          loading="eager"
        />
        <div className="featured-image-overlay-glow" aria-hidden="true" />
      </div>

      {/* Text Info */}
      <div className="carousel-info-body">
        <div className="carousel-title-row">
          <h2 className="carousel-menu-title">{currentSlide.title}</h2>
          <span className="carousel-menu-tamil">{currentSlide.tamilTitle}</span>
        </div>

        <p className="carousel-menu-desc">{currentSlide.description}</p>

        {/* Highlights Pills */}
        <div className="carousel-tags-wrap" aria-label="Menu Items Preview">
          {currentSlide.highlightTags.slice(0, 6).map((tag) => (
            <span key={tag} className="carousel-tag-pill">
              ✦ {tag}
            </span>
          ))}
          {currentSlide.highlightTags.length > 6 && (
            <span className="carousel-tag-more">
              +{currentSlide.highlightTags.length - 6} more
            </span>
          )}
        </div>
      </div>

      {/* Navigation Controls Bar */}
      <div className="carousel-controls-bar">
        {/* Slide Indicators / Dots */}
        <div className="carousel-indicators" role="tablist" aria-label="Menu Slides">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={`carousel-dot ${idx === activeIdx ? 'active' : ''}`}
              onClick={() => onSelectSlide(idx)}
              title={`Switch to ${s.title}`}
            >
              <span className="sr-only">{s.title}</span>
            </button>
          ))}
        </div>

        {/* Next / Previous Arrow Buttons */}
        <div className="carousel-arrow-buttons">
          <button
            type="button"
            className="carousel-nav-btn prev-btn"
            onClick={onPrev}
            aria-label="Previous Menu Slide"
            title="Previous Menu"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            className="carousel-nav-btn next-btn"
            onClick={onNext}
            aria-label="Next Menu Slide"
            title="Next Menu"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Action CTA Buttons */}
      <div className="carousel-actions">
        <a href="/contact#enquiry" className="carousel-primary-btn">
          <CalendarDays className="w-4 h-4" /> Book This Menu <span>→</span>
        </a>
        <a href="/menu" className="carousel-secondary-btn">
          <ChefHat className="w-4 h-4" /> View Full Menu
        </a>
      </div>

      {/* Hover Pause Notice */}
      {isPaused && (
        <span className="carousel-paused-notice" aria-live="polite">
          Auto-play Paused on Hover
        </span>
      )}
    </div>
  )
}
