export type GalleryCategoryId = 'all' | 'events' | 'food' | 'setup' | 'clients'

export interface GalleryImageItem {
  id: string
  src: string
  alt: string
  title: string
  category: Exclude<GalleryCategoryId, 'all'>
}

export interface GalleryFilterTab {
  id: GalleryCategoryId
  label: string
}

export const GALLERY_FILTER_TABS: GalleryFilterTab[] = [
  { id: 'all', label: 'All' },
  { id: 'events', label: 'Events' },
  { id: 'food', label: 'Food Menu' },
  { id: 'setup', label: 'Setup & Service' },
  { id: 'clients', label: 'Happy Clients' },
]

/**
 * 18 authentic project images (3 pages of 6 in "All") arranged so Page 1
 * matches the reference 3x2 composition.
 */
export const GALLERY_IMAGES: GalleryImageItem[] = [
  // Page 1 (matches reference order)
  {
    id: 'gal-1',
    src: '/images/services/offer-wedding.webp',
    alt: 'Traditional South Indian wedding venue with floral mandap decor',
    title: 'Wedding Venue Decor',
    category: 'events',
  },
  {
    id: 'gal-2',
    src: '/images/menu/lunch-hero.webp',
    alt: 'Authentic South Indian banana leaf vegetarian meal',
    title: 'Banana Leaf Meal',
    category: 'food',
  },
  {
    id: 'gal-3',
    src: '/images/gallery/buffet-setup.jpg',
    alt: 'Premium South Indian catering buffet chafing dish setup',
    title: 'Buffet Setup',
    category: 'setup',
  },
  {
    id: 'gal-4',
    src: '/images/menu/breakfast-hero.webp',
    alt: 'South Indian breakfast with idli, medu vada, dosa, sambar and chutney',
    title: 'Breakfast Specials',
    category: 'food',
  },
  {
    id: 'gal-5',
    src: '/images/about/about-chef-buffet.jpg',
    alt: 'Professional Aadhan Caterers staff serving guests at an event',
    title: 'Our Catering Team',
    category: 'clients',
  },
  {
    id: 'gal-6',
    src: '/images/menu/sweet-hero.webp',
    alt: 'Traditional South Indian sweets and festive delicacies',
    title: 'Festive Sweets',
    category: 'food',
  },

  // Page 2
  {
    id: 'gal-7',
    src: '/images/gallery/wedding-stage.jpg',
    alt: 'Grand wedding stage and dining hall arrangement',
    title: 'Wedding Stage',
    category: 'events',
  },
  {
    id: 'gal-8',
    src: '/images/services/offer-reception.webp',
    alt: 'Elegant reception catering hall with floral table settings',
    title: 'Reception Decor',
    category: 'events',
  },
  {
    id: 'gal-9',
    src: '/images/menu/dinner-hero.webp',
    alt: 'Aromatic South Indian vegetable biryani and evening specialties',
    title: 'Dinner Specials',
    category: 'food',
  },
  {
    id: 'gal-10',
    src: '/images/gallery/round-table.jpg',
    alt: 'Luxury banquet round table setup with golden centerpieces',
    title: 'Banquet Table Setup',
    category: 'setup',
  },
  {
    id: 'gal-11',
    src: '/images/gallery/dining-hall.jpg',
    alt: 'Traditional banana leaf dining hall seating for wedding guests',
    title: 'Guest Dining Hall',
    category: 'clients',
  },
  {
    id: 'gal-12',
    src: '/images/services/offer-corporate.webp',
    alt: 'Corporate event catering dining setup',
    title: 'Corporate Catering',
    category: 'setup',
  },

  // Page 3
  {
    id: 'gal-13',
    src: '/images/services/offer-birthday.webp',
    alt: 'Birthday party celebration catering and dessert display',
    title: 'Birthday Celebrations',
    category: 'events',
  },
  {
    id: 'gal-14',
    src: '/images/services/offer-special.webp',
    alt: 'Evening outdoor celebration catering with warm lighting',
    title: 'Special Events',
    category: 'events',
  },
  {
    id: 'gal-15',
    src: '/images/about/special-biryani.webp',
    alt: 'Royal South Indian dum biryani served in brass vessel',
    title: 'Royal Dum Biryani',
    category: 'food',
  },
  {
    id: 'gal-16',
    src: '/images/about/who-we-are-banquet.webp',
    alt: 'Traditional banquet hall prepared for family celebration',
    title: 'Family Celebrations',
    category: 'setup',
  },
  {
    id: 'gal-17',
    src: '/images/services/offer-traditional.webp',
    alt: 'Traditional banana leaf feast served with hospitality',
    title: 'Traditional Feast',
    category: 'clients',
  },
  {
    id: 'gal-18',
    src: '/images/about/special-curries.webp',
    alt: 'Traditional South Indian curries and accompaniments in brass bowls',
    title: 'Signature Curries',
    category: 'food',
  },
]

