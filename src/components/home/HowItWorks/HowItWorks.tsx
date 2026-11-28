import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react'
import { howItWorksSteps, type HowItWorksStep, type StepIconType } from './howItWorksData'
import { OrnamentalCardFrame } from './OrnamentalCardFrame'
import './HowItWorks.css'

const MANDALA_PETALS_INNER = Array.from({ length: 12 }, (_, idx) => idx * 30)
const MANDALA_PETALS_OUTER = Array.from({ length: 16 }, (_, idx) => idx * 22.5)

function MandalaCorner({ className, idPrefix }: { className: string; idPrefix: string }) {
  const gradId = `${idPrefix}-mandala-grad`
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D6921E" stopOpacity="0.6" />
          <stop offset="60%" stopColor="#E6AC3A" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#F0BE59" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradId})`} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="0" cy="0" r="22" strokeWidth="1.25" />
        <circle cx="0" cy="0" r="46" strokeWidth="1.05" />
        <circle cx="0" cy="0" r="52" strokeWidth="1.5" strokeDasharray="1.5 5.5" />
        <circle cx="0" cy="0" r="96" strokeWidth="1.15" />
        <circle cx="0" cy="0" r="103" strokeWidth="0.95" strokeDasharray="3 4" />

        {MANDALA_PETALS_INNER.map((angle) => (
          <g key={`inner-${angle}`} transform={`rotate(${angle} 0 0)`}>
            <path d="M0 22 C8 30, 8 39, 0 46 C-8 39, -8 30, 0 22 Z" strokeWidth="1.05" />
          </g>
        ))}

        {MANDALA_PETALS_OUTER.map((angle) => (
          <g key={`outer-${angle}`} transform={`rotate(${angle} 0 0)`}>
            <path d="M0 52 C14 66, 15 82, 0 96 C-15 82, -14 66, 0 52 Z" strokeWidth="1.15" />
            <path d="M0 60 C5 70, 5 80, 0 88 C-5 80, -5 70, 0 60 Z" strokeWidth="0.9" />
            <path
              d="M-19 103 C-17 122, -8 134, 0 142 C8 134, 17 122, 19 103"
              strokeWidth="1.15"
            />
            <path
              d="M-11 105 C-9 118, -4 126, 0 132 C4 126, 9 118, 11 105"
              strokeWidth="0.85"
            />
            <circle cx="0" cy="149" r="2.1" strokeWidth="1" />
          </g>
        ))}
      </g>
    </svg>
  )
}

function HeadingFlourish({
  side,
  gradientId,
}: {
  side: 'left' | 'right'
  gradientId: string
}) {
  return (
    <svg
      className={`how-it-works__flourish how-it-works__flourish--${side}`}
      viewBox="0 0 112 34"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#D68E0A" />
          <stop offset="45%" stopColor="#F5AD00" />
          <stop offset="80%" stopColor="#FBC93D" />
          <stop offset="100%" stopColor="#DF940E" />
        </linearGradient>
      </defs>
      <path
        d="M108 18.2 C91 21.6, 78 10.2, 60 11 C44 11.7, 34 22.8, 20.5 22.2 C10.5 21.7, 6 15.2, 10.8 10.3 C14.6 6.4, 21.8 8.6, 20.6 14 C19.8 17.6, 15.4 18.2, 13.8 15.4 C17.5 16.4, 18.6 13, 16.5 11.3 C13.5 9.2, 9 13, 10.6 18.4 C12.8 24.8, 22 26.8, 34 24 C49.5 20.2, 62 13.8, 78 14.3 C90 14.6, 99 18.6, 108 18.2 Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M106 17.8 C91 14.8, 79 8, 62 8.8 C45 9.6, 33 19.2, 20 19.8"
        stroke="#C57D08"
        strokeWidth="1.05"
        strokeLinecap="round"
        opacity="0.52"
      />
    </svg>
  )
}

