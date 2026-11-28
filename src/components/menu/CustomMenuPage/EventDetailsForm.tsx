import type React from 'react'
import { Calendar, User } from 'lucide-react'

interface EventDetailsFormProps {
  eventDate: string
  onEventDateChange: (val: string) => void
  guestCount: string
  onGuestCountChange: (val: string) => void
  minDate: string
}

/** Event Date (native date picker, min=today) & Guest Count (positive whole numbers). */
export const EventDetailsForm: React.FC<EventDetailsFormProps> = ({
  eventDate,
  onEventDateChange,
  guestCount,
  onGuestCountChange,
  minDate,
}) => (
  <div className="cmp-event-form">
    <div className="cmp-event-row">
      <label htmlFor="cmp-event-date" className="cmp-event-label">
        Event Date
      </label>
      <div className="cmp-event-input-wrap">
        <Calendar size={15} className="cmp-event-input-icon" aria-hidden="true" />
        <input
          id="cmp-event-date"
          type="date"
          min={minDate}
          value={eventDate}
          onChange={(e) => onEventDateChange(e.target.value)}
          className="cmp-event-input"
        />
      </div>
    </div>

    <div className="cmp-event-row">
      <label htmlFor="cmp-guest-count" className="cmp-event-label">
        Guest Count
      </label>
      <div className="cmp-event-input-wrap">
        <User size={15} className="cmp-event-input-icon" aria-hidden="true" />
        <input
          id="cmp-guest-count"
          type="number"
          inputMode="numeric"
          min={1}
          step={1}
          placeholder="e.g. 250"
          value={guestCount}
          onChange={(e) => {
            const digitsOnly = e.target.value.replace(/[^\d]/g, '')
            onGuestCountChange(digitsOnly)
          }}
          className="cmp-event-input"
        />
      </div>
    </div>
  </div>
)

