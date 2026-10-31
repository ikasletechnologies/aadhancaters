import React, { useState, useEffect } from 'react'
import { CalendarDays, Menu, X } from 'lucide-react'
import logo from '@/assets/images/aadhan-logo.svg'

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Menu', href: '/menu' },
  { label: 'Contact', href: '/contact' },
]

export interface NavbarProps {
  onToggleSidebar?: () => void
}

export const Navbar: React.FC<NavbarProps> = () => {
  const getActiveFromPath = () => {
    if (typeof window === 'undefined') return 'Home'
    const path = window.location.pathname
    const hash = window.location.hash.toLowerCase()
    if (path === '/contact' || hash === '#contact' || hash === '#enquiry') return 'Contact'
    if (path === '/services' || hash === '#services') return 'Services'
    if (path === '/menu' || hash === '#menu') return 'Menu'
    if (path === '/about' || hash === '#about') return 'About'
    if (path === '/' && !hash) return 'Home'
    return ''
  }

  const [activeItem, setActiveItem] = useState<string>(getActiveFromPath)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleLocationChange = () => {
      setActiveItem(getActiveFromPath())
    }
    window.addEventListener('popstate', handleLocationChange)
    window.addEventListener('hashchange', handleLocationChange)
    return () => {
      window.removeEventListener('popstate', handleLocationChange)
      window.removeEventListener('hashchange', handleLocationChange)
    }
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, label: string) => {
    setActiveItem(label)
    setIsMenuOpen(false)

    if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault()
      window.history.pushState(null, '', href)
      window.dispatchEvent(new PopStateEvent('popstate'))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleBookingClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsMenuOpen(false)
    setActiveItem('Contact')

    if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault()
      window.history.pushState(null, '', '/contact#enquiry')
      window.dispatchEvent(new PopStateEvent('popstate'))
      const frame = window.requestAnimationFrame(() => {
        document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      return () => window.cancelAnimationFrame(frame)
    }
  }

  return (
    <header className="aadhan-header">
      <div className="aadhan-header__inner">
        <a
          href="/"
          className="aadhan-logo"
          aria-label="Aadhan Caterers home"
          onClick={(e) => handleNavClick(e, '/', 'Home')}
        >
          <img src={logo} alt="Aadhan Caterers" />
        </a>

        <nav className="aadhan-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={activeItem === item.label ? 'aadhan-nav__link is-active' : 'aadhan-nav__link'}
              onClick={(e) => handleNavClick(e, item.href, item.label)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="/contact#enquiry"
          className="aadhan-booking"
          onClick={handleBookingClick}
        >
          <CalendarDays aria-hidden="true" />
          <span>Book Catering</span>
          <span className="aadhan-booking__arrow" aria-hidden="true">→</span>
        </a>

        <button
          type="button"
          className="aadhan-menu-button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isMenuOpen && (
        <nav id="mobile-navigation" className="aadhan-mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={activeItem === item.label ? 'is-active' : ''}
              onClick={(e) => handleNavClick(e, item.href, item.label)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="/contact#enquiry"
            className="aadhan-mobile-nav__booking"
            onClick={handleBookingClick}
          >
            <CalendarDays aria-hidden="true" /> Book Catering →
          </a>
        </nav>
      )}
    </header>
  )
}
