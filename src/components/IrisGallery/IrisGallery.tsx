import React, { useState, useEffect, useRef } from 'react'
import './IrisGallery.css'

export interface IrisGalleryItem {
  url: string
  title: string
  subtitle?: string
}

export interface IrisGalleryProps {
  items?: IrisGalleryItem[]
  count?: number
  mode?: 'cycle' | 'gallery' | 'iris'
  interval?: number
  hold?: number
  morphDuration?: number
  stagger?: number
  speed?: number
  fin?: number
  pupil?: number
  cardAspect?: number
  radius?: number
  gap?: number
  focusOnClick?: boolean
  draggable?: boolean
  className?: string
}

const DEFAULT_ITEMS: IrisGalleryItem[] = [
  { url: '/images/dishes/dish-dosa.png', title: 'Crispy Masala Dosa', subtitle: 'மசால் தோசை' },
  { url: '/images/dishes/dish-rice.png', title: 'Ponni Rice & Ghee', subtitle: 'பருப்பு நெய் சாதம்' },
  { url: '/images/dishes/dish-idli-vada.png', title: 'Mallipoo Idli & Vada', subtitle: 'இட்லி & வடை' },
  { url: '/images/dishes/dish-sambar-rasam.png', title: 'Arachuvitta Sambar', subtitle: 'சாம்பார் & ரசம்' },
  { url: '/images/dishes/dish-payasam.png', title: 'Palada Pradhaman', subtitle: 'அடை பாயாசம்' },
  { url: '/images/menu/k2.png', title: 'Kalyana Virundhu', subtitle: 'கல்யாண விருந்து' },
  { url: '/images/menu/k3.png', title: 'Avial & Poriyal', subtitle: 'அவியல் பொரியல்' },
  { url: '/images/menu/k55.png', title: 'Seer Bhakshanam', subtitle: 'பாரம்பரிய பக்ஷணம்' },
  { url: '/images/banana-leaf-transparent.png', title: 'Banana Leaf Feast', subtitle: 'வாழை இலை விருந்து' },
]

export const IrisGallery: React.FC<IrisGalleryProps> = ({
  items = DEFAULT_ITEMS,
  count = 20,
  mode = 'cycle',
  interval = 5,
  hold = 3.5,
  speed = 5,
  fin = 58,
  pupil = 0.48,
  focusOnClick = true,
  draggable = true,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [rotation, setRotation] = useState(0)
  const [currentMode, setCurrentMode] = useState<'gallery' | 'iris'>(mode === 'iris' ? 'iris' : 'gallery')
  const [focusedIndex, setFocusedIndex] = useState<number | null>(0)
  const isDragging = useRef(false)
  const lastX = useRef(0)
  const velocity = useRef(0)
  const animFrameId = useRef<number | null>(null)

  // Mode cycling (gallery <-> iris)
  useEffect(() => {
    if (mode !== 'cycle') {
      setCurrentMode(mode)
      return
    }

    let isMounted = true
    const duration = currentMode === 'gallery' ? interval * 1000 : hold * 1000

    const timer = setTimeout(() => {
      if (isMounted) {
        setCurrentMode((prev) => (prev === 'gallery' ? 'iris' : 'gallery'))
      }
    }, duration)

    return () => {
      isMounted = false
      clearTimeout(timer)
    }
  }, [mode, currentMode, interval, hold])

  // Continuous rotation and drag inertia
  useEffect(() => {
    let lastTime = performance.now()

    const animate = (time: number) => {
      const dt = (time - lastTime) / 1000
      lastTime = time

      if (!isDragging.current) {
        // Apply inertia decay
        if (Math.abs(velocity.current) > 0.05) {
          setRotation((r) => r + velocity.current * dt * 40)
          velocity.current *= 0.94
        } else {
          // Normal background travel speed
          setRotation((r) => r + speed * dt)
        }
      }

      animFrameId.current = requestAnimationFrame(animate)
    }

    animFrameId.current = requestAnimationFrame(animate)
    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current)
    }
  }, [speed])

  // Drag handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    if (!draggable) return
    isDragging.current = true
    lastX.current = e.clientX
    velocity.current = 0
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return
    const dx = e.clientX - lastX.current
    lastX.current = e.clientX
    velocity.current = dx * 0.4
    setRotation((r) => r + dx * 0.4)
  }

  const handlePointerUp = () => {
    isDragging.current = false
  }

  // Wheel scrolling (one card step per notch)
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const step = (360 / count) * Math.sign(e.deltaY) * 0.5
    setRotation((r) => r + step)
  }

  const handleCardClick = (index: number) => {
    if (focusOnClick) {
      setFocusedIndex(focusedIndex === index ? null : index)
    }
  }

  // Prepare full list of card items
  const cardItems = Array.from({ length: count }, (_, i) => items[i % items.length])
  const activeFocusItem = focusedIndex !== null ? cardItems[focusedIndex] : null

  return (
    <div
      ref={containerRef}
      className={`iris-gallery-container ${currentMode} ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      role="region"
      aria-label="Interactive Iris Food Gallery"
    >
      <div className="iris-stage">
        {/* Central Pupil Area */}
        <div
          className="iris-pupil"
          style={{ width: `${pupil * 100}%`, height: `${pupil * 100}%` }}
        >
          {activeFocusItem && (
            <div className="iris-focused-preview" key={activeFocusItem.title}>
              <div className="iris-preview-frame">
                <img src={activeFocusItem.url} alt={activeFocusItem.title} />
              </div>
              <div className="iris-preview-meta">
                <span className="iris-preview-subtitle">{activeFocusItem.subtitle}</span>
                <h4 className="iris-preview-title">{activeFocusItem.title}</h4>
              </div>
            </div>
          )}
        </div>

        {/* Circular Blade Cards Ring */}
        <div className="iris-ring">
          {cardItems.map((item, i) => {
            const angleDeg = (i * 360) / count + rotation
            const angleRad = (angleDeg * Math.PI) / 180
            const radiusPercent = 40 // distance from center

            const x = Math.cos(angleRad) * radiusPercent
            const y = Math.sin(angleRad) * radiusPercent

            // Iris blade twist angle vs gallery upright angle
            const bladeRotation = currentMode === 'iris' ? angleDeg + fin : angleDeg + 90

            const isFocused = focusedIndex === i

            return (
              <div
                key={`${item.title}-${i}`}
                className={`iris-card ${isFocused ? 'is-focused' : ''}`}
                style={{
                  transform: `translate3d(calc(-50% + ${x}cqw), calc(-50% + ${y}cqh), 0) rotate(${bladeRotation}deg)`,
                }}
                onClick={(e) => {
                  e.stopPropagation()
                  handleCardClick(i)
                }}
                title={item.title}
              >
                <div className="iris-card-inner">
                  <img src={item.url} alt={item.title} loading="lazy" />
                  <div className="iris-card-blade-edge" />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Mode Indicator & Quick Switch */}
      <div className="iris-gallery-controls">
        <button
          type="button"
          className={`iris-mode-btn ${currentMode === 'gallery' ? 'active' : ''}`}
          onClick={() => setCurrentMode('gallery')}
        >
          Gallery Ring
        </button>
        <button
          type="button"
          className={`iris-mode-btn ${currentMode === 'iris' ? 'active' : ''}`}
          onClick={() => setCurrentMode('iris')}
        >
          Iris Shutter
        </button>
      </div>
    </div>
  )
}

export default IrisGallery
