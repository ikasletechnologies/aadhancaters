import { useId } from 'react'

interface OrganicImageFrameProps {
  imageSrc: string
  imageAlt: string
  width?: number
  height?: number
}

/**
 * Custom organic curved frame in a 1.6:1 (640x400) coordinate space.
 * Normalizes the exact same Bezier curve into objectBoundingBox [0..1] units for
 * hardware-accelerated HTML <img> clipping while drawing the matching 8.5px golden
 * gradient border overlay directly on top.
 */
const FRAME_POINTS = {
  tlStart: [7, 104],
  // Clockwise path in 640x400 pixel units (5px outer bleed margin)
  pixelPath: [
    'M 7 104',
    'C 7 42, 34 18, 86 15',
    'C 185 10, 235 23, 330 19',
    'C 435 14, 495 9, 556 16',
    'C 606 22, 634 50, 633 108',
    'C 635 170, 637 235, 632 294',
    'C 630 350, 604 384, 554 386',
    'C 465 389, 415 379, 325 381',
    'C 235 383, 165 391, 86 385',
    'C 34 381, 8 354, 8 296',
    'C 6 232, 6 168, 7 104',
    'Z',
  ].join(' '),
} as const

// Normalized [0..1] version of FRAME_POINTS.pixelPath (x / 640, y / 400) so CSS clip-path fits any size seamlessly
const NORMALIZED_CLIP_PATH = [
  'M 0.0109 0.2600',
  'C 0.0109 0.1050, 0.0531 0.0450, 0.1344 0.0375',
  'C 0.2891 0.0250, 0.3672 0.0575, 0.5156 0.0475',
  'C 0.6797 0.0350, 0.7734 0.0225, 0.8688 0.0400',
  'C 0.9469 0.0550, 0.9906 0.1250, 0.9891 0.2700',
  'C 0.9922 0.4250, 0.9953 0.5875, 0.9875 0.7350',
  'C 0.9844 0.8750, 0.9438 0.9600, 0.8656 0.9650',
  'C 0.7266 0.9725, 0.6484 0.9475, 0.5078 0.9525',
  'C 0.3672 0.9575, 0.2578 0.9775, 0.1344 0.9625',
  'C 0.0531 0.9525, 0.0125 0.8850, 0.0125 0.7400',
  'C 0.0094 0.5800, 0.0094 0.4200, 0.0109 0.2600',
  'Z',
].join(' ')

export function OrganicImageFrame({
  imageSrc,
  imageAlt,
  width = 960,
  height = 600,
}: OrganicImageFrameProps) {
  const reactId = useId().replace(/:/g, '')
  const clipId = `who-organic-clip-${reactId}`
  const gradId = `who-organic-gold-${reactId}`

  return (
    <div className="who-organic-frame">
      {/* Hidden SVG defining the objectBoundingBox organic clipPath */}
      <svg className="who-organic-frame__defs" width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={NORMALIZED_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Clipped banquet hall photo */}
      <div
        className="who-organic-frame__media-clip"
        style={{ clipPath: `url(#${clipId})`, WebkitClipPath: `url(#${clipId})` }}
      >
        <div className="who-organic-frame__reveal">
          <div className="who-organic-frame__parallax">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="who-organic-frame__photo"
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>

      {/* Matching outer golden gradient SVG border with stroke-draw reveal */}
      <svg
        className="who-organic-frame__border-svg"
        viewBox="0 0 640 400"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFAA00" />
            <stop offset="50%" stopColor="#FFE19A" />
            <stop offset="100%" stopColor="#FFB000" />
          </linearGradient>
        </defs>
        <path
          className="who-organic-frame__border-path"
          d={FRAME_POINTS.pixelPath}
          pathLength={100}
          stroke={`url(#${gradId})`}
          strokeWidth={8.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

