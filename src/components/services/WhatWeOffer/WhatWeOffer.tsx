import { useEffect, useRef, useState } from 'react'
import { CateringServiceCard, type CateringServiceCardProps } from './CateringServiceCard'
import { DecorativeSectionHeading } from './DecorativeSectionHeading'
import { whatWeOfferHeading, whatWeOfferServices } from './whatWeOfferData'
import './WhatWeOffer.css'

export interface WhatWeOfferProps {
  onCardNavigate?: CateringServiceCardProps['onNavigate']
}

export function WhatWeOffer({ onCardNavigate }: WhatWeOfferProps) {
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
      section.classList.remove('what-we-offer--animate')
      section.classList.add('what-we-offer--revealed')
      return
    }

    const rect = section.getBoundingClientRect()
    const isAlreadyInView = rect.top < window.innerHeight * 0.85 && rect.bottom > 0

    section.classList.add('what-we-offer--animate')
    section.classList.remove('what-we-offer--revealed')

    let frame1 = 0
    let frame2 = 0
    let observer: IntersectionObserver | null = null

    if (isAlreadyInView) {
      frame1 = window.requestAnimationFrame(() => {
        frame2 = window.requestAnimationFrame(() => {
          section.classList.add('what-we-offer--revealed')
        })
      })
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              section.classList.add('what-we-offer--revealed')
              observer?.disconnect()
              break
            }
          }
        },
        { threshold: 0.1, rootMargin: '0px 0px -15% 0px' }
      )
      observer.observe(section)
    }

    return () => {
      window.cancelAnimationFrame(frame1)
      window.cancelAnimationFrame(frame2)
      observer?.disconnect()
    }
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      id="what-we-offer"
      className={`what-we-offer ${prefersReducedMotion ? 'is-reduced-motion' : ''}`}
      aria-labelledby="what-we-offer-heading"
    >
      <div className="what-we-offer__container">
        <DecorativeSectionHeading
          id="what-we-offer-heading"
          title={whatWeOfferHeading.title}
          subtitle={whatWeOfferHeading.subtitle}
        />

        <div className="what-we-offer__grid">
          {whatWeOfferServices.map((service, index) => (
            <CateringServiceCard
              key={service.id}
              service={service}
              index={index}
              onNavigate={onCardNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

