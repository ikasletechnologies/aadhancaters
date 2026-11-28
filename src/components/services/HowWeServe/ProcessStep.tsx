import type { CSSProperties } from 'react'
import type { HowWeServeStep, ServeStepIcon } from './howWeServeData'

export interface ProcessStepProps {
  step: HowWeServeStep
  index: number
}

function StepOutlineGlyph({ type }: { type: ServeStepIcon }) {
  const baseProps = {
    className: 'serve-step__svg',
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: '#FFF5E3',
    strokeWidth: 2.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    focusable: false as const,
  }

  switch (type) {
    case 'calendar':
      return (
        <svg {...baseProps}>
          <rect
            className="serve-step__svg-path"
            pathLength={100}
            x="13"
            y="16"
            width="38"
            height="34"
            rx="4.5"
          />
          <path
            className="serve-step__svg-path serve-step__svg-path--sub1"
            pathLength={100}
            d="M13 26 H51 M22 11.5 V18.5 M32 11.5 V18.5 M42 11.5 V18.5"
          />
          <path
            className="serve-step__svg-path serve-step__svg-path--sub2"
            pathLength={100}
            d="M21.5 34 H25.5 M30 34 H34 M38.5 34 H42.5 M21.5 41.5 H25.5 M30 41.5 H34"
          />
        </svg>
      )
    case 'clipboard':
      return (
        <svg {...baseProps}>
          <rect
            className="serve-step__svg-path"
            pathLength={100}
            x="16"
            y="15"
            width="32"
            height="37"
            rx="4"
          />
          <rect
            className="serve-step__svg-path serve-step__svg-path--sub1"
            pathLength={100}
            x="25"
            y="11"
            width="14"
            height="7"
            rx="2"
          />
          <path
            className="serve-step__svg-path serve-step__svg-path--sub1"
            pathLength={100}
            d="M22 28 L25 30.8 L29.5 25.5 M33 28 H42"
          />
          <path
            className="serve-step__svg-path serve-step__svg-path--sub2"
            pathLength={100}
            d="M22 36 L25 38.8 L29.5 33.5 M33 36 H42"
          />
          <path
            className="serve-step__svg-path serve-step__svg-path--sub3"
            pathLength={100}
            d="M22 44 L25 46.8 L29.5 41.5 M33 44 H42"
          />
        </svg>
      )
    case 'chefHat':
      return (
        <svg {...baseProps}>
          <path
            className="serve-step__svg-path"
            pathLength={100}
            d="M17 37 C11.5 35.2, 9.5 28.8, 13.5 23.8 C15.2 21.6, 18 20.8, 20.6 21.2 C22.5 13.5, 41.5 13.5, 43.4 21.2 C46 20.8, 48.8 21.6, 50.5 23.8 C54.5 28.8, 52.5 35.2, 47 37 V47 C47 49.2, 45.2 51, 43 51 H21 C18.8 51, 17 49.2, 17 47 Z"
          />
          <path
            className="serve-step__svg-path serve-step__svg-path--sub1"
            pathLength={100}
            d="M18.5 42.5 H45.5"
          />
        </svg>
      )
    case 'cloche':
      return (
        <svg {...baseProps}>
          <path
            className="serve-step__svg-path"
            pathLength={100}
            d="M13 40 C13 28, 21 20, 32 20 C43 20, 51 28, 51 40 Z"
          />
          <circle
            className="serve-step__svg-path serve-step__svg-path--sub1"
            pathLength={100}
            cx="32"
            cy="15.5"
            r="2.6"
          />
          <path
            className="serve-step__svg-path serve-step__svg-path--sub2"
            pathLength={100}
            d="M10 41 H54 M15 46.5 H49"
          />
        </svg>
      )
  }
}

export function ProcessStep({ step, index }: ProcessStepProps) {
  return (
    <article
      className="serve-step"
      style={{ '--serve-step-index': index } as CSSProperties}
    >
      <div className="serve-step__circle" aria-hidden="true">
        <StepOutlineGlyph type={step.icon} />
      </div>

      <h3 className="serve-step__title">{step.title}</h3>
      <p className="serve-step__description">{step.description}</p>
    </article>
  )
}

