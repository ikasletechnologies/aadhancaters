import { ArrowRight, ChefHat, HeartHandshake } from 'lucide-react'
import teamImage from '@/assets/images/aadhan-chefs.png'
import './OurTeam.css'

export function OurTeam() {
  return (
    <section className="our-team" aria-labelledby="our-team-title">
      <div className="our-team__backdrop" aria-hidden="true">
        <img
          className="our-team__image"
          src={teamImage}
          alt="Aadhan chefs preparing South Indian dishes"
          loading="lazy"
          decoding="async"
        />
        <div className="our-team__overlay" />
      </div>

      <div className="our-team__inner">
        <div className="our-team__visual-space" aria-hidden="true" />

        <div className="our-team__content">
          <div className="our-team__eyebrow">
            <span className="our-team__flourish" aria-hidden="true">✤</span>
            <span>Our Team</span>
          </div>

          <h2 id="our-team-title" className="our-team__title">
            Passionate People<br />
            Behind Every Feast
          </h2>

          <p className="our-team__description">
            Our experienced chefs and dedicated team work together to ensure every dish is prepared with care, served with warmth and leaves a lasting impression on your guests.
          </p>

          <div className="our-team__features">
            <div className="our-team__feature">
              <div className="our-team__feature-icon">
                <ChefHat aria-hidden="true" />
              </div>
              <div className="our-team__feature-text">
                <strong>Master Culinary Chefs</strong>
                <span>Authentic heritage recipes perfected with time-honoured techniques</span>
              </div>
            </div>

            <div className="our-team__feature">
              <div className="our-team__feature-icon">
                <HeartHandshake aria-hidden="true" />
              </div>
              <div className="our-team__feature-text">
                <strong>Warm Traditional Hospitality</strong>
                <span>Dedicated service staff attending to your guests with utmost care</span>
              </div>
            </div>
          </div>

          <div className="our-team__actions">
            <a href="/services" className="our-team__btn">
              <span>Explore Our Services</span>
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

