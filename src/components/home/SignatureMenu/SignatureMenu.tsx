import { ArrowRight } from 'lucide-react'
import './SignatureMenu.css'

const menuItems = [
  {
    name: 'Masala Dosa',
    description: 'Crispy, golden and irresistible.',
    badge: 'Popular',
    image: '/images/signature/item-0.png',
  },
  {
    name: 'Idli & Vada',
    description: 'Soft, fluffy, and a timeless favorite.',
    badge: 'Classic',
    image: '/images/signature/item-1.png',
  },
  {
    name: 'South Indian Meals',
    description: 'A traditional feast on a banana leaf.',
    badge: 'Signature',
    image: '/images/signature/item-2.png',
  },
  {
    name: 'Hyderabadi Biryani',
    description: 'Aromatic, flavorful and unforgettable.',
    badge: "Chef's Special",
    image: '/images/signature/item-3.png',
  },
  {
    name: 'Tiffin Varieties',
    description: 'A wide range of traditional tiffin items.',
    badge: 'All Time Favorite',
    image: '/images/signature/item-4.png',
  },
  {
    name: 'Traditional Sweets',
    description: 'End your meal on a sweet note.',
    badge: 'Must Try',
    image: '/images/signature/item-5.png',
  },
]

export function SignatureMenu() {
  return (
    <section id="menu" className="signature-menu">
      <div className="signature-menu__pattern" aria-hidden="true">✥</div>
      <div className="signature-menu__inner">
        <div className="signature-menu__heading">
          <div>
            <h2>Our Signature Menu</h2>
            <span aria-hidden="true">◆</span>
            <p>A delightful range of authentic South Indian delicacies, prepared with tradition and the finest ingredients.</p>
          </div>
          <a href="/menu" className="signature-menu__button">View Full Menu <ArrowRight aria-hidden="true" /></a>
        </div>

        <div className="signature-menu__grid">
          {menuItems.map((item) => (
            <article className="menu-card" key={item.name}>
              <div className="menu-card__photo">
                <img
                  src={item.image}
                  alt={item.name}
                  className="menu-card__image"
                  loading="lazy"
                />
                <span className="menu-card__badge">{item.badge}</span>
              </div>
              <div className="menu-card__content">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
