import type React from 'react'
import { GreenLeafIcon } from './GreenLeafIcon'

interface MenuItemListProps {
  col1: string[]
  col2: string[]
}

/** Two-column menu item list with green leaf SVG icons and a thin 1px golden vertical divider. */
export const MenuItemList: React.FC<MenuItemListProps> = ({ col1, col2 }) => (
  <div className="mcs-items-area">
    <ul className="mcs-items-col" aria-label="Menu items column 1">
      {col1.map((item, idx) => (
        <li
          key={item}
          className="mcs-item-row"
          style={{ '--item-delay': `${idx * 90}ms` } as React.CSSProperties}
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
          key={item}
          className="mcs-item-row"
          style={{ '--item-delay': `${(idx + col1.length) * 90}ms` } as React.CSSProperties}
        >
          <GreenLeafIcon className="mcs-leaf-bullet" />
          <span className="mcs-item-name">{item}</span>
        </li>
      ))}
    </ul>
  </div>
)

