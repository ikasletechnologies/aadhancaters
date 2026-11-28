import React, { useState } from 'react'
import { ArrowLeft, Utensils, Check, Trash2, X } from 'lucide-react'
import { MenuContentSection } from '../MenuContentSection/MenuContentSection'
import './CategoryMenuView.css'

interface MenuSet {
  id: string
  label: string
  group?: string
  col1: string[]
  col2: string[]
}

interface CategoryConfig {
  title: string
  plates: string[]
  groups?: string[]
  sets: MenuSet[]
}

const CATEGORY_DATA: Record<string, CategoryConfig> = {
  breakfast: {
    title: 'Breakfast',
    plates: ['/images/menu/k4.png'],
    sets: [
      {
        id: 'b-1',
        label: 'Breakfast Menu - I',
        col1: ['Poosani Halwa', 'Idly', 'Vada', 'Pongal'],
        col2: ['Chutney', 'Sambar', 'Coffee'],
      },
      {
        id: 'b-2',
        label: 'Breakfast Menu - II',
        col1: ['Badam Halwa', 'Idly', 'Vada', 'Pongal', 'Dosa Variety', 'Poori'],
        col2: ['Masala', 'Coffee', 'Chutney', 'Sambar', 'Tomato Thokku', 'Malli Chutney'],
      },
      {
        id: 'b-3',
        label: 'Breakfast Menu - III',
        col1: ['Kesari', 'Idly', 'Vada', 'Pongal', 'Rava Dosa'],
        col2: ['Poori Channa', 'Chutney', 'Sambar', 'Karachutney'],
      },
    ],
  },
  lunch: {
    title: 'Lunch',
    plates: ['/images/menu/k2.png'],
    sets: [
      {
        id: 'l-1',
        label: 'Lunch Menu - I',
        col1: [
          'Palada Pradhaman',
          'Cashewnut Cake',
          'Romali Roti',
          'Paneer Gravy',
          'Veg Biriyani',
          'Sambar',
          'Rasam',
          'Vatha Kulambu (or) Mor Kulambu',
          'Avial (or) Kootu',
          'Kadamba Poriyal',
          'Urulai Poriyal (or) Senai Cutlet',
          'Curd',
        ],
        col2: [
          'Rice',
          'Appalam',
          'Pickle',
          'Paruppu + Ghee',
          'Ice Cream',
          'Beeda',
          'Ilaneer Payasam',
          'Jalebi',
          'Phulka',
          'Kadai Vegetable',
          'Mushroom Biriyani',
          'Gothumai Pradhaman',
        ],
      },
      {
        id: 'l-2',
        label: 'Lunch Menu - II',
        col1: [
          'Badam Halwa',
          'Semiya Payasam',
          'Phulka',
          'Paneer Butter Masala',
          'Veg Pulao',
          'Sambar',
          'Rasam',
          'Mor Kulambu',
          'Urulai Roast',
          'Curd',
        ],
        col2: [
          'Rice',
          'Appalam',
          'Pickle',
          'Paruppu + Ghee',
          'Ice Cream',
          'Beeda',
          'Beans Carrot Poriyal',
          'Avial',
          'Curd Vada',
          'Elaneer Payasam',
        ],
      },
      {
        id: 'l-3',
        label: 'Lunch Menu - III',
        col1: [
          'Gulab Jamun',
          'Paal Payasam',
          'Romali Roti',
          'Dal Makhani',
          'Jeera Rice',
          'Arachuvitta Sambar',
          'Mysore Rasam',
          'Ennai Kathirikai',
          'Kootu',
        ],
        col2: [
          'Rice',
          'Appalam',
          'Pickle',
          'Paruppu + Ghee',
          'Ice Cream',
          'Beeda',
          'Urulai Fry',
          'Vada',
          'Curd',
          'Paan',
        ],
      },
      {
        id: 'l-4',
        label: 'Lunch Menu - IV',
        col1: [
          'Akkaravadasal',
          'Laddu',
          'Kadamba Sambar',
          'Rasam',
          'Curd Pachadi',
          'Fruit Pachadi',
          'Mor Kulambu',
          'Valaikai Chips',
          'Paruppu + Ghee',
        ],
        col2: [
          'Beans Usili',
          'Urulai Kara Kari',
          'Avial',
          'Inji Puli',
          'Rice',
          'Curd Vada',
          'Puli Sadham',
          'Karasev',
        ],
      },
      {
        id: 'l-5',
        label: 'Lunch Menu - V',
        col1: [
          'Cashew Cake',
          'Ilaneer Payasam',
          'Curd Pachadi',
          'Sweet Pachadi',
          'Kosmalli',
          'Beans Poriyal',
          'Valaikai Podi Kari',
          'Eriseri',
        ],
        col2: [
          'Coconut Rice',
          'Appalam',
          'Vada',
          'Paruppu',
          'Ghee',
          'Capsicum Sambar',
          'Rasam',
          'Buttermilk',
          'Pickle',
        ],
      },
      {
        id: 'l-6',
        label: 'Lunch Menu - VI',
        col1: [
          'Palada Prathaman',
          'Pachadi',
          'Avial',
          'Usili - Karamani',
          'Urulai Kara Kari',
          'Kosambari',
          'Paruppu + Ghee',
          'Sambar',
          'Pineapple Rasam',
        ],
        col2: [
          'Paruppu Urandai Mor Kulambu',
          'Rice',
          'Curd',
          'Injipuli',
          'Appalam',
          'Chips',
          'Variety Rice',
          'Vada',
          'Padhir Peni',
        ],
      },
      {
        id: 'l-7',
        label: 'Lunch Buffet Menu - VII',
        col1: ['Carrot Halwa', 'Phulka With Gravy', 'Small Vada', 'Rice', 'Sambar', 'Mor Kolambu', 'Rasam'],
        col2: ['Thayir', 'Poriyal', 'Kootu', 'Pappadam', 'Payasam', 'Beeda Normal'],
      },
      {
        id: 'l-8',
        label: 'Lunch Buffet Menu - VIII',
        col1: ['Phulka with gravy', 'Sweet - any small sweet', 'Small vada', 'Poriyal', 'Kootu', 'Aviyal', 'Jeera samba ghee rice', 'Rice'],
        col2: ['Sambar', 'Mor kolambu', 'Rasam', 'Thayir', 'Puli kaichal', 'Adapradhaman', 'Appalam', 'Beeda'],
      },
    ],
  },
  dinner: {
    title: 'Dinner',
    plates: ['/images/menu/k3.png'],
    sets: [
      {
        id: 'd-1',
        label: 'Dinner Menu - I',
        col1: [
          'Malay sandwich',
          'Tomato soup',
          'Vellali Pub',
          'Baby corn chili',
          'Onion Pepper Idli',
          'Bulga + Veg Kadai',
          'Romali Roti + Paneer Butter Masal',
          'Veg Pulau + Reita',
          'Dhani Dosa (Masala, Powder)',
        ],
        col2: [
          'Thayir Semiya',
          'Buttermilk Chili',
          'Pickles',
          'Tomato Chutney',
          'Sambar',
          'Ice cream',
          'Beeda',
          'Fruit Salad',
          'Almond milk',
          'Cake Counter',
        ],
      },
      {
        id: 'd-2',
        label: 'Dinner Menu - II',
        col1: ['Rasamalai', 'Veg Soup', 'Gobi Fry', 'Phulka', 'Kadai Vegetables', 'Veg Pulao', 'Raitha', 'Masala Dosa'],
        col2: ['Curd Vada', 'Dhal Tadka', 'Curd Semiya', 'Tomato Chutney', 'Pickle', 'Ice Cream', 'Fruits', 'Mor Milagai'],
      },
      {
        id: 'd-3',
        label: 'Dinner Menu - III',
        col1: [
          'Lemon Mint Juice',
          'Tomato Soup',
          'Badham Halwa + Basundhi',
          'Live Dosa',
          'Chutney',
          'Sambar',
          'Kara Chutney',
          'Cutlet',
          'Gobi Manchurian',
          'Romali Roti + Butter Naan',
        ],
        col2: [
          'Kadai Vegetables',
          'Paneer Butter Masala',
          'Veg Fried Rice',
          'Sauce',
          'Curd Semiya + Pickle',
          'Jamun',
          'Masala Milk',
          'Vanilla Ice Cream - Toppings',
        ],
      },
      {
        id: 'd-4',
        label: 'Dinner Menu - IV',
        col1: [
          'Pepper Idly',
          'Romali Roti and Phulka',
          'Live Dosa',
          'Paneer Gravy',
          'Mushroom Biriyani',
          'Noodles',
          'Idiappam Ishtu',
          'Puttu and Kadala Kari',
        ],
        col2: [
          'Curd Rice',
          'Ice Cream',
          'Beeda',
          'Coffee Stall',
          'Cake Counter',
          'Pineapple Juice',
          'Cashew Cake',
          'Spring Roll',
          'Cutlet',
        ],
      },
    ],
  },
  sweet: {
    title: 'Sweet Menu',
    plates: ['/images/menu/sw1.png', '/images/menu/sw2.png'],
    groups: ['Traditional Sweets', 'Special Sweets'],
    sets: [
      {
        id: 's-laddu',
        label: 'Laddu',
        group: 'Traditional Sweets',
        col1: ['Rose Laddu', 'Maa Laddu', 'Regular Laddu', 'Mothi Laddu', 'Rava Laddu', 'Ice Laddu'],
        col2: ['Motichur Laddu', 'Gund Laddu', 'Pista Laddu', 'Badam Laddu', 'Dry Fruit Laddu', 'Navaratan Laddu'],
      },
      {
        id: 's-halwa',
        label: 'Halwa',
        group: 'Traditional Sweets',
        col1: ['Ashoka Halwa', 'Pumpkin Halwa', 'Carrot Halwa', 'Badham Halwa'],
        col2: ['Tirunelveli Halwa', 'Dry Fruits Halwa', 'Partipal Halwa', 'Tawa Halwa'],
      },
      {
        id: 's-mysorepak',
        label: 'Mysorepak',
        group: 'Traditional Sweets',
        col1: ['Ghee Mysorepak', 'Carrot Mysorepak', 'Cashew Mysorepak', 'Traditional Hard Mysorepak'],
        col2: ['Soft Milk Mysorepak', 'Horlicks Mysorepak', 'Chocalate Mysorepak'],
      },
      {
        id: 's-special',
        label: 'Special Sweets',
        group: 'Special Sweets',
        col1: ['Apple Jalebi', 'Paneer Jalebi', 'Rabri Jalebi', 'Kaju Katli', 'Badam Katli', 'Pista Roll', 'Kaju Watermelon', 'Malai Roll', 'Basundi', 'Rasgulla', 'Gulab Jamun'],
        col2: ['Kaju Kamal', 'Kaju Sandwich', 'Dry Fruit Chiki', 'Sangam Burfi', 'Badam Cake', 'Rabri Ghewar', 'Chocolate Pista Bomb', 'Makkan Peda', 'Rasmalai', 'Honey Dew'],
      },
    ],
  },
  bakshanam: {
    title: 'Seer Bhakshanam',
    plates: ['/images/menu/k55.png'],
    sets: [
      {
        id: 'k-1',
        label: 'Paruppu Thengai',
        col1: ['Paruppu Thengai Koodu', 'Seer Laddu', 'Seer Mysorepak', 'Manoharam Koodu', 'Nilakadalai Burfi'],
        col2: ['Pottukadalai Burfi', 'Coconut Burfi', 'Kai Murukku (5, 7, 9 & 11 lines)', 'Cashewnut Mittai', 'Muthusaram', 'Adhirasam', 'Thenkuzhal'],
      },
      {
        id: 'k-2',
        label: 'Seer Bakshanam',
        col1: ['Jalebi', 'Mysorepak', 'Laddu', 'Thengai Burfi', 'Maaladu', 'Rava Laddu', 'Badusha', 'Omapodi'],
        col2: ['Therattipal', 'Varu Payaru', 'Theranda Puttu', 'Sigili Urundai', 'Manohara Urundai', 'Nilakadalai Urundai', 'Appam'],
      },
      {
        id: 'k-3',
        label: 'Thamboolam',
        col1: ['Special Mixture', '5 Line Kai Murukku'],
        col2: ['Traditional Athirasam', 'Sweet Pack (Laddu / Mysorepak / Badusha)'],
      },
    ],
  },
  custom: {
    title: 'Custom Menu',
    plates: ['/images/menu/banana-leaf-feast.png'],
    sets: [
      {
        id: 'c-all',
        label: 'Grand Wedding Feast (All Menus)',
        col1: [
          'Palada Pradhaman',
          'Badam Halwa / Cashewnut Cake',
          'Mallipoo Idli & Medu Vada',
          'Ghee Ven Pongal',
          'Poori Masala & Channa',
          'Crispy Ghee Roast Dosa',
          'Malabar Parotta & Veg Kurma',
          'Royal Veg Dum Biryani',
          'Steamed Ponni Rice & Pure Ghee',
          'Arachuvitta Murungakkai Sambar',
          'Traditional Mysore Rasam',
          'Ennai Kathirikai Vatha Kuzhambu',
        ],
        col2: [
          'Traditional Avial',
          'Kadamba Poriyal',
          'Urulai Roast / Senai Varuval',
          'Kalyana Appalam & Vadai',
          'Sweet Manga Pachadi & Pickle',
          'Curd & Mor Milagai',
          'Elaneer Payasam',
          'Ghee Mysore Pak',
          'Special Madras Mixture',
          'Kai Murukku & Athirasam',
          'Kumbakonam Filter Coffee',
          'Ice Cream & Sweet Beeda',
        ],
      },
      {
        id: 'c-breakfast',
        label: 'Breakfast & Tiffin Varieties',
        col1: [
          'Mallipoo Idli',
          'Crispy Medu Vada',
          'Ghee Ven Pongal',
          'Poori with Potato Masala',
          'Mini Podi Idli with Pure Ghee',
          'Masala Vada / Keerai Vada',
          'Semiya Upma / Khara Bath',
          'Poosani Halwa / Kesari',
        ],
        col2: [
          'Crispy Plain Roast Dosa',
          'Ghee Podi Dosa / Rava Dosa',
          'Onion Uthappam',
          'Appam with Coconut Milk',
          'Arachuvitta Tiffin Sambar',
          'Coconut Chutney & Kara Chutney',
          'Malli Pudina Chutney',
          'Kumbakonam Degree Filter Coffee',
        ],
      },
      {
        id: 'c-lunch',
        label: 'Traditional Kalyana Virundhu',
        col1: [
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
        ],
        col2: [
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
        ],
      },
      {
        id: 'c-rice',
        label: 'Rice & Biryani Specialties',
        col1: [
          'Royal Vegetable Dum Biryani',
          'Hyderabadi Veg Biryani',
          'Mushroom Biryani',
          'Paneer Tikka Biryani',
          'Kashmiri Pulao with Nuts',
          'Jeera Rice / Ghee Rice',
        ],
        col2: [
          'Bisibelebath with Kara Boondi',
          'Kovil Puliyodharai (Tamarind Rice)',
          'Lemon Coriander Rice',
          'Fresh Coconut Rice',
          'Curd Rice with Pomegranate Tadka',
          'Hyderabadi Mirchi Ka Salan & Raita',
        ],
      },
      {
        id: 'c-dinner',
        label: 'Dinner & Evening Delights',
        col1: [
          'Malabar Parotta & Coin Parotta',
          'Kothu Parotta with Veg Salna',
          'Soft Phulka / Butter Roti',
          'Butter Naan / Kulcha',
          'Paneer Butter Masala',
          'Vegetable Kurma / Kadai Veg',
        ],
        col2: [
          'Kal Dosa with Vadacurry',
          'Sevva Idiyappam with Coconut Milk',
          'Dal Makhani / Dal Tadka',
          'Veg Fried Rice',
          'Veg Hakka Noodles',
          'Gobi Manchurian Dry',
          'Baby Corn Pepper Fry',
        ],
      },
      {
        id: 'c-sweet',
        label: 'Sweets & Traditional Desserts',
        col1: [
          'Badam Halwa with Saffron',
          'Tirunelveli Wheat Halwa',
          'Poosani Halwa (Kasi Halwa)',
          'Carrot Halwa / Beetroot Halwa',
          'Pure Ghee Mysore Pak',
          'Kaju Katli',
          'Mothichoor Laddu',
          'Jangri / Badusha',
        ],
        col2: [
          'Palada Pradhaman',
          'Elaneer Payasam (Tender Coconut)',
          'Parippu Pradhaman',
          'Gulab Jamun with Rabdi',
          'Rasgulla / Rasmalai',
          'Malpua with Rabdi',
          'Shahi Tukda',
          'Kulfi & Ice Cream',
        ],
      },
      {
        id: 'c-bakshanam',
        label: 'Seer Bhakshanam & Snacks',
        col1: [
          'Paruppu Thengai Koodu',
          '5, 7, 9 & 11 Line Kai Murukku',
          'Manoharam Koodu',
          'Special Seer Laddu',
          'Seer Mysore Pak',
          'Traditional Athirasam',
          'Thenkuzhal Murukku',
        ],
        col2: [
          'Special Madras Mixture',
          'Crispy Thattai',
          'Kara Boondi',
          'Ribbon Pakoda',
          'Omapodi',
          'Cashewnut Mittai',
          'Therattipal',
          'Thamboolam Sweet Pack',
        ],
      },
      {
        id: 'c-live',
        label: 'Live Counters & Beverages',
        col1: [
          'Live Dosa Counter (10+ Varieties)',
          'Live Appam & Stew Station',
          'Live Poori Kadai Counter',
          'Live Chappathi & Phulka Station',
          'Live Chaat & Pani Puri Counter',
          'Live Pasta Station',
        ],
        col2: [
          'Kumbakonam Degree Filter Coffee',
          'Masala Tea / Cardamom Tea',
          'Sukku Malli Herbal Coffee',
          'Chilled Rose Milk & Badam Milk',
          'Tender Coconut (Elaneer) Station',
          'Fresh Fruit Juices & Mocktails',
          'Spiced Buttermilk (Neer Mor)',
        ],
      },
    ],
  },
}

