import React, { useRef } from 'react'

export interface MenuVariantTabItem {
  id: string
  label: string
}

interface MenuVariantTabsProps {
  tabs: MenuVariantTabItem[]
  activeTabId: string
  onSelectTab: (id: string) => void
  ariaLabel?: string
}

/**
 * Horizontal pill-shaped submenu tabs (e.g. Breakfast Menu - I / II / III)
 * with keyboard Left/Right arrow navigation and accessible tablist semantics.
 */
export const MenuVariantTabs: React.FC<MenuVariantTabsProps> = ({
  tabs,
  activeTabId,
  onSelectTab,
  ariaLabel = 'Menu packages',
}) => {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (tabs.length <= 1) return
    let nextIndex = -1
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length
    } else if (e.key === 'Home') {
      nextIndex = 0
    } else if (e.key === 'End') {
      nextIndex = tabs.length - 1
    }

    if (nextIndex !== -1) {
      e.preventDefault()
      const target = tabs[nextIndex]
      onSelectTab(target.id)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div
      className={`mcs-variant-tabs${tabs.length > 4 ? ' mcs-variant-tabs--multi-row' : ''}`}
      role="tablist"
      aria-label={ariaLabel}
    >
      {tabs.map((tab, idx) => {
        const isActive = tab.id === activeTabId
        return (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[idx] = el
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            className={`mcs-variant-tab${isActive ? ' mcs-variant-tab--active' : ''}`}
            style={{ '--tab-delay': `${idx * 120}ms` } as React.CSSProperties}
            onClick={() => onSelectTab(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}

