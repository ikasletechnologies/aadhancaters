import { ArrowRight, Users, Utensils } from 'lucide-react'
import heroImage from '@/assets/images/home-hero-feast.webp'
import './HeroSection.css'

const highlights = [
  {
    id: 'hygienic',
    label: 'Hygienic\nFood Preparation',
    type: 'cloche' as const,
  },
  {
    id: 'authentic',
    label: 'Authentic\nSouth Indian Taste',
    type: 'leaf' as const,
  },
  {
    id: 'team',
    label: 'Experienced\nCatering Team',
    type: 'users' as const,
  },
]

export function HeroSection() {
  return (
    <section id="home" className="hero-section" aria-label="Aadhan Caterers Hero Section">
      {/* Top-left fresh green leaves */}
      <img
        className="hero-section__leaf hero-section__leaf--top"
        src="/images/elements/leaf.jpg"
        alt=""
        aria-hidden="true"
      />

      {/* Faint mandala watermark on the left edge */}
      <svg className="hero-section__mandala-left" viewBox="0 0 240 240" fill="none" aria-hidden="true">
        <g stroke="#d2a35f" strokeWidth="1" opacity="0.26">
          <circle cx="0" cy="120" r="28" />
          <circle cx="0" cy="120" r="52" strokeDasharray="3 3" />
          <circle cx="0" cy="120" r="78" />
          <circle cx="0" cy="120" r="106" strokeDasharray="5 4" />
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d="M0 16 C12 42, 12 68, 0 92 C-12 68, -12 42, 0 16 Z"
              transform={`rotate(${i * 30} 0 120)`}
            />
          ))}
        </g>
      </svg>

      {/* Right-side feast visual: maroon arch, brass bells, banana leaf plate */}
      <div className="hero-section__visual" aria-hidden="true">
        <img
          className="hero-section__background"
          src={heroImage}
          alt="Traditional South Indian feast served on a banana leaf"
          fetchPriority="high"
          decoding="sync"
        />
        <img
          className="hero-section__steam"
          src="/images/elements/fg.png"
          alt=""
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Main Content */}
      <div className="hero-section__content">
        <div className="hero-section__eyebrow">
          <span className="hero-section__eyebrow-line" aria-hidden="true" />
          <span>Premium Catering Services</span>
          <span className="hero-section__eyebrow-line" aria-hidden="true" />
        </div>

        <h1>
          Crafting Grand
          <span>South Indian Feasts</span>
        </h1>

        <p className="hero-section__description">
          Authentic flavours, traditional recipes and impeccable service for every special occasion.
        </p>

        <div className="hero-section__actions">
          <a className="hero-section__primary" href="/contact#enquiry">
            <span>Book Catering</span>
            <ArrowRight aria-hidden="true" />
          </a>
          <a className="hero-section__secondary" href="/menu">
            <Utensils aria-hidden="true" strokeWidth={1.8} />
            <span>Explore Menu</span>
          </a>
        </div>

        <div className="hero-section__highlights" aria-label="Catering highlights">
          {highlights.map((item) => (
            <div className="hero-highlight" key={item.id}>
              {item.type === 'cloche' ? (
                <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 25h26" strokeLinecap="round" />
                  <path d="M8 25a10 10 0 0 1 20 0" />
                  <path d="M12.5 21.5a6.5 6.5 0 0 1 5.5-4" strokeLinecap="round" opacity="0.65" />
                  <path d="M18 11.5V15" strokeLinecap="round" />
                  <circle cx="18" cy="10" r="1.5" />
                  <path d="M7 28h22" strokeLinecap="round" />
                </svg>
              ) : item.type === 'leaf' ? (
                <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M9 27C9 16 17 9 28 8c-1 11-8 19-19 19Z" strokeLinejoin="round" />
                  <path d="M9 27c4-4 9-9 15-15" strokeLinecap="round" />
                  <path d="M7 29c1-3 2-5 4-7" strokeLinecap="round" />
                  <path d="M16 12c-5-2-9 0-11 5 3 2 7 2 10 0" strokeLinejoin="round" />
                </svg>
              ) : (
                <Users aria-hidden="true" strokeWidth={1.5} />
              )}
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom curved transition */}
      <svg
        className="hero-section__bottom-wave"
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 24 Q720 -6 1440 24 L1440 48 L0 48 Z" fill="#fdf6eb" />
      </svg>
    </section>
  )
}
