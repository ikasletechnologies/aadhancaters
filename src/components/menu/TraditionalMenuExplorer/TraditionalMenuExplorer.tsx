import React, { useState, useMemo } from 'react'
import { Search, Utensils, MessageCircle, CalendarCheck, FileDown } from 'lucide-react'
import { MENU_CATEGORIES } from '../TraditionalMenuHero/TraditionalMenuHero'
import './TraditionalMenuExplorer.css'

interface DishItem {
  name: string
  tagline: string
  tag?: string
}

interface SubTabCategory {
  id: string
  label: string
  items: DishItem[]
}

interface MenuDataCategory {
  title: string
  subtitle: string
  subtabs: SubTabCategory[]
}

const MENU_DATABASE: Record<string, MenuDataCategory> = {
  breakfast: {
    title: 'Breakfast & Tiffin Menu',
    subtitle:
      'Start auspicious celebrations with authentic, piping-hot South Indian tiffins prepared in pure ghee with traditional aromas.',
    subtabs: [
      {
        id: 'b1',
        label: 'Breakfast Menu - I (Classic Festive)',
        items: [
          { name: 'Poosani Halwa', tagline: 'Rich Ash Gourd Halwa with Ghee & Dry Fruits', tag: 'Sweet Start' },
          { name: 'Mallipoo Idly', tagline: 'Steaming hot, feather-soft Jasmine Idlies', tag: 'Traditional' },
          { name: 'Crispy Medu Vada', tagline: 'Golden crunchy urad dal fritters with peppercorns', tag: 'Popular' },
          { name: 'Ghee Ven Pongal', tagline: 'Aromatic rice & moong dal simmered in pure cow ghee', tag: 'Authentic' },
          { name: 'Arachuvitta Sambar', tagline: 'Traditional tambrahm sambar with fresh roasted spices' },
          { name: 'Coconut Chutney', tagline: 'Fresh ground white coconut chutney with curry leaves' },
          { name: 'Tomato Kara Chutney', tagline: 'Tangy and spicy shallots & tomato relish' },
          { name: 'Degree Filter Coffee', tagline: 'Original Kumbakonam freshly brewed decoction filter coffee', tag: 'Signature' },
        ],
      },
      {
        id: 'b2',
        label: 'Breakfast Menu - II (Royal Celebration)',
        items: [
          { name: 'Badam Halwa', tagline: 'Slow-cooked rich almond paste with pure saffron', tag: 'Royal Sweet' },
          { name: 'Mini Podi Idly', tagline: 'Bite-sized soft idlis tossed in gun powder & ghee', tag: 'Kids Favourite' },
          { name: 'Onion Rava Dosa', tagline: 'Crispy, lace-pattern semolina crepe with cumin & ginger' },
          { name: 'Ghee Pongal & Medu Vada', tagline: 'Classic festive combination' },
          { name: 'Poori with Potato Masala', tagline: 'Puffed golden wheat breads with spiced potato gravy' },
          { name: 'Coriander Mint Chutney', tagline: 'Refreshing herbal chutney' },
          { name: 'Traditional Tiffin Sambar', tagline: 'Prepared with small onions and homemade sambar masala' },
          { name: 'South Indian Filter Coffee', tagline: 'Fresh hot filter coffee served in brass davara' },
        ],
      },
      {
        id: 'b3',
        label: 'Breakfast Menu - III (Grand Tiffin Feast)',
        items: [
          { name: 'Pineapple Kesari', tagline: 'Velvety semolina pudding infused with fresh pineapple' },
          { name: 'Thatte Idli with Podi', tagline: 'Fluffy Karnataka style plate idli drenched in ghee' },
          { name: 'Masala Vada', tagline: 'Crunchy Bengal gram vada with mint and fennel seeds' },
          { name: 'Semiya Upma / Khara Bath', tagline: 'Roasted vermicelli cooked with garden vegetables' },
          { name: 'Appam with Veg Stew', tagline: 'Bowl-shaped fermented rice pancakes with coconut milk stew', tag: 'Chef Choice' },
          { name: 'Poori Channa Masala', tagline: 'Puffed pooris paired with rich Punjabi chole masala' },
          { name: 'Kumbakonam Filter Coffee', tagline: 'Fresh aromatic hot degree coffee' },
        ],
      },
      {
        id: 'b4',
        label: 'Live Tiffin Counters',
        items: [
          { name: 'Live Dosa Counter', tagline: 'Paper roast, Podi Dosa, Onion Uthappam & Cheese Dosa made live', tag: 'Live' },
          { name: 'Live Appam Station', tagline: 'Hot fluffy appams served with coconut milk and vegetable kurma', tag: 'Live' },
          { name: 'Live Poori Station', tagline: 'Piping hot puffed pooris directly from kadai to plate', tag: 'Live' },
          { name: 'Live Sweet Station', tagline: 'Hot Mini Jalebi with Rabdi or freshly made Mysore Pak', tag: 'Live' },
        ],
      },
    ],
  },
  lunch: {
    title: 'Grand Lunch Feasts (Kalyana Virundhu)',
    subtitle:
      'The pinnacle of South Indian hospitality. A sumptuous 24-item traditional banana leaf spread crafted for milestone celebrations.',
    subtabs: [
      {
        id: 'l1',
        label: 'Grand Kalyana Virundhu (Wedding Feast - I)',
        items: [
          { name: 'Palada Pradhaman', tagline: 'Classic Kerala rice ada payasam slow simmered in condensed milk', tag: 'Signature Sweet' },
          { name: 'Cashewnut Cake', tagline: 'Melt-in-mouth kaju barfi confection' },
          { name: 'Romali Roti & Paneer Gravy', tagline: 'Soft hand-stretched roti with rich butter makhani gravy' },
          { name: 'Royal Vegetable Dum Biryani', tagline: 'Long grain basmati cooked with saffron, herbs & vegetables', tag: 'Special' },
          { name: 'Steaming Ponni Rice', tagline: 'Premium aged Ponni boiled rice with pure melted cow ghee' },
          { name: 'Paruppu & Ghee', tagline: 'Moong dal mash with aromatic asafoetida & ghee' },
          { name: 'Murungakkai Arachuvitta Sambar', tagline: 'Drumstick and shallots in freshly roasted coconut masala' },
          { name: 'Traditional Mysore Rasam', tagline: 'Spiced tomato & tamarind broth with aromatic rasam podi' },
          { name: 'Ennai Kathirikai Vatha Kuzhambu', tagline: 'Baby brinjals cooked in tangy sesame oil curry' },
          { name: 'Malabar Avial', tagline: '13 vegetables gently cooked in coconut curd gravy' },
          { name: 'Urulai Roast (Baby Potato Fry)', tagline: 'Crispy slow-roasted potatoes tossed in secret spices' },
          { name: 'Beans Carrot Poriyal', tagline: 'Stir-fried crunchy vegetables tempered with fresh grated coconut' },
          { name: 'Mixed Veg Kootu', tagline: 'Lentil stew with chow chow, cabbage and roasted cumin' },
          { name: 'Crispy Appalam & Medu Vada', tagline: 'Essential traditional wedding accompaniments' },
          { name: 'Mango Thokku & Sweet Pachadi', tagline: 'Homemade pickle and sweet pineapple pachadi' },
          { name: 'Mor Kuzhambu & Thick Curd', tagline: 'Traditional seasoned buttermilk & fresh set curd' },
          { name: 'Kalyana Paan (Beeda)', tagline: 'Fragrant sweet betel leaf digestive wrap', tag: 'Tradition' },
        ],
      },
      {
        id: 'l2',
        label: 'Deluxe Festive Lunch (Wedding Feast - II)',
        items: [
          { name: 'Dry Fruit Kesari & Gulab Jamun', tagline: 'Golden saffron kesari and soft warm gulab jamuns' },
          { name: 'Phulka with Paneer Butter Masala', tagline: 'Whole wheat roti with cream-finished cottage cheese curry' },
          { name: 'Hyderabadi Veg Biryani', tagline: 'Spiced vegetable rice layered with caramelised onions' },
          { name: 'Steamed Rice with Ghee & Dal', tagline: 'Classic pure vegetarian comfort' },
          { name: 'Kalyana Gothsu & Drumstick Sambar', tagline: 'Rich festive accompaniment' },
          { name: 'Thakkali Rasam & Pepper Rasam', tagline: 'Double rasam service for rich digestive delight' },
          { name: 'Vazhaikkai Poriyal', tagline: 'Raw banana pan roast with curry leaves and mustard' },
          { name: 'Carrot Beans Paruppu Usili', tagline: 'Steamed crushed lentil crumble with tender beans' },
          { name: 'Mor Milagai & Appalam', tagline: 'Sun-dried curd chilies and crispy papad' },
          { name: 'Thick Curd & Paal Payasam', tagline: 'Creamy milk dessert and farm fresh curd' },
        ],
      },
      {
        id: 'l3',
        label: 'Traditional Brahmin Seer Lunch',
        items: [
          { name: 'Semiya Payasam & Jangri', tagline: 'Festive vermicelli dessert with crispy saffron jangri' },
          { name: 'Kovil Puliyodharai', tagline: 'Temple-style tangy tamarind rice with roasted groundnuts' },
          { name: 'Bisibelebath with Khara Boondi', tagline: 'Karnataka style spicy lentil rice dish' },
          { name: 'Steamed Rice with Nei & Paruppu', tagline: 'Pure homestyle goodness' },
          { name: 'Arachuvitta Sambar & Mor Kuzhambu', tagline: 'Prepared using traditional stone-ground paste' },
          { name: 'Manathakkali Vatha Kuzhambu', tagline: 'Tangy sundried nightshade berry curry' },
          { name: 'Vazhai Thandu Poriyal', tagline: 'Tender plantain stem poriyal with coconut' },
          { name: 'Curd Rice with Pomegranate', tagline: 'Tempered creamy yogurt rice with fresh ruby pearls' },
        ],
      },
    ],
  },
  dinner: {
    title: 'Dinner & Evening Specials',
    subtitle:
      'Lighter yet deeply satisfying banquets featuring a harmonious blend of traditional tiffins, fragrant biryanis, and live station delights.',
    subtabs: [
      {
        id: 'd1',
        label: 'Royal Dinner Buffet - I',
        items: [
          { name: 'Fresh Fruit Punch / Soup', tagline: 'Welcome drink & warm creamy tomato basil soup', tag: 'Welcome' },
          { name: 'Paneer Tikka & Baby Corn Chili', tagline: 'Smoky grilled paneer skewers and crispy baby corn bites', tag: 'Starter' },
          { name: 'Malabar Parotta & Veg Kurma', tagline: 'Flaky multi-layered parotta with aromatic coconut kurma' },
          { name: 'Idiyappam with Sweet Coconut Milk', tagline: 'Steamed rice string hoppers with cardamom milk' },
          { name: 'Kal Dosa with 3 Chutneys', tagline: 'Soft spongy traditional griddle dosas with spicy tomato relish' },
          { name: 'Veg Dum Biryani with Raitha', tagline: 'Slow-cooked aromatic basmati rice layered with garden veggies' },
          { name: 'Jeera Rice with Dal Tadka', tagline: 'Fragrant cumin rice with ghee-tempered yellow lentils' },
          { name: 'Fresh Fruit Salad with Ice Cream', tagline: 'Assorted seasonal cut fruits with creamy vanilla scoop', tag: 'Dessert' },
        ],
      },
      {
        id: 'd2',
        label: 'Dinner Buffet - II (Celebration Tiffin)',
        items: [
          { name: 'Sweet Corn Veg Soup', tagline: 'Warm comforting corn soup with herbs' },
          { name: 'Veg Spring Roll & Paneer Pakoda', tagline: 'Golden crisp starters with mint dip' },
          { name: 'Romali Roti with Kadai Paneer', tagline: 'Thin soft flatbread with bell peppers & cottage cheese' },
          { name: 'Veg Fried Rice & Veg Manchurian', tagline: 'Indo-Chinese festive favorite' },
          { name: 'Spicy Veg Kothu Parotta', tagline: 'Shredded parotta tossed on tawa with vegetables & salna' },
          { name: 'Set Dosa with Vadacurry', tagline: 'Plump fluffy dosas paired with authentic Chennai vadacurry' },
          { name: 'Curd Rice with Pomegranate & Pickle', tagline: 'Refreshing soothing ending' },
          { name: 'Hot Carrot Halwa with Rabdi', tagline: 'Rich slow-braised gajar halwa with thickened milk', tag: 'Special' },
        ],
      },
      {
        id: 'd3',
        label: 'Traditional Night Tiffin',
        items: [
          { name: 'Ghee Podi Uthappam', tagline: 'Thick dosa topped with shallots, gun powder and pure ghee' },
          { name: 'Chapati with Kurma', tagline: 'Soft whole wheat chapatis with vegetable salna' },
          { name: 'Mini Ghee Idli with Sambar', tagline: 'Steamed button idlis dipped in hot piping sambar' },
          { name: 'Appam with Coconut Milk', tagline: 'Traditional Kerala style appams' },
          { name: 'Curd Rice with Mor Milagai', tagline: 'Comforting night dinner finish' },
          { name: 'Warm Saffron Badam Milk', tagline: 'Bedtime traditional almond drink garnished with pistachios' },
        ],
      },
    ],
  },
  sweet: {
    title: 'Traditional Sweets & Desserts',
    subtitle:
      'Handcrafted using pure ghee, fresh milk, and whole nuts. Our traditional sweets carry decades of festive sweet-making heritage.',
    subtabs: [
      {
        id: 's1',
        label: 'Royal Halwas',
        items: [
          { name: 'Badam Halwa', tagline: 'Rich pure almond paste cooked in desi ghee with saffron strands', tag: 'Royal' },
          { name: 'Tirunelveli Wheat Halwa', tagline: 'Original whole wheat milk halwa with caramelised cashew notes', tag: 'Famous' },
          { name: 'Ash Gourd (Poosani) Halwa', tagline: 'Translucent winter melon halwa scented with cardamom' },
          { name: 'Kasi Halwa', tagline: 'Traditional wedding red pumpkin delicacy with melon seeds' },
          { name: 'Carrot Halwa', tagline: 'Slow-simmered red carrots with khoya and roasted nuts' },
        ],
      },
      {
        id: 's2',
        label: 'Traditional Laddus',
        items: [
          { name: 'Motichoor Laddu', tagline: 'Tiny golden gram flour pearls simmered in saffron syrup & ghee', tag: 'Wedding Must' },
          { name: 'Boondi Laddu', tagline: 'Classic celebration laddu with cashews, raisins, and cloves' },
          { name: 'Rose Laddu', tagline: 'Gulkand and natural rose petal extract infused confection' },
          { name: 'Maa Laddu', tagline: 'Roasted gram flour and ghee sweet melt' },
          { name: 'Rava Laddu', tagline: 'Semolina roasted in ghee with fresh grated coconut' },
          { name: 'Dry Fruit Gondh Laddu', tagline: 'Wholesome winter energy laddu packed with edible gum & dry fruits' },
        ],
      },
      {
        id: 's3',
        label: 'Ghee & Milk Specialties',
        items: [
          { name: 'Traditional Ghee Mysore Pak', tagline: 'Crumbly honeycomb textured pure ghee confection', tag: 'Signature' },
          { name: 'Soft Milk Mysore Pak', tagline: 'Silky smooth melt-in-mouth modern adaptation' },
          { name: 'Saffron Jangri', tagline: 'Intricate circular sweet swirls soaked in aromatic sugar syrup' },
          { name: 'Traditional Badusha', tagline: 'Flaky layered flour pastry glazed with sugar syrup' },
          { name: 'Srivilliputhur Paal Kova', tagline: 'Thick caramelized milk sweet from fresh cow milk' },
          { name: 'Angoori Gulab Jamun', tagline: 'Mini khoya dumplings immersed in rose sugar syrup' },
        ],
      },
      {
        id: 's4',
        label: 'Festive Payasams & Kheers',
        items: [
          { name: 'Palada Pradhaman', tagline: 'Traditional Kerala wedding payasam with soft steamed rice flakes', tag: 'Masterpiece' },
          { name: 'Paal Payasam', tagline: 'Slow boiled whole milk and rice pudding with pink undertones' },
          { name: 'Elaneer Payasam', tagline: 'Refreshing tender coconut pulp and milk dessert', tag: 'Special' },
          { name: 'Semiya Payasam', tagline: 'Golden roasted vermicelli simmered in cardamom milk' },
          { name: 'Paruppu Payasam', tagline: 'Split yellow gram cooked in rich organic jaggery and coconut milk' },
        ],
      },
    ],
  },
  bakshanam: {
    title: 'Seer Bhakshanam (Wedding Gifts & Plates)',
    subtitle:
      'Sacred and grand wedding seer bhakshanams handcrafted with generational precision. Custom plate arrangements for Muhurtham & Nichayathartham.',
    subtabs: [
      {
        id: 'k1',
        label: 'Handcrafted Kai Murukku',
        items: [
          { name: '5 Suthu Kai Murukku', tagline: 'Hand-twisted 5 circle crispy rice murukku with omam and butter', tag: 'Traditional' },
          { name: '7 Suthu Kai Murukku', tagline: 'Grand wedding edition with intricate crispy coils', tag: 'Wedding Seer' },
          { name: '9 Suthu Kai Murukku', tagline: 'Royal celebration ceremonial seer presentation' },
          { name: '11 Suthu Kai Murukku', tagline: 'Aadhan signature giant seer murukku for bride/groom family', tag: 'Grand Seer' },
          { name: 'Mullu Murukku & Thenkuzhal', tagline: 'Star-shaped crunchy traditional wedding savories' },
          { name: 'Crispy Ribbon Pakoda', tagline: 'Lace thin savory ribbons flavored with garlic and chili' },
        ],
      },
      {
        id: 'k2',
        label: 'Traditional Savories',
        items: [
          { name: 'Butter Thattai', tagline: 'Crispy flat rice discs spiced with crushed chilies and curry leaves', tag: 'Popular' },
          { name: 'Royal Special Mixture', tagline: 'Crunchy sev, boondi, fried cashews, peanuts, and curry leaves' },
          { name: 'Kara Sev & Pepper Sev', tagline: 'Bold black pepper-infused savory sticks' },
          { name: 'Crispy Omapodi', tagline: 'Delicate carom seed flavored noodle crisps' },
          { name: 'Sundal Varieties', tagline: 'White channa and black channa seasoned with mustard and coconut' },
        ],
      },
      {
        id: 'k3',
        label: 'Seer Sweets & Koodu',
        items: [
          { name: 'Manoharam Paruppu Thengai Koodu', tagline: 'Traditional conical wedding towers bound with pure jaggery', tag: 'Sacred Seer' },
          { name: 'Seer Giant Boondi Laddu', tagline: 'Large ornamental laddus for seer plate presentation' },
          { name: 'Seer Ghee Mysore Pak Blocks', tagline: 'Immaculately sliced symmetric ghee mysore pak arrangements' },
          { name: 'Cashew Cake (Kaju Katli) Trays', tagline: 'Diamond shaped silver vark decorated royal treats' },
          { name: 'Coconut Burfi Blocks', tagline: 'Fresh grated coconut cooked in sugar syrup with cardamom' },
        ],
      },
      {
        id: 'k4',
        label: 'Custom Seer Packages',
        items: [
          { name: '5 Plate Traditional Seer Set', tagline: 'Curated 5 varieties of savory and sweet seer plates with floral decor' },
          { name: '7 Plate Grand Wedding Set', tagline: 'Comprehensive wedding arrangement with Paruppu Thengai & Murukku' },
          { name: '11 Plate Royal Muhurtha Seer', tagline: 'Complete royal catering seer with custom gift boxes & display' },
          { name: 'Decorated Thamboolam Packs', tagline: 'Hand-assembled gift bags with betel leaf, nuts, sweet and savory' },
        ],
      },
    ],
  },
}

