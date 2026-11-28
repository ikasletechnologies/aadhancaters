import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import logo from '@/assets/images/aadhan-logo.svg'
import './Footer.css'

const CURRENT_YEAR = new Date().getFullYear()

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Menu', href: '/menu' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Contact', href: '/contact' },
]

const serviceLinks = [
  { label: 'Wedding Catering', href: '/services' },
  { label: 'Reception Catering', href: '/services' },
  { label: 'Birthday Parties', href: '/services' },
  { label: 'Corporate Events', href: '/services' },
  { label: 'Special Events', href: '/services' },
]

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/aadhancaterers/',
    path: 'M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/aadhan_caterers/',
    path: 'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/',
    path: 'M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15V9l5.2 3L10 15Z',
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/919344667423',
    path: 'M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.16 0-.35.06-.53.27-.19.2-.71.7-.71 1.7 0 1.01.73 1.98.84 2.12.1.14 1.44 2.2 3.49 3.08.49.21.87.34 1.17.43.49.16.94.13 1.29.08.39-.06 1.22-.5 1.39-.98.17-.49.17-.9.12-.98-.05-.09-.19-.14-.39-.24l-1.38-.68c-.2-.1-.35-.15-.5.08-.15.22-.58.73-.71.88-.13.15-.26.17-.46.07-.2-.1-.85-.31-1.62-.99-.6-.54-1.01-1.2-1.13-1.4-.11-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.11.13-.19.2-.32.06-.13.03-.25-.02-.35-.05-.1-.5-1.2-.68-1.65-.18-.43-.36-.37-.5-.38l-.43-.01Z',
  },
]

