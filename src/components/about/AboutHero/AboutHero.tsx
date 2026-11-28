import type { MouseEvent } from 'react'
import { ServicesHero } from '@/components/services/ServicesHero/ServicesHero'

function handleHomeClick(event: MouseEvent<HTMLAnchorElement>) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return

  event.preventDefault()
  window.history.pushState(null, '', '/')
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function AboutHero() {
  return (
    <ServicesHero
      eyebrow={
        <>
          <a href="/" className="services-hero__eyebrow-home-link" onClick={handleHomeClick}>
            HOME
          </a>
          {' > ABOUT US'}
        </>
      }
      headingLineOne="About Us"
      headingLineTwo=""
      description="Discover our passion for authentic South Indian flavours, traditional recipes and heartfelt hospitality."
      imageSrc="/images/about/about-chef-buffet.jpg"
      imageAlt="Chef preparing a traditional South Indian catering buffet spread for Aadhan Caterers"
      sectionId="about-hero"
      titleId="about-hero-title"
    />
  )
}
