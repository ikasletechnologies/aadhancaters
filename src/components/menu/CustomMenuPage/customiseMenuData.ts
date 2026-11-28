/**
 * Data & stable IDs for the Customise Menu page, preserving the exact
 * existing CUSTOM_MEAL_TABS items from CategoryMenuView.
 */

export type CustomiseCategoryId =
  | 'breakfast'
  | 'lunch'
  | 'dinner'
  | 'sweet'
  | 'bakshanam'
  | 'all'

export interface CustomiseFoodItem {
  id: string
  name: string
  categoryId: CustomiseCategoryId
  categoryLabel: string
}

export interface CustomiseCategoryConfig {
  id: CustomiseCategoryId
  label: string
  image: string
  imageAlt: string
  col1: CustomiseFoodItem[]
  col2: CustomiseFoodItem[]
}

function mapItems(
  categoryId: CustomiseCategoryId,
  categoryLabel: string,
  names: string[],
  offset: number,
): CustomiseFoodItem[] {
  return names.map((name, idx) => ({
    id: `${categoryId}-${offset + idx}`,
    name,
    categoryId,
    categoryLabel,
  }))
}

export const CUSTOMISE_CATEGORIES: CustomiseCategoryConfig[] = [
  {
    id: 'breakfast',
    label: 'Breakfast Menu',
    image: '/images/menu/custom-breakfast.webp',
    imageAlt: 'Traditional South Indian breakfast with idli, vada, sambar and chutney on banana leaf',
    col1: mapItems('breakfast', 'Breakfast Menu', [
      'Mallipoo Idli',
      'Crispy Medu Vada',
      'Ghee Ven Pongal',
      'Poori Masala & Potato Curry',
      'Plain Roast Dosa',
      'Crispy Masala Dosa',
      'Mini Ghee Podi Idli',
      'Rava Dosa / Onion Dosa',
      'Poosani Halwa / Kesari',
    ], 0),
    col2: mapItems('breakfast', 'Breakfast Menu', [
      'Pineapple Kesari',
      'Onion Uthappam',
      'Appam with Coconut Milk',
      'Idiyappam with Veg Stew',
      'Arachuvitta Tiffin Sambar',
      'Coconut Chutney & Kara Chutney',
      'Coriander Mint Chutney',
      'Tomato Thokku',
      'Kumbakonam Degree Filter Coffee',
    ], 9),
  },
  {
    id: 'lunch',
    label: 'Lunch Menu',
    image: '/images/menu/lunch-hero.webp',
    imageAlt: 'Traditional South Indian banana leaf lunch feast',
    col1: mapItems('lunch', 'Lunch Menu', [
      'Steamed Ponni Boiled Rice',
      'Paruppu & Pure Cow Ghee',
      'Murungakkai Arachuvitta Sambar',
      'Mysore Rasam / Thakkali Rasam',
      'Ennai Kathirikai Vatha Kuzhambu',
      'Mor Kuzhambu / Vendakkai Mor',
      'Traditional Avial',
      'Kadamba Poriyal',
      'Urulai Roast / Podimas',
      'Vazhaikkai Varuval',
      'Vazhaipoo Vadai / Masala Vadai',
    ], 0),
    col2: mapItems('lunch', 'Lunch Menu', [
      'Palada Pradhaman',
      'Paal Payasam / Javvarisi Payasam',
      'Cashewnut Cake / Badam Halwa',
      'Crispy Kalyana Appalam',
      'Manga Pachadi',
      'Inji Puli Thokku & Narthangai Pickle',
      'Thick Curd & Fried Mor Milagai',
      'Mooru (Spiced Buttermilk)',
      'Vanilla Ice Cream with Gulab Jamun',
      'Calcutta Sweet Beeda',
    ], 11),
  },
  {
    id: 'dinner',
    label: 'Dinner Menu',
    image: '/images/menu/dinner-hero.webp',
    imageAlt: 'South Indian dinner spread with parotta, pulao and curries',
    col1: mapItems('dinner', 'Dinner Menu', [
      'Malabar Parotta & Coin Parotta',
      'Kothu Parotta with Veg Salna',
      'Soft Phulka / Butter Roti',
      'Butter Naan / Kulcha',
      'Paneer Butter Masala',
      'Vegetable Kurma / Kadai Veg',
      'Mushroom Masala Gravy',
    ], 0),
    col2: mapItems('dinner', 'Dinner Menu', [
      'Kal Dosa with Vadacurry',
      'Sevva Idiyappam with Coconut Milk',
      'Dal Makhani / Dal Tadka',
      'Veg Fried Rice',
      'Veg Hakka Noodles',
      'Gobi Manchurian Dry',
      'Baby Corn Pepper Fry',
    ], 7),
  },
  {
    id: 'sweet',
    label: 'Sweet Menu',
    image: '/images/menu/sweet-hero.webp',
    imageAlt: 'Traditional South Indian sweets assortment',
    col1: mapItems('sweet', 'Sweet Menu', [
      'Badam Halwa with Saffron',
      'Tirunelveli Wheat Halwa',
      'Poosani Halwa (Kasi Halwa)',
      'Carrot Halwa / Beetroot Halwa',
      'Pure Ghee Mysore Pak',
      'Kaju Katli',
      'Mothichoor Laddu',
      'Jangri / Badusha',
    ], 0),
    col2: mapItems('sweet', 'Sweet Menu', [
      'Palada Pradhaman',
      'Elaneer Payasam (Tender Coconut)',
      'Parippu Pradhaman',
      'Gulab Jamun with Rabdi',
      'Rasgulla / Rasmalai',
      'Malpua with Rabdi',
      'Shahi Tukda',
      'Kulfi & Ice Cream',
    ], 8),
  },
  {
    id: 'bakshanam',
    label: 'Seer Bhakshanam',
    image: '/images/menu/k55.png',
    imageAlt: 'Traditional Seer Bhakshanam sweets and savories',
    col1: mapItems('bakshanam', 'Seer Bhakshanam', [
      'Paruppu Thengai Koodu',
      '5, 7, 9 & 11 Line Kai Murukku',
      'Manoharam Koodu',
      'Special Seer Laddu',
      'Seer Mysore Pak',
      'Traditional Athirasam',
      'Thenkuzhal Murukku',
    ], 0),
    col2: mapItems('bakshanam', 'Seer Bhakshanam', [
      'Special Madras Mixture',
      'Crispy Thattai',
      'Kara Boondi',
      'Ribbon Pakoda',
      'Omapodi',
      'Cashewnut Mittai',
      'Therattipal',
      'Thamboolam Sweet Pack',
    ], 7),
  },
  {
    id: 'all',
    label: 'All-in-One Feast',
    image: '/images/services/services-cta-feast.webp',
    imageAlt: 'Grand South Indian All-in-One Wedding Feast',
    col1: mapItems('all', 'All-in-One Feast', [
      'Mallipoo Idli & Medu Vada',
      'Ghee Ven Pongal',
      'Poori Masala & Channa',
      'Crispy Ghee Roast Dosa',
      'Steamed Ponni Rice & Pure Ghee',
      'Arachuvitta Murungakkai Sambar',
      'Traditional Mysore Rasam',
      'Ennai Kathirikai Vatha Kuzhambu',
      'Traditional Avial',
      'Kadamba Poriyal',
      'Urulai Roast / Senai Varuval',
    ], 0),
    col2: mapItems('all', 'All-in-One Feast', [
      'Malabar Parotta & Veg Kurma',
      'Royal Veg Dum Biryani',
      'Kalyana Appalam & Vadai',
      'Palada Pradhaman & Badam Halwa',
      'Elaneer Payasam',
      'Ghee Mysore Pak',
      'Special Madras Mixture',
      'Kai Murukku & Athirasam',
      'Kumbakonam Degree Filter Coffee',
      'Ice Cream & Sweet Beeda',
    ], 11),
  },
]

