export type OfferIconType = 'rings' | 'cake' | 'calendar' | 'briefcase' | 'cloche' | 'leaves'

export interface WhatWeOfferItem {
  id: string
  title: string
  description: string
  image: string
  alt: string
  href: string
  icon: OfferIconType
}

export const whatWeOfferHeading = {
  title: 'What We Offer',
  subtitle: 'A complete range of South Indian catering services for all occasions.',
} as const

export const whatWeOfferServices: readonly WhatWeOfferItem[] = [
  {
    id: 'wedding-catering',
    title: 'Wedding Catering',
    description: 'Grand and traditional wedding feasts with authentic South Indian flavours.',
    image: '/images/services/offer-wedding.webp',
    alt: 'Traditional South Indian wedding mandapam decorated with pink and cream curtains, red and yellow floral garlands, and golden stage seating',
    href: '/contact?service=wedding-catering#enquiry',
    icon: 'rings',
  },
  {
    id: 'reception-catering',
    title: 'Reception Catering',
    description: 'Elegant and hygienic catering for receptions and family gatherings.',
    image: '/images/services/offer-reception.webp',
    alt: 'Grand wedding reception banquet hall with round white-draped dining tables, deep maroon chair ribbons, floral centerpieces, and warm chandelier glow',
    href: '/contact?service=reception-catering#enquiry',
    icon: 'cake',
  },
  {
    id: 'birthday-parties',
    title: 'Birthday Parties',
    description: 'Tasty, kid-friendly and customized menus for birthday celebrations.',
    image: '/images/services/offer-birthday.webp',
    alt: 'Festive birthday celebration dessert buffet with decorated cake, cupcakes, peach balloons, and warmly lit indoor dining tables',
    href: '/contact?service=birthday-parties#enquiry',
    icon: 'calendar',
  },
  {
    id: 'corporate-events',
    title: 'Corporate Events',
    description: 'Professional and reliable catering for corporate meetings and events.',
    image: '/images/services/offer-corporate.webp',
    alt: 'Modern corporate conference banquet hall featuring neatly arranged dining tables, buffet service stations, and warm indoor lighting',
    href: '/contact?service=corporate-events#enquiry',
    icon: 'briefcase',
  },
  {
    id: 'special-events',
    title: 'Special Events',
    description: 'Customized catering for engagements, anniversaries and special gatherings.',
    image: '/images/services/offer-special.webp',
    alt: 'Evening outdoor dining celebration beneath warm glowing string lights, floral canopies, and white-draped guest tables',
    href: '/contact?service=special-events#enquiry',
    icon: 'cloche',
  },
  {
    id: 'traditional-meals',
    title: 'Traditional Meals',
    description: 'Authentic South Indian veg meals served with traditional hospitality.',
    image: '/images/services/offer-traditional.webp',
    alt: 'Authentic South Indian vegetarian feast served on a fresh green banana leaf with steamed rice, ghee, medu vadas, vegetable dishes, and brass vessel',
    href: '/menu',
    icon: 'leaves',
  },
] as const

