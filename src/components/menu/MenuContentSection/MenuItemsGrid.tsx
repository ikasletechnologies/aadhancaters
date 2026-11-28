import type React from 'react'
import { GreenLeafIcon } from './GreenLeafIcon'

interface MenuItemsGridProps {
  col1: string[]
  col2: string[]
  switchKey: string
}

/**
 * Two-column menu item list with green leaf SVG icons and a thin 1px golden vertical divider.
 * Uses `switchKey` to trigger a subtle staggered reveal on submenu tab changes without
 * re-animating the outer ornamental border or section heading.
 */
export const MenuItemsGrid: React.FC<MenuItemsGridProps> = ({ col1, col2, switchKey }) => (
  <div key={switchKey} className="mcs-items-area mcs-items-area--switching">
    <ul className="mcs-items-col" aria-label="Menu items column 1">
      {col1.map((item, idx) => (
        <li
          key={`${switchKey}-c1-${item}`}
          className="mcs-item-row"
          style={{ '--item-delay': `${idx * 70}ms` } as React.CSSProperties}
        >
          <GreenLeafIcon className="mcs-leaf-bullet" />
          <span className="mcs-item-name">{item}</span>
        </li>
      ))}
    </ul>

    <div className="mcs-vertical-divider" aria-hidden="true" />

    <ul className="mcs-items-col" aria-label="Menu items column 2">
      {col2.map((item, idx) => (
        <li
          key={`${switchKey}-c2-${item}`}
          className="mcs-item-row"
          style={{ '--item-delay': `${(idx + col1.length) * 70}ms` } as React.CSSProperties}
        >
          <GreenLeafIcon className="mcs-leaf-bullet" />
          <span className="mcs-item-name">{item}</span>
        </li>
      ))}
    </ul>
  </div>
)

