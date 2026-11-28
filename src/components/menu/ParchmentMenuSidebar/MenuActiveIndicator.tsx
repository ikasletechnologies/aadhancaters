export interface MenuActiveIndicatorProps {
  topPx: number
  heightPx: number
  visible: boolean
}

export function MenuActiveIndicator({ topPx, heightPx, visible }: MenuActiveIndicatorProps) {
  return (
    <span
      className="parchment-active-indicator"
      aria-hidden="true"
      style={{
        transform: `translate3d(0, ${topPx}px, 0)`,
        height: `${heightPx}px`,
        opacity: visible ? 'var(--parchment-active-opacity, 1)' : 0,
      }}
    />
  )
}

