import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CalendarDays } from 'lucide-react'
import { ServicesBookingCtaWave } from './ServicesBookingCtaWave'
import { servicesBookingCtaData } from './servicesBookingCtaData'
import './ServicesBookingCTA.css'

export function ServicesBookingCTA() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [prefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      section.classList.add('services-cta--revealed')
      return
    }

    section.classList.add('services-cta--animate')

    let hasRevealed = false
    let rafId = 0

    const revealSection = () => {
      if (hasRevealed) return
      hasRevealed = true
      requestAnimationFrame(() => {
        section.classList.add('services-cta--revealed')
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealSection()
            observer.disconnect()
            break
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -15% 0px',
      },
    )

    observer.observe(section)

    // Subtle scroll-linked upward/downward depth on the banana leaf feast
    const updateParallax = () => {
      rafId = 0
      const rect = section.getBoundingClientRect()
      const viewportH = window.innerHeight || 900
      if (rect.top < viewportH && rect.bottom > 0) {
        const progress = (viewportH - rect.top) / (viewportH + rect.height)
        const offsetPx = ((progress - 0.5) * -14).toFixed(2)
        section.style.setProperty('--services-cta-scroll', `${offsetPx}px`)
      }
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    updateParallax()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [prefersReducedMotion])

  const handleBookClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const targetHref = servicesBookingCtaData.buttonHref
    if (!targetHref.startsWith('/')) return

    event.preventDefault()
    window.history.pushState(null, '', targetHref)
    window.dispatchEvent(new PopStateEvent('popstate'))

    const hashPart = targetHref.split('#')[1]
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (hashPart) {
          const el = document.getElementById(hashPart)
          if (el) {
            el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
            return
          }
        }
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
      })
    })
  }

  return (
    <section
      ref={sectionRef}
      id="services-booking-cta"
      className="services-booking-cta-section"
      aria-labelledby="services-booking-cta-title"
    >
      <ServicesBookingCtaWave />

      <div className="services-booking-cta__container">
        <div className="services-booking-cta__banner">
          {/* Left Column (~34%): South Indian banana leaf feast cutout */}
          <div className="services-booking-cta__media">
            <img
              src={servicesBookingCtaData.imageSrc}
              alt={servicesBookingCtaData.imageAlt}
              width={servicesBookingCtaData.imageWidth}
              height={servicesBookingCtaData.imageHeight}
              loading="eager"
              decoding="async"
              className="services-booking-cta__feast-img"
            />
          </div>

          {/* Center Column (~40%): Cormorant Garamond italic heading & Poppins description */}
          <div className="services-booking-cta__content">
            <h2 id="services-booking-cta-title" className="services-booking-cta__heading">
              <span className="services-booking-cta__line-mask">
                <span className="services-booking-cta__line services-booking-cta__line--1">
                  <span className="services-booking-cta__heading-light">
                    {servicesBookingCtaData.headingLineOne}
                  </span>
                </span>
              </span>
              <span className="services-booking-cta__line-mask">
                <span className="services-booking-cta__line services-booking-cta__line--2">
                  <span className="services-booking-cta__heading-light">
                    {servicesBookingCtaData.headingLeadTwo}
                  </span>
                  <span className="services-booking-cta__heading-gold">
                    {servicesBookingCtaData.headingHighlightTwo}
                  </span>
                </span>
              </span>
            </h2>
            <p className="services-booking-cta__subtitle">{servicesBookingCtaData.subtitle}</p>
          </div>

          {/* Right Column (~26%): Golden vertical divider & cream pill CTA button */}
          <div className="services-booking-cta__action-wrap">
            <span className="services-booking-cta__divider" aria-hidden="true" />
            <a
              href={servicesBookingCtaData.buttonHref}
              onClick={handleBookClick}
              className="services-booking-cta__btn"
            >
              <CalendarDays
                size={25}
                strokeWidth={1.9}
                className="services-booking-cta__cal-icon"
                aria-hidden="true"
              />
              <span className="services-booking-cta__btn-text">
                {servicesBookingCtaData.buttonLabel}
              </span>
              <ArrowRight
                size={25}
                strokeWidth={2.1}
                className="services-booking-cta__arrow-icon"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
