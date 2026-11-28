import { useEffect, useRef, useState } from 'react'
import { cateringServicesData } from './cateringServicesData'
import { ServiceCard } from './ServiceCard'
import './CateringServices.css'

export function CateringServices() {
  const sectionRef = useRef<HTMLElement>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }

    mediaQuery.addEventListener('change', handleMotionPreferenceChange)
    return () => mediaQuery.removeEventListener('change', handleMotionPreferenceChange)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      section.classList.remove('catering-services--animate')
      section.classList.add('catering-services--revealed')
      return
    }

    const rect = section.getBoundingClientRect()
    const isAlreadyInView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0

    section.classList.add('catering-services--animate')
    section.classList.remove('catering-services--revealed')

    if (isAlreadyInView) {
      let innerFrame = 0
      const outerFrame = window.requestAnimationFrame(() => {
        innerFrame = window.requestAnimationFrame(() => {
          section.classList.add('catering-services--revealed')
        })
      })
      return () => {
        window.cancelAnimationFrame(outerFrame)
        window.cancelAnimationFrame(innerFrame)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            section.classList.add('catering-services--revealed')
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -60px 0px' }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      id="services"
      className={`catering-services ${prefersReducedMotion ? 'is-reduced-motion' : ''}`}
      aria-labelledby="catering-services-heading"
    >
      {/* Subtle culinary cloche & chef sketch watermark */}
      <img
        className="catering-services__sketch"
        src="/images/elements/cf2.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
      {/* Top-left organic orange-to-gold corner curve */}
      <svg
        className="catering-services__corner catering-services__corner--top-left"
        viewBox="0 0 260 150"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="cateringRibbonTopLeft" x1="0" y1="130" x2="210" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF5900" />
            <stop offset="55%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#FFA500" />
          </linearGradient>
        </defs>
        <path
          d="M 0 112 C 42 54, 110 18, 226 0 L 182 0 C 90 16, 36 42, 0 68 Z"
          fill="url(#cateringRibbonTopLeft)"
        />
      </svg>

      {/* Bottom-right organic orange-to-gold corner curve */}
      <svg
        className="catering-services__corner catering-services__corner--bottom-right"
        viewBox="0 0 260 150"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="cateringRibbonBottomRight" x1="260" y1="20" x2="40" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF5900" />
            <stop offset="55%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#FFA500" />
          </linearGradient>
        </defs>
        <path
          d="M 260 38 C 218 96, 150 132, 34 150 L 78 150 C 170 134, 224 108, 260 82 Z"
          fill="url(#cateringRibbonBottomRight)"
        />
      </svg>

      <div className="catering-services__container">
        <header className="catering-services__header">
          <div className="catering-services__heading-row">
            <span className="catering-services__line" aria-hidden="true" />
            <h2 id="catering-services-heading" className="catering-services__title">
              <span className="catering-services__title-primary">Our Catering</span>{' '}
              <span className="catering-services__title-accent">Services</span>
            </h2>
            <span className="catering-services__line" aria-hidden="true" />
          </div>

          <p className="catering-services__subtitle">
            Delicious catering solutions for every special occasion
          </p>
        </header>

        <div className="catering-services__grid">
          {cateringServicesData.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
