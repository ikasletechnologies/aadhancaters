import { Fragment, useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { FeatureItem } from './FeatureItem'
import { OrganicImageFrame } from './OrganicImageFrame'
import { whoWeAreCopy, whoWeAreFeatures } from './whoWeAreData'
import './WhoWeAre.css'

function MandalaWatermark({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 260 260" fill="none" aria-hidden="true" focusable="false">
      <g stroke="#FFD28A" strokeWidth="1.2" opacity="0.62">
        <circle cx="130" cy="130" r="22" />
        <circle cx="130" cy="130" r="40" strokeDasharray="3 3" />
        <circle cx="130" cy="130" r="64" />
        <circle cx="130" cy="130" r="92" strokeDasharray="5 4" />
        <circle cx="130" cy="130" r="118" />
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={i}
            d="M130 22 C142 48, 142 74, 130 96 C118 74, 118 48, 130 22 Z"
            transform={`rotate(${i * 22.5} 130 130)`}
          />
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={`outer-${i}`}
            d="M130 6 C139 22, 139 36, 130 48 C121 36, 121 22, 130 6 Z"
            transform={`rotate(${i * 22.5 + 11.25} 130 130)`}
          />
        ))}
      </g>
    </svg>
  )
}

export function WhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null)
  const waveGradId = useId().replace(/:/g, '')
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      section.classList.remove('who-we-are--animate')
      section.classList.add('who-we-are--revealed')
      section.style.setProperty('--who-scroll', '0')
      return
    }

    const rect = section.getBoundingClientRect()
    const isInInitialView = rect.top < window.innerHeight * 0.85 && rect.bottom > 0

    section.classList.add('who-we-are--animate')
    section.classList.remove('who-we-are--revealed')

    let frame1 = 0
    let frame2 = 0
    let observer: IntersectionObserver | null = null

    if (isInInitialView) {
      frame1 = window.requestAnimationFrame(() => {
        frame2 = window.requestAnimationFrame(() => {
          section.classList.add('who-we-are--revealed')
        })
      })
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              section.classList.add('who-we-are--revealed')
              observer?.disconnect()
              break
            }
          }
        },
        { threshold: 0.14, rootMargin: '0px 0px -15% 0px' }
      )
      observer.observe(section)
    }

    let scrollRaf = 0
    const updateParallax = () => {
      scrollRaf = 0
      const box = section.getBoundingClientRect()
      const viewportMid = window.innerHeight * 0.5
      const sectionMid = box.top + box.height * 0.5
      const normalized = Math.min(Math.max((viewportMid - sectionMid) / window.innerHeight, -0.7), 0.7)
      section.style.setProperty('--who-scroll', normalized.toFixed(4))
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
      id="who-we-are"
      className={`who-we-are ${prefersReducedMotion ? 'is-reduced-motion' : ''}`}
      aria-labelledby="who-we-are-heading"
    >
      {/* Top-right subtle golden mandala */}
      <MandalaWatermark className="who-we-are__mandala" />

      {/* Bottom-left glossy emerald green leaves overlapping corner of gold frame */}
      <img
        src="/images/about/about-hero-leaf-cluster.webp"
        alt=""
        aria-hidden="true"
        className="who-we-are__leaf"
        width={390}
        height={270}
        loading="lazy"
        decoding="async"
      />

      {/* Bottom-right soft cream & light-gold background wave */}
      <svg
        className="who-we-are__bottom-wave"
        viewBox="0 0 1440 165"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={waveGradId} x1="25%" y1="100%" x2="95%" y2="0%">
            <stop offset="0%" stopColor="#FCF5EB" stopOpacity="0" />
            <stop offset="45%" stopColor="#FBE6C4" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F7DCAC" stopOpacity="0.62" />
          </linearGradient>
        </defs>
        <path
          d="M520 165 C690 165, 815 92, 995 102 C1165 112, 1300 48, 1440 6 L1440 165 Z"
          fill={`url(#${waveGradId})`}
        />
      </svg>

      <div className="who-we-are__container">
        <div className="who-we-are__layout">
          {/* Left column (44% desktop): banquet hall in curved golden frame */}
          <div className="who-we-are__media-col">
            <OrganicImageFrame
              imageSrc="/images/about/who-we-are-banquet.webp"
              imageAlt="Luxury wedding banquet hall set with white-draped dining tables, maroon-bowed chairs, golden brass vessels, red and white floral centerpieces, and crystal chandeliers"
              width={960}
              height={600}
            />
          </div>

          {/* Right column (56% desktop): editorial heading, description, and 4 icons */}
          <div className="who-we-are__content-col">
            <div className="who-we-are__heading-row">
              <h2 id="who-we-are-heading" className="who-we-are__title">
                {whoWeAreCopy.heading}
              </h2>
              <span className="who-we-are__heading-line" aria-hidden="true" />
            </div>

            <p className="who-we-are__description">{whoWeAreCopy.description}</p>

            <div className="who-we-are__features" aria-label="Our core catering values">
              {whoWeAreFeatures.map((feature, index) => (
                <Fragment key={feature.id}>
                  <FeatureItem feature={feature} index={index} />
                  {index < whoWeAreFeatures.length - 1 && (
                    <span
                      className="who-we-are__divider"
                      style={{ '--divider-index': index } as CSSProperties}
                      aria-hidden="true"
                    />
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

