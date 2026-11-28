import { useEffect, useRef, useState } from 'react'
import { testimonialsData, type TestimonialItem } from './testimonialsData'
import './Testimonials.css'

const MANDALA_PETALS_INNER = Array.from({ length: 12 }, (_, idx) => idx * 30)
const MANDALA_PETALS_OUTER = Array.from({ length: 16 }, (_, idx) => idx * 22.5)
const STARS = [0, 1, 2, 3, 4]

function MandalaCorner({ className, idPrefix }: { className: string; idPrefix: string }) {
  const gradId = `${idPrefix}-mandala-grad`
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D6921E" stopOpacity="0.64" />
          <stop offset="60%" stopColor="#E6AC3A" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#F0BE59" stopOpacity="0.32" />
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

function HeadingFlourish({
  side,
  gradientId,
}: {
  side: 'left' | 'right'
  gradientId: string
}) {
  return (
    <svg
      className={`testimonials__flourish testimonials__flourish--${side}`}
      viewBox="0 0 112 34"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#D68E0A" />
          <stop offset="45%" stopColor="#F5AD00" />
          <stop offset="80%" stopColor="#FBC93D" />
          <stop offset="100%" stopColor="#DF940E" />
        </linearGradient>
      </defs>
      <path
        d="M108 18.2 C91 21.6, 78 10.2, 60 11 C44 11.7, 34 22.8, 20.5 22.2 C10.5 21.7, 6 15.2, 10.8 10.3 C14.6 6.4, 21.8 8.6, 20.6 14 C19.8 17.6, 15.4 18.2, 13.8 15.4 C17.5 16.4, 18.6 13, 16.5 11.3 C13.5 9.2, 9 13, 10.6 18.4 C12.8 24.8, 22 26.8, 34 24 C49.5 20.2, 62 13.8, 78 14.3 C90 14.6, 99 18.6, 108 18.2 Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M106 17.8 C91 14.8, 79 8, 62 8.8 C45 9.6, 33 19.2, 20 19.8"
        stroke="#C57D08"
        strokeWidth="1.05"
        strokeLinecap="round"
        opacity="0.52"
      />
    </svg>
  )
}

function QuoteMarkIcon() {
  return (
    <svg className="testimonial-card__quote-mark" viewBox="0 0 36 28" fill="none" aria-hidden="true">
      <path
        d="M14.4 2.5 C8.3 4.6 4.1 10.2 3.8 17.1 C3.6 22.3 6.8 26 11.2 26 C14.9 26 17.5 23.3 17.5 19.8 C17.5 16.5 15.2 14.1 12.1 14.1 C11 14.1 10 14.4 9.2 14.9 C9.8 10.6 12.3 7.5 16.1 5.6 L14.4 2.5 Z M31.9 2.5 C25.8 4.6 21.6 10.2 21.3 17.1 C21.1 22.3 24.3 26 28.7 26 C32.4 26 35 23.3 35 19.8 C35 16.5 32.7 14.1 29.6 14.1 C28.5 14.1 27.5 14.4 26.7 14.9 C27.3 10.6 29.8 7.5 33.6 5.6 L31.9 2.5 Z"
        fill="#800009"
      />
    </svg>
  )
}

function RatingStar({ index }: { index: number }) {
  return (
    <svg
      className="testimonial-card__star"
      style={{ '--star-index': index } as React.CSSProperties}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2.4 L14.85 8.18 L21.22 9.11 L16.61 13.6 L17.7 19.95 L12 16.95 L6.3 19.95 L7.39 13.6 L2.78 9.11 L9.15 8.18 Z"
        fill="#F5AD00"
        stroke="#F5AD00"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function TestimonialCard({
  item,
  index,
  slotRef,
}: {
  item: TestimonialItem
  index: number
  slotRef?: (el: HTMLDivElement | null) => void
}) {
  return (
    <div
      ref={slotRef}
      className="testimonial-card-slot"
      style={{ '--card-index': index } as React.CSSProperties}
    >
      <article className="testimonial-card">
        <div className="testimonial-card__avatar">
          <img
            src={item.avatar}
            alt={item.avatarAlt}
            className="testimonial-card__avatar-img"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="testimonial-card__content">
          <QuoteMarkIcon />
          <blockquote className="testimonial-card__quote">
            &ldquo;{item.review}&rdquo;
          </blockquote>

          <div className="testimonial-card__footer">
            <span className="testimonial-card__divider" aria-hidden="true" />
            <div className="testimonial-card__meta">
              <h3 className="testimonial-card__name">{item.name}</h3>
              <div
                className="testimonial-card__stars"
                role="img"
                aria-label={`${item.rating} out of 5 stars`}
              >
                {STARS.slice(0, item.rating).map((starIdx) => (
                  <RatingStar key={starIdx} index={starIdx} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}

export function Testimonials() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const gridRef = useRef<HTMLDivElement | null>(null)
  const slotRefs = useRef<Array<HTMLDivElement | null>>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [prefersReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const grid = gridRef.current
    if (!grid || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = slotRefs.current.indexOf(entry.target as HTMLDivElement)
            if (index !== -1) setActiveIndex(index)
          }
        }
      },
      { root: grid, threshold: 0.6 }
    )

    slotRefs.current.forEach((slot) => {
      if (slot) observer.observe(slot)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToIndex = (index: number) => {
    slotRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }

  // Auto-advance the mobile carousel; pause while the user is swiping/touching it.
  useEffect(() => {
    if (prefersReduced) return

    const mobileQuery = window.matchMedia('(max-width: 640px)')
    let timer: number | null = null
    let paused = false
    let resumeTimeout: number | null = null

    const advance = () => {
      if (paused) return
      setActiveIndex((current) => {
        const next = (current + 1) % testimonialsData.length
        slotRefs.current[next]?.scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest',
        })
        return next
      })
    }

    const stop = () => {
      if (timer !== null) {
        window.clearInterval(timer)
        timer = null
      }
    }

    const start = () => {
      stop()
      if (mobileQuery.matches) {
        timer = window.setInterval(advance, 4500)
      }
    }

    const handleInteractionStart = () => {
      paused = true
      if (resumeTimeout !== null) window.clearTimeout(resumeTimeout)
    }

    const handleInteractionEnd = () => {
      if (resumeTimeout !== null) window.clearTimeout(resumeTimeout)
      resumeTimeout = window.setTimeout(() => {
        paused = false
      }, 5000)
    }

    const grid = gridRef.current
    grid?.addEventListener('pointerdown', handleInteractionStart)
    grid?.addEventListener('pointerup', handleInteractionEnd)
    grid?.addEventListener('pointercancel', handleInteractionEnd)
    mobileQuery.addEventListener('change', start)

    start()

    return () => {
      stop()
      if (resumeTimeout !== null) window.clearTimeout(resumeTimeout)
      grid?.removeEventListener('pointerdown', handleInteractionStart)
      grid?.removeEventListener('pointerup', handleInteractionEnd)
      grid?.removeEventListener('pointercancel', handleInteractionEnd)
      mobileQuery.removeEventListener('change', start)
    }
  }, [prefersReduced])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      section.classList.add('is-animated')
      section.style.setProperty('--mandala-parallax', '0px')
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
        { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
      )
      observer.observe(section)
    } else {
      revealSection()
    }

    let rafId = 0
    const updateParallax = () => {
      rafId = 0
      const box = section.getBoundingClientRect()
      const viewportHeight = window.innerHeight || 1
      if (box.bottom < -100 || box.top > viewportHeight + 100) return
      const centerProgress = (viewportHeight * 0.5 - (box.top + box.height * 0.5)) / viewportHeight
      const clamped = Math.max(-1, Math.min(1, centerProgress))
      section.style.setProperty('--mandala-parallax', `${(clamped * 16).toFixed(2)}px`)
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax)
      }
    }

    updateParallax()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={`testimonials${prefersReduced ? ' is-animated' : ''}`}
      aria-labelledby="testimonials-heading"
    >
      {/* Subtle traditional cream background texture */}
      <div className="testimonials__texture" aria-hidden="true" />

      {/* Top-left and top-right golden mandala corner watermarks */}
      <div className="testimonials__mandala-wrap testimonials__mandala-wrap--tl" aria-hidden="true">
        <MandalaCorner className="testimonials__mandala" idPrefix="testimonials-tl" />
      </div>
      <div className="testimonials__mandala-wrap testimonials__mandala-wrap--tr" aria-hidden="true">
        <MandalaCorner className="testimonials__mandala" idPrefix="testimonials-tr" />
      </div>

      <div className="testimonials__inner">
        <header className="testimonials__header">
          <div className="testimonials__heading-row">
            <HeadingFlourish side="left" gradientId="testimonialFlourishLeft" />
            <h2 id="testimonials-heading" className="testimonials__title">
              What Our <span className="testimonials__title-accent">Clients Say</span>
            </h2>
            <HeadingFlourish side="right" gradientId="testimonialFlourishRight" />
          </div>
          <p className="testimonials__subtitle">
            Real experiences from our valued customers
          </p>
        </header>

        <div className="testimonials__grid" ref={gridRef}>
          {testimonialsData.map((item, index) => (
            <TestimonialCard
              key={item.id}
              item={item}
              index={index}
              slotRef={(el) => {
                slotRefs.current[index] = el
              }}
            />
          ))}
        </div>

        <div className="testimonials__dots" role="tablist" aria-label="Choose testimonial">
          {testimonialsData.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`testimonials__dot${index === activeIndex ? ' is-active' : ''}`}
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show testimonial from ${item.name}`}
              onClick={() => scrollToIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
