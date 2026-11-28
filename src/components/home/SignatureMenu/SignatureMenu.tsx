import './SignatureMenu.css'

const menuCategories = [
  {
    name: 'Veg Meals',
    image: '/images/signature/veg-meals.jpg',
    href: '/menu#lunch',
  },
  {
    name: 'Biryani',
    image: '/images/signature/biryani.jpg',
    href: '/menu#lunch',
  },
  {
    name: 'Tiffin Items',
    image: '/images/signature/tiffin-items.jpg',
    href: '/menu#breakfast',
  },
  {
    name: 'Sweets & Desserts',
    image: '/images/signature/sweets-desserts.jpg',
    href: '/menu#sweet',
  },
  {
    name: 'Beverages',
    image: '/images/signature/beverages.jpg',
    href: '/menu#breakfast',
  },
]

export function SignatureMenu() {
  return (
    <section id="menu" className="signature-menu" aria-label="Our Signature Menu">
      {/* Faint gold mandala watermarks */}
      <svg className="signature-menu__mandala signature-menu__mandala--left" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <g stroke="#d39e4c" strokeWidth="1" opacity="0.24">
          <circle cx="0" cy="100" r="26" />
          <circle cx="0" cy="100" r="52" strokeDasharray="3 3" />
          <circle cx="0" cy="100" r="78" />
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d="M0 22 C11 46, 11 70, 0 92 C-11 70, -11 46, 0 22 Z"
              transform={`rotate(${i * 30} 0 100)`}
            />
          ))}
        </g>
      </svg>

      <svg className="signature-menu__mandala signature-menu__mandala--right" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <g stroke="#d39e4c" strokeWidth="1" opacity="0.24">
          <circle cx="200" cy="100" r="26" />
          <circle cx="200" cy="100" r="52" strokeDasharray="3 3" />
          <circle cx="200" cy="100" r="78" />
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d="M200 22 C211 46, 211 70, 200 92 C189 70, 189 46, 200 22 Z"
              transform={`rotate(${i * 30} 200 100)`}
            />
          ))}
        </g>
      </svg>

      <div className="signature-menu__inner">
        {/* Transparent floating fresh herbs & spices framing */}
        <img
          className="signature-menu__spices"
          src="/images/elements/sp.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
        <div className="signature-menu__heading">
          <svg className="signature-menu__swirl" viewBox="0 0 80 26" fill="none" aria-hidden="true">
            <path
              d="M76 13 C60 13, 55 4, 42 5 C31 6, 28 16, 36 18 C42 19, 45 14, 40 11 C28 11, 22 21, 10 19 C4 18, 2 12, 7 10 C11 9, 14 12, 11 15"
              stroke="#c88d36"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <h2>
            Our Signature <em>Menu</em>
          </h2>
          <svg
            className="signature-menu__swirl signature-menu__swirl--right"
            viewBox="0 0 80 26"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M76 13 C60 13, 55 4, 42 5 C31 6, 28 16, 36 18 C42 19, 45 14, 40 11 C28 11, 22 21, 10 19 C4 18, 2 12, 7 10 C11 9, 14 12, 11 15"
              stroke="#c88d36"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p className="signature-menu__intro">
          A delicious range of traditional South Indian delicacies
        </p>

        <div className="signature-menu__grid">
          {menuCategories.map((item) => (
            <a href={item.href} className="menu-card" key={item.name}>
              <div className="menu-card__photo">
                <img
                  src={item.image}
                  alt={item.name}
                  className="menu-card__image"
                  loading="lazy"
                />
              </div>
              <div className="menu-card__content">
                <h3>{item.name}</h3>
                <span className="menu-card__accent" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
