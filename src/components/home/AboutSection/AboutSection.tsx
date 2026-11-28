import { ArrowRight, Award, ThumbsUp, Users } from 'lucide-react'
import './AboutSection.css'

const stats = [
  { icon: Award, value: '10+', label: 'Years of Experience' },
  { icon: Users, value: '500+', label: 'Events Catered' },
  { icon: ThumbsUp, value: '100%', label: 'Customer Satisfaction' },
]

export function AboutSection() {
  return (
    <section id="about" className="about-section" aria-label="About Aadhan Caterers">
      {/* Top-right faint mandala watermark */}
      <svg className="about-section__mandala" viewBox="0 0 240 240" fill="none" aria-hidden="true">
        <g stroke="#d39e4c" strokeWidth="1" opacity="0.28">
          <circle cx="160" cy="40" r="28" />
          <circle cx="160" cy="40" r="54" strokeDasharray="3 3" />
          <circle cx="160" cy="40" r="82" />
          <circle cx="160" cy="40" r="112" strokeDasharray="5 4" />
          {Array.from({ length: 14 }).map((_, i) => (
            <path
              key={i}
              d="M160 -70 C172 -44, 172 -16, 160 10 C148 -16, 148 -44, 160 -70 Z"
              transform={`rotate(${i * (360 / 14)} 160 40)`}
            />
          ))}
        </g>
      </svg>

      {/* Top-left transparent green leaf accent */}
      <img
        className="about-section__leaf-left"
        src="/images/elements/leaf-cutout.png"
        alt=""
        aria-hidden="true"
      />

      {/* Right-edge green leaf accent */}
      <img
        className="about-section__leaf-right"
        src="/images/elements/leaf-cutout.png"
        alt=""
        aria-hidden="true"
      />

      {/* Subtle culinary chef line-art watermark */}
      <img
        className="about-section__chef-sketch"
        src="/images/elements/cf.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
      />

      <div className="about-section__layout">
        {/* Left curved chef buffet photo with golden border */}
        <div className="about-section__media">
          <svg className="about-section__frame" viewBox="0 0 740 440" aria-hidden="true">
            <defs>
              <clipPath id="aboutPhotoClip">
                <path d="M0 10 L620 10 C694 10 732 76 708 192 C682 318 614 430 486 430 L0 430 Z" />
              </clipPath>
              <linearGradient id="aboutGoldBorder" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d9a145" />
                <stop offset="45%" stopColor="#f3d684" />
                <stop offset="100%" stopColor="#c48528" />
              </linearGradient>
            </defs>
            <image
              href="/images/about/about-chef-buffet.jpg"
              x="0"
              y="10"
              width="726"
              height="420"
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#aboutPhotoClip)"
            />
            <path
              d="M0 10 L620 10 C694 10 732 76 708 192 C682 318 614 430 486 430 L0 430"
              fill="none"
              stroke="url(#aboutGoldBorder)"
              strokeWidth="6"
            />
          </svg>
          <img
            className="about-section__mobile-photo"
            src="/images/about/about-chef-buffet.jpg"
            alt="Aadhan Caterers chef serving authentic South Indian buffet dishes"
            loading="lazy"
          />
        </div>

        {/* Right content */}
        <div className="about-section__content">
          <div className="about-section__eyebrow">
            <span className="about-section__eyebrow-line" aria-hidden="true" />
            <span>About Aadhan Caterers</span>
            <span className="about-section__eyebrow-line" aria-hidden="true" />
          </div>

          <h2>
            A Tradition of
            <span>
              Taste &amp; <em>Excellence</em>
            </span>
          </h2>

          <p className="about-section__description">
            We are a South Indian catering service dedicated to bringing authentic flavours and a memorable dining experience to your special occasions. With a passion for quality, hygiene and traditional recipes, we make every event a grand feast.
          </p>

          <div className="about-section__stats" aria-label="Aadhan Caterers experience highlights">
            {stats.map(({ icon: Icon, value, label }) => (
              <div className="about-stat" key={label}>
                <Icon aria-hidden="true" strokeWidth={1.6} />
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <a href="/about" className="about-section__cta">
            <span>Know More About Us</span>
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

