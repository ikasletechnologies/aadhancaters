import React, { useState } from 'react'
import { ArrowLeft, Utensils } from 'lucide-react'
import './BreakfastMenuView.css'

interface BreakfastMenuSet {
  id: string
  label: string
  col1: string[]
  col2: string[]
}

const BREAKFAST_SETS: BreakfastMenuSet[] = [
  {
    id: 'menu-1',
    label: 'Breakfast Menu - I',
    col1: ['Poosani Halwa', 'Idly', 'Vada', 'Pongal'],
    col2: ['Chutney', 'Sambar', 'Coffee'],
  },
  {
    id: 'menu-2',
    label: 'Breakfast Menu - II',
    col1: ['Badam Halwa', 'Idly', 'Vada', 'Pongal', 'Dosa Variety', 'Poori'],
    col2: ['Masala', 'Coffee', 'Chutney', 'Sambar', 'Tomato Thokku', 'Malli Chutney'],
  },
  {
    id: 'menu-3',
    label: 'Breakfast Menu - III',
    col1: ['Kesari', 'Idly', 'Vada', 'Pongal', 'Rava Dosa'],
    col2: ['Poori Channa', 'Chutney', 'Sambar', 'Karachutney'],
  },
]

interface BreakfastMenuViewProps {
  onBack: () => void
}

export const BreakfastMenuView: React.FC<BreakfastMenuViewProps> = ({ onBack }) => {
  const [activeSetId, setActiveSetId] = useState<string>('menu-2')

  const activeSet = BREAKFAST_SETS.find((s) => s.id === activeSetId) || BREAKFAST_SETS[1]

  return (
    <div className="breakfast-view-section">
      <div className="breakfast-view-container">
        {/* Back button */}
        <div className="breakfast-top-controls">
          <button type="button" className="breakfast-back-btn" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Back to Menu Card</span>
          </button>
        </div>

        {/* Heading: Breakfast in Great Vibes */}
        <div className="breakfast-heading-wrap">
          <h2 className="breakfast-heading">Breakfast</h2>
        </div>

        {/* 3 Columns: Tabs | Dishes List (2 columns) | Plate image */}
        <div className="breakfast-content-grid">
          {/* Column 1: Tabs */}
          <nav className="breakfast-nav-pills" aria-label="Breakfast Menu options">
            {BREAKFAST_SETS.map((set) => {
              const isActive = activeSetId === set.id
              return (
                <button
                  key={set.id}
                  type="button"
                  className={`breakfast-pill-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveSetId(set.id)}
                  aria-pressed={isActive}
                >
                  {set.label}
                </button>
              )
            })}
          </nav>

          {/* Column 2: Items List */}
          <div className="breakfast-items-panel">
            <div className="breakfast-items-columns">
              <div className="breakfast-items-subcol">
                {activeSet.col1.map((item) => (
                  <p key={item} className="breakfast-item-line">
                    <Utensils size={15} className="spoon-icon" aria-hidden="true" />
                    <span>{item}</span>
                  </p>
                ))}
              </div>
              <div className="breakfast-items-subcol">
                {activeSet.col2.map((item) => (
                  <p key={item} className="breakfast-item-line">
                    <Utensils size={15} className="spoon-icon" aria-hidden="true" />
                    <span>{item}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Mandala Plate Image */}
          <div className="breakfast-plate-wrap">
            <img
              src="/images/menu/k4.png"
              alt="Breakfast assortment in decorative green mandala frame"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
