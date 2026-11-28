export interface CinematicSteamProps {
  className?: string
}

/**
 * Lightweight blurred culinary steam wisps rising naturally above hot brass
 * catering vessels. Uses compositor-only opacity and transform transitions.
 */
export function CinematicSteam({ className = '' }: CinematicSteamProps) {
  return (
    <div className={`services-hero__steam ${className}`.trim()} aria-hidden="true">
      <svg
        className="services-hero__steam-plume services-hero__steam-plume--front"
        viewBox="0 0 120 180"
        fill="none"
        focusable="false"
      >
        <path
          d="M60 170 C40 138, 78 106, 54 72 C34 44, 68 18, 58 2"
          stroke="rgba(255, 248, 239, 0.36)"
          strokeWidth="18"
          strokeLinecap="round"
        />
      </svg>

      <svg
        className="services-hero__steam-plume services-hero__steam-plume--mid"
        viewBox="0 0 120 180"
        fill="none"
        focusable="false"
      >
        <path
          d="M58 172 C76 138, 38 102, 66 68 C84 42, 48 16, 62 2"
          stroke="rgba(255, 242, 224, 0.3)"
          strokeWidth="16"
          strokeLinecap="round"
        />
      </svg>

      <svg
        className="services-hero__steam-plume services-hero__steam-plume--rear"
        viewBox="0 0 120 180"
        fill="none"
        focusable="false"
      >
        <path
          d="M62 168 C46 134, 72 98, 52 62 C38 36, 62 14, 56 2"
          stroke="rgba(255, 248, 239, 0.24)"
          strokeWidth="14"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

