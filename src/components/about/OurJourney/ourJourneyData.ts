export type OurJourneyIconType = 'calendar-star' | 'cloche' | 'people' | 'star'

export interface OurJourneyStatItem {
  id: string
  target: number
  suffix: string
  formattedValue: string
  label: string
  icon: OurJourneyIconType
}

export const ourJourneyHeader = {
  heading: 'Our Journey',
  subtitle: 'A decade of serving happiness at every celebration.',
} as const

export const ourJourneyStats: readonly OurJourneyStatItem[] = [
  {
    id: 'experience',
    target: 10,
    suffix: '+',
    formattedValue: '10+',
    label: 'Years of Experience',
    icon: 'calendar-star',
  },
  {
    id: 'events',
    target: 500,
    suffix: '+',
    formattedValue: '500+',
    label: 'Events Catered',
    icon: 'cloche',
  },
  {
    id: 'guests',
    target: 10000,
    suffix: '+',
    formattedValue: '10,000+',
    label: 'Happy Guests',
    icon: 'people',
  },
  {
    id: 'satisfaction',
    target: 100,
    suffix: '%',
    formattedValue: '100%',
    label: 'Client Satisfaction',
    icon: 'star',
  },
] as const

