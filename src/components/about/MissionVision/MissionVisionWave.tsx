import { useId } from 'react'

interface MissionVisionWaveProps {
  className?: string
}

/**
 * Full-width soft asymmetrical cream-to-light-gold bottom background wave
 * matching the warm organic silk wave behind the Mission & Vision columns.
 */
export function MissionVisionWave({ className = '' }: MissionVisionWaveProps) {
  const gradId = `mv-wave-${useId().replace(/:/g, '')}`

  return (
    <svg
      className={`mission-vision__bottom-wave ${className}`.trim()}
      viewBox="0 0 1440 165"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FCE8CB" stopOpacity="0.62" />
          <stop offset="68%" stopColor="#FDF0DA" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#FFF8EF" stopOpacity="1" />
        </linearGradient>
      </defs>

      <path
        d="M0 95 C145 34, 295 44, 480 96 C665 148, 860 156, 1085 114 C1245 84, 1360 36, 1440 8 L1440 165 L0 165 Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  )
}

