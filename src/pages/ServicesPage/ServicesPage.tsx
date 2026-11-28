import {
  HowWeServe,
  ServicesHero,
  WhatWeOffer,
  WhyChooseUs,
} from '@/components/services'
import { BookingCTA } from '@/components/home'

export function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <WhatWeOffer />
      <WhyChooseUs />
      <HowWeServe />
      <BookingCTA />
    </>
  )
}
