import type React from 'react'
import { Check } from 'lucide-react'
import { GreenLeafIcon } from '../MenuContentSection/GreenLeafIcon'
import type { CustomiseFoodItem } from './customiseMenuData'

interface SelectableFoodItemProps {
  item: CustomiseFoodItem
  isSelected: boolean
  onToggle: (item: CustomiseFoodItem) => void
  index: number
}

/**
 * Clickable food item row with square checkbox on left, dish name in center,
 * and green vegetarian leaf icon on right.
 */
export const SelectableFoodItem: React.FC<SelectableFoodItemProps> = ({
  item,
  isSelected,
  onToggle,
  index,
}) => (
  <button
    type="button"
    role="checkbox"
    aria-checked={isSelected}
    className={`cmp-food-row${isSelected ? ' cmp-food-row--selected' : ''}`}
    style={{ '--row-delay': `${index * 36}ms` } as React.CSSProperties}
    onClick={() => onToggle(item)}
  >
    <span className="cmp-checkbox" aria-hidden="true">
      {isSelected && <Check size={12} strokeWidth={3} className="cmp-checkbox-check" />}
    </span>
    <span className="cmp-food-row-name">{item.name}</span>
    <GreenLeafIcon className="cmp-food-row-leaf" />
  </button>
)

