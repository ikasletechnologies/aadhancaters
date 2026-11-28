export interface TestimonialItem {
  id: string
  name: string
  review: string
  rating: number
  avatar: string
  avatarAlt: string
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: 'ravi-kumar',
    name: 'Ravi Kumar',
    review:
      'The food was simply outstanding! Authentic taste, great service and professional team. Highly recommended for weddings.',
    rating: 5,
    avatar: '/images/testimonials/ravi-kumar.jpg',
    avatarAlt: 'Ravi Kumar, wedding catering client',
  },
  {
    id: 'meena-devi',
    name: 'Meena Devi',
    review:
      'Aadhan Caterers made our reception truly special. The menu, presentation and taste were excellent. Our guests loved it!',
    rating: 5,
    avatar: '/images/testimonials/meena-devi.jpg',
    avatarAlt: 'Meena Devi, reception catering client',
  },
  {
    id: 'suresh-babu',
    name: 'Suresh Babu',
    review:
      'We have used their service for multiple events. Consistent quality, on-time service and delicious food every time.',
    rating: 5,
    avatar: '/images/testimonials/suresh-babu.jpg',
    avatarAlt: 'Suresh Babu, repeat catering client',
  },
]

