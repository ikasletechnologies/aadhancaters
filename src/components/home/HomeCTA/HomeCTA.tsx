import { ArrowRight, CalendarDays } from 'lucide-react'
import './HomeCTA.css'

function MandalaCorner({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 220 220" fill="none" aria-hidden="true">
      <g stroke="#d39e4c" strokeWidth="1" opacity="0.28">
        <circle cx="0" cy="0" r="34" />
        <circle cx="0" cy="0" r="64" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="98" />
        <circle cx="0" cy="0" r="134" strokeDasharray="5 4" />
        {Array.from({ length: 16 }).map((_, i) => (
          <path
            key={i}
            d="M0 32 C12 62, 12 94, 0 128 C-12 94, -12 62, 0 32 Z"
            transform={`rotate(${i * 22.5} 0 0)`}
          />
        ))}
      </g>
    </svg>
  )
}

export function HomeCTA() {
  return (
    <section className="home-cta-section" aria-labelledby="home-cta-title">
      <MandalaCorner className="home-cta-section__mandala home-cta-section__mandala--tl" />
      <MandalaCorner className="home-cta-section__mandala home-cta-section__mandala--tr" />

      <div className="home-cta-section__inner">
        <div className="home-cta">
          <div className="home-cta__visual" aria-hidden="true">
            <img
              src="/images/elements/cta-leaf-sweets.png"
              alt="Traditional South Indian sweets and bananas served on a banana leaf"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="home-cta__copy">
            <h2 id="home-cta-title">
              Plan Your Next Event
              <span>With Aadhan Caterers</span>
            </h2>
            <p>Let&apos;s create a memorable feast for your special occasion.</p>
          </div>

          <div className="home-cta__actions">
            <a href="/contact#enquiry" className="home-cta__btn">
              <CalendarDays aria-hidden="true" />
              <span>Book Your Event</span>
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
