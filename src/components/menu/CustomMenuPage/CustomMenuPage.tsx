import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react'
import { ArrowLeft } from 'lucide-react'
import {
  CUSTOMISE_CATEGORIES,
  type CustomiseCategoryId,
  type CustomiseFoodItem,
} from './customiseMenuData'
import { CustomMenuHeading } from './CustomMenuHeading'
import { MenuCategoryTabs } from './MenuCategoryTabs'
import { CategoryFoodPreview } from './CategoryFoodPreview'
import { BookingProcessSteps } from './BookingProcessSteps'
import { FoodSelectionPanel } from './FoodSelectionPanel'
import { CustomMenuSummary } from './CustomMenuSummary'
import { EventDetailsForm } from './EventDetailsForm'
import { WhatsAppEnquiryButton } from './WhatsAppEnquiryButton'
import { CateringBenefitsStrip } from './CateringBenefitsStrip'
import './CustomMenuPage.css'

interface CustomMenuPageProps {
  onBack: () => void
}

const REVEALED_CLASS = 'cmp-page--revealed'

function getTodayIso(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export const CustomMenuPage: React.FC<CustomMenuPageProps> = ({ onBack }) => {
  const [activeCategoryId, setActiveCategoryId] = useState<CustomiseCategoryId>('breakfast')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set())
  const [eventDate, setEventDate] = useState<string>('')
  const [guestCount, setGuestCount] = useState<string>('')
  const [validationError, setValidationError] = useState<string | null>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  const minDate = useMemo(() => getTodayIso(), [])

  const revealPage = useCallback(() => {
    pageRef.current?.classList.add(REVEALED_CLASS)
  }, [])

  useEffect(() => {
    const el = pageRef.current
    if (!el) return

    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      el.classList.add(REVEALED_CLASS)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealPage()
          observer.disconnect()
        }
      },
      { threshold: 0.08 },
    )

    const timer = window.setTimeout(() => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        revealPage()
      } else {
        observer.observe(el)
      }
    }, 50)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [revealPage])

  const activeCategory = useMemo(
    () => CUSTOMISE_CATEGORIES.find((c) => c.id === activeCategoryId) || CUSTOMISE_CATEGORIES[0],
    [activeCategoryId],
  )

  // Flat lookup map of all items by stable ID (prevents duplicate selections)
  const itemsById = useMemo(() => {
    const map = new Map<string, CustomiseFoodItem>()
    CUSTOMISE_CATEGORIES.forEach((cat) => {
      cat.col1.forEach((it) => map.set(it.id, it))
      cat.col2.forEach((it) => map.set(it.id, it))
    })
    return map
  }, [])

  const selectedItems = useMemo(() => {
    const list: CustomiseFoodItem[] = []
    selectedIds.forEach((id) => {
      const item = itemsById.get(id)
      if (item) list.push(item)
    })
    return list
  }, [selectedIds, itemsById])

  const toggleItem = (item: CustomiseFoodItem) => {
    setValidationError(null)
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(item.id)) next.delete(item.id)
      else next.add(item.id)
      return next
    })
  }

  const removeItem = (id: string) => {
    setValidationError(null)
    setSelectedIds((prev) => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
  }

  const clearAll = () => {
    setValidationError(null)
    setSelectedIds(new Set())
  }

  const handleSendWhatsApp = () => {
    if (selectedItems.length === 0) {
      setValidationError('Please select at least 1 dish to build your custom menu.')
      return
    }
    if (!eventDate || eventDate < minDate) {
      setValidationError('Please select a valid upcoming event date.')
      return
    }
    const guests = Number(guestCount)
    if (!guestCount.trim() || !Number.isInteger(guests) || guests <= 0) {
      setValidationError('Please enter a valid positive guest count.')
      return
    }

    setValidationError(null)

    const grouped: Record<string, string[]> = {}
    selectedItems.forEach((it) => {
      if (!grouped[it.categoryLabel]) grouped[it.categoryLabel] = []
      grouped[it.categoryLabel].push(it.name)
    })

    let msg = `🍽️ *Aadhan Caterers - Custom Menu Enquiry*\n`
    msg += `-------------------------------------------\n`
    msg += `Vanakkam! I have selected the following items for my custom menu:\n\n`

    Object.entries(grouped).forEach(([catTitle, items]) => {
      msg += `📋 *${catTitle} (${items.length}):*\n`
      items.forEach((item) => {
        msg += `  • ${item}\n`
      })
      msg += `\n`
    })

    msg += `-------------------------------------------\n`
    msg += `*Total Items Selected:* ${selectedItems.length} items\n`
    msg += `*Event Date:* ${eventDate}\n`
    msg += `*Guest Count:* ${guests}\n\n`
    msg += `Please provide a catering quotation for this menu selection.\n`
    msg += `Thank you! 🙏`

    const url = `https://wa.me/919344667423?text=${encodeURIComponent(msg)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div ref={pageRef} className="cmp-page">
      <div className="cmp-container">
        {/* Back to Menu Card Button */}
        <div className="cmp-back-row">
          <button type="button" className="cmp-back-btn" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Menu Card</span>
          </button>
        </div>

        {/* Centered Heading */}
        <CustomMenuHeading />

        {/* Six Horizontal Category Tabs */}
        <MenuCategoryTabs
          categories={CUSTOMISE_CATEGORIES}
          activeCategoryId={activeCategoryId}
          onSelectCategory={setActiveCategoryId}
        />

        {/* Three-Column Layout: Left (22%) | Center (52%) | Right (26%) */}
        <div className="cmp-main-grid">
          {/* Left Panel: Food Image + Booking Steps */}
          <div className="cmp-left-card">
            <CategoryFoodPreview
              src={activeCategory.image}
              alt={activeCategory.imageAlt}
              categoryKey={activeCategory.id}
            />
            <BookingProcessSteps
              hasSelectedDishes={selectedItems.length > 0}
              hasEventDetails={Boolean(eventDate && guestCount.trim())}
            />
          </div>

          {/* Center Panel: Selectable Food Items */}
          <FoodSelectionPanel
            category={activeCategory}
            selectedIds={selectedIds}
            onToggleItem={toggleItem}
          />

          {/* Right Panel: Your Custom Menu Summary + Event Details + WhatsApp */}
          <CustomMenuSummary
            selectedItems={selectedItems}
            onRemoveItem={removeItem}
          >
            <EventDetailsForm
              eventDate={eventDate}
              onEventDateChange={(v) => {
                setValidationError(null)
                setEventDate(v)
              }}
              guestCount={guestCount}
              onGuestCountChange={(v) => {
                setValidationError(null)
                setGuestCount(v)
              }}
              minDate={minDate}
            />
            <WhatsAppEnquiryButton
              onSend={handleSendWhatsApp}
              onClearAll={clearAll}
              hasItems={selectedItems.length > 0}
              validationError={validationError}
            />
          </CustomMenuSummary>
        </div>

        {/* Bottom Benefits Strip */}
        <CateringBenefitsStrip />
      </div>
    </div>
  )
}

