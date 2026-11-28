import { ServicesHero } from '@/components/services/ServicesHero/ServicesHero'

export function AboutHero() {
  return (
    <ServicesHero
      eyebrow="HOME > ABOUT US"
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
