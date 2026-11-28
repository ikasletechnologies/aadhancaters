export type WhoWeAreIconType = 'award' | 'chef-hat' | 'team' | 'leaves'

export interface WhoWeAreFeature {
  id: string
  titleLines: readonly [string, string]
  icon: WhoWeAreIconType
}

export const whoWeAreCopy = {
  heading: 'Who We Are',
  description:
    'Aadhan Caterers is a trusted South Indian catering service specializing in traditional, high-quality and hygienic food for weddings, receptions, birthdays, corporate events and special gatherings.',
} as const

export const whoWeAreFeatures: readonly WhoWeAreFeature[] = [
  {
    id: 'authentic-taste',
    titleLines: ['Authentic', 'Taste'],
    icon: 'award',
  },
  {
    id: 'hygienic-preparation',
    titleLines: ['Hygienic', 'Preparation'],
    icon: 'chef-hat',
  },
  {
    id: 'skilled-team',
    titleLines: ['Skilled', 'Team'],
    icon: 'team',
  },
  {
    id: 'fresh-ingredients',
    titleLines: ['Fresh & Quality', 'Ingredients'],
    icon: 'leaves',
  },
] as const

