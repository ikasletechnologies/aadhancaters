import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { CinematicSteam } from './CinematicSteam'
import { GoldenWave, ServicesHeroTopWave } from './GoldenWave'
import {
  servicesHeroBuffetImage,
  servicesHeroContent,
  servicesHeroLeafImage,
} from './servicesHeroData'
import './ServicesHero.css'

function ServicesMandalaWatermark() {
  const uid = useId().replace(/:/g, '')
  return (
    <svg
      key={uid}
      className="services-hero__pattern"
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#B83B44" strokeWidth="1.2">
        <circle cx="180" cy="180" r="32" />
        <circle cx="180" cy="180" r="64" strokeDasharray="4 4" />
        <circle cx="180" cy="180" r="98" />
        <circle cx="180" cy="180" r="136" strokeDasharray="6 5" />
        <circle cx="180" cy="180" r="168" />
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={i}
            d="M180 34 C196 72, 196 108, 180 142 C164 108, 164 72, 180 34 Z"
            transform={`rotate(${i * 22.5} 180 180)`}
          />
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={`o-${i}`}
            d="M180 8 C192 34, 192 54, 180 72 C168 54, 168 34, 180 8 Z"
            transform={`rotate(${i * 22.5 + 11.25} 180 180)`}
          />
        ))}
      </g>
    </svg>
  )
}

export interface ServicesHeroProps {
  eyebrow?: ReactNode
  headingLineOne?: string
  headingLineTwo?: string
  description?: string
  imageSrc?: string
  imageAlt?: string
  sectionId?: string
  titleId?: string
}

export function ServicesHero({
  eyebrow = servicesHeroContent.eyebrow,
  headingLineOne = servicesHeroContent.headingLineOne,
  headingLineTwo = servicesHeroContent.headingLineTwo,
  description = servicesHeroContent.description,
  imageSrc = servicesHeroBuffetImage.src,
  imageAlt = servicesHeroBuffetImage.alt,
  sectionId = 'services-hero',
  titleId = 'services-hero-title',
}: ServicesHeroProps = {}) {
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

    if (prefersReducedMotion) {
      section.classList.remove('services-hero--animate')
      section.classList.add('services-hero--revealed')
      section.style.setProperty('--services-hero-scroll', '0')
      return
    }

    const rect = section.getBoundingClientRect()
    const isAlreadyInView = rect.top < window.innerHeight * 0.9 && rect.bottom > 0

    section.classList.add('services-hero--animate')
    section.classList.remove('services-hero--revealed')

    let frame1 = 0
    let frame2 = 0
    let observer: IntersectionObserver | null = null

    if (isAlreadyInView) {
      frame1 = window.requestAnimationFrame(() => {
        frame2 = window.requestAnimationFrame(() => {
          section.classList.add('services-hero--revealed')
        })
      })
    } else if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              section.classList.add('services-hero--revealed')
              observer?.disconnect()
              break
            }
          }
        },
        { threshold: 0.1 }
      )
      observer.observe(section)
    } else {
      section.classList.add('services-hero--revealed')
    }

    let scrollRaf = 0
    const updateParallax = () => {
      scrollRaf = 0
      const box = section.getBoundingClientRect()
      const span = Math.max(box.height + window.innerHeight * 0.3, 1)
      const progress = Math.min(Math.max(-box.top / span, -0.35), 1)
      section.style.setProperty('--services-hero-scroll', progress.toFixed(4))
    }

    const handleScroll = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(updateParallax)
      }
    }

    updateParallax()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.cancelAnimationFrame(frame1)
      window.cancelAnimationFrame(frame2)
      observer?.disconnect()
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      className={`services-hero ${prefersReducedMotion ? 'is-reduced-motion' : ''}`}
      aria-labelledby={titleId}
    >
      {/* Top curved cream overlap connecting to sticky header */}
      <ServicesHeroTopWave />

      {/* Monochromatic deep maroon traditional floral mandala texture (3–6% opacity) */}
      <ServicesMandalaWatermark />

      {/* Top-left fresh green decorative leaves behind main typography */}
      <img
        src={servicesHeroLeafImage.src}
        alt={servicesHeroLeafImage.alt}
        width={servicesHeroLeafImage.width}
        height={servicesHeroLeafImage.height}
        className="services-hero__leaf"
        aria-hidden="true"
        decoding="async"
      />

      {/* Right-aligned cinematic South Indian buffet photography blended seamlessly */}
      <div className="services-hero__visual" aria-hidden="true">
        <div className="services-hero__photo-frame">
          <img
            src={imageSrc}
            alt={imageAlt}
            width={servicesHeroBuffetImage.width}
            height={servicesHeroBuffetImage.height}
            className="services-hero__photo"
            fetchPriority="high"
            decoding="sync"
          />
        </div>
        <CinematicSteam />
      </div>

      {/* Left-aligned Editorial Hero Copy (45% column inside max-width 1440px container) */}
      <div className="services-hero__inner">
        <div className="services-hero__content">
          <div className="services-hero__eyebrow">
            <span className="services-hero__eyebrow-line services-hero__eyebrow-line--left" aria-hidden="true" />
            <span className="services-hero__eyebrow-text">{eyebrow}</span>
            <span className="services-hero__eyebrow-line services-hero__eyebrow-line--right" aria-hidden="true" />
          </div>

          <h1 id={titleId} className="services-hero__title">
            <span className="services-hero__line-mask">
              <span className="services-hero__line services-hero__line--first">
                {headingLineOne}
              </span>
            </span>
            <span className="services-hero__line-mask">
              <span className="services-hero__line services-hero__line--second">
                {headingLineTwo}
              </span>
            </span>
          </h1>

          <p className="services-hero__description">{description}</p>
        </div>
      </div>

      {/* Reusable signature golden organic curved bottom wave */}
      <GoldenWave />
    </section>
  )
}

