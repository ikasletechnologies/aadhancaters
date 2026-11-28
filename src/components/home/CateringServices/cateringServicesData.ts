export type ServiceIconType = 'rings' | 'cake' | 'gift' | 'briefcase' | 'cloche'

export interface CateringServiceItem {
  id: string
  titleLines: readonly [string, string]
  alt: string
  image: string
  href: string
  icon: ServiceIconType
}

export const cateringServicesData: readonly CateringServiceItem[] = [
  {
    id: 'wedding-catering',
    titleLines: ['Wedding', 'Catering'],
    alt: 'Traditional South Indian wedding mandap stage and banana leaf feast catering setup',
    image: '/images/services/wedding.webp',
    href: '/services',
    icon: 'rings',
  },
  {
    id: 'reception-catering',
    titleLines: ['Reception', 'Catering'],
    alt: 'Grand wedding reception banquet hall with floral centerpieces and formal table settings',
    image: '/images/services/reception.webp',
    href: '/services',
    icon: 'cake',
  },
  {
    id: 'birthday-parties',
    titleLines: ['Birthday', 'Parties'],
    alt: 'Festive birthday celebration dessert table framed by pink balloon arch',
    image: '/images/services/birthday.webp',
    href: '/services',
    icon: 'gift',
  },
  {
    id: 'corporate-events',
    titleLines: ['Corporate', 'Events'],
    alt: 'Executive corporate event buffet line with stainless chafing dishes in a bright hall',
    image: '/images/services/corporate.webp',
    href: '/services',
    icon: 'briefcase',
  },
  {
    id: 'special-events',
    titleLines: ['Special', 'Events'],
    alt: 'Luxury special-event dining banquet table with floral vases, brassware, and warm chandelier glow',
    image: '/images/services/special-events.webp',
    href: '/services',
    icon: 'cloche',
  },
] as const

