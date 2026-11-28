export type ServeStepIcon = 'calendar' | 'clipboard' | 'chefHat' | 'cloche'

export interface HowWeServeStep {
  id: string
  number: number
  title: string
  description: string
  icon: ServeStepIcon
}

export const howWeServeHeading = {
  title: 'How We Serve',
  subtitle: 'A simple and seamless catering experience.',
} as const

export const howWeServeSteps: readonly HowWeServeStep[] = [
  {
    id: 'get-in-touch',
    number: 1,
    title: '1. Get in Touch',
    description: 'Share your event details with us.',
    icon: 'calendar',
  },
  {
    id: 'choose-your-menu',
    number: 2,
    title: '2. Choose Your Menu',
    description: 'Select from our customized menus.',
    icon: 'clipboard',
  },
  {
    id: 'plan-and-prepare',
    number: 3,
    title: '3. Plan & Prepare',
    description: 'We source fresh ingredients and prepare with care.',
    icon: 'chefHat',
  },
  {
    id: 'enjoy-the-feast',
    number: 4,
    title: '4. Enjoy the Feast',
    description: 'Experience a delightful, hassle-free catering service.',
    icon: 'cloche',
  },
] as const

