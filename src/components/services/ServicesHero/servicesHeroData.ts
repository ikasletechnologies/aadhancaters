export interface ServicesHeroMediaAsset {
  src: string
  alt: string
  width: number
  height: number
}

export const servicesHeroContent = {
  eyebrow: 'OUR SERVICES',
  headingLineOne: 'Our Catering',
  headingLineTwo: 'Services',
  description:
    'Delicious, authentic and customized catering solutions for every special occasion.',
} as const

export const servicesHeroBuffetImage: ServicesHeroMediaAsset = {
  src: '/images/services/services-hero-buffet.webp',
  alt: 'Traditional South Indian wedding catering buffet featuring freshly prepared vegetable biryani and curries in gleaming golden brass serving vessels with rising steam',
  width: 1600,
  height: 900,
}

export const servicesHeroLeafImage: ServicesHeroMediaAsset = {
  src: '/images/about/about-hero-leaf-cluster.webp',
  alt: '',
  width: 390,
  height: 270,
}

