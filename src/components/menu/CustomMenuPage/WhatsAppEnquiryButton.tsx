import type React from 'react'
import { Trash2 } from 'lucide-react'

interface WhatsAppEnquiryButtonProps {
  onSend: () => void
  onClearAll: () => void
  hasItems: boolean
  validationError: string | null
}

/** Full-width green WhatsApp submission CTA + centered Clear All button. */
export const WhatsAppEnquiryButton: React.FC<WhatsAppEnquiryButtonProps> = ({
  onSend,
  onClearAll,
  hasItems,
  validationError,
}) => (
  <div className="cmp-actions-wrap">
    {validationError && (
      <p className="cmp-validation-error" role="alert">
        {validationError}
      </p>
    )}

    <button
      type="button"
      className="cmp-whatsapp-btn"
      onClick={onSend}
    >
      <svg className="cmp-whatsapp-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.16 0-.35.06-.53.27-.19.2-.71.7-.71 1.7 0 1.01.73 1.98.84 2.12.1.14 1.44 2.2 3.49 3.08.49.21.87.34 1.17.43.49.16.94.13 1.29.08.39-.06 1.22-.5 1.39-.98.17-.49.17-.9.12-.98-.05-.09-.19-.14-.39-.24l-1.38-.68c-.2-.1-.35-.15-.5.08-.15.22-.58.73-.71.88-.13.15-.26.17-.46.07-.2-.1-.85-.31-1.62-.99-.6-.54-1.01-1.2-1.13-1.4-.11-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.11.13-.19.2-.32.06-.13.03-.25-.02-.35-.05-.1-.5-1.2-.68-1.65-.18-.43-.36-.37-.5-.38l-.43-.01Z" />
      </svg>
      <span>Send via WhatsApp</span>
    </button>

    <button
      type="button"
      className="cmp-clear-btn"
      onClick={onClearAll}
      disabled={!hasItems}
    >
      <Trash2 size={14} aria-hidden="true" />
      <span>Clear All</span>
    </button>
  </div>
)

