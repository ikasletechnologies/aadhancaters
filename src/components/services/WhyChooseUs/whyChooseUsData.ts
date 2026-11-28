export type WhyChooseFeatureIcon =
  | 'chefHat'
  | 'leaves'
  | 'team'
  | 'shieldCheck'
  | 'awardStar'

export interface CateringFeatureData {
  id: string
  lineOne: string
  lineTwo: string
  icon: WhyChooseFeatureIcon
}

export const whyChooseUsHeading = {
  lineOne: 'Why',
  lineTwo: 'Choose Us?',
} as const

export const whyChooseUsFeatures: readonly CateringFeatureData[] = [
  {
    id: 'authentic-taste',
    lineOne: 'Authentic',
    lineTwo: 'Taste',
    icon: 'chefHat',
  },
  {
    id: 'fresh-ingredients',
    lineOne: 'Fresh',
    lineTwo: 'Ingredients',
    icon: 'leaves',
  },
  {
    id: 'experienced-team',
    lineOne: 'Experienced',
    lineTwo: 'Team',
    icon: 'team',
  },
  {
    id: 'hygienic-preparation',
    lineOne: 'Hygienic',
    lineTwo: 'Preparation',
    icon: 'shieldCheck',
  },
  {
    id: 'on-time-service',
    lineOne: 'On-time',
    lineTwo: 'Service',
    icon: 'awardStar',
  },
] as const

