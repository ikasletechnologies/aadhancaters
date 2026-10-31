import React from 'react'
import {
  AlertTriangle,
  CalendarDays,
  Home,
  Phone,
  ServerCrash,
  ShieldAlert,
  ClockAlert
} from 'lucide-react'
import './ErrorPage.css'

export type ErrorCode = '404' | '403' | '500' | '503'

interface ErrorDetails {
  badge: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>
}

const errorData: Record<ErrorCode, ErrorDetails> = {
  '404': {
    badge: '404 · Page Not Found',
    title: 'Flavours Missing from this Route',
    description:
      'The page you are looking for might have been moved, renamed, or is temporarily unavailable. Let us guide you back to our authentic culinary celebrations.',
    icon: AlertTriangle,
  },
  '403': {
    badge: '403 · Access Forbidden',
    title: 'Restricted Kitchen Area',
    description:
      'You do not have permission to access this resource or administrative directory. Please return to our public dining services.',
    icon: ShieldAlert,
  },
  '500': {
    badge: '500 · Server Error',
    title: 'Unexpected Steam in the Kitchen',
    description:
      'Our server encountered an internal issue and could not complete your request. Our technical staff has been notified. Please try again shortly.',
    icon: ServerCrash,
  },
  '503': {
    badge: '503 · Service Unavailable',
    title: 'Scheduled Kitchen Maintenance',
    description:
      'Our servers are temporarily undergoing scheduled maintenance or experiencing high event booking volume. We will be back online in a few moments.',
    icon: ClockAlert,
  },
}

interface ErrorPageProps {
  code?: ErrorCode
  onNavigateHome?: () => void
}

export const ErrorPage: React.FC<ErrorPageProps> = ({ code = '404', onNavigateHome }) => {
  const info = errorData[code] || errorData['404']
  const IconComponent = info.icon

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault()
      if (onNavigateHome) {
        onNavigateHome()
      } else {
        window.history.pushState(null, '', '/')
        window.dispatchEvent(new PopStateEvent('popstate'))
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && href.startsWith('/')) {
      e.preventDefault()
      window.history.pushState(null, '', href)
      window.dispatchEvent(new PopStateEvent('popstate'))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <section className="error-page" aria-labelledby="error-title">
      <div className="error-page__backdrop" aria-hidden="true" />
      <div className="error-page__mandala" aria-hidden="true">
        ✺
      </div>

      <div className="error-page__card">
        <div className="error-page__badge">
          <IconComponent className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{info.badge}</span>
        </div>

        <div className="error-page__code">{code}</div>
        <h1 id="error-title" className="error-page__title">
          {info.title}
        </h1>

        <div className="error-page__divider" aria-hidden="true">
          <span>◆</span>
        </div>

        <p className="error-page__description">{info.description}</p>

        <div className="error-page__actions">
          <button
            type="button"
            className="error-page__btn-primary"
            onClick={handleHomeClick}
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <a
            href="/contact#enquiry"
            className="error-page__btn-secondary"
            onClick={(e) => handleLinkClick(e, '/contact#enquiry')}
          >
            <CalendarDays className="w-4 h-4" aria-hidden="true" />
            <span>Book Catering</span>
          </a>

          <a href="tel:+919344667423" className="error-page__btn-secondary">
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call Us: +91 93446 67423</span>
          </a>
        </div>

        <div className="error-page__links">
          <p className="error-page__links-title">Quick Helpful Links</p>
          <nav className="error-page__quick-links" aria-label="Error page fallback links">
            <a href="/" onClick={handleHomeClick}>
              Home
            </a>
            <a href="/about" onClick={(e) => handleLinkClick(e, '/about')}>
              About Us
            </a>
            <a href="/services" onClick={(e) => handleLinkClick(e, '/services')}>
              Catering Services
            </a>
            <a href="/menu" onClick={(e) => handleLinkClick(e, '/menu')}>
              Complete Menu
            </a>
            <a href="/faq" onClick={(e) => handleLinkClick(e, '/faq')}>
              FAQ
            </a>
            <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')}>
              Contact Us
            </a>
          </nav>
        </div>
      </div>
    </section>
  )
}
export default ErrorPage
