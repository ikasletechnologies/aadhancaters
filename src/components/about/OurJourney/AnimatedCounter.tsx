import { useEffect, useRef } from 'react'

interface AnimatedCounterProps {
  target: number
  suffix?: string
  isTriggered: boolean
  prefersReducedMotion: boolean
  delayMs?: number
  durationMs?: number
}

function easePower2Out(progress: number): number {
  const clamped = Math.min(Math.max(progress, 0), 1)
  return 1 - Math.pow(1 - clamped, 2)
}

export function AnimatedCounter({
  target,
  suffix = '',
  isTriggered,
  prefersReducedMotion,
  delayMs = 0,
  durationMs = 2000,
}: AnimatedCounterProps) {
  const liveValueRef = useRef<HTMLSpanElement>(null)
  const hasAnimatedRef = useRef(false)
  const finalFormatted = `${target.toLocaleString('en-US')}${suffix}`

  useEffect(() => {
    const el = liveValueRef.current
    if (!el) return

    if (prefersReducedMotion) {
      el.textContent = finalFormatted
      hasAnimatedRef.current = true
      return
    }

    if (!isTriggered || hasAnimatedRef.current) return
    hasAnimatedRef.current = true
    let completed = false

    el.textContent = `0${suffix}`

    let frameId = 0
    let startTimestamp: number | null = null

    const step = (now: number) => {
      if (startTimestamp === null) {
        startTimestamp = now + delayMs
      }

      if (now < startTimestamp) {
        frameId = window.requestAnimationFrame(step)
        return
      }

      const elapsed = now - startTimestamp
      const rawProgress = Math.min(elapsed / durationMs, 1)
      const easedProgress = easePower2Out(rawProgress)
      const currentValue = Math.round(target * easedProgress)

      el.textContent = `${currentValue.toLocaleString('en-US')}${suffix}`

      if (rawProgress < 1) {
        frameId = window.requestAnimationFrame(step)
      } else {
        el.textContent = finalFormatted
        completed = true
      }
    }

    frameId = window.requestAnimationFrame(step)

    return () => {
      window.cancelAnimationFrame(frameId)
      if (!completed) {
        hasAnimatedRef.current = false
      }
    }
  }, [delayMs, durationMs, finalFormatted, isTriggered, prefersReducedMotion, suffix, target])

  return (
    <span className="stat-item__counter" aria-label={finalFormatted}>
      {/* Hidden sizing twin guarantees zero layout shift as digits count from 0 to target */}
      <span className="stat-item__counter-sizer" aria-hidden="true">
        {finalFormatted}
      </span>
      <span ref={liveValueRef} className="stat-item__counter-live" aria-hidden="true">
        {finalFormatted}
      </span>
    </span>
  )
}