interface CustomMealTab {
  id: string
  label: string
  plate: string
  col1: string[]
  col2: string[]
}

const CUSTOM_MEAL_TABS: CustomMealTab[] = [
  {
    id: 'breakfast',
    label: 'Breakfast Menu',
    plate: '/images/menu/k4.png',
    col1: [
      'Mallipoo Idli',
      'Crispy Medu Vada',
      'Ghee Ven Pongal',
      'Poori Masala & Potato Curry',
      'Plain Roast Dosa',
      'Crispy Masala Dosa',
      'Mini Ghee Podi Idli',
      'Rava Dosa / Onion Dosa',
      'Poosani Halwa / Kesari',
    ],
    col2: [
      'Pineapple Kesari',
      'Onion Uthappam',
      'Appam with Coconut Milk',
      'Idiyappam with Veg Stew',
      'Arachuvitta Tiffin Sambar',
      'Coconut Chutney & Kara Chutney',
      'Coriander Mint Chutney',
      'Tomato Thokku',
      'Kumbakonam Degree Filter Coffee',
    ],
  },
  {
    id: 'lunch',
    label: 'Lunch Menu',
    plate: '/images/menu/k2.png',
    col1: [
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
    ],
    col2: [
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
    ],
  },
  {
    id: 'dinner',
    label: 'Dinner Menu',
    plate: '/images/menu/k3.png',
    col1: [
      'Malabar Parotta & Coin Parotta',
      'Kothu Parotta with Veg Salna',
      'Soft Phulka / Butter Roti',
      'Butter Naan / Kulcha',
      'Paneer Butter Masala',
      'Vegetable Kurma / Kadai Veg',
      'Mushroom Masala Gravy',
    ],
    col2: [
      'Kal Dosa with Vadacurry',
      'Sevva Idiyappam with Coconut Milk',
      'Dal Makhani / Dal Tadka',
      'Veg Fried Rice',
      'Veg Hakka Noodles',
      'Gobi Manchurian Dry',
      'Baby Corn Pepper Fry',
    ],
  },
  {
    id: 'sweet',
    label: 'Sweet Menu',
    plate: '/images/menu/sw1.png',
    col1: [
      'Badam Halwa with Saffron',
      'Tirunelveli Wheat Halwa',
      'Poosani Halwa (Kasi Halwa)',
      'Carrot Halwa / Beetroot Halwa',
      'Pure Ghee Mysore Pak',
      'Kaju Katli',
      'Mothichoor Laddu',
      'Jangri / Badusha',
    ],
    col2: [
      'Palada Pradhaman',
      'Elaneer Payasam (Tender Coconut)',
      'Parippu Pradhaman',
      'Gulab Jamun with Rabdi',
      'Rasgulla / Rasmalai',
      'Malpua with Rabdi',
      'Shahi Tukda',
      'Kulfi & Ice Cream',
    ],
  },
  {
    id: 'bakshanam',
    label: 'Seer Bhakshanam',
    plate: '/images/menu/k55.png',
    col1: [
      'Paruppu Thengai Koodu',
      '5, 7, 9 & 11 Line Kai Murukku',
      'Manoharam Koodu',
      'Special Seer Laddu',
      'Seer Mysore Pak',
      'Traditional Athirasam',
      'Thenkuzhal Murukku',
    ],
    col2: [
      'Special Madras Mixture',
      'Crispy Thattai',
      'Kara Boondi',
      'Ribbon Pakoda',
      'Omapodi',
      'Cashewnut Mittai',
      'Therattipal',
      'Thamboolam Sweet Pack',
    ],
  },
  {
    id: 'all',
    label: 'All-in-One Feast',
    plate: '/images/menu/k2.png',
    col1: [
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
    ],
    col2: [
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
    ],
  },
]

