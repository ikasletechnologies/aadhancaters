import React, { useRef } from 'react'
import { Calendar, Users } from 'lucide-react'
import type { GalleryCategoryId, GalleryFilterTab } from './galleryData'

interface GalleryCategoryFiltersProps {
  tabs: GalleryFilterTab[]
  activeCategory: GalleryCategoryId
  onSelectCategory: (id: GalleryCategoryId) => void
}

const FilterIcon: React.FC<{ id: GalleryCategoryId }> = ({ id }) => {
  if (id === 'all') return null
  if (id === 'events') return <Calendar size={18} strokeWidth={1.9} aria-hidden="true" />
  if (id === 'clients') return <Users size={18} strokeWidth={1.9} aria-hidden="true" />
  if (id === 'food') {
    return (
      <svg width="20" height="18" viewBox="0 0 24 22" fill="none" aria-hidden="true">
        <circle cx="12" cy="5.5" r="1.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 15 C4 10.5, 7.6 7.2, 12 7.2 C16.4 7.2, 20 10.5, 20 15 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="2.5" y1="17.5" x2="21.5" y2="17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }
  /* setup */
  return (
    <svg width="20" height="18" viewBox="0 0 24 22" fill="none" aria-hidden="true">
      <path d="M3 10 L12 4 L21 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 10 V19 H19 V10" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="8" y1="14.5" x2="16" y2="14.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

/** Five horizontal filter pill tabs centered below the Gallery hero banner. */
export const GalleryCategoryFilters: React.FC<GalleryCategoryFiltersProps> = ({
  tabs,
  activeCategory,
  onSelectCategory,
}) => {
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx = -1
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') nextIdx = 0
    else if (e.key === 'End') nextIdx = tabs.length - 1

    if (nextIdx !== -1) {
      e.preventDefault()
      onSelectCategory(tabs[nextIdx].id)
      btnRefs.current[nextIdx]?.focus()
    }
  }

  return (
    <nav className="gal-filters" role="tablist" aria-label="Gallery categories">
      {tabs.map((tab, idx) => {
        const isActive = tab.id === activeCategory
        return (
          <button
            key={tab.id}
            ref={(el) => {
              btnRefs.current[idx] = el
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            className={`gal-filter-btn${isActive ? ' gal-filter-btn--active' : ''}`}
            style={{ '--tab-delay': `${idx * 80}ms` } as React.CSSProperties}
            onClick={() => onSelectCategory(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
          >
            <FilterIcon id={tab.id} />
            <span>{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

