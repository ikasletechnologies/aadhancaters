import { useEffect, useRef, useState } from 'react'
import { MissionVisionItem } from './MissionVisionItem'
import { MissionVisionWave } from './MissionVisionWave'
import { missionVisionItems } from './missionVisionData'
import './MissionVision.css'

function MissionVisionMandala({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 260 260" fill="none" aria-hidden="true" focusable="false">
      <g stroke="#FFD28A" strokeWidth="1.2" opacity="0.62">
        <circle cx="130" cy="130" r="22" />
        <circle cx="130" cy="130" r="40" strokeDasharray="3 3" />
        <circle cx="130" cy="130" r="64" />
        <circle cx="130" cy="130" r="92" strokeDasharray="5 4" />
        <circle cx="130" cy="130" r="118" />
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={i}
            d="M130 22 C142 48, 142 74, 130 96 C118 74, 118 48, 130 22 Z"
            transform={`rotate(${i * 22.5} 130 130)`}
          />
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={`outer-${i}`}
            d="M130 6 C139 22, 139 36, 130 48 C121 36, 121 22, 130 6 Z"
            transform={`rotate(${i * 22.5 + 11.25} 130 130)`}
          />
        ))}
      </g>
    </svg>
  )
}

export function MissionVision() {
  const sectionRef = useRef<HTMLElement>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      section.classList.remove('mission-vision--animate')
      section.classList.add('mission-vision--revealed')
      section.style.setProperty('--mv-scroll', '0')
      return
    }

    const rect = section.getBoundingClientRect()
    const isAlreadyInView = rect.top < window.innerHeight * 0.85 && rect.bottom > 0

    section.classList.add('mission-vision--animate')
    section.classList.remove('mission-vision--revealed')

    let frame1 = 0
    let frame2 = 0
    let observer: IntersectionObserver | null = null

    if (isAlreadyInView) {
      frame1 = window.requestAnimationFrame(() => {
        frame2 = window.requestAnimationFrame(() => {
          section.classList.add('mission-vision--revealed')
        })
      })
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              section.classList.add('mission-vision--revealed')
              observer?.disconnect()
              break
            }
          }
        },
        { threshold: 0.16, rootMargin: '0px 0px -15% 0px' }
      )
      observer.observe(section)
    }

    let scrollRaf = 0
    const updateParallax = () => {
      scrollRaf = 0
      const box = section.getBoundingClientRect()
      const viewportMid = window.innerHeight * 0.5
      const sectionMid = box.top + box.height * 0.5
      const norm = Math.min(Math.max((viewportMid - sectionMid) / window.innerHeight, -0.7), 0.7)
      section.style.setProperty('--mv-scroll', norm.toFixed(4))
    }

    const handleScroll = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(updateParallax)
      }
    }

    updateParallax()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.cancelAnimationFrame(frame1)
      window.cancelAnimationFrame(frame2)
      observer?.disconnect()
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [prefersReducedMotion])

  const [mission, vision] = missionVisionItems

  return (
    <section
      ref={sectionRef}
      id="mission-vision"
      className={`mission-vision ${prefersReducedMotion ? 'is-reduced-motion' : ''}`}
      aria-label="Our Mission and Our Vision"
    >
      {/* Top-left fresh green leaf branch with subtle parallax */}
      <img
        src="/images/about/about-hero-leaf-cluster.webp"
        alt=""
        aria-hidden="true"
        className="mission-vision__leaf"
        width={390}
        height={270}
        loading="lazy"
        decoding="async"
      />

      {/* Top-right golden mandala ornament */}
      <MissionVisionMandala className="mission-vision__mandala" />

      {/* Main horizontal two-column layout */}
      <div className="mission-vision__container">
        <div className="mission-vision__grid">
          <MissionVisionItem item={mission} index={0} />
          <span className="mission-vision__divider" aria-hidden="true" />
          <MissionVisionItem item={vision} index={1} />
        </div>
      </div>

      {/* Bottom flowing cream and light-gold wave */}
      <MissionVisionWave />
    </section>
  )
}

