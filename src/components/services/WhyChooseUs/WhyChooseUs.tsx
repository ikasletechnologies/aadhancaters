import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react'
import { CateringFeatureItem } from './CateringFeatureItem'
import { whyChooseUsFeatures, whyChooseUsHeading } from './whyChooseUsData'
import './WhyChooseUs.css'

export function WhyChooseUs() {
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
      section.classList.remove('services-why--animate')
      section.classList.add('services-why--revealed')
      return
    }

    const rect = section.getBoundingClientRect()
    const isAlreadyInView = rect.top < window.innerHeight * 0.85 && rect.bottom > 0

    section.classList.add('services-why--animate')
    section.classList.remove('services-why--revealed')

    let frame1 = 0
    let frame2 = 0
    let observer: IntersectionObserver | null = null

    if (isAlreadyInView) {
      frame1 = window.requestAnimationFrame(() => {
        frame2 = window.requestAnimationFrame(() => {
          section.classList.add('services-why--revealed')
        })
      })
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              section.classList.add('services-why--revealed')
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

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      className={`services-why ${prefersReducedMotion ? 'is-reduced-motion' : ''}`}
      aria-labelledby="services-why-heading"
    >
      <div className="services-why__container">
        <div className="services-why__panel">
          <div className="services-why__heading-col">
            <h2 id="services-why-heading" className="services-why__heading">
              <span className="services-why__line-mask">
                <span className="services-why__line services-why__line--first">
                  {whyChooseUsHeading.lineOne}
                </span>
              </span>
              <span className="services-why__line-mask">
                <span className="services-why__line services-why__line--second">
                  {whyChooseUsHeading.lineTwo}
                </span>
              </span>
            </h2>
          </div>

          <span
            className="services-why__divider services-why__divider--lead"
            style={{ '--why-divider-index': 0 } as CSSProperties}
            aria-hidden="true"
          />

          <div className="services-why__features">
            {whyChooseUsFeatures.map((feature, index) => (
              <Fragment key={feature.id}>
                <CateringFeatureItem feature={feature} index={index} />
                {index < whyChooseUsFeatures.length - 1 ? (
                  <span
                    className="services-why__divider"
                    style={{ '--why-divider-index': index + 1 } as CSSProperties}
                    aria-hidden="true"
                  />
                ) : null}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

