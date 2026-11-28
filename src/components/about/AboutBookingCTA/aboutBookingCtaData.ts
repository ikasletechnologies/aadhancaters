export interface AboutBookingCtaImage {
  src: string
  alt: string
  width: number
  height: number
}

export const aboutBookingCtaSweetsImage: AboutBookingCtaImage = {
  src: '/images/about/about-cta-sweets.webp',
  alt: 'Traditional South Indian orange and cream layered sweets served on a fresh green banana leaf',
  width: 680,
  height: 436,
}

export const aboutBookingCtaCopy = {
  lineOneWhite: 'Create a',
  lineOneGold: 'Memorable',
  lineTwoGold: 'Feast Together',
  buttonLabel: 'Book Your Event',
  defaultHref: '/contact#enquiry',
} as const