function LeafCorner({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 190 175" fill="none" aria-hidden="true">
      <g stroke="#D9A17D" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M-6 172 C8 118, 22 68, 42 22 C60 66, 54 118, 24 166"
          strokeWidth="1.2"
          opacity="0.65"
        />
        <path d="M-2 168 C14 116, 28 70, 42 22" strokeWidth="1" opacity="0.65" />
        <path
          d="M12 130 C2 114, 2 98, 7 82 M17 110 C8 94, 9 78, 15 62 M24 88 C18 74, 19 60, 25 46 M32 66 C28 54, 30 42, 35 32 M16 132 C32 122, 42 108, 47 92 M21 112 C37 102, 46 88, 50 72 M27 90 C40 80, 47 68, 48 54 M34 66 C43 58, 47 48, 46 38"
          strokeWidth="0.85"
          opacity="0.52"
        />

        <path
          d="M14 164 C38 110, 74 72, 122 52 C108 102, 74 142, 24 168"
          strokeWidth="1.2"
          opacity="0.68"
        />
        <path d="M16 165 C54 122, 88 86, 122 52" strokeWidth="1" opacity="0.68" />
        <path
          d="M36 144 C36 126, 44 108, 58 92 M54 126 C56 108, 66 90, 80 76 M74 106 C76 90, 86 74, 100 64 M94 86 C96 74, 104 64, 112 58 M42 146 C60 144, 78 134, 92 118 M60 128 C78 124, 94 114, 106 96 M78 108 C94 104, 108 92, 116 76 M96 86 C108 82, 116 72, 120 60"
          strokeWidth="0.85"
          opacity="0.54"
        />

        <path
          d="M22 172 C62 142, 110 126, 166 124 C132 160, 84 176, 26 174"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <path d="M24 172 C74 152, 122 136, 166 124" strokeWidth="1" opacity="0.7" />
        <path
          d="M52 162 C64 146, 82 136, 102 131 M78 154 C90 138, 108 130, 128 126 M106 144 C118 132, 134 127, 150 125 M58 164 C78 168, 98 166, 116 158 M84 156 C104 160, 122 156, 138 144 M112 146 C128 148, 144 142, 158 132"
          strokeWidth="0.85"
          opacity="0.54"
        />
      </g>
    </svg>
  )
}

function StepBadgeIcon({ type }: { type: StepIconType }) {
  switch (type) {
    case 'calendar':
      return (
        <svg viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
          <rect x="8.5" y="13" width="35" height="29" rx="4" strokeLinejoin="round" />
          <path d="M8.5 21.5h35" />
          <path d="M17.5 9.5v6.5M26 9.5v6.5M34.5 9.5v6.5" strokeLinecap="round" />
          <rect x="14.5" y="26.5" width="4.5" height="4" rx="0.8" />
          <rect x="23.7" y="26.5" width="4.5" height="4" rx="0.8" />
          <rect x="33" y="26.5" width="4.5" height="4" rx="0.8" />
          <rect x="14.5" y="34" width="4.5" height="4" rx="0.8" />
          <rect x="23.7" y="34" width="4.5" height="4" rx="0.8" />
          <rect x="33" y="34" width="4.5" height="4" rx="0.8" />
        </svg>
      )
    case 'checklist':
      return (
        <svg viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
          <path
            d="M19 11.5h-4.5a3 3 0 0 0-3 3v27a3 3 0 0 0 3 3h23a3 3 0 0 0 3-3v-27a3 3 0 0 0-3-3H33"
            strokeLinejoin="round"
          />
          <rect x="19" y="8" width="14" height="6.5" rx="2" strokeLinejoin="round" />
          <path d="M17 22.5l2.2 2.2 3.8-4.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26.5 22.5h9" strokeLinecap="round" />
          <path d="M17 30l2.2 2.2 3.8-4.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26.5 30h9" strokeLinecap="round" />
          <path d="M17 37.5l2.2 2.2 3.8-4.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26.5 37.5h9" strokeLinecap="round" />
        </svg>
      )
    case 'team':
      return (
        <svg viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
          <circle cx="26" cy="18.5" r="5.5" />
          <path d="M16 37.5c0-5.2 4.5-9.2 10-9.2s10 4 10 9.2" strokeLinecap="round" />
          <path d="M16 37.5h20" strokeLinecap="round" />
          <circle cx="14.5" cy="21.5" r="4" />
          <path d="M7.5 35.5c0-4 3.1-7.2 7-7.2 1.8 0 3.4.6 4.6 1.7" strokeLinecap="round" />
          <circle cx="37.5" cy="21.5" r="4" />
          <path d="M44.5 35.5c0-4-3.1-7.2-7-7.2-1.8 0-3.4.6-4.6 1.7" strokeLinecap="round" />
        </svg>
      )
    case 'cloche':
      return (
        <svg viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
          <path d="M19.5 14.5c-1.1-1.8 1.1-3.2 0-5" strokeLinecap="round" />
          <path d="M26 13.5c-1.1-1.8 1.1-3.2 0-5" strokeLinecap="round" />
          <path d="M32.5 14.5c-1.1-1.8 1.1-3.2 0-5" strokeLinecap="round" />
          <circle cx="26" cy="18.5" r="2.1" />
          <path d="M11.5 34.5a14.5 14.5 0 0 1 29 0" />
          <path d="M16 30.5a10 10 0 0 1 6.5-6" strokeLinecap="round" opacity="0.78" />
          <path d="M7.5 34.5h37" strokeLinecap="round" />
          <path d="M10.5 39h31" strokeLinecap="round" />
        </svg>
      )
  }
}

