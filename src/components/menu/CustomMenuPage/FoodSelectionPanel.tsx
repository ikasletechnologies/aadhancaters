import type React from 'react'
import { SelectableFoodItem } from './SelectableFoodItem'
import type { CustomiseCategoryConfig, CustomiseFoodItem } from './customiseMenuData'

interface FoodSelectionPanelProps {
  category: CustomiseCategoryConfig
  selectedIds: Set<string>
  onToggleItem: (item: CustomiseFoodItem) => void
}

/**
 * Center cream-white card: category heading with golden-orange leaf icon and
 * horizontal golden line, plus two balanced columns of selectable food items.
 */
export const FoodSelectionPanel: React.FC<FoodSelectionPanelProps> = ({
  category,
  selectedIds,
  onToggleItem,
}) => (
  <div className="cmp-center-card">
    <div className="cmp-center-heading-row">
      {/* Golden-orange leaf icon */}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="cmp-center-leaf" aria-hidden="true">
        <path
          d="M19.5 4.5C13.5 4.5 7.2 7.4 5.2 13.5C4.5 15.6 4.7 17.6 5.5 19.2C7.1 20 9.1 20.1 11.2 19.4C17.3 17.4 19.8 11.1 19.5 4.5Z"
          fill="#F59E0B"
        />
        <path d="M5 19.5 C8.5 16, 12.5 12, 17 7.5" stroke="#FFF9F2" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <h2 className="cmp-center-heading">{category.label}</h2>
      <span className="cmp-center-heading-line" aria-hidden="true" />
      <span className="cmp-center-heading-dot" aria-hidden="true" />
    </div>

    <div key={category.id} className="cmp-food-columns cmp-food-columns--animate">
      <div className="cmp-food-col">
        {category.col1.map((item, idx) => (
          <SelectableFoodItem
            key={item.id}
            item={item}
            isSelected={selectedIds.has(item.id)}
            onToggle={onToggleItem}
            index={idx}
          />
        ))}
      </div>

      <div className="cmp-food-col-divider" aria-hidden="true" />

      <div className="cmp-food-col">
        {category.col2.map((item, idx) => (
          <SelectableFoodItem
            key={item.id}
            item={item}
            isSelected={selectedIds.has(item.id)}
            onToggle={onToggleItem}
            index={idx + category.col1.length}
          />
        ))}
      </div>
    </div>
  </div>
)

