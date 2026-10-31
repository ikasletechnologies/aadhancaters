import React from 'react'
import { CategoryMenuView } from '../CategoryMenuView/CategoryMenuView'
import './TraditionalMenuHero.css'

export interface MenuItemCategory {
  id: string
  label: string
}

export const MENU_CATEGORIES: MenuItemCategory[] = [
  { id: 'breakfast', label: 'Breakfast Menu' },
  { id: 'lunch', label: 'Lunch Menu' },
  { id: 'dinner', label: 'Dinner Menu' },
  { id: 'sweet', label: 'Sweet Menu' },
  { id: 'bakshanam', label: 'Seer Bhakshanam' },
  { id: 'custom', label: 'Custom Menu' },
]

interface TraditionalMenuHeroProps {
  activeCategory: string
  onCategorySelect: (id: string) => void
}

export const TraditionalMenuHero: React.FC<TraditionalMenuHeroProps> = ({
  activeCategory,
  onCategorySelect,
}) => {
  const handleScrollClick = (id: string) => {
    onCategorySelect(id)
  }

  return (
    <section className="traditional-menu-page" aria-label="Aadhan Traditional Menu">
      {/* Decorative Side Borders */}
      <div className="side-decor left" aria-hidden="true">
        <img src="/images/menu/leftd.png" alt="" />
      </div>
      <div className="side-decor right" aria-hidden="true">
        <img src="/images/menu/rightd.png" alt="" />
      </div>

      {/* Top Payasam Bowl Banner with Traditional Headings */}
      <header className="traditional-menu-header">
        <div className="traditional-menu-header__overlay" />
        <div className="traditional-menu-header__content">
          <div className="traditional-menu-title-wrap">
            <img
              src="/images/menu/hblack.png"
              alt=""
              className="flourish-icon"
              aria-hidden="true"
            />
            <h1 className="traditional-menu-title">
              Delicious, Diverse &amp; Pure{' '}
              <span className="highlight-pure-veg">Vegetarian</span>
            </h1>
            <img
              src="/images/menu/hpink.png"
              alt=""
              className="flourish-icon"
              aria-hidden="true"
            />
          </div>
          <p className="traditional-menu-subtitle">
            Where tradition meets taste, and every dish tells a story. Our menu is a tribute to
            heritage, perfect for your most cherished events.
          </p>
        </div>
      </header>

      {/* Main Content Area */}
      {['breakfast', 'lunch', 'dinner', 'sweet', 'bakshanam', 'custom'].includes(activeCategory) ? (
        <CategoryMenuView
          category={activeCategory as 'breakfast' | 'lunch' | 'dinner' | 'sweet' | 'bakshanam' | 'custom'}
          onBack={() => onCategorySelect('overview')}
        />
      ) : (
        <div className="traditional-menu-card-section" id="menucardd">
          <div className="traditional-menu-card-container">
            {/* Left Column: Vertical Script Heading */}
            <div className="menu-vertical-badge">
              <h2 className="menu-vertical-text">Menu card</h2>
            </div>

            {/* Center Column: Royal Parchment Scroll */}
            <div className="menu-scroll-wrapper">
              <div className="parchment-scroll">
                <h3 className="scroll-title">Menu</h3>
                <nav className="scroll-menu-items" aria-label="Menu categories">
                  {MENU_CATEGORIES.map((cat) => {
                    const isActive = activeCategory === cat.id
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        className={`scroll-menu-btn ${isActive ? 'active' : ''}`}
                        onClick={() => handleScrollClick(cat.id)}
                        aria-pressed={isActive}
                      >
                        <img
                          src="/images/menu/try11.png"
                          alt=""
                          className="cloche-icon"
                          aria-hidden="true"
                        />
                        <span>{cat.label}</span>
                      </button>
                    )
                  })}
                </nav>
              </div>
            </div>

            {/* Right Column: Official Aadhan Caterers Standee Banner */}
            <div className="standee-showcase" aria-label="Aadhan Caterers Official Standee">
              <img
                src="/images/menu/standee-mockup.jpg"
                alt="Aadhan Caterers Grand Event Catering Services Standee"
                className="standee-mockup-img"
                loading="eager"
              />
            </div>
          </div>
        </div>
      )}

      {/* Bottom Flowing Decorative Border */}
      <div className="flowing-border-wrap" aria-hidden="true">
        <img src="/images/menu/flowing.png" alt="" />
      </div>
    </section>
  )
}