function StepConnector({ stepIndex }: { stepIndex: number }) {
  return (
    <div
      className="how-step__connector"
      style={{ '--step-index': stepIndex } as CSSProperties}
      aria-hidden="true"
    >
      <svg className="how-step__arrow how-step__arrow--horizontal" viewBox="0 0 64 20" fill="none">
        <line
          x1="2"
          y1="10"
          x2="51"
          y2="10"
          stroke="#800009"
          strokeWidth="2.2"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />
        <path d="M49 4.5 L61 10 L49 15.5 Z" fill="#800009" />
      </svg>

      <svg className="how-step__arrow how-step__arrow--vertical" viewBox="0 0 20 42" fill="none">
        <line
          x1="10"
          y1="2"
          x2="10"
          y2="30"
          stroke="#800009"
          strokeWidth="2.2"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />
        <path d="M4.5 28 L10 39 L15.5 28 Z" fill="#800009" />
      </svg>
    </div>
  )
}

function ProcessCard({ step, index }: { step: HowItWorksStep; index: number }) {
  return (
    <article
      className="how-card"
      style={{ '--step-index': index } as CSSProperties}
    >
      <OrnamentalCardFrame idSuffix={step.id} />

      <span className="how-card__badge" aria-hidden="true">
        <StepBadgeIcon type={step.icon} />
      </span>

      <div className="how-card__body">
        <h3 className="how-card__title">{step.title}</h3>
        <p className="how-card__desc">{step.description}</p>
        <span className="how-card__accent" aria-hidden="true" />
      </div>
    </article>
  )
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [prefersReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      section.classList.add('is-animated')
      return
    }

    const revealSection = () => {
      section.classList.add('is-animated')
    }

    const rect = section.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      window.requestAnimationFrame(revealSection)
    }

    let observer: IntersectionObserver | null = null
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              revealSection()
              observer?.disconnect()
              break
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
      )
      observer.observe(section)
    } else {
      revealSection()
    }

    return () => {
      observer?.disconnect()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className={`how-it-works${prefersReduced ? ' is-animated' : ''}`}
      aria-labelledby="how-it-works-heading"
    >
      {/* Top-left & top-right subtle golden mandala outlines */}
      <MandalaCorner
        className="how-it-works__mandala how-it-works__mandala--tl"
        idPrefix="how-tl"
      />
      <MandalaCorner
        className="how-it-works__mandala how-it-works__mandala--tr"
        idPrefix="how-tr"
      />

      {/* Bottom-left & bottom-right botanical leaf outlines */}
      <LeafCorner className="how-it-works__leaf how-it-works__leaf--bl" />
      <LeafCorner className="how-it-works__leaf how-it-works__leaf--br" />

      <div className="how-it-works__inner">
        <header className="how-it-works__header">
          <div className="how-it-works__heading">
            <HeadingFlourish side="left" gradientId="howFlourishLeft" />
            <h2 id="how-it-works-heading" className="how-it-works__title">
              How It <span className="how-it-works__title-accent">Works</span>
            </h2>
            <HeadingFlourish side="right" gradientId="howFlourishRight" />
          </div>

          <p className="how-it-works__intro">
            Book your catering in just a few simple steps
          </p>
        </header>

        <div className="how-it-works__steps">
          {howItWorksSteps.map((step, index) => (
            <Fragment key={step.id}>
              <ProcessCard step={step} index={index} />
              {index < howItWorksSteps.length - 1 && <StepConnector stepIndex={index} />}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
