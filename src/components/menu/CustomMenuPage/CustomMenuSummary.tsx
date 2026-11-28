import type React from 'react'
import { X } from 'lucide-react'
import type { CustomiseFoodItem } from './customiseMenuData'

interface CustomMenuSummaryProps {
  selectedItems: CustomiseFoodItem[]
  onRemoveItem: (id: string) => void
  children?: React.ReactNode
}

/**
 * Right panel summary card ("Your Custom Menu") with deep maroon header,
 * scrollable selected dish pills, and slot for EventDetailsForm + WhatsApp CTA.
 */
export const CustomMenuSummary: React.FC<CustomMenuSummaryProps> = ({
  selectedItems,
  onRemoveItem,
  children,
}) => (
  <aside className="cmp-summary-card" aria-label="Your Custom Menu summary">
    <div className="cmp-summary-header">
      <svg width="24" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="6.5" r="1.5" stroke="#FFFFFF" strokeWidth="1.7" />
        <path d="M4 16 C4 11.2, 7.6 8, 12 8 C16.4 8, 20 11.2, 20 16 Z" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="2.5" y1="18.5" x2="21.5" y2="18.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <h2 className="cmp-summary-title">Your Custom Menu</h2>
    </div>

    <div className="cmp-summary-body">
      {selectedItems.length === 0 ? (
        <p className="cmp-summary-empty">
          Select dishes to build your custom menu.
        </p>
      ) : (
        <div className="cmp-summary-list" role="list" aria-label="Selected dishes">
          {selectedItems.map((item) => (
            <div key={item.id} className="cmp-summary-pill" role="listitem">
              <span className="cmp-summary-pill-name">{item.name}</span>
              <button
                type="button"
                className="cmp-summary-pill-remove"
                onClick={() => onRemoveItem(item.id)}
                aria-label={`Remove ${item.name}`}
              >
                <X size={13} strokeWidth={2.4} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="cmp-summary-divider" aria-hidden="true" />

      {children}
    </div>
  </aside>
)

