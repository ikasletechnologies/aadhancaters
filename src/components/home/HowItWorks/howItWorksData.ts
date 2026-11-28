export type StepIconType = 'calendar' | 'checklist' | 'team' | 'cloche'

export interface HowItWorksStep {
  id: string
  title: string
  description: string
  icon: StepIconType
}

export const howItWorksSteps: HowItWorksStep[] = [
  {
    id: 'get-in-touch',
    title: '1. Get in Touch',
    description: 'Share your event details with us',
    icon: 'calendar',
  },
  {
    id: 'choose-menu',
    title: '2. Choose Menu',
    description: 'Select from our customised menus',
    icon: 'checklist',
  },
  {
    id: 'plan-and-prepare',
    title: '3. Plan & Prepare',
    description: 'We plan, source and prepare with care',
    icon: 'team',
  },
  {
    id: 'enjoy-the-feast',
    title: '4. Enjoy the Feast',
    description: 'A grand, hassle-free dining experience',
    icon: 'cloche',
  },
]

