export type CollageSlot = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

export interface SpecialCollagePhoto {
  id: string
  slot: CollageSlot
  src: string
  alt: string
  width: number
  height: number
}

export const whatMakesUsSpecialHeading = 'What Makes Us Special' as const

export const specialChecklistItems: readonly string[] = [
  'Traditional South Indian menus',
  'Customised catering for every occasion',
  'Fresh, high-quality ingredients',
  'Experienced and dedicated team',
  'On-time and reliable service',
  'Attention to detail with warm hospitality',
] as const

export const specialCollagePhotos: readonly SpecialCollagePhoto[] = [
  {
    id: 'meals',
    slot: 'top-left',
    src: '/images/about/special-meals.webp',
    alt: 'Traditional South Indian vegetarian meal served on a fresh green banana leaf with steamed rice, ghee, medu vadas, vegetable sides, and brass pot',
    width: 780,
    height: 600,
  },
  {
    id: 'biryani',
    slot: 'top-right',
    src: '/images/about/special-biryani.webp',
    alt: 'Aromatic South Indian vegetable biryani served in a traditional hammered brass vessel garnished with fresh coriander leaves',
    width: 720,
    height: 600,
  },
  {
    id: 'sweets',
    slot: 'bottom-left',
    src: '/images/about/special-sweets.webp',
    alt: 'Orange and cream layered traditional South Indian sweets served on a bright green banana leaf',
    width: 680,
    height: 440,
  },
  {
    id: 'curries',
    slot: 'bottom-right',
    src: '/images/about/special-curries.webp',
    alt: 'Assortment of traditional South Indian sambar, rasam, curries, and payasam in polished golden brass bowls',
    width: 860,
    height: 440,
  },
] as const
