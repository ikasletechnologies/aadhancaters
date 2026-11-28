import type { CSSProperties, Ref } from 'react'
import { ChevronRight } from 'lucide-react'
import type { ParchmentMenuIconKind, ParchmentMenuItemData } from './parchmentMenuData'

export interface MenuNavigationItemProps {
  item: ParchmentMenuItemData
  index: number
  isActive: boolean
  isInteractive: boolean
  buttonRef?: Ref<HTMLButtonElement>
  onSelect: (id: ParchmentMenuItemData['id']) => void
}

function MenuCategoryIcon({ kind }: { kind: ParchmentMenuIconKind }) {
  switch (kind) {
    case 'steaming-bowl':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="parchment-nav-icon" aria-hidden="true">
          <path
            d="M10.5 7.5 C9.2 5.8, 11.4 4.3, 10.2 2.5"
            className="parchment-icon-accent"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M14.2 7 C13 5.2, 15.2 3.8, 14 2"
            className="parchment-icon-accent"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M17.8 7.5 C16.6 5.8, 18.8 4.3, 17.6 2.5"
            className="parchment-icon-accent"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M5 12 H23 C23 17.4 19.2 21.3 14 21.3 C8.8 21.3 5 17.4 5 12 Z"
            className="parchment-icon-main"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 23.2 H18.5"
            className="parchment-icon-main"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'cloche':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="parchment-nav-icon" aria-hidden="true">
          <circle
            cx="14"
            cy="6.8"
            r="1.65"
            className="parchment-icon-accent"
            strokeWidth="1.75"
          />
          <path
            d="M5.5 18.5 C5.5 12.6, 9.2 8.7, 14 8.7 C18.8 8.7, 22.5 12.6, 22.5 18.5 Z"
            className="parchment-icon-main"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9.4 15.2 C10 13, 11.4 11.7, 13.1 11.3"
            className="parchment-icon-accent"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
          <path
            d="M3.5 21 H24.5"
            className="parchment-icon-main"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'dessert-bowl':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="parchment-nav-icon" aria-hidden="true">
          <path
            d="M9.5 12 C9.5 8.8, 12 7.2, 14 5.5 C16.4 7.3, 18.5 8.8, 18.5 12"
            className="parchment-icon-accent"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 5.5 C14.8 4.2, 16.5 3.8, 17.5 4.4"
            className="parchment-icon-accent"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <path
            d="M4.8 12.2 H23.2 C23 17.6, 19.2 21.5, 14 21.5 C8.8 21.5, 5 17.6, 4.8 12.2 Z"
            className="parchment-icon-main"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 23.6 H18.5"
            className="parchment-icon-main"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'gift-box':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="parchment-nav-icon" aria-hidden="true">
          <path
            d="M14 9 C11.2 9, 9.2 7.6, 9.5 5.8 C9.8 4.2, 12.4 4.5, 14 8.5 C15.6 4.5, 18.2 4.2, 18.5 5.8 C18.8 7.6, 16.8 9, 14 9 Z"
            className="parchment-icon-accent"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <rect
            x="5"
            y="9"
            width="18"
            height="4"
            rx="1"
            className="parchment-icon-main"
            strokeWidth="1.75"
          />
          <path
            d="M6.5 13 V22.2 C6.5 22.9 7.1 23.5 7.8 23.5 H20.2 C20.9 23.5 21.5 22.9 21.5 22.2 V13"
            className="parchment-icon-main"
            strokeWidth="1.75"
          />
          <path
            d="M14 9 V23.5"
            className="parchment-icon-accent"
            strokeWidth="1.75"
          />
        </svg>
      )
    case 'sliders':
      return (
        <svg viewBox="0 0 28 28" fill="none" className="parchment-nav-icon" aria-hidden="true">
          <path
            d="M4.5 8 H23.5 M4.5 14 H23.5 M4.5 20 H23.5"
            className="parchment-icon-main"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle
            cx="10"
            cy="8"
            r="2.2"
            className="parchment-icon-dot"
            strokeWidth="1.75"
          />
          <circle
            cx="18"
            cy="14"
            r="2.2"
            className="parchment-icon-dot"
            strokeWidth="1.75"
          />
          <circle
            cx="11.5"
            cy="20"
            r="2.2"
            className="parchment-icon-dot"
            strokeWidth="1.75"
          />
        </svg>
      )
  }
}

export function MenuNavigationItem({
  item,
  index,
  isActive,
  isInteractive,
  buttonRef,
  onSelect,
}: MenuNavigationItemProps) {
  const itemStyle = {
    '--item-index': index,
    pointerEvents: isInteractive ? 'auto' : 'none',
  } as CSSProperties

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`parchment-nav-item ${isActive ? 'is-active' : ''}`}
      onClick={() => onSelect(item.id)}
      aria-current={isActive ? 'page' : undefined}
      tabIndex={isInteractive ? 0 : -1}
      style={itemStyle}
    >
      <span className="parchment-nav-item__icon">
        <MenuCategoryIcon kind={item.iconKind} />
      </span>
      <span className="parchment-nav-item__label">{item.label}</span>
      <ChevronRight
        size={18}
        strokeWidth={2.5}
        className="parchment-nav-item__chevron"
        aria-hidden="true"
      />
    </button>
  )
}

