import type React from 'react'

/** Subtle golden mandala corner line-art decorations behind gallery content. */
export const TraditionalDecorations: React.FC = () => (
  <div className="gal-decorations" aria-hidden="true">
    <svg className="gal-mandala gal-mandala--tl" viewBox="0 0 220 220" fill="none">
      <g stroke="#F59E0B" strokeWidth="1" opacity="0.22">
        <circle cx="0" cy="110" r="38" />
        <circle cx="0" cy="110" r="68" strokeDasharray="3 3" />
        <circle cx="0" cy="110" r="98" />
        {Array.from({ length: 14 }).map((_, i) => (
          <path
            key={i}
            d="M0 74 C10 92, 10 108, 0 126 C-10 108, -10 92, 0 74 Z"
            transform={`rotate(${i * 25.7} 0 110)`}
          />
        ))}
      </g>
    </svg>

    <svg className="gal-mandala gal-mandala--tr" viewBox="0 0 220 220" fill="none">
      <g stroke="#F59E0B" strokeWidth="1" opacity="0.22">
        <circle cx="220" cy="110" r="38" />
        <circle cx="220" cy="110" r="68" strokeDasharray="3 3" />
        <circle cx="220" cy="110" r="98" />
        {Array.from({ length: 14 }).map((_, i) => (
          <path
            key={i}
            d="M220 74 C230 92, 230 108, 220 126 C210 108, 210 92, 220 74 Z"
            transform={`rotate(${i * 25.7} 220 110)`}
          />
        ))}
      </g>
    </svg>
  </div>
)

