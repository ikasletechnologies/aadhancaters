import type { Ref } from 'react'
import { PARCHMENT_SCROLL_ASSETS } from './parchmentMenuData'

export interface ParchmentRollerProps {
  position: 'top' | 'bottom'
  rollerRef?: Ref<HTMLDivElement>
}

export function ParchmentRoller({ position, rollerRef }: ParchmentRollerProps) {
  const isBottom = position === 'bottom'
  const assetSrc = isBottom
    ? PARCHMENT_SCROLL_ASSETS.bottomRoller
    : PARCHMENT_SCROLL_ASSETS.topRoller

  return (
    <div
      ref={rollerRef}
      className={`parchment-roller parchment-roller--${position}`}
      aria-hidden="true"
    >
      <div className="parchment-roller__inner">
        <img
          src={assetSrc}
          alt=""
          width={887}
          height={isBottom ? 122 : 124}
          loading="eager"
          decoding="async"
          className="parchment-roller__img"
          draggable={false}
        />
        {isBottom && <span className="parchment-roller__sheen" />}
      </div>
    </div>
  )
}

