export interface CustomMenuItem {
  id: string
  name: string
  tamilName: string
  category: string
  session: 'both' | 'morning' | 'evening'
  isSpecial?: boolean
}

export interface CustomMenuCategory {
  id: string
  title: string
  tamilTitle: string
  icon: string
  items: CustomMenuItem[]
}

export const CUSTOM_MENU_CATEGORIES: CustomMenuCategory[] = [
  {
    id: 'sweets',
    title: 'Sweets',
    tamilTitle: 'ஸ்வீட்ஸ்',
    icon: 'cake',
    items: [
      { id: 'sw-1', name: 'Badam Halwa', tamilName: 'பாதாம் அல்வா', category: 'sweets', session: 'both', isSpecial: true },
      { id: 'sw-2', name: 'Mini Jilebi', tamilName: 'மினி ஜிலேபி', category: 'sweets', session: 'both' },
      { id: 'sw-3', name: 'Mini Mysurpa', tamilName: 'மினி மைசூர்பா', category: 'sweets', session: 'both' },
      { id: 'sw-4', name: 'Carrot Halwa', tamilName: 'கேரட் அல்வா', category: 'sweets', session: 'both' },
      { id: 'sw-5', name: 'Mini Laddu', tamilName: 'மினி லட்டு', category: 'sweets', session: 'both' },
      { id: 'sw-6', name: 'Kadalai Paruppu Halwa', tamilName: 'கடலைப்பருப்பு அல்வா + நெய்', category: 'sweets', session: 'both' },
      { id: 'sw-7', name: 'Kodumai Halwa', tamilName: 'கோதுமை அல்வா', category: 'sweets', session: 'both' },
      { id: 'sw-8', name: 'Poori Halwa', tamilName: 'பூரி அல்வா', category: 'sweets', session: 'both' },
      { id: 'sw-9', name: 'Carrot Kesari', tamilName: 'கேரட் கேசரி', category: 'sweets', session: 'both' },
      { id: 'sw-10', name: 'Rava Kesari', tamilName: 'ரவா கேசரி', category: 'sweets', session: 'both' },
      { id: 'sw-11', name: 'Pineapple Kesari', tamilName: 'அன்னாசி கேசரி', category: 'sweets', session: 'both' },
      { id: 'sw-12', name: 'Poosani Halwa (Kasi Halwa)', tamilName: 'பூசணி அல்வா', category: 'sweets', session: 'both' },
      { id: 'sw-13', name: 'Palada Pradhaman', tamilName: 'பாலடை பிரதமன்', category: 'sweets', session: 'both', isSpecial: true },
      { id: 'sw-14', name: 'Elaneer Payasam', tamilName: 'இளநீர் பாயாசம்', category: 'sweets', session: 'both', isSpecial: true },
      { id: 'sw-15', name: 'Paal Payasam', tamilName: 'பால் பாயாசம்', category: 'sweets', session: 'both' },
      { id: 'sw-16', name: 'Gulab Jamun with Rabdi', tamilName: 'குலாப் ஜாமூன் ரப்டி', category: 'sweets', session: 'both' },
      { id: 'sw-17', name: 'Rasgulla / Rasmalai', tamilName: 'ரசமலாய்', category: 'sweets', session: 'both' },
      { id: 'sw-18', name: 'Kaju Katli', tamilName: 'காஜு கத்லி', category: 'sweets', session: 'both' },
    ],
  },
  {
    id: 'snacks-tiffin',
    title: 'Snacks & Tiffin',
    tamilTitle: 'ஸ்நாக்ஸ் & சிற்றுண்டி',
    icon: 'coffee',
    items: [
      { id: 'st-1', name: 'Mallipoo Idli', tamilName: 'மல்லிப்பூ இட்லி', category: 'snacks-tiffin', session: 'morning' },
      { id: 'st-2', name: 'Medu Vada', tamilName: 'மெது வடை', category: 'snacks-tiffin', session: 'both' },
      { id: 'st-3', name: 'Ghee Ven Pongal', tamilName: 'நெய் வெண் பொங்கல்', category: 'snacks-tiffin', session: 'morning' },
      { id: 'st-4', name: 'Poori', tamilName: 'பூரி', category: 'snacks-tiffin', session: 'both' },
      { id: 'st-5', name: 'Poori Masala', tamilName: 'பூரி மசாலா', category: 'snacks-tiffin', session: 'both' },
      { id: 'st-6', name: 'Mini Chapathi', tamilName: 'மினி சப்பாத்தி', category: 'snacks-tiffin', session: 'both' },
      { id: 'st-7', name: 'Mini Parotta', tamilName: 'மினி பரோட்டா', category: 'snacks-tiffin', session: 'evening' },
      { id: 'st-8', name: 'Mini Parotta Dip', tamilName: 'மினி பரோட்டா டிப்', category: 'snacks-tiffin', session: 'evening' },
      { id: 'st-9', name: 'Plain Roast Dosa', tamilName: 'பிளைன் ரோஸ்ட் தோசை', category: 'snacks-tiffin', session: 'both' },
      { id: 'st-10', name: 'Crispy Masala Dosa', tamilName: 'மசாலா தோசை', category: 'snacks-tiffin', session: 'both' },
      { id: 'st-11', name: 'Mini Ghee Podi Idli', tamilName: 'மினி நெய் பொடி இட்லி', category: 'snacks-tiffin', session: 'both' },
      { id: 'st-12', name: 'Onion Uthappam', tamilName: 'வெங்காய ஊத்தப்பம்', category: 'snacks-tiffin', session: 'both' },
      { id: 'st-13', name: 'Rava Dosa / Onion Dosa', tamilName: 'ரவா தோசை', category: 'snacks-tiffin', session: 'both' },
      { id: 'st-14', name: 'Appam with Coconut Milk', tamilName: 'ஆப்பம் தேங்காய்ப்பால்', category: 'snacks-tiffin', session: 'both' },
      { id: 'st-15', name: 'Idiyappam with Veg Stew', tamilName: 'இடியாப்பம் வெஜ் ஸ்டூ', category: 'snacks-tiffin', session: 'both' },
      { id: 'st-16', name: 'Kal Dosa with Vadacurry', tamilName: 'கல் தோசை வடகறி', category: 'snacks-tiffin', session: 'evening' },
      { id: 'st-17', name: 'Vazhaipoo Vadai', tamilName: 'வாழைப்பூ வடை', category: 'snacks-tiffin', session: 'both' },
    ],
  },
  {
    id: 'lunch-feast',
    title: 'Traditional Lunch & Rice Varieties',
    tamilTitle: 'மதிய விருந்து & சாத வகைகள்',
    icon: 'utensils',
    items: [
      { id: 'lf-1', name: 'Steamed Ponni Boiled Rice', tamilName: 'பொன்னி புழுங்கல் சாதம்', category: 'lunch-feast', session: 'morning' },
      { id: 'lf-2', name: 'Paruppu & Pure Cow Ghee', tamilName: 'பருப்பு & நெய்', category: 'lunch-feast', session: 'morning' },
      { id: 'lf-3', name: 'Royal Veg Dum Biryani', tamilName: 'வெஜ் தம் பிரியாணி', category: 'lunch-feast', session: 'both' },
      { id: 'lf-4', name: 'Mushroom Biryani', tamilName: 'காளான் பிரியாணி', category: 'lunch-feast', session: 'both' },
      { id: 'lf-5', name: 'Bisibelebath', tamilName: 'சாம்பார் சாதம் (பிசிபேளபாத்)', category: 'lunch-feast', session: 'morning' },
      { id: 'lf-6', name: 'Jeera Rice / Veg Pulao', tamilName: 'சீரக சாதம் / புலாவ்', category: 'lunch-feast', session: 'both' },
      { id: 'lf-7', name: 'Thick Curd Rice', tamilName: 'தாளித்த தயிர் சாதம்', category: 'lunch-feast', session: 'both' },
      { id: 'lf-8', name: 'Traditional Avial', tamilName: 'பாரம்பரிய அவியல்', category: 'lunch-feast', session: 'morning' },
      { id: 'lf-9', name: 'Urulai Roast (Baby Potato)', tamilName: 'உருளைக்கிழங்கு ரோஸ்ட்', category: 'lunch-feast', session: 'both' },
      { id: 'lf-10', name: 'Vazhaikkai Varuval', tamilName: 'வாழைக்காய் வறுவல்', category: 'lunch-feast', session: 'morning' },
      { id: 'lf-11', name: 'Kadamba Poriyal', tamilName: 'கதம்ப பொரியல்', category: 'lunch-feast', session: 'morning' },
      { id: 'lf-12', name: 'Senai Kizhangu Cutlet / Fry', tamilName: 'சேனைக்கிழங்கு வறுவல்', category: 'lunch-feast', session: 'morning' },
      { id: 'lf-13', name: 'Crispy Kalyana Appalam', tamilName: 'கல்யாண அப்பளம்', category: 'lunch-feast', session: 'morning' },
      { id: 'lf-14', name: 'Spiced Buttermilk (Mooru)', tamilName: 'தாளித்த மோர்', category: 'lunch-feast', session: 'morning' },
    ],
  },
  {
    id: 'sambar-gravy',
    title: 'Sambar, Rasam & Gravies',
    tamilTitle: 'சாம்பார், ரசம் & குழம்பு வகைகள்',
    icon: 'bowl',
    items: [
      { id: 'sg-1', name: 'Murungakkai Arachuvitta Sambar', tamilName: 'அரைத்துவிட்ட சாம்பார்', category: 'sambar-gravy', session: 'morning' },
      { id: 'sg-2', name: 'Traditional Mysore Rasam', tamilName: 'மைசூர் ரசம்', category: 'sambar-gravy', session: 'morning' },
      { id: 'sg-3', name: 'Thakkali Rasam', tamilName: 'தக்காளி ரசம்', category: 'sambar-gravy', session: 'morning' },
      { id: 'sg-4', name: 'Ennai Kathirikai Vatha Kuzhambu', tamilName: 'எண்ணெய் கத்திரிக்காய் வத்தக்குழம்பு', category: 'sambar-gravy', session: 'morning' },
      { id: 'sg-5', name: 'Mor Kuzhambu', tamilName: 'மோர் குழம்பு', category: 'sambar-gravy', session: 'morning' },
      { id: 'sg-6', name: 'Paneer Butter Masala', tamilName: 'பன்னீர் பட்டர் மசாலா', category: 'sambar-gravy', session: 'both' },
      { id: 'sg-7', name: 'Vegetable Kurma', tamilName: 'வெஜிடபிள் குருமா', category: 'sambar-gravy', session: 'both' },
      { id: 'sg-8', name: 'Kadai Mushroom Masala', tamilName: 'கடாய் காளான் மசாலா', category: 'sambar-gravy', session: 'both' },
      { id: 'sg-9', name: 'Dal Makhani', tamilName: 'தால் மக்கானி', category: 'sambar-gravy', session: 'evening' },
      { id: 'sg-10', name: 'Arachuvitta Tiffin Sambar', tamilName: 'டிபன் சாம்பார்', category: 'sambar-gravy', session: 'morning' },
    ],
  },
  {
    id: 'dinner-special',
    title: 'Dinner & Roti Varieties',
    tamilTitle: 'இரவு உணவு & ரொட்டி வகைகள்',
    icon: 'moon',
    items: [
      { id: 'ds-1', name: 'Malabar Parotta & Salna', tamilName: 'மலபார் பரோட்டா & சால்னா', category: 'dinner-special', session: 'evening' },
      { id: 'ds-2', name: 'Kothu Parotta with Veg Salna', tamilName: 'கொத்து பரோட்டா', category: 'dinner-special', session: 'evening' },
      { id: 'ds-3', name: 'Butter Naan / Kulcha', tamilName: 'பட்டர் நான் / குல்சா', category: 'dinner-special', session: 'evening' },
      { id: 'ds-4', name: 'Soft Phulka / Butter Roti', tamilName: 'புல்கா / ரொட்டி', category: 'dinner-special', session: 'evening' },
      { id: 'ds-5', name: 'Veg Hakka Noodles', tamilName: 'வெஜ் ஹக்கா நூடுல்ஸ்', category: 'dinner-special', session: 'evening' },
      { id: 'ds-6', name: 'Veg Fried Rice', tamilName: 'வெஜ் ஃப்ரைட் ரைஸ்', category: 'dinner-special', session: 'evening' },
      { id: 'ds-7', name: 'Gobi Manchurian Dry', tamilName: 'கோபி மஞ்சூரியன்', category: 'dinner-special', session: 'evening' },
      { id: 'ds-8', name: 'Baby Corn Pepper Fry', tamilName: 'பேபி கார்ன் பெப்பர் ஃப்ரை', category: 'dinner-special', session: 'evening' },
    ],
  },
  {
    id: 'seer-bhakshanam',
    title: 'Traditional Seer Bhakshanam',
    tamilTitle: 'பாரம்பரிய சீர் பக்ஷணம்',
    icon: 'sparkles',
    items: [
      { id: 'sb-1', name: 'Paruppu Thengai Koodu', tamilName: 'பருப்பு தேங்காய் கூடு', category: 'seer-bhakshanam', session: 'both' },
      { id: 'sb-2', name: '5, 7, 9 & 11 Line Kai Murukku', tamilName: 'கை முறுக்கு வரிசைகள்', category: 'seer-bhakshanam', session: 'both' },
      { id: 'sb-3', name: 'Manoharam Koodu', tamilName: 'மனோகரம் கூடு', category: 'seer-bhakshanam', session: 'both' },
      { id: 'sb-4', name: 'Special Seer Laddu', tamilName: 'சீர் லட்டு', category: 'seer-bhakshanam', session: 'both' },
      { id: 'sb-5', name: 'Traditional Athirasam', tamilName: 'பாரம்பரிய அதிரசம்', category: 'seer-bhakshanam', session: 'both' },
      { id: 'sb-6', name: 'Special Madras Mixture', tamilName: 'மதராஸ் ஸ்பெஷல் மிக்சர்', category: 'seer-bhakshanam', session: 'both' },
      { id: 'sb-7', name: 'Crispy Thattai', tamilName: 'தட்டை', category: 'seer-bhakshanam', session: 'both' },
      { id: 'sb-8', name: 'Ribbon Pakoda', tamilName: 'ரிப்பன் பக்கோடா', category: 'seer-bhakshanam', session: 'both' },
      { id: 'sb-9', name: 'Cashewnut Mittai', tamilName: 'முந்திரி மிட்டாய்', category: 'seer-bhakshanam', session: 'both' },
      { id: 'sb-10', name: 'Therattipal', tamilName: 'திரட்டுப்பால்', category: 'seer-bhakshanam', session: 'both' },
    ],
  },
  {
    id: 'beverages-extras',
    title: 'Beverages & Extras',
    tamilTitle: 'பானங்கள் & சிறப்பு வகைகள்',
    icon: 'sparkles',
    items: [
      { id: 'be-1', name: 'Kumbakonam Degree Filter Coffee', tamilName: 'டிகிரி ஃபில்டர் காபி', category: 'beverages-extras', session: 'both' },
      { id: 'be-2', name: 'Fresh Badam Milk', tamilName: 'பாதாம் பால்', category: 'beverages-extras', session: 'both' },
      { id: 'be-3', name: 'Vanilla Ice Cream with Gulab Jamun', tamilName: 'ஐஸ்கிரீம் குலாப் ஜாமூன்', category: 'beverages-extras', session: 'both' },
      { id: 'be-4', name: 'Calcutta Sweet Beeda', tamilName: 'கல்கத்தா ஸ்வீட் பீடா', category: 'beverages-extras', session: 'both' },
      { id: 'be-5', name: 'Coconut Chutney & Kara Chutney', tamilName: 'தேங்காய் & காரச் சட்னி', category: 'beverages-extras', session: 'both' },
      { id: 'be-6', name: 'Coriander Mint Chutney', tamilName: 'கொத்தமல்லி புதினா சட்னி', category: 'beverages-extras', session: 'both' },
      { id: 'be-7', name: 'Tomato Thokku & Manga Pachadi', tamilName: 'தக்காளி தொக்கு & மாங்காய் பச்சடி', category: 'beverages-extras', session: 'both' },
    ],
  },
]