interface CategoryMenuViewProps {
  category: 'breakfast' | 'lunch' | 'dinner' | 'sweet' | 'bakshanam' | 'custom'
  onBack?: () => void
  embeddedLayout?: boolean
}

export const CategoryMenuView: React.FC<CategoryMenuViewProps> = ({
  category,
  onBack,
  embeddedLayout = false,
}) => {
  const config = CATEGORY_DATA[category] || CATEGORY_DATA.breakfast
  const [activeSetId, setActiveSetId] = useState<string>(config.sets[0]?.id || '')
  const [activeCustomTabId, setActiveCustomTabId] = useState<string>('breakfast')
  const [selectedCustomItems, setSelectedCustomItems] = useState<{ name: string; category: string }[]>([])
  const [eventDate, setEventDate] = useState<string>('')
  const [guestCount, setGuestCount] = useState<string>('')

  const activeSet = config.sets.find((s) => s.id === activeSetId) || config.sets[0]
  const currentCustomTab =
    CUSTOM_MEAL_TABS.find((t) => t.id === activeCustomTabId) || CUSTOM_MEAL_TABS[0]

  const toggleCustomItem = (itemName: string, categoryLabel: string) => {
    setSelectedCustomItems((prev) => {
      const exists = prev.some((it) => it.name === itemName)
      if (exists) {
        return prev.filter((it) => it.name !== itemName)
      } else {
        return [...prev, { name: itemName, category: categoryLabel }]
      }
    })
  }

  const removeCustomItem = (itemName: string) => {
    setSelectedCustomItems((prev) => prev.filter((it) => it.name !== itemName))
  }

  const clearAllCustomItems = () => {
    if (selectedCustomItems.length === 0) return
    setSelectedCustomItems([])
  }

  const isItemSelected = (itemName: string) =>
    selectedCustomItems.some((it) => it.name === itemName)

  const handleSendWhatsApp = () => {
    if (selectedCustomItems.length === 0) {
      alert('Please select at least 1 item to send via WhatsApp.')
      return
    }

    const grouped: Record<string, string[]> = {}
    selectedCustomItems.forEach((it) => {
      if (!grouped[it.category]) {
        grouped[it.category] = []
      }
      grouped[it.category].push(it.name)
    })

    let msg = `🍽️ *Aadhan Caterers - Custom Menu Enquiry*\n`
    msg += `-------------------------------------------\n`
    msg += `Vanakkam! I have selected the following items for my custom menu:\n\n`

    Object.entries(grouped).forEach(([catTitle, items]) => {
      msg += `📋 *${catTitle} (${items.length}):*\n`
      items.forEach((item) => {
        msg += `  • ${item}\n`
      })
      msg += `\n`
    })

    msg += `-------------------------------------------\n`
    msg += `*Total Items Selected:* ${selectedCustomItems.length} items\n\n`
    msg += `Please provide a quote for this menu selection.\n`
    msg += `Event Date: ${eventDate.trim() ? eventDate.trim() : '___'}\n`
    msg += `Guest Count: ${guestCount.trim() ? guestCount.trim() : '___'}\n\n`
    msg += `Thank you! 🙏`

    const url = `https://wa.me/919344667423?text=${encodeURIComponent(msg)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className={`category-view-section${embeddedLayout ? ' category-view-section--sidebar-layout' : ''}`}
    >
      <div className="category-view-container">
        {/* Back Button (when viewed standalone without sidebar) */}
        {!embeddedLayout && onBack && (
          <div className="category-top-controls">
            <button type="button" className="category-back-btn" onClick={onBack}>
              <ArrowLeft size={16} />
              <span>Back to Menu Card</span>
            </button>
          </div>
        )}

        {/* Heading — hidden for non-custom embedded layout (MenuContentSection provides its own heading) */}
        {!(embeddedLayout && category !== 'custom') && (
          <div className="category-heading-wrap">
            <h2 className="category-heading">
              {category === 'custom' ? 'Custom Menu' : config.title}
            </h2>
          </div>
        )}

        {category === 'custom' ? (
          <>
            {/* Top Horizontal Category Tabs */}
            <nav className="custom-menu-top-tabs" role="tablist" aria-label="Custom Menu Categories">
              {CUSTOM_MEAL_TABS.map((tab) => {
                const isActive = activeCustomTabId === tab.id
                const tabSelectedCount = selectedCustomItems.filter((it) => it.category === tab.label).length
                return (
                  <button
                    key={tab.id}
                    type="button"
                    className={`custom-top-tab-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveCustomTabId(tab.id)}
                    role="tab"
                    aria-selected={isActive}
                  >
                    <span>{tab.label}</span>
                    {tabSelectedCount > 0 && (
                      <span className="tab-selected-badge">{tabSelectedCount}</span>
                    )}
                  </button>
                )
              })}
            </nav>

            {/* 3 Columns: Left Plate Presentation | Center Items List (2 sub-columns) | Right Custom Selection Box */}
            <div className="custom-menu-content-grid">
              {/* Left Side: Ornate Food Plate Presentation */}
              <div className="custom-menu-left-panel">
                <div className="category-plate-wrap">
                  <img
                    src={currentCustomTab.plate}
                    alt={`${currentCustomTab.label} plate presentation`}
                    loading="eager"
                  />
                </div>
              </div>

              {/* Center: Selectable Dishes (2 columns) */}
              <div className="category-items-panel">
                <div className="category-items-columns">
                  <div className="category-items-subcol">
                    {currentCustomTab.col1.map((item) => {
                      const isSelected = isItemSelected(item)
                      return (
                        <div
                          key={item}
                          className={`custom-selectable-item ${isSelected ? 'selected' : ''}`}
                          onClick={() => toggleCustomItem(item, currentCustomTab.label)}
                          role="checkbox"
                          aria-checked={isSelected}
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === ' ' || e.key === 'Enter') {
                              e.preventDefault()
                              toggleCustomItem(item, currentCustomTab.label)
                            }
                          }}
                        >
                          <span className="custom-item-indicator">
                            {isSelected ? (
                              <Check size={13} className="custom-check-icon" strokeWidth={3} />
                            ) : (
                              <Utensils size={13} className="custom-utensils-icon" />
                            )}
                          </span>
                          <span className="custom-item-label">{item}</span>
                        </div>
                      )
                    })}
                  </div>
                  <div className="category-items-subcol">
                    {currentCustomTab.col2.map((item) => {
                      const isSelected = isItemSelected(item)
                      return (
                        <div
                          key={item}
                          className={`custom-selectable-item ${isSelected ? 'selected' : ''}`}
                          onClick={() => toggleCustomItem(item, currentCustomTab.label)}
                          role="checkbox"
                          aria-checked={isSelected}
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === ' ' || e.key === 'Enter') {
                              e.preventDefault()
                              toggleCustomItem(item, currentCustomTab.label)
                            }
                          }}
                        >
                          <span className="custom-item-indicator">
                            {isSelected ? (
                              <Check size={13} className="custom-check-icon" strokeWidth={3} />
                            ) : (
                              <Utensils size={13} className="custom-utensils-icon" />
                            )}
                          </span>
                          <span className="custom-item-label">{item}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Right Side: Custom Selection WhatsApp Box */}
              <div className="custom-menu-right-panel">
                <div className="custom-selection-box">
                  <div className="custom-selection-header">
                    <span className="custom-selection-title">Your Custom Selection</span>
                    <span className="custom-selection-counter">
                      {selectedCustomItems.length} items
                    </span>
                  </div>

                  {selectedCustomItems.length === 0 ? (
                    <p className="custom-selection-empty-hint">
                      Click any dish to select it for your custom menu and send directly to WhatsApp.
                    </p>
                  ) : (
                    <>
                      <div className="custom-selection-items-list">
                        {selectedCustomItems.map((it) => (
                          <div key={it.name} className="custom-selection-pill">
                            <span className="sel-item-name">{it.name}</span>
                            <button
                              type="button"
                              className="sel-item-remove"
                              onClick={(e) => {
                                e.stopPropagation()
                                removeCustomItem(it.name)
                              }}
                              aria-label={`Remove ${it.name}`}
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="custom-selection-inputs">
                        <div className="custom-input-group">
                          <label htmlFor="custom-event-date">Event Date:</label>
                          <input
                            id="custom-event-date"
                            type="date"
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                            className="custom-meta-input"
                          />
                        </div>
                        <div className="custom-input-group">
                          <label htmlFor="custom-guest-count">Guest Count:</label>
                          <input
                            id="custom-guest-count"
                            type="text"
                            placeholder="e.g. 250"
                            value={guestCount}
                            onChange={(e) => setGuestCount(e.target.value)}
                            className="custom-meta-input"
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        className="custom-whatsapp-btn"
                        onClick={handleSendWhatsApp}
                      >
                        <svg className="custom-whatsapp-svg" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.16 0-.35.06-.53.27-.19.2-.71.7-.71 1.7 0 1.01.73 1.98.84 2.12.1.14 1.44 2.2 3.49 3.08.49.21.87.34 1.17.43.49.16.94.13 1.29.08.39-.06 1.22-.5 1.39-.98.17-.49.17-.9.12-.98-.05-.09-.19-.14-.39-.24l-1.38-.68c-.2-.1-.35-.15-.5.08-.15.22-.58.73-.71.88-.13.15-.26.17-.46.07-.2-.1-.85-.31-1.62-.99-.6-.54-1.01-1.2-1.13-1.4-.11-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.11.13-.19.2-.32.06-.13.03-.25-.02-.35-.05-.1-.5-1.2-.68-1.65-.18-.43-.36-.37-.5-.38l-.43-.01Z" />
                        </svg>
                        <span>Send via WhatsApp ({selectedCustomItems.length})</span>
                      </button>

                      <button
                        type="button"
                        className="custom-clear-all-link"
                        onClick={clearAllCustomItems}
                      >
                        <Trash2 size={12} />
                        <span>Clear All</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile Bottom Floating WhatsApp Bar */}
            {selectedCustomItems.length > 0 && (
              <div className="custom-mobile-whatsapp-bar">
                <span className="mobile-bar-count">
                  {selectedCustomItems.length} items selected
                </span>
                <button
                  type="button"
                  className="mobile-bar-whatsapp-btn"
                  onClick={handleSendWhatsApp}
                >
                  <svg className="custom-whatsapp-svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.16 0-.35.06-.53.27-.19.2-.71.7-.71 1.7 0 1.01.73 1.98.84 2.12.1.14 1.44 2.2 3.49 3.08.49.21.87.34 1.17.43.49.16.94.13 1.29.08.39-.06 1.22-.5 1.39-.98.17-.49.17-.9.12-.98-.05-.09-.19-.14-.39-.24l-1.38-.68c-.2-.1-.35-.15-.5.08-.15.22-.58.73-.71.88-.13.15-.26.17-.46.07-.2-.1-.85-.31-1.62-.99-.6-.54-1.01-1.2-1.13-1.4-.11-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.11.13-.19.2-.32.06-.13.03-.25-.02-.35-.05-.1-.5-1.2-.68-1.65-.18-.43-.36-.37-.5-.38l-.43-.01Z" />
                  </svg>
                  <span>Send WhatsApp</span>
                </button>
              </div>
            )}
          </>
        ) : embeddedLayout ? (
          <MenuContentSection
            category={category}
            sets={config.sets}
            activeSetId={activeSet?.id}
            onSelectSet={setActiveSetId}
          />
        ) : (
          /* Standard 3 Columns Layout: Tabs | Items (2 columns) | Plate(s) */
          <div className="category-content-grid">
            {/* Column 1: Tabs */}
            <nav className="category-nav-pills" aria-label={`${config.title} menu sets`}>
              {config.groups ? (
                config.groups.map((grp) => {
                  const groupSets = config.sets.filter((s) => s.group === grp)
                  return (
                    <div key={grp} className="category-nav-group">
                      <h3 className="category-nav-group-title">{grp}</h3>
                      {groupSets.map((s) => {
                        const isActive = activeSetId === s.id
                        return (
                          <button
                            key={s.id}
                            type="button"
                            className={`category-pill-btn ${isActive ? 'active' : ''}`}
                            onClick={() => setActiveSetId(s.id)}
                            aria-pressed={isActive}
                          >
                            {s.label}
                          </button>
                        )
                      })}
                    </div>
                  )
                })
              ) : (
                config.sets.map((s) => {
                  const isActive = activeSetId === s.id
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={`category-pill-btn ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveSetId(s.id)}
                      aria-pressed={isActive}
                    >
                      {s.label}
                    </button>
                  )
                })
              )}
            </nav>

            {/* Column 2 & 3: Staggered Dish List & Crossfading Plate */}
            <div key={`${category}-${activeSetId}`} className="category-items-panel category-panel--animate">
              <div className="category-items-columns">
                <div className="category-items-subcol">
                  {activeSet?.col1.map((item, idx) => (
                    <p
                      key={item}
                      className="category-item-line"
                      style={{ '--dish-delay': `${idx * 28}ms` } as React.CSSProperties}
                    >
                      <Utensils size={14} className="category-item-bullet" aria-hidden="true" />
                      <span>{item}</span>
                    </p>
                  ))}
                </div>
                <div className="category-items-subcol">
                  {activeSet?.col2.map((item, idx) => (
                    <p
                      key={item}
                      className="category-item-line"
                      style={{ '--dish-delay': `${(idx + activeSet.col1.length) * 24}ms` } as React.CSSProperties}
                    >
                      <Utensils size={14} className="category-item-bullet" aria-hidden="true" />
                      <span>{item}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 3: Mandala Plate(s) with smooth crossfade */}
            <div key={`${category}-plate`} className="category-plate-wrap category-plate--animate">
              {config.plates.map((plateImg, idx) => (
                <img
                  key={idx}
                  src={plateImg}
                  alt={`${config.title} menu plate presentation`}
                  loading="eager"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
