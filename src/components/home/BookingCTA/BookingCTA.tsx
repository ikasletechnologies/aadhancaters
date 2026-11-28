import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { ArrowRight, CalendarDays } from 'lucide-react'
import './BookingCTA.css'

export interface BookingCTAProps {
  href?: string
  onBookClick?: (event: MouseEvent<HTMLAnchorElement>) => void
  className?: string
  imageSrc?: string
  imageAlt?: string
}

const MANDALA_PETALS_INNER = Array.from({ length: 12 }, (_, idx) => idx * 30)
const MANDALA_PETALS_OUTER = Array.from({ length: 16 }, (_, idx) => idx * 22.5)

function MandalaCorner({ className, idPrefix }: { className: string; idPrefix: string }) {
  const gradId = `${idPrefix}-mandala-grad`
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D6921E" stopOpacity="0.62" />
          <stop offset="60%" stopColor="#E6AC3A" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#F0BE59" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradId})`} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="0" cy="0" r="22" strokeWidth="1.25" />
        <circle cx="0" cy="0" r="46" strokeWidth="1.05" />
        <circle cx="0" cy="0" r="52" strokeWidth="1.5" strokeDasharray="1.5 5.5" />
        <circle cx="0" cy="0" r="96" strokeWidth="1.15" />
        <circle cx="0" cy="0" r="103" strokeWidth="0.95" strokeDasharray="3 4" />

        {MANDALA_PETALS_INNER.map((angle) => (
          <g key={`inner-${angle}`} transform={`rotate(${angle} 0 0)`}>
            <path d="M0 22 C8 30, 8 39, 0 46 C-8 39, -8 30, 0 22 Z" strokeWidth="1.05" />
          </g>
        ))}

        {MANDALA_PETALS_OUTER.map((angle) => (
          <g key={`outer-${angle}`} transform={`rotate(${angle} 0 0)`}>
            <path d="M0 52 C14 66, 15 82, 0 96 C-15 82, -14 66, 0 52 Z" strokeWidth="1.15" />
            <path d="M0 60 C5 70, 5 80, 0 88 C-5 80, -5 70, 0 60 Z" strokeWidth="0.9" />
            <path
              d="M-19 103 C-17 122, -8 134, 0 142 C8 134, 17 122, 19 103"
              strokeWidth="1.15"
            />
            <path
              d="M-11 105 C-9 118, -4 126, 0 132 C4 126, 9 118, 11 105"
              strokeWidth="0.85"
            />
            <circle cx="0" cy="149" r="2.1" strokeWidth="1" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function BookingCTA({
  href = '/contact#enquiry',
  onBookClick,
  className = '',
  imageSrc = '/images/elements/cta-leaf-sweets.png',
  imageAlt = 'Traditional South Indian sweets and bananas served on a fresh banana leaf',
}: BookingCTAProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [prefersReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      section.classList.add('is-animated')
      return
    }

    const revealSection = () => {
      section.classList.add('is-animated')
    }

    const rect = section.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      window.requestAnimationFrame(revealSection)
    }

    let observer: IntersectionObserver | null = null
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              revealSection()
              observer?.disconnect()
              break
            }
          }
        },
        { threshold: 0.14, rootMargin: '0px 0px -36px 0px' }
      )
      observer.observe(section)
    } else {
      revealSection()
    }

    return () => {
      observer?.disconnect()
    }
  }, [])

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onBookClick) {
      onBookClick(event)
      return
    }

    if (
      href.startsWith('/') &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      event.preventDefault()
      window.history.pushState(null, '', href)
      window.dispatchEvent(new PopStateEvent('popstate'))

      if (href.includes('#')) {
        const targetId = href.split('#')[1]
        window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
      }
    }
  }

  return (
    <section
      ref={sectionRef}
      id="booking-cta"
      className={`booking-cta-section${prefersReduced ? ' is-animated' : ''}${className ? ` ${className}` : ''}`}
      aria-labelledby="booking-cta-title"
    >
      {/* Subtle cream background texture */}
      <div className="booking-cta-section__texture" aria-hidden="true" />

      {/* Top-left and top-right golden mandala corner decorations */}
      <MandalaCorner
        className="booking-cta-section__mandala booking-cta-section__mandala--tl"
        idPrefix="booking-cta-tl"
      />
      <MandalaCorner
        className="booking-cta-section__mandala booking-cta-section__mandala--tr"
        idPrefix="booking-cta-tr"
      />

      <div className="booking-cta-section__inner">
        <div className="booking-cta">
          <div className="booking-cta__visual" aria-hidden="true">
            <div className="booking-cta__visual-float">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="booking-cta__food-img"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="booking-cta__copy">
            <h2 id="booking-cta-title" className="booking-cta__title">
              <span className="booking-cta__title-line booking-cta__title-line--first">
                Plan Your Next Event
              </span>
              <span className="booking-cta__title-line booking-cta__title-line--second">
                With Aadhan Caterers
              </span>
            </h2>
            <p className="booking-cta__description">
              Let&apos;s create a memorable feast for your special occasion.
            </p>
          </div>

          <div className="booking-cta__actions">
            <a href={href} className="booking-cta__btn" onClick={handleClick}>
              <CalendarDays className="booking-cta__btn-calendar" aria-hidden="true" strokeWidth={1.85} />
              <span>Book Your Event</span>
              <ArrowRight className="booking-cta__btn-arrow" aria-hidden="true" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