function BotanicalLeafCorner({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 190 175" fill="none" aria-hidden="true">
      <g stroke="#C88C30" strokeLinecap="round" strokeLinejoin="round">
        {/* Leaf 1 — tall upright upper-left leaf */}
        <path
          d="M-6 172 C8 118, 22 68, 42 22 C60 66, 54 118, 24 166"
          strokeWidth="1.25"
          opacity="0.72"
        />
        <path d="M-2 168 C14 116, 28 70, 42 22" strokeWidth="1.05" opacity="0.72" />
        <path
          d="M12 130 C2 114, 2 98, 7 82 M17 110 C8 94, 9 78, 15 62 M24 88 C18 74, 19 60, 25 46 M32 66 C28 54, 30 42, 35 32 M16 132 C32 122, 42 108, 47 92 M21 112 C37 102, 46 88, 50 72 M27 90 C40 80, 47 68, 48 54 M34 66 C43 58, 47 48, 46 38"
          strokeWidth="0.85"
          opacity="0.58"
        />

        {/* Leaf 2 — wide sweeping mid-upper leaf */}
        <path
          d="M14 164 C38 110, 74 72, 122 52 C108 102, 74 142, 24 168"
          strokeWidth="1.25"
          opacity="0.76"
        />
        <path d="M16 165 C54 122, 88 86, 122 52" strokeWidth="1.05" opacity="0.76" />
        <path
          d="M36 144 C36 126, 44 108, 58 92 M54 126 C56 108, 66 90, 80 76 M74 106 C76 90, 86 74, 100 64 M94 86 C96 74, 104 64, 112 58 M42 146 C60 144, 78 134, 92 118 M60 128 C78 124, 94 114, 106 96 M78 108 C94 104, 108 92, 116 76 M96 86 C108 82, 116 72, 120 60"
          strokeWidth="0.85"
          opacity="0.6"
        />

        {/* Leaf 3 — foreground right-leaning leaf */}
        <path
          d="M22 172 C62 142, 110 126, 166 124 C132 160, 84 176, 26 174"
          strokeWidth="1.25"
          opacity="0.78"
        />
        <path d="M24 172 C74 152, 122 136, 166 124" strokeWidth="1.05" opacity="0.78" />
        <path
          d="M52 162 C64 146, 82 136, 102 131 M78 154 C90 138, 108 130, 128 126 M106 144 C118 132, 134 127, 150 125 M58 164 C78 168, 98 166, 116 158 M84 156 C104 160, 122 156, 138 144 M112 146 C128 148, 144 142, 158 132"
          strokeWidth="0.85"
          opacity="0.6"
        />

        {/* Leaf 4 — lower-left delicate accent */}
        <path
          d="M-8 142 C10 148, 22 160, 22 176 M-6 158 C8 162, 14 170, 16 178"
          strokeWidth="0.95"
          opacity="0.52"
        />
      </g>
    </svg>
  )
}

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null)
  const [prefersReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const footer = footerRef.current
    if (!footer) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      footer.classList.add('is-animated')
      return
    }

    const revealFooter = () => {
      footer.classList.add('is-animated')
    }

    const rect = footer.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      window.requestAnimationFrame(revealFooter)
    }

    let observer: IntersectionObserver | null = null
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              revealFooter()
              observer?.disconnect()
              break
            }
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
      )
      observer.observe(footer)
    } else {
      revealFooter()
    }

    return () => {
      observer?.disconnect()
    }
  }, [])

  const handleRouteClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (
      !href.startsWith('/') ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    event.preventDefault()
    window.history.pushState(null, '', href)
    window.dispatchEvent(new PopStateEvent('popstate'))

    if (href.includes('#')) {
      const targetId = href.split('#')[1]
      window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer
      ref={footerRef}
      className={`site-footer${prefersReduced ? ' is-animated' : ''}`}
      aria-label="Site footer"
    >
      {/* Full-width golden top border bar */}
      <div className="site-footer__top-bar" aria-hidden="true" />

      {/* Bottom corner golden botanical leaves */}
      <BotanicalLeafCorner className="site-footer__leaf site-footer__leaf--bl" />
      <BotanicalLeafCorner className="site-footer__leaf site-footer__leaf--br" />

      <div className="site-footer__inner">
        <div className="site-footer__grid">
          {/* Column 01 — Brand Information */}
          <div className="site-footer__col site-footer__brand" style={{ '--col-index': 0 } as CSSProperties}>
            <a
              href="/"
              className="site-footer__logo"
              aria-label="Aadhan Caterers home"
              onClick={(e) => handleRouteClick(e, '/')}
            >
              <img src={logo} alt="Aadhan Caterers" className="site-footer__logo-img" />
            </a>

            <p className="site-footer__description">
              Traditional South Indian catering for weddings, celebrations, corporate events and more.
            </p>

            <div className="site-footer__socials" aria-label="Social media">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="site-footer__social-link"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Column 02 — Quick Links */}
          <div className="site-footer__col" style={{ '--col-index': 1 } as CSSProperties}>
            <h3 className="site-footer__heading">Quick Links</h3>
            <nav aria-label="Quick links" className="site-footer__nav">
              {quickLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="site-footer__link"
                  onClick={(e) => handleRouteClick(e, item.href)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 03 — Our Services */}
          <div className="site-footer__col" style={{ '--col-index': 2 } as CSSProperties}>
            <h3 className="site-footer__heading">Our Services</h3>
            <nav aria-label="Our services" className="site-footer__nav">
              {serviceLinks.map((service) => (
                <a
                  key={service.label}
                  href={service.href}
                  className="site-footer__link"
                  onClick={(e) => handleRouteClick(e, service.href)}
                >
                  {service.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 04 — Contact Us */}
          <div
            className="site-footer__col site-footer__contact"
            style={{ '--col-index': 3 } as CSSProperties}
          >
            <h3 className="site-footer__heading">Contact Us</h3>
            <div className="site-footer__contact-list">
              <a href="tel:+919344667423" className="site-footer__contact-item">
                <Phone className="site-footer__contact-icon" aria-hidden="true" strokeWidth={1.9} />
                <span>+91 93446 67423</span>
              </a>
              <a href="mailto:info@aadhancaterers.in" className="site-footer__contact-item">
                <Mail className="site-footer__contact-icon" aria-hidden="true" strokeWidth={1.9} />
                <span>info@aadhancaterers.in</span>
              </a>
              <div className="site-footer__contact-item site-footer__contact-address">
                <MapPin className="site-footer__contact-icon" aria-hidden="true" strokeWidth={1.9} />
                <span>
                  Dr Rajendra Prasad Rd, Varuthiangara Palayam, Seth Narang Das Layout, Tatabad,
                  Coimbatore, Tamil Nadu 641012
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Golden horizontal divider & Copyright row */}
        <div className="site-footer__divider" aria-hidden="true" />
        <div className="site-footer__copyright">
          <p>
            © {CURRENT_YEAR} Aadhan Caterers. All Rights Reserved.
            <span className="site-footer__sep" aria-hidden="true">|</span>
            Crafted by{' '}
            <a
              className="site-footer__credit"
              href="https://www.ikasletechnologies.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ikasletechnologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
