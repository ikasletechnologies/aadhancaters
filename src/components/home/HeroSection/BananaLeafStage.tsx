import React, { useState } from 'react'
import { Sparkles, RotateCcw } from 'lucide-react'
import type { MenuSlide } from './types'

interface BananaLeafStageProps {
  slide: MenuSlide
  isInitialEmpty: boolean
  onReplayServe: () => void
  animKey: number
}

export const BananaLeafStage: React.FC<BananaLeafStageProps> = ({
  slide,
  isInitialEmpty,
  onReplayServe,
  animKey,
}) => {
  const [hoveredDish, setHoveredDish] = useState<string | null>(null)

  return (
    <div className="leaf-stage-wrapper" aria-label="Interactive Banana Leaf Food Stage">
      {/* Ambient Leaf Glow */}
      <div className="leaf-stage__glow" aria-hidden="true" />

      {/* Top Status & Replay Control */}
      <div className="leaf-stage__header">
        <div className="leaf-serving-status">
          <span className="leaf-status-dot" aria-hidden="true" />
          <span className="leaf-status-text">
            {isInitialEmpty ? (
              'Pristine Banana Leaf · Ready for Feast'
            ) : (
              <>
                <strong>{slide.title}</strong>
                <span className="leaf-status-tamil"> · {slide.tamilTitle}</span>
              </>
            )}
          </span>
        </div>

        <button
          type="button"
          className="leaf-replay-btn"
          onClick={onReplayServe}
          title="Replay banana leaf food-filling animation"
          aria-label="Replay food serving animation"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{isInitialEmpty ? 'Serve Food' : 'Re-Serve Leaf'}</span>
        </button>
      </div>

      {/* The Main Banana Leaf Stage Canvas */}
      <div className="leaf-canvas" role="region" aria-label="Traditional Banana Leaf Surface">
        {/* The Base Empty Banana Leaf Image */}
        <img
          src="/images/banana-leaf-transparent.png"
          alt="Fresh Green Banana Leaf from top-down view"
          className="leaf-base-image"
          loading="eager"
        />

        {/* Dynamic Food Composition on Banana Leaf */}
        {!isInitialEmpty && (
          <div key={`food-layer-${slide.id}-${animKey}`} className="leaf-food-layer">
            {slide.foodItems.map((dish, idx) => {
              const isHovered = hoveredDish === dish.id
              const delay = idx * 0.16 // Staggered entrance: 0s, 0.16s, 0.32s, ...

              return (
                <div
                  key={dish.id}
                  className={`leaf-dish-item ${isHovered ? 'is-hovered' : ''}`}
                  style={{
                    left: `${dish.x}%`,
                    top: `${dish.y}%`,
                    width: `${dish.width}%`,
                    zIndex: (dish.zIndex || 10) + (isHovered ? 20 : 0),
                    animationDelay: `${delay}s`,
                    ['--target-rot' as string]: `${dish.rotation || 0}deg`,
                  }}
                  onMouseEnter={() => setHoveredDish(dish.id)}
                  onMouseLeave={() => setHoveredDish(null)}
                  role="img"
                  aria-label={`${dish.name} (${dish.tamil})`}
                  tabIndex={0}
                >
                  {/* Food Asset Image */}
                  <div className="dish-image-wrapper">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="dish-item-image"
                      loading="lazy"
                    />
                    {/* Subtle Steam Shimmer */}
                    <div className="dish-steam-aura" aria-hidden="true" />
                  </div>

                  {/* Micro Tooltip on Hover */}
                  <div className={`dish-tooltip ${isHovered ? 'visible' : ''}`} aria-hidden="true">
                    <span className="dish-tooltip-name">{dish.name}</span>
                    <span className="dish-tooltip-tamil">{dish.tamil}</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Initial Empty Leaf Banner Prompt */}
        {isInitialEmpty && (
          <div className="leaf-empty-overlay">
            <div className="leaf-empty-badge">
              <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
              <span>Serving fresh delicacies onto the banana leaf...</span>
            </div>
          </div>
        )}
      </div>

      {/* Course Delicacies Footnote / Legend */}
      <div className="leaf-stage__footer" aria-label="Course Delicacies Included">
        <span className="leaf-footer-label">Included Delicacies:</span>
        <div className="leaf-delicacies-pills">
          {slide.foodItems.map((item, idx) => (
            <span
              key={item.id}
              className={`leaf-pill-chip ${hoveredDish === item.id ? 'active' : ''}`}
              onMouseEnter={() => setHoveredDish(item.id)}
              onMouseLeave={() => setHoveredDish(null)}
            >
              <small className="pill-num">0{idx + 1}</small> {item.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
