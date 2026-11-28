export type ParchmentMenuIconKind =
  | 'steaming-bowl'
  | 'cloche'
  | 'dessert-bowl'
  | 'gift-box'
  | 'sliders'

export type ParchmentMenuCategoryId =
  | 'breakfast'
  | 'lunch'
  | 'dinner'
  | 'sweet'
  | 'bakshanam'
  | 'custom'

export interface ParchmentMenuItemData {
  id: ParchmentMenuCategoryId
  label: string
  iconKind: ParchmentMenuIconKind
}

export const PARCHMENT_MENU_ITEMS: ParchmentMenuItemData[] = [
  { id: 'breakfast', label: 'Breakfast Menu', iconKind: 'steaming-bowl' },
  { id: 'lunch', label: 'Lunch Menu', iconKind: 'cloche' },
  { id: 'dinner', label: 'Dinner Menu', iconKind: 'cloche' },
  { id: 'sweet', label: 'Sweet Menu', iconKind: 'dessert-bowl' },
  { id: 'bakshanam', label: 'Seer Bhakshanam', iconKind: 'gift-box' },
  { id: 'custom', label: 'Custom Menu', iconKind: 'sliders' },
]

export const PARCHMENT_SCROLL_ASSETS = {
  topRoller: '/images/menu/parchment-top-roller.webp',
  paperBody: '/images/menu/parchment-paper-body.webp',
  bottomRoller: '/images/menu/parchment-bottom-roller.webp',
} as const

