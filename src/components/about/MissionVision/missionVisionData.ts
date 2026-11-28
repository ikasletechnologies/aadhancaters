export type MissionVisionIconType = 'target' | 'eye'

export interface MissionVisionEntry {
  id: 'mission' | 'vision'
  heading: string
  description: string
  icon: MissionVisionIconType
  direction: 'left' | 'right'
}

export const missionVisionItems: readonly MissionVisionEntry[] = [
  {
    id: 'mission',
    heading: 'Our Mission',
    description:
      'To serve delicious and authentic South Indian cuisine with quality, hygiene and heartfelt hospitality.',
    icon: 'target',
    direction: 'left',
  },
  {
    id: 'vision',
    heading: 'Our Vision',
    description:
      'To be a leading and most trusted catering brand, known for taste, service and memorable experiences.',
    icon: 'eye',
    direction: 'right',
  },
] as const

