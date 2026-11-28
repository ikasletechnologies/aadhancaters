import { useId } from 'react'

interface AboutBookingCtaWaveProps {
  className?: string
}

/**
 * Full-width soft cream and golden-tinted organic background wave positioned
 * behind the pill banner along the lower edge of the section.
 */
export function AboutBookingCtaWave({ className = '' }: AboutBookingCtaWaveProps) {
  const gradId = `about-cta-wave-${useId().replace(/:/g, '')}`

  return (
    <svg
      className={`about-booking-cta__wave ${className}`.trim()}
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FCE8CB" stopOpacity="0.88" />
          <stop offset="68%" stopColor="#FDF1DD" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#FCF5EB" stopOpacity="1" />
        </linearGradient>
      </defs>

      <path
        d="M0 72 C175 18, 345 138, 560 88 C745 45, 920 128, 1130 92 C1270 68, 1365 36, 1440 6 L1440 160 L0 160 Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  )
}

