import React from 'react'
import { CategoryMenuView } from '../CategoryMenuView/CategoryMenuView'
import { CustomMenuPage } from '../CustomMenuPage/CustomMenuPage'
import { MenuHeroBanner } from '../MenuHeroBanner/MenuHeroBanner'
import { ParchmentMenuSidebar } from '../ParchmentMenuSidebar/ParchmentMenuSidebar'
import type { ParchmentMenuCategoryId } from '../ParchmentMenuSidebar/parchmentMenuData'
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

const CATEGORY_IDS: ParchmentMenuCategoryId[] = [
  'breakfast',
  'lunch',
  'dinner',
  'sweet',
  'bakshanam',
  'custom',
]

interface TraditionalMenuHeroProps {
  activeCategory: string
  onCategorySelect: (id: string) => void
}

export const TraditionalMenuHero: React.FC<TraditionalMenuHeroProps> = ({
  activeCategory,
  onCategorySelect,
}) => {
  const resolvedCategory: ParchmentMenuCategoryId = CATEGORY_IDS.includes(
    activeCategory as ParchmentMenuCategoryId,
  )
    ? (activeCategory as ParchmentMenuCategoryId)
    : 'breakfast'

  return (
    <section className="traditional-menu-page" aria-label="Aadhan Traditional Menu">
      {/* Decorative Side Borders */}
      <div className="side-decor left" aria-hidden="true">
        <img src="/images/menu/leftd.png" alt="" />
      </div>
      <div className="side-decor right" aria-hidden="true">
        <img src="/images/menu/rightd.png" alt="" />
      </div>

      {/* Redesigned Menu Page Hero Banner */}
      <MenuHeroBanner />

      {/* Persistent Left Royal Parchment Scroll Sidebar + Right Category Details, or Full-Width Customise Menu */}
      <div className="traditional-menu-card-section" id="menucardd">
        {resolvedCategory === 'custom' ? (
          <CustomMenuPage onBack={() => onCategorySelect('breakfast')} />
        ) : (
          <div className="traditional-menu-split-container">
            <div className="traditional-menu-split-left">
              <ParchmentMenuSidebar
                activeCategory={resolvedCategory}
                onSelectCategory={onCategorySelect}
              />
            </div>

            <div className="traditional-menu-split-right">
              <CategoryMenuView category={resolvedCategory} embeddedLayout />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Flowing Decorative Border */}
      <div className="flowing-border-wrap" aria-hidden="true">
        <img src="/images/menu/flowing.png" alt="" />
      </div>
    </section>
  )
}
