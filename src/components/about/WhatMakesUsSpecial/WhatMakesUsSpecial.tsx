import { useEffect, useId, useRef, useState } from 'react'
import { FeatureChecklist } from './FeatureChecklist'
import { FoodImageCollage } from './FoodImageCollage'
import { WhatMakesUsSpecialWave } from './WhatMakesUsSpecialWave'
import {
  specialChecklistItems,
  specialCollagePhotos,
  whatMakesUsSpecialHeading,
} from './whatMakesUsSpecialData'
import './WhatMakesUsSpecial.css'

function SpecialMandala({ className }: { className: string }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg
      key={uid}
      className={className}
      viewBox="0 0 260 260"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="#F0BE69" strokeWidth="1.25" opacity="0.52">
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

export function WhatMakesUsSpecial() {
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
      section.classList.remove('what-makes-special--animate')
      section.classList.add('what-makes-special--revealed')
      section.style.setProperty('--special-scroll', '0')
      return
    }

    const rect = section.getBoundingClientRect()
    const isAlreadyInView = rect.top < window.innerHeight * 0.85 && rect.bottom > 0

    section.classList.add('what-makes-special--animate')
    section.classList.remove('what-makes-special--revealed')

    let frame1 = 0
    let frame2 = 0
    let observer: IntersectionObserver | null = null

    if (isAlreadyInView) {
      frame1 = window.requestAnimationFrame(() => {
        frame2 = window.requestAnimationFrame(() => {
          section.classList.add('what-makes-special--revealed')
        })
      })
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              section.classList.add('what-makes-special--revealed')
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
      section.style.setProperty('--special-scroll', norm.toFixed(4))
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
      id="what-makes-us-special"
      className={`what-makes-special ${prefersReducedMotion ? 'is-reduced-motion' : ''}`}
      aria-labelledby="special-section-heading"
    >
      {/* Subtle mandala positioned delicately behind column transition */}
      <SpecialMandala className="what-makes-special__mandala" />

      {/* Right-edge emerald green leaf branch */}
      <img
        src="/images/about/special-right-leaves.webp"
        alt=""
        aria-hidden="true"
        className="what-makes-special__leaf"
        width={420}
        height={228}
        loading="lazy"
        decoding="async"
      />

      {/* Full-width bottom organic cream-gold wave */}
      <WhatMakesUsSpecialWave />

      <div className="what-makes-special__container">
        <div className="what-makes-special__layout">
          {/* Left column (52%): 4-photo asymmetrical South Indian feast collage */}
          <div className="what-makes-special__media-col">
            <FoodImageCollage photos={specialCollagePhotos} />
          </div>

          {/* Right column (48%): heading & 6 orange-badged checklist features */}
          <div className="what-makes-special__content-col">
            <h2 id="special-section-heading" className="what-makes-special__title">
              <span className="what-makes-special__title-mask">
                <span className="what-makes-special__title-text">{whatMakesUsSpecialHeading}</span>
              </span>
            </h2>

            <FeatureChecklist items={specialChecklistItems} />
          </div>
        </div>
      </div>
    </section>
  )
}
