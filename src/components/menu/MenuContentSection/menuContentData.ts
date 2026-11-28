/** Per-category overview data for the MenuContentSection component. */

export interface MenuContentCategoryData {
  heading: string
  description: string
  image: string
  imageAlt: string
  col1: string[]
  col2: string[]
}

export const MENU_CONTENT_DATA: Record<string, MenuContentCategoryData> = {
  breakfast: {
    heading: 'Breakfast Menu',
    description: 'A wholesome and traditional South Indian breakfast selection.',
    image: '/images/menu/breakfast-hero.webp',
    imageAlt: 'Traditional South Indian breakfast platter with idli, dosa, vada and chutney on banana leaf',
    col1: ['Idli', 'Dosa (Plain / Masala)', 'Vada', 'Pongal', 'Upma', 'Poori'],
    col2: ['Chappathi', 'Pesarattu', 'Kuzhi Paniyaram', 'Rava Idli', 'Aval Upma', 'Idiyappam'],
  },
  lunch: {
    heading: 'Lunch Menu',
    description: 'A grand and authentic South Indian lunch feast served on banana leaf.',
    image: '/images/menu/lunch-hero.webp',
    imageAlt: 'Traditional South Indian lunch platter with rice, sambar, rasam and accompaniments',
    col1: ['Rice & Paruppu', 'Sambar', 'Rasam', 'Mor Kulambu', 'Avial', 'Poriyal'],
    col2: ['Kootu', 'Appalam', 'Payasam', 'Curd', 'Pickle', 'Buttermilk'],
  },
  dinner: {
    heading: 'Dinner Menu',
    description: 'An exquisite selection of evening delicacies and dinner specialties.',
    image: '/images/menu/dinner-hero.webp',
    imageAlt: 'South Indian dinner spread with variety rice, parotta and curries',
    col1: ['Veg Soup', 'Phulka & Roti', 'Paneer Gravy', 'Veg Pulao', 'Live Dosa', 'Noodles'],
    col2: ['Gobi Manchurian', 'Curd Semiya', 'Raita', 'Ice Cream', 'Fruit Salad', 'Filter Coffee'],
  },
  sweet: {
    heading: 'Sweet Menu',
    description: 'Traditional and premium sweets crafted with pure ghee and finest ingredients.',
    image: '/images/menu/sweet-hero.webp',
    imageAlt: 'Assortment of traditional South Indian sweets including laddu, mysore pak and halwa',
    col1: ['Laddu Varieties', 'Mysorepak', 'Halwa Varieties', 'Jalebi', 'Kaju Katli', 'Badusha'],
    col2: ['Gulab Jamun', 'Rasmalai', 'Basundi', 'Pista Roll', 'Rasgulla', 'Payasam'],
  },
  bakshanam: {
    heading: 'Seer Bhakshanam',
    description: 'Auspicious traditional sweets and savories for weddings and ceremonies.',
    image: '/images/menu/k55.png',
    imageAlt: 'Traditional Seer Bhakshanam assortment with murukku, laddu and sweets',
    col1: ['Paruppu Thengai', 'Seer Laddu', 'Seer Mysorepak', 'Manoharam', 'Kai Murukku', 'Athirasam'],
    col2: ['Thenkuzhal', 'Cashew Mittai', 'Coconut Burfi', 'Muthusaram', 'Omapodi', 'Thamboolam Pack'],
  },
}

/** Category icon variant — determines which SVG icon to show in the heading. */
export type MenuIconVariant = 'bowl' | 'cloche' | 'sweet' | 'gift'

export const CATEGORY_ICON_MAP: Record<string, MenuIconVariant> = {
  breakfast: 'bowl',
  lunch: 'cloche',
  dinner: 'cloche',
  sweet: 'sweet',
  bakshanam: 'gift',
}

