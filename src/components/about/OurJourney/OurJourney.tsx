import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react'
import { StatisticItem } from './StatisticItem'
import { OurJourneyWaves } from './OurJourneyWaves'
import { ourJourneyHeader, ourJourneyStats } from './ourJourneyData'
import './OurJourney.css'

function JourneyMandala({ className }: { className: string }) {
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

export function OurJourney() {
  const sectionRef = useRef<HTMLElement>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [isCounterTriggered, setIsCounterTriggered] = useState<boolean>(false)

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
      section.classList.remove('our-journey--animate')
      section.classList.add('our-journey--revealed')
      section.style.setProperty('--journey-scroll', '0')
      return
    }

    const rect = section.getBoundingClientRect()
    const isAlreadyInView = rect.top < window.innerHeight * 0.85 && rect.bottom > 0

    section.classList.add('our-journey--animate')
    section.classList.remove('our-journey--revealed')

    let frame1 = 0
    let frame2 = 0
    let observer: IntersectionObserver | null = null

    if (isAlreadyInView) {
      frame1 = window.requestAnimationFrame(() => {
        frame2 = window.requestAnimationFrame(() => {
          section.classList.add('our-journey--revealed')
          setIsCounterTriggered(true)
        })
      })
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              section.classList.add('our-journey--revealed')
              setIsCounterTriggered(true)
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
      const norm = Math.min(Math.max((viewportMid - sectionMid) / window.innerHeight, -0.7), 0.7)
      section.style.setProperty('--journey-scroll', norm.toFixed(4))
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
      id="our-journey"
      className={`our-journey ${prefersReducedMotion ? 'is-reduced-motion' : ''}`}
      aria-labelledby="our-journey-heading"
    >
      {/* Top-left fresh green leaves with scroll parallax */}
      <img
        src="/images/about/about-hero-leaf-cluster.webp"
        alt=""
        aria-hidden="true"
        className="our-journey__leaf"
        width={390}
        height={270}
        loading="lazy"
        decoding="async"
      />

      {/* Top-right golden mandala outline */}
      <JourneyMandala className="our-journey__mandala" />

      {/* Upper & bottom asymmetrical cream-gold organic background waves */}
      <OurJourneyWaves />

      <div className="our-journey__container">
        <header className="our-journey__header">
          <div className="our-journey__heading-row">
            <span className="our-journey__heading-line" aria-hidden="true" />
            <h2 id="our-journey-heading" className="our-journey__title">
              {ourJourneyHeader.heading}
            </h2>
            <span className="our-journey__heading-line" aria-hidden="true" />
          </div>

          <p className="our-journey__subtitle">{ourJourneyHeader.subtitle}</p>
        </header>

        <div className="our-journey__stats">
          {ourJourneyStats.map((stat, index) => (
            <Fragment key={stat.id}>
              <StatisticItem
                item={stat}
                index={index}
                isTriggered={isCounterTriggered}
                prefersReducedMotion={prefersReducedMotion}
              />
              {index < ourJourneyStats.length - 1 && (
                <span
                  className="our-journey__divider"
                  style={{ '--divider-index': index } as CSSProperties}
                  aria-hidden="true"
                />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}

