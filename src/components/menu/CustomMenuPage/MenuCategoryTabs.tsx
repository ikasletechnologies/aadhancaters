import React, { useRef } from 'react'
import type { CustomiseCategoryConfig, CustomiseCategoryId } from './customiseMenuData'

interface MenuCategoryTabsProps {
  categories: CustomiseCategoryConfig[]
  activeCategoryId: CustomiseCategoryId
  onSelectCategory: (id: CustomiseCategoryId) => void
}

const CategoryTabIcon: React.FC<{ id: CustomiseCategoryId }> = ({ id }) => {
  switch (id) {
    case 'breakfast':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 5 C7.5 3.5, 8.8 2.5, 8.2 1.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M12 4.5 C11.5 3, 12.8 2, 12.2 1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16 5 C15.5 3.5, 16.8 2.5, 16.2 1.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M4 10 H20 C20 15.5, 16.5 19, 12 19 C7.5 19, 4 15.5, 4 10 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'lunch':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 3 V9 C5 10.6, 6.4 12, 8 12 C9.6 12, 11 10.6, 11 9 V3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <line x1="8" y1="3" x2="8" y2="21" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M17 3 C15.2 3, 14 4.8, 14 7.5 C14 9.8, 15.2 11.4, 17 11.4 V21" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'dinner':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="7" r="1.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M4 16 C4 11.5, 7.5 8.5, 12 8.5 C16.5 8.5, 20 11.5, 20 16 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="2.5" y1="18.5" x2="21.5" y2="18.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'sweet':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 13 H17 L15.5 20 H8.5 L7 13 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M6 13 C5 10, 8 7.5, 12 7.5 C16 7.5, 19 10, 18 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="5.5" r="1.6" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'bakshanam':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="10" width="16" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="3" y="7" width="18" height="3.5" rx="1" stroke="currentColor" strokeWidth="1.8" />
          <line x1="12" y1="7" x2="12" y2="20" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 7 C10 4, 7 4.5, 8 6.5 C8.8 7, 10.5 7, 12 7 Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 7 C14 4, 17 4.5, 16 6.5 C15.2 7, 13.5 7, 12 7 Z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
    case 'all':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3 L14.6 8.5 L20.6 9.3 L16.2 13.5 L17.3 19.5 L12 16.6 L6.7 19.5 L7.8 13.5 L3.4 9.3 L9.4 8.5 Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      )
  }
}

/** Six horizontal category tabs in a single row with keyboard navigation. */
export const MenuCategoryTabs: React.FC<MenuCategoryTabsProps> = ({
  categories,
  activeCategoryId,
  onSelectCategory,
}) => {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx = -1
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % categories.length
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + categories.length) % categories.length
    else if (e.key === 'Home') nextIdx = 0
    else if (e.key === 'End') nextIdx = categories.length - 1

    if (nextIdx !== -1) {
      e.preventDefault()
      onSelectCategory(categories[nextIdx].id)
      tabRefs.current[nextIdx]?.focus()
    }
  }

  return (
    <nav className="cmp-category-tabs" role="tablist" aria-label="Customise menu categories">
      {categories.map((cat, idx) => {
        const isActive = cat.id === activeCategoryId
        return (
          <button
            key={cat.id}
            ref={(el) => {
              tabRefs.current[idx] = el
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            className={`cmp-category-tab${isActive ? ' cmp-category-tab--active' : ''}`}
            style={{ '--tab-delay': `${idx * 80}ms` } as React.CSSProperties}
            onClick={() => onSelectCategory(cat.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
          >
            <CategoryTabIcon id={cat.id} />
            <span>{cat.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

