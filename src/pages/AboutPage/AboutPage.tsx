import {
  AboutHero,
  WhoWeAre,
  MissionVision,
  OurJourney,
  WhatMakesUsSpecial,
} from '@/components/about'
import { BookingCTA } from '@/components/home'
import './AboutPage.css'

export function AboutPage() {
  return (
    <div className="about-page-shell">
      <AboutHero />
      <WhoWeAre />
      <MissionVision />
      <OurJourney />
      <WhatMakesUsSpecial />
      <BookingCTA
        imageSrc="/images/about/about-hero-leaf-feast.webp"
        imageAlt="Traditional South Indian banana leaf feast with rice, curries, payasam and banana"
      />
    </div>
  )
}
