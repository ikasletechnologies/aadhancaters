import React, { useState, type FormEvent } from 'react'
import { Calendar, Mail, MessageSquare, Phone, Send, User, Utensils } from 'lucide-react'

const EVENT_TYPES = [
  'Wedding Catering',
  'Reception Catering',
  'Engagement',
  'Birthday Party',
  'Housewarming',
  'Corporate Events',
  'Other Events',
] as const

type FieldKey = 'name' | 'phone' | 'email' | 'eventType' | 'message'
type FieldErrors = Partial<Record<FieldKey, string>>

function getTodayIso(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * Right column (45%): Cream-bordered enquiry form card with overlapping
 * top-center maroon mail badge, 4-row grid inputs, validation, and WhatsApp submission.
 */
export const EnquiryForm: React.FC = () => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [eventType, setEventType] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusNotice, setStatusNotice] = useState<string | null>(null)

  const today = getTodayIso()

  const clearFieldError = (field: FieldKey) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (statusNotice) setStatusNotice(null)
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const nextErrors: FieldErrors = {}
    const cleanName = name.trim()
    const cleanPhone = phone.trim()
    const cleanEmail = email.trim()
    const cleanMessage = message.trim()

    if (!cleanName) {
      nextErrors.name = 'Please enter your name.'
    } else if (!/^[A-Za-z][A-Za-z .'-]{1,49}$/.test(cleanName)) {
      nextErrors.name = 'Use 2–50 letters and spaces only.'
    }

    if (!cleanPhone) {
      nextErrors.phone = 'Please enter your phone number.'
    } else if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.'
    }

    if (!cleanEmail) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(cleanEmail)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!eventType) {
      nextErrors.eventType = 'Please select an event type.'
    }

    if (!cleanMessage) {
      nextErrors.message = 'Please enter your message or requirements.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)

    const whatsappMessage = [
      'Hello Aadhan Caterers, I would like to enquire about catering.',
      '',
      `Name: ${cleanName}`,
      `Mobile: +91 ${cleanPhone}`,
      `Email: ${cleanEmail}`,
      `Event Type: ${eventType}`,
      `Event Date: ${eventDate || 'Not specified'}`,
      `Requirements: ${cleanMessage}`,
    ].join('\n')

    window.open(
      `https://wa.me/919344667423?text=${encodeURIComponent(whatsappMessage)}`,
      '_blank',
      'noopener,noreferrer',
    )

    setIsSubmitting(false)
    setStatusNotice(
      'Opening WhatsApp with your enquiry details. (Direct email/API submission is not configured.)',
    )
  }

  return (
    <div className="cs-form-card">
      <div className="cs-form-badge" aria-hidden="true">
        <Mail size={24} strokeWidth={2} />
      </div>

      <h2 className="cs-form-title">Send Us a Message</h2>
      <p className="cs-form-subtitle">
        Tell us your requirements and we&apos;ll get back to you soon.
      </p>

      <form className="cs-form" noValidate onSubmit={handleSubmit}>
        {/* Row 1: Two equal columns */}
        <div className="cs-form-row cs-form-row--two">
          <div className={`cs-field${errors.name ? ' cs-field--error' : ''}`}>
            <div className="cs-input-wrap">
              <User size={16} className="cs-input-icon" aria-hidden="true" />
              <input
                type="text"
                name="name"
                aria-label="Your Name"
                placeholder="Your Name *"
                maxLength={50}
                value={name}
                aria-invalid={Boolean(errors.name)}
                onChange={(e) => {
                  setName(e.target.value)
                  clearFieldError('name')
                }}
              />
            </div>
            {errors.name && <span className="cs-field-error">{errors.name}</span>}
          </div>

          <div className={`cs-field${errors.phone ? ' cs-field--error' : ''}`}>
            <div className="cs-input-wrap">
              <Phone size={16} className="cs-input-icon" aria-hidden="true" />
              <input
                type="tel"
                name="phone"
                inputMode="numeric"
                aria-label="Phone Number"
                placeholder="Phone Number *"
                maxLength={10}
                value={phone}
                aria-invalid={Boolean(errors.phone)}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                  clearFieldError('phone')
                }}
              />
            </div>
            {errors.phone && <span className="cs-field-error">{errors.phone}</span>}
          </div>
        </div>

        {/* Row 2: Full width Email */}
        <div className="cs-form-row">
          <div className={`cs-field${errors.email ? ' cs-field--error' : ''}`}>
            <div className="cs-input-wrap">
              <Mail size={16} className="cs-input-icon" aria-hidden="true" />
              <input
                type="email"
                name="email"
                aria-label="Email Address"
                placeholder="Email Address *"
                value={email}
                aria-invalid={Boolean(errors.email)}
                onChange={(e) => {
                  setEmail(e.target.value)
                  clearFieldError('email')
                }}
              />
            </div>
            {errors.email && <span className="cs-field-error">{errors.email}</span>}
          </div>
        </div>

        {/* Row 3: Two equal columns */}
        <div className="cs-form-row cs-form-row--two">
          <div className="cs-field">
            <div className="cs-input-wrap">
              <Calendar size={16} className="cs-input-icon" aria-hidden="true" />
              <input
                type="date"
                name="eventDate"
                aria-label="Event Date"
                min={today}
                value={eventDate}
                onChange={(e) => {
                  setEventDate(e.target.value)
                  if (statusNotice) setStatusNotice(null)
                }}
              />
            </div>
          </div>

          <div className={`cs-field${errors.eventType ? ' cs-field--error' : ''}`}>
            <div className="cs-input-wrap">
              <Utensils size={16} className="cs-input-icon" aria-hidden="true" />
              <select
                name="eventType"
                aria-label="Event Type"
                value={eventType}
                aria-invalid={Boolean(errors.eventType)}
                onChange={(e) => {
                  setEventType(e.target.value)
                  clearFieldError('eventType')
                }}
              >
                <option value="" disabled>
                  Event Type *
                </option>
                {EVENT_TYPES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            {errors.eventType && <span className="cs-field-error">{errors.eventType}</span>}
          </div>
        </div>

        {/* Row 4: Full width Message */}
        <div className="cs-form-row">
          <div className={`cs-field${errors.message ? ' cs-field--error' : ''}`}>
            <div className="cs-input-wrap cs-input-wrap--textarea">
              <MessageSquare size={16} className="cs-input-icon cs-input-icon--top" aria-hidden="true" />
              <textarea
                name="message"
                aria-label="Your Message / Requirements"
                placeholder="Your Message / Requirements *"
                value={message}
                aria-invalid={Boolean(errors.message)}
                onChange={(e) => {
                  setMessage(e.target.value)
                  clearFieldError('message')
                }}
              />
            </div>
            {errors.message && <span className="cs-field-error">{errors.message}</span>}
          </div>
        </div>

        {statusNotice && (
          <p className="cs-status-notice" role="status">
            {statusNotice}
          </p>
        )}

        {/* Row 5: Centered Submit Button */}
        <div className="cs-form-submit-row">
          <button type="submit" className="cs-submit-btn" disabled={isSubmitting}>
            <Send size={16} aria-hidden="true" />
            <span>{isSubmitting ? 'Opening...' : 'Send Enquiry'}</span>
          </button>
        </div>
      </form>
    </div>
  )
}

