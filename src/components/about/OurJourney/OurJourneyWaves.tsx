import { useId } from 'react'

interface OurJourneyWavesProps {
  className?: string
}

/**
 * Soft asymmetrical warm cream and light-golden background waves for Our Journey:
 * an upper gentle contour behind the heading/stats ribbon and a lower bottom wave
 * merging seamlessly into the following cream About Us sections.
 */
export function OurJourneyWaves({ className = '' }: OurJourneyWavesProps) {
  const uid = useId().replace(/:/g, '')
  const upperGradId = `journey-wave-upper-${uid}`
  const bottomGradId = `journey-wave-bottom-${uid}`

  return (
    <>
      <svg
        className={`our-journey__wave our-journey__wave--upper ${className}`.trim()}
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={upperGradId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FCE8CB" stopOpacity="0.48" />
            <stop offset="45%" stopColor="#FDEED7" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FCF5EB" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 78 C145 14, 305 26, 495 88 C690 152, 915 110, 1140 54 C1270 22, 1365 28, 1440 48 L1440 240 L0 240 Z"
          fill={`url(#${upperGradId})`}
        />
      </svg>

      <svg
        className={`our-journey__wave our-journey__wave--bottom ${className}`.trim()}
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={bottomGradId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FCE8CB" stopOpacity="0.6" />
            <stop offset="62%" stopColor="#FCEFDB" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#FFF8EE" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M0 92 C145 34, 320 44, 510 92 C695 138, 865 76, 1065 92 C1215 104, 1335 74, 1440 24 L1440 150 L0 150 Z"
          fill={`url(#${bottomGradId})`}
        />
      </svg>
    </>
  )
}

