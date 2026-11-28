import React, { useEffect, useRef, useCallback } from 'react'
import { ContactInformation } from './ContactInformation'
import { CateringImageFrame } from './CateringImageFrame'
import { EnquiryForm } from './EnquiryForm'
import { ContactBenefits } from './ContactBenefits'
import { LocationMap } from './LocationMap'
import './ContactSection.css'

const REVEALED_CLASS = 'cs-section--revealed'

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)

  const revealSection = useCallback(() => {
    sectionRef.current?.classList.add(REVEALED_CLASS)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      el.classList.add(REVEALED_CLASS)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealSection()
          observer.disconnect()
        }
      },
      { threshold: 0.06 },
    )

    const timer = window.setTimeout(() => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        revealSection()
      } else {
        observer.observe(el)
      }
    }, 50)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [revealSection])

  const handleViewMap = () => {
    document.getElementById('our-location')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <section
      ref={sectionRef}
      id="enquiry"
      className="cs-section"
      aria-labelledby="enquiry-title"
    >
      <div className="cs-container">
        {/* Main Three-Column Contact Layout: 30% | 25% | 45% */}
        <div className="cs-top-grid">
          <ContactInformation onViewMap={handleViewMap} />
          <CateringImageFrame />
          <EnquiryForm />
        </div>

        {/* Service Benefits Strip */}
        <ContactBenefits />

        {/* Our Location with Google Maps */}
        <LocationMap />
      </div>
    </section>
  )
}