interface TraditionalMenuExplorerProps {
  activeCategory: string
  onCategoryChange: (id: string) => void
}

export const TraditionalMenuExplorer: React.FC<TraditionalMenuExplorerProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
  const currentCategoryData = MENU_DATABASE[activeCategory] || MENU_DATABASE.breakfast
  const [activeSubTabId, setActiveSubTabId] = useState<string>(
    currentCategoryData.subtabs[0]?.id || ''
  )
  const [searchQuery, setSearchQuery] = useState('')

  // If activeCategory changes and current subTab is not in this category, reset to first
  React.useEffect(() => {
    setActiveSubTabId(currentCategoryData.subtabs[0]?.id || '')
    setSearchQuery('')
  }, [activeCategory, currentCategoryData])

  const activeSubTab =
    currentCategoryData.subtabs.find((st) => st.id === activeSubTabId) ||
    currentCategoryData.subtabs[0]

  // Filter items based on search query
  const displayedItems = useMemo(() => {
    if (!searchQuery.trim()) {
      return activeSubTab?.items || []
    }
    const q = searchQuery.toLowerCase()
    // When searching, search across all subtabs in this category
    const allCategoryItems: DishItem[] = []
    currentCategoryData.subtabs.forEach((st) => {
      st.items.forEach((item) => {
        if (
          item.name.toLowerCase().includes(q) ||
          item.tagline.toLowerCase().includes(q) ||
          item.tag?.toLowerCase().includes(q)
        ) {
          if (!allCategoryItems.some((ex) => ex.name === item.name)) {
            allCategoryItems.push(item)
          }
        }
      })
    })
    return allCategoryItems
  }, [searchQuery, activeSubTab, currentCategoryData])

  const whatsappMessage = encodeURIComponent(
    `Hello Aadhan Caterers, I am looking at your ${currentCategoryData.title} and would like to request a quote for an upcoming event.`
  )

  return (
    <section className="menu-explorer-section" id="traditional-menu-details">
      <div className="menu-explorer-container">
        {/* Header Section */}
        <header className="menu-explorer-header">
          <div className="menu-explorer-eyebrow">
            <Utensils size={15} /> Authentic South Indian Catering
          </div>
          <h2 className="menu-explorer-title">{currentCategoryData.title}</h2>
          <p className="menu-explorer-subtitle">{currentCategoryData.subtitle}</p>

          {/* Quick Category Switcher Pills */}
          <nav className="category-pills-nav" aria-label="Quick Category Switcher">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`category-pill-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => onCategoryChange(cat.id)}
              >
                <img
                  src="/images/menu/try11.png"
                  alt=""
                  className="category-pill-icon"
                  aria-hidden="true"
                />
                <span>{cat.label}</span>
              </button>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="menu-search-wrapper">
            <Search className="menu-search-icon" size={18} />
            <input
              type="text"
              className="menu-search-input"
              placeholder={`Search ${currentCategoryData.title} (e.g. Pongal, Biryani, Mysore Pak...)`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search dishes in menu"
            />
          </div>

          {/* Subtabs Navigation (only if not searching) */}
          {!searchQuery.trim() && currentCategoryData.subtabs.length > 1 && (
            <div className="subtabs-nav" role="tablist">
              {currentCategoryData.subtabs.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSubTabId === st.id}
                  className={`subtab-btn ${activeSubTabId === st.id ? 'active' : ''}`}
                  onClick={() => setActiveSubTabId(st.id)}
                >
                  {st.label}
                </button>
              ))}
            </div>
          )}
        </header>

        {/* Menu Items Grid */}
        <div className="menu-items-grid" role="region" aria-label="Menu Items List">
          {displayedItems.length > 0 ? (
            displayedItems.map((item, idx) => (
              <article key={item.name} className="menu-item-card">
                <div className="menu-item-badge-accent" />
                <div className="menu-item-index">{idx + 1}</div>
                <div className="menu-item-details">
                  <h3 className="menu-item-name">{item.name}</h3>
                  <p className="menu-item-tagline">{item.tagline}</p>
                  {item.tag && <span className="menu-item-tag">{item.tag}</span>}
                </div>
              </article>
            ))
          ) : (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 20px' }}>
              <p style={{ fontSize: '17px', color: '#6d5a4e' }}>
                No dishes found matching &quot;{searchQuery}&quot;. Try searching for another dish.
              </p>
            </div>
          )}
        </div>

        {/* Action / Booking Bar */}
        <div className="menu-explorer-actions">
          <a href="/contact#enquiry" className="menu-action-btn menu-action-primary">
            <CalendarCheck size={18} /> Book Catering For This Menu
          </a>
          <a
            href={`https://wa.me/919344667423?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="menu-action-btn menu-action-whatsapp"
          >
            <MessageCircle size={18} /> Quick Quote on WhatsApp
          </a>
          <button
            type="button"
            className="menu-action-btn menu-action-secondary"
            onClick={() => window.print()}
          >
            <FileDown size={18} /> Print / Save Menu
          </button>
        </div>
      </div>
    </section>
  )
}
