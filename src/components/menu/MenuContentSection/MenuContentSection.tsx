import React, { useEffect, useRef, useCallback } from 'react'
import { MenuSectionHeading } from './MenuSectionHeading'
import { MenuVariantTabs } from './MenuVariantTabs'
import type { MenuVariantTabItem } from './MenuVariantTabs'
import { MenuFoodImage } from './MenuFoodImage'
import { TraditionalOrnamentalBorder } from './TraditionalOrnamentalBorder'
import { MenuItemsGrid } from './MenuItemsGrid'
import { MENU_CONTENT_DATA, CATEGORY_ICON_MAP } from './menuContentData'
import type { MenuIconVariant } from './menuContentData'
import './MenuContentSection.css'

export interface MenuContentSet {
  id: string
  label: string
  col1: string[]
  col2: string[]
}

interface MenuContentSectionProps {
  category: string
  sets?: MenuContentSet[]
  activeSetId?: string
  onSelectSet?: (id: string) => void
}

const REVEALED_CLASS = 'menu-content-section--revealed'

export const MenuContentSection: React.FC<MenuContentSectionProps> = ({
  category,
  sets,
  activeSetId,
  onSelectSet,
}) => {
  const data = MENU_CONTENT_DATA[category]
  const sectionRef = useRef<HTMLElement>(null)

  const iconVariant: MenuIconVariant = CATEGORY_ICON_MAP[category] || 'bowl'

  const revealSection = useCallback(() => {
    sectionRef.current?.classList.add(REVEALED_CLASS)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    el.classList.remove(REVEALED_CLASS)

    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      el.classList.add(REVEALED_CLASS)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealSection()
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -15% 0px' },
    )

    const timer = window.setTimeout(() => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        revealSection()
      } else {
        observer.observe(el)
      }
    }, 50)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [category, revealSection])

  if (!data) return null

  const activeSet = sets && sets.length > 0 ? sets.find((s) => s.id === activeSetId) || sets[0] : null
  const col1 = activeSet ? activeSet.col1 : data.col1
  const col2 = activeSet ? activeSet.col2 : data.col2
  const tabs: MenuVariantTabItem[] = sets ? sets.map((s) => ({ id: s.id, label: s.label })) : []

  return (
    <section
      ref={sectionRef}
      className="menu-content-section"
      key={category}
      aria-label={data.heading}
    >
      <MenuSectionHeading
        heading={data.heading}
        description={data.description}
        iconVariant={iconVariant}
      />

      {tabs.length > 0 && activeSet && onSelectSet && (
        <MenuVariantTabs
          tabs={tabs}
          activeTabId={activeSet.id}
          onSelectTab={onSelectSet}
          ariaLabel={`${data.heading} packages`}
        />
      )}

      <div className="mcs-content-panel">
        <TraditionalOrnamentalBorder />

        <div className="mcs-content-inner">
          <MenuFoodImage src={data.image} alt={data.imageAlt} />
          <MenuItemsGrid
            col1={col1}
            col2={col2}
            switchKey={`${category}-${activeSet ? activeSet.id : 'default'}`}
          />
        </div>
      </div>
    </section>
  )
}
