export interface OrnamentalCardFrameProps {
  idSuffix: string
  className?: string
}

export function OrnamentalCardFrame({ idSuffix, className = '' }: OrnamentalCardFrameProps) {
  const fillGradId = `how-card-fill-${idSuffix}`
  const goldStrokeId = `how-card-gold-${idSuffix}`

  return (
    <svg
      className={`how-card__frame${className ? ` ${className}` : ''}`}
      viewBox="0 0 280 216"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={fillGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF8EE" />
          <stop offset="55%" stopColor="#FFF2DC" />
          <stop offset="100%" stopColor="#FDECD0" />
        </linearGradient>
        <linearGradient id={goldStrokeId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6B245" />
          <stop offset="50%" stopColor="#F5AD00" />
          <stop offset="100%" stopColor="#CF8C1C" />
        </linearGradient>
      </defs>

      {/* Subtle golden decorative halo behind the top circular badge */}
      <circle
        cx="140"
        cy="20"
        r="52"
        className="how-card__halo"
        stroke={`url(#${goldStrokeId})`}
        strokeWidth="1.5"
        opacity="0.7"
      />

      {/* Traditional ornamental card outer shape with scalloped upper arch and rounded lower corners */}
      <path
        className="how-card__outer-border"
        d="M140 6 C164 6, 174 22, 188 28 C206 23, 228 24, 244 35 C254 42, 268 46, 272 62 L272 184 C272 199, 260 210, 245 210 L35 210 C20 210, 8 199, 8 184 L8 62 C12 46, 26 42, 36 35 C52 24, 74 23, 92 28 C106 22, 116 6, 140 6 Z"
        fill={`url(#${fillGradId})`}
        stroke={`url(#${goldStrokeId})`}
        strokeWidth="1.8"
      />

      {/* Thin ivory inner ornamental border */}
      <path
        className="how-card__inner-border"
        d="M140 10.5 C161 10.5, 171 25.5, 186 32 C204 27.5, 225 28.5, 240.5 39 C249.5 45.2, 263.5 49, 267.5 63.5 L267.5 182.5 C267.5 195.8, 256.8 205.5, 243.5 205.5 L36.5 205.5 C23.2 205.5, 12.5 195.8, 12.5 182.5 L12.5 63.5 C16.5 49, 30.5 45.2, 39.5 39 C55 28.5, 76 27.5, 94 32 C109 25.5, 119 10.5, 140 10.5 Z"
        fill="none"
        stroke="#FFFDF9"
        strokeWidth="1.8"
      />
    </svg>
  )
}

