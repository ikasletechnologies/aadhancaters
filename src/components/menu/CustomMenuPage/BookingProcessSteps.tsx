import type React from 'react'
import { Check, LayoutGrid, ClipboardList, Calendar } from 'lucide-react'

interface BookingProcessStepsProps {
  hasSelectedDishes: boolean
  hasEventDetails: boolean
}

interface StepItem {
  num: number
  label: string
  icon: 'grid' | 'clipboard' | 'calendar' | null
}

const STEPS: StepItem[] = [
  { num: 1, label: 'Choose Category', icon: null },
  { num: 2, label: 'Select Dishes', icon: 'grid' },
  { num: 3, label: 'Review Menu', icon: 'clipboard' },
  { num: 4, label: 'Get a Quote', icon: 'calendar' },
]

/** Four vertical booking progress steps below the category food image. */
export const BookingProcessSteps: React.FC<BookingProcessStepsProps> = ({
  hasSelectedDishes,
  hasEventDetails,
}) => {
  // Active step reflects actual progress cleanly without blocking free category switching
  const activeStep = hasEventDetails ? 4 : hasSelectedDishes ? 2 : 1

  return (
    <div className="cmp-booking-steps" aria-label="Custom menu booking steps">
      <div className="cmp-steps-line" aria-hidden="true" />
      {STEPS.map((step) => {
        const isActive = step.num === activeStep
        const isCompleted =
          (step.num === 1 && (activeStep >= 1)) ||
          (step.num === 2 && hasSelectedDishes) ||
          (step.num === 3 && hasSelectedDishes) ||
          (step.num === 4 && hasEventDetails)

        return (
          <div
            key={step.num}
            className={`cmp-step-row${isActive ? ' cmp-step-row--active' : ''}`}
          >
            <span className="cmp-step-num" aria-hidden="true">
              {step.num}
            </span>

            {step.icon === 'grid' && <LayoutGrid size={15} className="cmp-step-icon" aria-hidden="true" />}
            {step.icon === 'clipboard' && <ClipboardList size={15} className="cmp-step-icon" aria-hidden="true" />}
            {step.icon === 'calendar' && <Calendar size={15} className="cmp-step-icon" aria-hidden="true" />}

            <span className="cmp-step-label">{step.label}</span>

            {isActive && isCompleted && (
              <span className="cmp-step-check" aria-hidden="true">
                <Check size={11} strokeWidth={3} />
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}

