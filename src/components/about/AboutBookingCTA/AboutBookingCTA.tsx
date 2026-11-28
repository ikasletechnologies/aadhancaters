import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { AboutBookingCtaWave } from './AboutBookingCtaWave'
import { aboutBookingCtaCopy, aboutBookingCtaSweetsImage } from './aboutBookingCtaData'
import './AboutBookingCTA.css'

export interface AboutBookingCTAProps {
  href?: string
  onBookClick?: (event: MouseEvent<HTMLAnchorElement>) => void
  className?: string
}

export function AboutBookingCTA({
  href = aboutBookingCtaCopy.defaultHref,
  onBookClick,
  className = '',
}: AboutBookingCTAProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      section.classList.remove('about-booking-cta--animate')
      section.classList.add('about-booking-cta--revealed')
      return
    }

    const rect = section.getBoundingClientRect()
    const isAlreadyInView = rect.top < window.innerHeight * 0.85 && rect.bottom > 0

    section.classList.add('about-booking-cta--animate')
    section.classList.remove('about-booking-cta--revealed')

    let frame1 = 0
    let frame2 = 0
    let observer: IntersectionObserver | null = null

    if (isAlreadyInView) {
      frame1 = window.requestAnimationFrame(() => {
        frame2 = window.requestAnimationFrame(() => {
          section.classList.add('about-booking-cta--revealed')
        })
      })
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              section.classList.add('about-booking-cta--revealed')
              observer?.disconnect()
              break
            }
          }
        },
        { threshold: 0.14, rootMargin: '0px 0px -15% 0px' }
      )
      observer.observe(section)
    }

    return () => {
      window.cancelAnimationFrame(frame1)
      window.cancelAnimationFrame(frame2)
      observer?.disconnect()
    }
  }, [prefersReducedMotion])

  const handleBookClick = (event: MouseEvent<HTMLAnchorElement>) => {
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
      id="about-booking-cta"
      className={`about-booking-cta-section ${prefersReducedMotion ? 'is-reduced-motion' : ''} ${className}`.trim()}
      aria-labelledby="about-booking-cta-heading"
    >
      <AboutBookingCtaWave />

      <div className="about-booking-cta__container">
        <div className="about-booking-cta__banner">
          {/* Left Column (28%): Traditional Sweets on Fresh Green Banana Leaf */}
          <div className="about-booking-cta__media">
            <div className="about-booking-cta__media-float">
              <img
                src={aboutBookingCtaSweetsImage.src}
                alt={aboutBookingCtaSweetsImage.alt}
                width={aboutBookingCtaSweetsImage.width}
                height={aboutBookingCtaSweetsImage.height}
                className="about-booking-cta__food-img"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* Center Column (45%): Two-line Italic Serif Heading */}
          <div className="about-booking-cta__content">
            <h2 id="about-booking-cta-heading" className="about-booking-cta__heading">
              <span className="about-booking-cta__line-mask">
                <span className="about-booking-cta__line about-booking-cta__line--first">
                  <span className="about-booking-cta__word-white">
                    {aboutBookingCtaCopy.lineOneWhite}
                  </span>{' '}
                  <span className="about-booking-cta__word-gold">
                    {aboutBookingCtaCopy.lineOneGold}
                  </span>
                </span>
              </span>
              <span className="about-booking-cta__line-mask">
                <span className="about-booking-cta__line about-booking-cta__line--second">
                  <span className="about-booking-cta__word-gold">
                    {aboutBookingCtaCopy.lineTwoGold}
                  </span>
                </span>
              </span>
            </h2>
          </div>

          {/* Right Column (27%): Cream Book Your Event Pill Button */}
          <div className="about-booking-cta__action">
            <a href={href} className="about-booking-cta__btn" onClick={handleBookClick}>
              <CalendarDays
                className="about-booking-cta__btn-icon about-booking-cta__btn-icon--calendar"
                aria-hidden="true"
                strokeWidth={1.85}
              />
              <span>{aboutBookingCtaCopy.buttonLabel}</span>
              <ArrowRight
                className="about-booking-cta__btn-icon about-booking-cta__btn-icon--arrow"
                aria-hidden="true"
                strokeWidth={2}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

