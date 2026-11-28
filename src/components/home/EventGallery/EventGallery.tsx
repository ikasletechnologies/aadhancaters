import { useState, useEffect } from 'react'
import { ArrowRight, X } from 'lucide-react'
import './EventGallery.css'

const galleryItems = [
  {
    src: '/images/gallery/buffet-setup.jpg',
    alt: 'Grand South Indian buffet chafing dishes and brass floral setup',
    caption: 'Royal Buffet Setup',
  },
  {
    src: '/images/gallery/wedding-stage.jpg',
    alt: 'Traditional South Indian wedding stage with floral mandap decor',
    caption: 'Wedding Mandap & Feast',
  },
  {
    src: '/images/gallery/dining-hall.jpg',
    alt: 'Traditional banana leaf dining hall seating for wedding guests',
    caption: 'Elai Virundhu Dining Hall',
  },
  {
    src: '/images/gallery/round-table.jpg',
    alt: 'Luxury banquet round table arrangement with floral centerpieces',
    caption: 'Banquet Table Service',
  },
]

function MandalaCorner({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <g stroke="#e0a94c" strokeWidth="1" opacity="0.24">
        <circle cx="0" cy="0" r="34" />
        <circle cx="0" cy="0" r="64" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="96" />
        <circle cx="0" cy="0" r="130" strokeDasharray="5 4" />
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={i}
            d="M0 32 C12 60, 12 92, 0 124 C-12 92, -12 60, 0 32 Z"
            transform={`rotate(${i * 22.5} 0 0)`}
          />
        ))}
      </g>
    </svg>
  )
}

export function EventGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex])

  return (
    <section id="gallery" className="event-gallery" aria-label="Our Event Gallery">
      {/* Top curved cream-to-maroon transition with gold trim */}
      <svg
        className="event-gallery__top-wave"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="galleryGoldTop" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d9a145" />
            <stop offset="30%" stopColor="#f3d684" />
            <stop offset="60%" stopColor="#c98e33" />
            <stop offset="85%" stopColor="#f5db90" />
            <stop offset="100%" stopColor="#b87e28" />
          </linearGradient>
        </defs>
        <path
          d="M0 0 L1440 0 L1440 24 C1220 4, 1020 8, 760 44 C480 80, 260 6, 0 56 Z"
          fill="#fdf6eb"
        />
        <path
          d="M0 56 C260 6, 480 80, 760 44 C1020 8, 1220 4, 1440 24"
          fill="none"
          stroke="url(#galleryGoldTop)"
          strokeWidth="5"
        />
      </svg>

      {/* Four corner mandala watermarks */}
      <MandalaCorner className="event-gallery__mandala event-gallery__mandala--tl" />
      <MandalaCorner className="event-gallery__mandala event-gallery__mandala--tr" />
      <MandalaCorner className="event-gallery__mandala event-gallery__mandala--bl" />
      <MandalaCorner className="event-gallery__mandala event-gallery__mandala--br" />

      {/* Ethereal white chef-hat steam accent on deep maroon */}
      <img
        className="event-gallery__chef-steam"
        src="/images/elements/cp.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
      />

      <div className="event-gallery__inner">
        {/* Top gallery icon crest with gold lines */}
        <div className="event-gallery__crest" aria-hidden="true">
          <span className="event-gallery__crest-line event-gallery__crest-line--left" />
          <svg className="event-gallery__icon" viewBox="0 0 40 34" fill="none">
            <rect x="4" y="7" width="26" height="21" rx="3" stroke="#eab856" strokeWidth="1.8" />
            <path
              d="M9 5h23a3 3 0 0 1 3 3v15"
              stroke="#eab856"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="13" cy="14" r="2.2" stroke="#eab856" strokeWidth="1.6" />
            <path
              d="M6.5 25l6.5-6.5 4.5 4 5-5.5 5 8"
              stroke="#eab856"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="event-gallery__crest-line event-gallery__crest-line--right" />
        </div>

        {/* Heading with gold swirls */}
        <div className="event-gallery__heading">
          <svg className="event-gallery__swirl" viewBox="0 0 80 26" fill="none" aria-hidden="true">
            <path
              d="M76 13 C60 13, 55 4, 42 5 C31 6, 28 16, 36 18 C42 19, 45 14, 40 11 C28 11, 22 21, 10 19 C4 18, 2 12, 7 10 C11 9, 14 12, 11 15"
              stroke="#f1bc4e"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <h2>
            Our Event <em>Gallery</em>
          </h2>
          <svg
            className="event-gallery__swirl event-gallery__swirl--right"
            viewBox="0 0 80 26"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M76 13 C60 13, 55 4, 42 5 C31 6, 28 16, 36 18 C42 19, 45 14, 40 11 C28 11, 22 21, 10 19 C4 18, 2 12, 7 10 C11 9, 14 12, 11 15"
              stroke="#f1bc4e"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p className="event-gallery__intro">
          Glimpses of the grand feasts we&apos;ve catered
        </p>

        {/* 4 gallery cards */}
        <div className="event-gallery__grid">
          {galleryItems.map((item, idx) => (
            <button
              type="button"
              className="gallery-card"
              key={item.caption}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${item.caption}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
            </button>
          ))}
        </div>

        <div className="event-gallery__actions">
          <a href="/services" className="event-gallery__cta">
            <span>View Full Gallery</span>
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Bottom curved maroon-to-cream transition with gold trim */}
      <svg
        className="event-gallery__bottom-wave"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="galleryGoldBottom" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d9a145" />
            <stop offset="30%" stopColor="#f3d684" />
            <stop offset="60%" stopColor="#c98e33" />
            <stop offset="85%" stopColor="#f5db90" />
            <stop offset="100%" stopColor="#b87e28" />
          </linearGradient>
        </defs>
        <path
          d="M0 32 C220 76, 360 12, 640 34 C940 58, 1200 10, 1440 54 L1440 72 L0 72 Z"
          fill="#fdf6eb"
        />
        <path
          d="M0 32 C220 76, 360 12, 640 34 C940 58, 1200 10, 1440 54"
          fill="none"
          stroke="url(#galleryGoldBottom)"
          strokeWidth="5"
        />
      </svg>

      {selectedIndex !== null && (
        <div
          className="event-gallery__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={galleryItems[selectedIndex].caption}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="event-gallery__lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="event-gallery__lightbox-close"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image preview"
            >
              <X />
            </button>
            <img
              src={galleryItems[selectedIndex].src}
              alt={galleryItems[selectedIndex].alt}
            />
            <p>{galleryItems[selectedIndex].caption}</p>
          </div>
        </div>
      )}
    </section>
  )
}

