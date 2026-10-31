import React, { useState, useMemo } from 'react'
import {
  ArrowLeft,
  Check,
  Trash2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Utensils,
  Coffee,
  Sun,
  Moon,
  Layers,
  Calendar,
  Users,
} from 'lucide-react'
import {
  CUSTOM_MENU_CATEGORIES,
  type CustomMenuItem,
  type CustomMenuCategory,
} from './customMenuData'
import './CustomMenuBuilder.css'

interface CustomMenuBuilderProps {
  onBack: () => void
}

export const CustomMenuBuilder: React.FC<CustomMenuBuilderProps> = ({ onBack }) => {
  // Session filter: 'all' | 'morning' | 'evening'
  const [sessionFilter, setSessionFilter] = useState<'all' | 'morning' | 'evening'>('all')

  // Selected item IDs
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set([
    'sw-1', 'sw-2', 'sw-3', 'sw-7', 'sw-8', 'sw-9', 'sw-10', 'sw-11', // Sweets
    'st-6', 'st-5', // Snacks
  ]))

  // Collapsed categories state (default all expanded)
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({})

  // Event Details for WhatsApp quotation
  const [eventType, setEventType] = useState<string>('Wedding Catering')
  const [guestCount, setGuestCount] = useState<string>('250')
  const [eventDate, setEventDate] = useState<string>('')

  // Mobile drawer open state
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false)

  // Toggle item selection
  const toggleItem = (item: CustomMenuItem) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(item.id)) {
        next.delete(item.id)
      } else {
        next.add(item.id)
      }
      return next
    })
  }

  // Remove single item
  const removeItem = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
  }

  // Clear all selections
  const clearAll = () => {
    if (selectedIds.size === 0) return
    if (window.confirm('Are you sure you want to clear all selected items?')) {
      setSelectedIds(new Set())
    }
  }

  // Toggle accordion collapse
  const toggleCollapse = (catId: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId],
    }))
  }

  // Filter categories and items based on session
  const filteredCategories = useMemo(() => {
    return CUSTOM_MENU_CATEGORIES.map((cat) => {
      const filteredItems = cat.items.filter((item) => {
        if (sessionFilter === 'all') return true
        return item.session === 'both' || item.session === sessionFilter
      })
      return {
        ...cat,
        items: filteredItems,
      }
    }).filter((cat) => cat.items.length > 0)
  }, [sessionFilter])

  // Selected items grouped by category
  const selectedByCategory = useMemo(() => {
    const grouped: { category: CustomMenuCategory; items: CustomMenuItem[] }[] = []
    CUSTOM_MENU_CATEGORIES.forEach((cat) => {
      const selectedInCat = cat.items.filter((item) => selectedIds.has(item.id))
      if (selectedInCat.length > 0) {
        grouped.push({
          category: cat,
          items: selectedInCat,
        })
      }
    })
    return grouped
  }, [selectedIds])

  const totalSelectedCount = selectedIds.size

  // Format WhatsApp Message & Open
  const handleSendViaWhatsApp = () => {
    if (totalSelectedCount === 0) {
      alert('Please select at least 1 item to send your custom menu via WhatsApp.')
      return
    }

    let message = `🍽️ *Aadhan Caterers - Custom Menu Request*\n`
    message += `-------------------------------------------\n`
    message += `Namaskaram! I have built a custom menu for my event:\n\n`

    if (eventType) {
      message += `🎉 *Event Type:* ${eventType}\n`
    }
    if (guestCount) {
      message += `👥 *Estimated Guests:* ${guestCount} Pax\n`
    }
    if (eventDate) {
      message += `📅 *Tentative Date:* ${eventDate}\n`
    }
    message += `\n*Selected Menu Items (${totalSelectedCount} items):*\n`

    selectedByCategory.forEach(({ category, items }) => {
      message += `\n*${category.title.toUpperCase()} (${items.length}):*\n`
      items.forEach((item) => {
        message += `  • ${item.name} (${item.tamilName})\n`
      })
    })

    message += `\n-------------------------------------------\n`
    message += `Please provide a customized price quote and check date availability for this menu.\n`
    message += `Looking forward to hearing from you! 🙏`

    const whatsappUrl = `https://wa.me/919344667423?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  // Render category icon
  const renderCategoryIcon = (icon: string) => {
    switch (icon) {
      case 'cake':
        return <Sparkles size={18} className="cat-icon-svg" />
      case 'coffee':
        return <Coffee size={18} className="cat-icon-svg" />
      case 'utensils':
        return <Utensils size={18} className="cat-icon-svg" />
      case 'moon':
        return <Moon size={18} className="cat-icon-svg" />
      default:
        return <Utensils size={18} className="cat-icon-svg" />
    }
  }

  return (
    <div className="menu-builder-dark-theme">
      <div className="menu-builder-container">
        {/* Top Navigation Row */}
        <div className="builder-top-bar">
          <button type="button" className="builder-back-btn" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Back to Menu Card</span>
          </button>

          <div className="builder-badge-pill">
            <Sparkles size={14} className="badge-sparkle" />
            <span>Custom Menu Builder</span>
          </div>

          <div className="builder-items-count-badge">
            <span className="count-number">{totalSelectedCount}</span> items selected
          </div>
        </div>

        {/* Hero Header */}
        <header className="builder-header">
          <h1 className="builder-main-title">Build Your Menu</h1>
          <p className="builder-subtitle">
            Select authentic traditional dishes to create your custom wedding and event menu
          </p>

          {/* Session / Meal Filters */}
          <div className="builder-session-tabs" role="tablist" aria-label="Meal Session">
            <button
              type="button"
              className={`session-tab-btn ${sessionFilter === 'morning' ? 'active' : ''}`}
              onClick={() => setSessionFilter('morning')}
            >
              <Sun size={15} />
              <span>Morning / Lunch</span>
            </button>
            <button
              type="button"
              className={`session-tab-btn ${sessionFilter === 'evening' ? 'active' : ''}`}
              onClick={() => setSessionFilter('evening')}
            >
              <Moon size={15} />
              <span>Evening / Dinner</span>
            </button>
            <button
              type="button"
              className={`session-tab-btn ${sessionFilter === 'all' ? 'active' : ''}`}
              onClick={() => setSessionFilter('all')}
            >
              <Layers size={15} />
              <span>All Categories</span>
            </button>
          </div>
        </header>

        {/* 2-Column Layout: Left (Categories & Cards) | Right (Your Selection) */}
        <div className="builder-layout-grid">
          {/* Left Column: Category Accordions & Item Cards */}
          <main className="builder-categories-col">
            {filteredCategories.map((cat) => {
              const isCollapsed = collapsedCategories[cat.id]
              const selectedCount = cat.items.filter((item) => selectedIds.has(item.id)).length

              return (
                <section key={cat.id} className="builder-cat-card" aria-labelledby={`cat-title-${cat.id}`}>
                  {/* Category Header */}
                  <header
                    className="builder-cat-header"
                    onClick={() => toggleCollapse(cat.id)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={!isCollapsed}
                  >
                    <div className="cat-header-left">
                      <div className="cat-icon-box">{renderCategoryIcon(cat.icon)}</div>
                      <div className="cat-title-group">
                        <h2 id={`cat-title-${cat.id}`} className="cat-name-en">
                          {cat.title}
                        </h2>
                        <span className="cat-name-ta">{cat.tamilTitle}</span>
                      </div>
                    </div>

                    <div className="cat-header-right">
                      {selectedCount > 0 && (
                        <span className="cat-selected-pill">{selectedCount} selected</span>
                      )}
                      <button
                        type="button"
                        className="cat-toggle-chevron"
                        aria-label={isCollapsed ? 'Expand category' : 'Collapse category'}
                      >
                        {isCollapsed ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
                      </button>
                    </div>
                  </header>

                  {/* Category Items Grid */}
                  {!isCollapsed && (
                    <div className="builder-items-grid">
                      {cat.items.map((item) => {
                        const isSelected = selectedIds.has(item.id)
                        return (
                          <div
                            key={item.id}
                            className={`builder-item-card ${isSelected ? 'is-selected' : ''}`}
                            onClick={() => toggleItem(item)}
                            role="checkbox"
                            aria-checked={isSelected}
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === ' ' || e.key === 'Enter') {
                                e.preventDefault()
                                toggleItem(item)
                              }
                            }}
                          >
                            <div className="item-checkbox-box">
                              {isSelected ? (
                                <div className="checkbox-checked">
                                  <Check size={13} strokeWidth={3} />
                                </div>
                              ) : (
                                <div className="checkbox-unchecked" />
                              )}
                            </div>

                            <div className="item-info">
                              <h3 className="item-name-en">{item.name}</h3>
                              <p className="item-name-ta">{item.tamilName}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </section>
              )
            })}
          </main>

          {/* Right Column: Sticky "Your Selection" Panel */}
          <aside className="builder-sidebar-col" aria-label="Selected Menu Summary">
            <div className="selection-sidebar-panel">
              <header className="selection-sidebar-header">
                <h2 className="selection-sidebar-title">Your Selection</h2>
                <span className="selection-total-counter">{totalSelectedCount} items</span>
              </header>

              {/* Event Details Quick Inputs */}
              <div className="event-meta-box">
                <div className="event-input-row">
                  <div className="event-input-group">
                    <label htmlFor="mb-event-type">
                      <Sparkles size={12} /> Event Type
                    </label>
                    <select
                      id="mb-event-type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="event-select"
                    >
                      <option value="Wedding Catering">Wedding Catering</option>
                      <option value="Reception Feast">Reception Feast</option>
                      <option value="Seemantham / Babyshower">Seemantham Feast</option>
                      <option value="House Warming (Gruhapravesam)">House Warming</option>
                      <option value="Birthday / Anniversary">Birthday / Anniversary</option>
                      <option value="Corporate / Special Event">Corporate Event</option>
                    </select>
                  </div>

                  <div className="event-input-group">
                    <label htmlFor="mb-guests">
                      <Users size={12} /> Guests
                    </label>
                    <input
                      id="mb-guests"
                      type="number"
                      placeholder="e.g. 250"
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="event-input"
                    />
                  </div>
                </div>

                <div className="event-input-group full-width">
                  <label htmlFor="mb-date">
                    <Calendar size={12} /> Tentative Event Date (Optional)
                  </label>
                  <input
                    id="mb-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="event-input"
                  />
                </div>
              </div>

              {/* Selected Items Grouped List */}
              <div className="selection-items-scroll">
                {selectedByCategory.length === 0 ? (
                  <div className="selection-empty-state">
                    <Utensils size={32} className="empty-utensils-icon" />
                    <p className="empty-text">No items selected yet</p>
                    <span className="empty-subtext">
                      Click any item on the left to add it to your custom wedding feast!
                    </span>
                  </div>
                ) : (
                  selectedByCategory.map(({ category, items }) => (
                    <div key={category.id} className="selection-cat-group">
                      <h4 className="selection-cat-label">{category.title}</h4>
                      <ul className="selection-items-list">
                        {items.map((item) => (
                          <li key={item.id} className="selection-item-row">
                            <span className="selection-item-name">{item.name}</span>
                            <button
                              type="button"
                              className="selection-item-remove-btn"
                              onClick={(e) => {
                                e.stopPropagation()
                                removeItem(item.id)
                              }}
                              aria-label={`Remove ${item.name}`}
                            >
                              Remove
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))
                )}
              </div>

              {/* Sidebar Footer with WhatsApp CTA */}
              <footer className="selection-sidebar-footer">
                <div className="selection-total-row">
                  <span className="total-label">Total Items</span>
                  <span className="total-val">{totalSelectedCount}</span>
                </div>

                {/* Primary WhatsApp Action Button */}
                <button
                  type="button"
                  className="whatsapp-send-btn"
                  onClick={handleSendViaWhatsApp}
                  disabled={totalSelectedCount === 0}
                >
                  <svg
                    className="whatsapp-btn-svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.16 0-.35.06-.53.27-.19.2-.71.7-.71 1.7 0 1.01.73 1.98.84 2.12.1.14 1.44 2.2 3.49 3.08.49.21.87.34 1.17.43.49.16.94.13 1.29.08.39-.06 1.22-.5 1.39-.98.17-.49.17-.9.12-.98-.05-.09-.19-.14-.39-.24l-1.38-.68c-.2-.1-.35-.15-.5.08-.15.22-.58.73-.71.88-.13.15-.26.17-.46.07-.2-.1-.85-.31-1.62-.99-.6-.54-1.01-1.2-1.13-1.4-.11-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.11.13-.19.2-.32.06-.13.03-.25-.02-.35-.05-.1-.5-1.2-.68-1.65-.18-.43-.36-.37-.5-.38l-.43-.01Z" />
                  </svg>
                  <span>Send via WhatsApp</span>
                </button>

                {totalSelectedCount > 0 && (
                  <button type="button" className="clear-all-link-btn" onClick={clearAll}>
                    <Trash2 size={13} />
                    <span>Clear All</span>
                  </button>
                )}
              </footer>
            </div>
          </aside>
        </div>

        {/* Mobile Sticky Bottom Floating Bar */}
        <div className="mobile-bottom-bar">
          <div className="mobile-bottom-info">
            <span className="mobile-bottom-count">{totalSelectedCount} items</span>
            <span className="mobile-bottom-sub">selected</span>
          </div>
          <div className="mobile-bottom-actions">
            <button
              type="button"
              className="mobile-view-btn"
              onClick={() => setMobileDrawerOpen(true)}
            >
              View Selection
            </button>
            <button
              type="button"
              className="mobile-whatsapp-btn"
              onClick={handleSendViaWhatsApp}
              disabled={totalSelectedCount === 0}
            >
              <svg className="whatsapp-btn-svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.16 0-.35.06-.53.27-.19.2-.71.7-.71 1.7 0 1.01.73 1.98.84 2.12.1.14 1.44 2.2 3.49 3.08.49.21.87.34 1.17.43.49.16.94.13 1.29.08.39-.06 1.22-.5 1.39-.98.17-.49.17-.9.12-.98-.05-.09-.19-.14-.39-.24l-1.38-.68c-.2-.1-.35-.15-.5.08-.15.22-.58.73-.71.88-.13.15-.26.17-.46.07-.2-.1-.85-.31-1.62-.99-.6-.54-1.01-1.2-1.13-1.4-.11-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.11.13-.19.2-.32.06-.13.03-.25-.02-.35-.05-.1-.5-1.2-.68-1.65-.18-.43-.36-.37-.5-.38l-.43-.01Z" />
              </svg>
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Mobile Selection Drawer Overlay */}
        {mobileDrawerOpen && (
          <div className="mobile-drawer-backdrop" onClick={() => setMobileDrawerOpen(false)}>
            <div className="mobile-drawer-card" onClick={(e) => e.stopPropagation()}>
              <div className="mobile-drawer-header">
                <h3>Your Selection ({totalSelectedCount})</h3>
                <button
                  type="button"
                  className="mobile-drawer-close"
                  onClick={() => setMobileDrawerOpen(false)}
                >
                  ✕
                </button>
              </div>

              <div className="mobile-drawer-body">
                {selectedByCategory.map(({ category, items }) => (
                  <div key={category.id} className="selection-cat-group">
                    <h4 className="selection-cat-label">{category.title}</h4>
                    <ul className="selection-items-list">
                      {items.map((item) => (
                        <li key={item.id} className="selection-item-row">
                          <span className="selection-item-name">{item.name}</span>
                          <button
                            type="button"
                            className="selection-item-remove-btn"
                            onClick={() => removeItem(item.id)}
                          >
                            Remove
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mobile-drawer-footer">
                <button
                  type="button"
                  className="whatsapp-send-btn"
                  onClick={() => {
                    setMobileDrawerOpen(false)
                    handleSendViaWhatsApp()
                  }}
                  disabled={totalSelectedCount === 0}
                >
                  <span>Send via WhatsApp ({totalSelectedCount})</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
