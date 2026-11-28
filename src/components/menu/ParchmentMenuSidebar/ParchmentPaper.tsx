import type { ReactNode, Ref } from 'react'
import { PARCHMENT_SCROLL_ASSETS } from './parchmentMenuData'

export interface ParchmentPaperProps {
  paperRef?: Ref<HTMLDivElement>
  children: ReactNode
}

export function ParchmentPaper({ paperRef, children }: ParchmentPaperProps) {
  return (
    <div ref={paperRef} className="parchment-paper">
      {/* Unstretched parchment sheet texture clipped via dynamic scroll progress */}
      <div className="parchment-paper__texture-layer" aria-hidden="true">
        <img
          src={PARCHMENT_SCROLL_ASSETS.paperBody}
          alt=""
          width={887}
          height={1040}
          loading="eager"
          decoding="async"
          className="parchment-paper__img"
          draggable={false}
        />
      </div>

      {/* Contact cast shadows beneath top roller and above bottom roller */}
      <div className="parchment-paper__top-shadow" aria-hidden="true" />
      <div className="parchment-paper__bottom-shadow" aria-hidden="true" />

      {/* Actual menu headings, floral divider, nav links & golden bottom lattice */}
      <div className="parchment-paper__content">{children}</div>
    </div>
  )
}

