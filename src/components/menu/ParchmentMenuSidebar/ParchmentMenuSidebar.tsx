import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MenuActiveIndicator } from './MenuActiveIndicator'
import { MenuBottomBorder } from './MenuBottomBorder'
import { MenuNavigationItem } from './MenuNavigationItem'
import { OrnamentalDivider } from './OrnamentalDivider'
import { ParchmentPaper } from './ParchmentPaper'
import { ParchmentRoller } from './ParchmentRoller'
import {
  PARCHMENT_MENU_ITEMS,
  type ParchmentMenuCategoryId,
} from './parchmentMenuData'
import './ParchmentMenuSidebar.css'

export interface ParchmentMenuSidebarProps {
  activeCategory: ParchmentMenuCategoryId
  onSelectCategory: (id: ParchmentMenuCategoryId) => void
}

function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

export function ParchmentMenuSidebar({
  activeCategory,
  onSelectCategory,
}: ParchmentMenuSidebarProps) {
  const sidebarRef = useRef<HTMLElement | null>(null)
  const topRollerRef = useRef<HTMLDivElement | null>(null)
  const paperRef = useRef<HTMLDivElement | null>(null)
  const bottomRollerRef = useRef<HTMLDivElement | null>(null)
  const navRef = useRef<HTMLElement | null>(null)
  const itemButtonRefs = useRef<(HTMLButtonElement | null)[]>([])

  const [prefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  // Measured active pill offset for smooth CSS transform indicator gliding
  const [indicatorRect, setIndicatorRect] = useState<{
    top: number
    height: number
    visible: boolean
  }>({ top: 0, height: 52, visible: false })

  const updateActiveIndicator = useCallback(() => {
    const activeIdx = PARCHMENT_MENU_ITEMS.findIndex((it) => it.id === activeCategory)
    const btn = itemButtonRefs.current[activeIdx]
    const navEl = navRef.current
    if (!btn || !navEl) return

    const top = btn.offsetTop
    const height = btn.offsetHeight
    setIndicatorRect({ top, height, visible: height > 0 })
  }, [activeCategory])

  useLayoutEffect(() => {
    updateActiveIndicator()
  }, [updateActiveIndicator])

  useEffect(() => {
    const navEl = navRef.current
    if (!navEl || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => {
      updateActiveIndicator()
    })
    ro.observe(navEl)
    return () => ro.disconnect()
  }, [updateActiveIndicator])

  useEffect(() => {
    const sidebar = sidebarRef.current
    const topRoller = topRollerRef.current
    const paper = paperRef.current
    const bottomRoller = bottomRollerRef.current
    if (!sidebar || !topRoller || !paper || !bottomRoller) return

    if (prefersReducedMotion) {
      sidebar.classList.add('parchment-sidebar--open')
      sidebar.style.setProperty('--paper-clip-bottom', '0px')
      sidebar.style.setProperty('--scroll-progress', '1')
      sidebar.style.setProperty('--head-p', '1')
      sidebar.style.setProperty('--div-p', '1')
      sidebar.style.setProperty('--filigree-p', '1')
      sidebar.style.setProperty('--parchment-active-opacity', '1')
      for (let i = 0; i < PARCHMENT_MENU_ITEMS.length; i++) {
        sidebar.style.setProperty(`--item-p-${i}`, '1')
      }
      bottomRoller.style.transform = `translate3d(0, ${paper.offsetHeight}px, 0)`
      return
    }

    sidebar.classList.add('parchment-sidebar--scrubbed')

    let isLockedOpen = false
    let currentProgress = 0
    let targetProgress = 0
    let rafId = 0
    let paperH = paper.offsetHeight || 524
    let topRollerH = topRoller.offsetHeight || 50

    const syncGeometry = () => {
      paperH = paper.offsetHeight || 524
      topRollerH = topRoller.offsetHeight || 50
      sidebar.style.setProperty('--top-roller-h', `${topRollerH}px`)
      updateActiveIndicator()
    }

    syncGeometry()

    const applyProgressToDom = (p: number) => {
      const revealedH = paperH * p
      const clipBottom = Math.max(0, paperH - revealedH)

      paper.style.clipPath = `inset(0px 0px ${clipBottom.toFixed(1)}px 0px)`
      bottomRoller.style.transform = `translate3d(0, ${revealedH.toFixed(1)}px, 0)`

      sidebar.style.setProperty('--scroll-progress', p.toFixed(4))
      sidebar.style.setProperty('--roller-sheen-pos', `${((p * 180) % 100).toFixed(1)}%`)

      const headP = smoothstep(0.05, 0.24, p)
      const divP = smoothstep(0.14, 0.34, p)
      const filigreeP = smoothstep(0.76, 0.96, p)
      const activeP = smoothstep(0.84, 1.0, p)

      sidebar.style.setProperty('--head-p', headP.toFixed(4))
      sidebar.style.setProperty('--div-p', divP.toFixed(4))
      sidebar.style.setProperty('--filigree-p', filigreeP.toFixed(4))
      sidebar.style.setProperty('--parchment-active-opacity', activeP.toFixed(4))

      for (let i = 0; i < PARCHMENT_MENU_ITEMS.length; i++) {
        const startP = 0.22 + i * 0.088
        const itemP = smoothstep(startP, Math.min(0.99, startP + 0.16), p)
        sidebar.style.setProperty(`--item-p-${i}`, itemP.toFixed(4))
        const btn = itemButtonRefs.current[i]
        if (btn) {
          const allowClick = itemP >= 0.58 || isLockedOpen
          btn.style.pointerEvents = allowClick ? 'auto' : 'none'
          btn.tabIndex = allowClick ? 0 : -1
        }
      }
    }

    const computeScrollTarget = () => {
      if (isLockedOpen) {
        targetProgress = 1
        return
      }
      const rect = sidebar.getBoundingClientRect()
      const viewportH = window.innerHeight || 900
      const startY = viewportH * 0.9
      const isCompact = (window.innerWidth || 1280) <= 768
      const scrollDistance = isCompact
        ? Math.max(220, Math.min(340, paperH * 0.62))
        : Math.max(350, Math.min(440, paperH * 0.78))

      const raw = clamp01((startY - rect.top) / scrollDistance)
      targetProgress = raw
    }

    const tick = () => {
      rafId = 0
      const delta = targetProgress - currentProgress
      if (Math.abs(delta) < 0.0025) {
        currentProgress = targetProgress
      } else {
        // Soft scrub damping (~0.85-1.1s feel matching GSAP scrub: 1)
        currentProgress += delta * 0.15
      }

      if (currentProgress >= 0.993 && targetProgress >= 0.995) {
        currentProgress = 1
        isLockedOpen = true
        sidebar.classList.add('parchment-sidebar--open')
      }

      applyProgressToDom(currentProgress)

      if (Math.abs(targetProgress - currentProgress) >= 0.0025) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const scheduleTick = () => {
      computeScrollTarget()
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    // Initialize synchronously for instant first paint without flicker
    computeScrollTarget()
    currentProgress = targetProgress
    if (currentProgress >= 0.995) {
      currentProgress = 1
      isLockedOpen = true
      sidebar.classList.add('parchment-sidebar--open')
    }
    applyProgressToDom(currentProgress)

    const onScroll = () => scheduleTick()
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            syncGeometry()
            if (!isLockedOpen) {
              scheduleTick()
            } else {
              applyProgressToDom(1)
            }
          })
        : null

    if (ro) {
      ro.observe(paper)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', scheduleTick, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', scheduleTick)
      ro?.disconnect()
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [prefersReducedMotion, updateActiveIndicator])

  return (
    <aside
      ref={sidebarRef}
      className="parchment-sidebar"
      aria-label="Our Catering Menus Navigation"
    >
      <div className="parchment-sidebar__stage">
        <ParchmentRoller position="top" rollerRef={topRollerRef} />

        <ParchmentPaper paperRef={paperRef}>
          <h2 className="parchment-sidebar__heading">
            <span className="parchment-sidebar__heading-mask">
              <span className="parchment-sidebar__heading-text">Our Menus</span>
            </span>
          </h2>

          <OrnamentalDivider />

          <nav
            ref={navRef}
            className="parchment-sidebar__nav"
            aria-label="Menu categories"
          >
            <MenuActiveIndicator
              topPx={indicatorRect.top}
              heightPx={indicatorRect.height}
              visible={indicatorRect.visible}
            />

            {PARCHMENT_MENU_ITEMS.map((item, idx) => (
              <MenuNavigationItem
                key={item.id}
                item={item}
                index={idx}
                isActive={activeCategory === item.id}
                isInteractive={true}
                buttonRef={(el) => {
                  itemButtonRefs.current[idx] = el
                }}
                onSelect={onSelectCategory}
              />
            ))}
          </nav>

          <MenuBottomBorder />
        </ParchmentPaper>

        <ParchmentRoller position="bottom" rollerRef={bottomRollerRef} />
      </div>
    </aside>
  )
}
