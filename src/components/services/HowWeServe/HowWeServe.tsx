import { Fragment, useEffect, useId, useRef, useState } from 'react'
import { ProcessConnector } from './ProcessConnector'
import { ProcessStep } from './ProcessStep'
import { howWeServeHeading, howWeServeSteps } from './howWeServeData'
import './HowWeServe.css'

const MANDALA_RINGS = [22, 46, 74, 102]
const MANDALA_ANGLES = Array.from({ length: 16 }, (_, idx) => idx * 22.5)

function ServeCornerMandala({ className }: { className: string }) {
  const uid = useId().replace(/:/g, '')
  const gradId = `serve-mandala-${uid}`

  return (
    <svg
      className={className}
      viewBox="0 0 210 210"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFB000" stopOpacity="0.62" />
          <stop offset="60%" stopColor="#FFD28A" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#FFE1AC" stopOpacity="0.32" />
        </linearGradient>
      </defs>

      <g stroke={`url(#${gradId})`} strokeLinecap="round" strokeLinejoin="round">
        {MANDALA_RINGS.map((radius, idx) => (
          <circle
            key={radius}
            cx="0"
            cy="0"
            r={radius}
            strokeWidth={idx % 2 === 0 ? 1.2 : 1.0}
            strokeDasharray={idx === 1 ? '3 4' : idx === 3 ? '2 5' : undefined}
          />
        ))}

        {MANDALA_ANGLES.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 0 0)`}>
            <path d="M0 24 C8 34, 8 44, 0 54 C-8 44, -8 34, 0 24 Z" strokeWidth="1.05" />
            <path d="M0 54 C14 70, 14 86, 0 100 C-14 86, -14 70, 0 54 Z" strokeWidth="1.15" />
            <path d="M-16 105 C-13 122, -6 132, 0 140 C6 132, 13 122, 16 105" strokeWidth="1.1" />
            <circle cx="0" cy="148" r="2.2" strokeWidth="1" />
          </g>
        ))}
      </g>
    </svg>
  )
}

function ServeHeadingFlourish({
  side,
  gradientId,
}: {
  side: 'left' | 'right'
  gradientId: string
}) {
  return (
    <svg
      className={`how-we-serve__flourish how-we-serve__flourish--${side}`}
      viewBox="0 0 112 34"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#E68A00" />
          <stop offset="48%" stopColor="#FFB000" />
          <stop offset="84%" stopColor="#FFD26A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <path
        className="how-we-serve__flourish-path"
        pathLength={100}
        d="M108 18.2 C91 21.6, 78 10.2, 60 11 C44 11.7, 34 22.8, 20.5 22.2 C10.5 21.7, 6 15.2, 10.8 10.3 C14.6 6.4, 21.8 8.6, 20.6 14 C19.8 17.6, 15.4 18.2, 13.8 15.4 C17.5 16.4, 18.6 13, 16.5 11.3 C13.5 9.2, 9 13, 10.6 18.4 C12.8 24.8, 22 26.8, 34 24 C49.5 20.2, 62 13.8, 78 14.3 C90 14.6, 99 18.6, 108 18.2 Z"
        fill={`url(#${gradientId})`}
      />

      <path
        className="how-we-serve__flourish-stroke"
        pathLength={100}
        d="M106 17.8 C91 14.8, 79 8, 62 8.8 C45 9.6, 33 19.2, 20 19.8"
        stroke="#F59E0B"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  )
}

export function HowWeServe() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingUid = useId().replace(/:/g, '')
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
      section.classList.remove('how-we-serve--animate')
      section.classList.add('how-we-serve--revealed')
      return
    }

    const rect = section.getBoundingClientRect()
    const isAlreadyInView = rect.top < window.innerHeight * 0.8 && rect.bottom > 0

    section.classList.add('how-we-serve--animate')
    section.classList.remove('how-we-serve--revealed')

    let frame1 = 0
    let frame2 = 0
    let observer: IntersectionObserver | null = null

    if (isAlreadyInView) {
      frame1 = window.requestAnimationFrame(() => {
        frame2 = window.requestAnimationFrame(() => {
          section.classList.add('how-we-serve--revealed')
        })
      })
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              section.classList.add('how-we-serve--revealed')
              observer?.disconnect()
              break
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -20% 0px' }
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
      id="how-we-serve"
      className={`how-we-serve ${prefersReducedMotion ? 'is-reduced-motion' : ''}`}
      aria-labelledby="how-we-serve-heading"
    >
      {/* Mirrored traditional golden mandala corner decorations */}
      <ServeCornerMandala className="how-we-serve__mandala how-we-serve__mandala--tl" />
      <ServeCornerMandala className="how-we-serve__mandala how-we-serve__mandala--tr" />

      <div className="how-we-serve__container">
        <header className="how-we-serve__header">
          <div className="how-we-serve__title-row">
            <ServeHeadingFlourish side="left" gradientId={`serve-fl-l-${headingUid}`} />
            <h2 id="how-we-serve-heading" className="how-we-serve__heading">
              <span className="how-we-serve__heading-mask">
                <span className="how-we-serve__heading-text">{howWeServeHeading.title}</span>
              </span>
            </h2>
            <ServeHeadingFlourish side="right" gradientId={`serve-fl-r-${headingUid}`} />
          </div>

          <p className="how-we-serve__subtitle">{howWeServeHeading.subtitle}</p>
        </header>

        <div className="how-we-serve__timeline">
          {howWeServeSteps.map((step, index) => (
            <Fragment key={step.id}>
              <ProcessStep step={step} index={index} />
              {index < howWeServeSteps.length - 1 ? <ProcessConnector index={index} /> : null}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}

