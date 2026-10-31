import { useState, useEffect } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CateringServices, HeroSection, HomeCTA, SignatureMenu, WhyChooseUs } from '@/components/home'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { MenuPage } from '@/pages/MenuPage'
import { Seo } from '@/components/common/Seo/Seo'
import { InformationPage } from '@/pages/InformationPages/InformationPages'
import { ErrorPage, type ErrorCode } from '@/pages/ErrorPage'

export type Page =
  | 'home'
  | 'about'
  | 'services'
  | 'menu'
  | 'contact'
  | 'faq'
  | 'terms'
  | 'privacy'
  | ErrorCode

function parseRoute(pathname: string, hash: string): Page {
  const p = pathname.toLowerCase().replace(/\/+$/, '') || '/'
  const h = hash.toLowerCase()

  if (p === '/contact' || h === '#contact' || h === '#enquiry') return 'contact'
  if (p === '/services' || h === '#services') return 'services'
  if (
    p === '/menu' ||
    h === '#menu' ||
    ['/breakfast', '/lunch', '/dinner', '/sweet', '/bakshanam', '/custom'].includes(p) ||
    ['#breakfast', '#lunch', '#dinner', '#sweet', '#bakshanam', '#custom'].includes(h)
  )
    return 'menu'
  if (p === '/about' || h === '#about') return 'about'
  if (p === '/faq') return 'faq'
  if (p === '/terms') return 'terms'
  if (p === '/privacy-policy' || p === '/privacy') return 'privacy'
  if (p === '/' || p === '') return 'home'

  if (p === '/404') return '404'
  if (p === '/403') return '403'
  if (p === '/500') return '500'
  if (p === '/503') return '503'

  // Non-existent route renders 404
  return '404'
}

export function App() {
  const [page, setPage] = useState<Page>(() => {
    if (typeof window !== 'undefined') {
      return parseRoute(window.location.pathname, window.location.hash)
    }
    return 'home'
  })

  useEffect(() => {
    const handleLocationChange = () => {
      setPage(parseRoute(window.location.pathname, window.location.hash))
    }

    window.addEventListener('hashchange', handleLocationChange)
    window.addEventListener('popstate', handleLocationChange)

    return () => {
      window.removeEventListener('hashchange', handleLocationChange)
      window.removeEventListener('popstate', handleLocationChange)
    }
  }, [])

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    const targetId = window.location.hash.slice(1)
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [page])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('main > section, main section section, footer')
    )

    elements.forEach((element, index) => {
      element.classList.add('aadhan-reveal')
      element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`)
    })

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -45px' }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [page])

  const handleNavigateHome = () => {
    window.history.pushState(null, '', '/')
    setPage('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#fffaf2]">
      <Seo page={page} />
      <Navbar />
      <main aria-label="Aadhan website content">
        {page === 'about' ? (
          <AboutPage />
        ) : page === 'contact' ? (
          <ContactPage />
        ) : page === 'services' ? (
          <ServicesPage />
        ) : page === 'menu' ? (
          <MenuPage />
        ) : page === 'faq' || page === 'terms' || page === 'privacy' ? (
          <InformationPage kind={page} />
        ) : page === '404' || page === '403' || page === '500' || page === '503' ? (
          <ErrorPage code={page} onNavigateHome={handleNavigateHome} />
        ) : (
          <>
            <HeroSection />
            <CateringServices />
            <SignatureMenu />
            <WhyChooseUs />
            <HomeCTA />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default App
