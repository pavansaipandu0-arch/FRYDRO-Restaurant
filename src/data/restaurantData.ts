import type { MenuCategory, MenuItem, SpecialOffer } from '../types/restaurant';

export const RESTAURANT_INFO = {
  name: 'FRYDRO',
  fullName: 'FRYDRO Restaurant',
  tagline: 'Freshly Prepared | Quality Ingredients | Great Taste',
  addressLine1: 'Opposite Sonovision,',
  addressLine2: 'J.P. Road, Bhimavaram,',
  addressLine3: 'Andhra Pradesh, India.',
  fullAddress: 'Opposite Sonovision, J.P. Road, Bhimavaram, Andhra Pradesh, India.',
  phoneDisplay: '8897420428',
  phoneHref: 'tel:+918897420428',
  whatsappBase: 'https://wa.me/918897420428',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=FRYDRO+Restaurant+Opposite+Sonovision+JP+Road+Bhimavaram+Andhra+Pradesh',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Opposite+Sonovision,+J.P.+Road,+Bhimavaram,+Andhra+Pradesh,+India&output=embed',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Burgers & Sandwiches',
  'Fried Rice',
  'Noodles',
  'Main Course',
  'Biryani',
  'Beverages',
  'Desserts',
];

/**
 * Editable sample menu items and sample prices in Indian Rupees (₹).
 * Replace names, descriptions, and prices with FRYDRO's confirmed menu when available.
 */
export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'starter-chicken-65',
    name: 'Crispy Chicken 65',
    description:
      'Bite-sized boneless chicken marinated in house spices, crisped to golden perfection with curry leaves and green chillies.',
    price: 220,
    category: 'Starters',
    dietary: 'non-veg',
    image: '/images/chicken-65.jpg',
    badge: 'Popular Sample',
  },
  {
    id: 'starter-tandoori-chicken',
    name: 'Tandoori Chicken Tikka',
    description:
      'Char-grilled spiced chicken served hot with fresh mint chutney, onion rings, and a wedge of lemon.',
    price: 240,
    category: 'Starters',
    dietary: 'non-veg',
    image: '/images/paneer-tikka.jpg',
  },

  // Burgers & Sandwiches
  {
    id: 'burger-crispy-chicken',
    name: 'Crispy Chicken Burger',
    description:
      'Crunchy spiced chicken fillet layered with melted cheddar, crisp lettuce, ripe tomato, and house mayo on a toasted bun.',
    price: 180,
    category: 'Burgers & Sandwiches',
    dietary: 'non-veg',
    image: '/images/chicken-burger.jpg',
    badge: 'Popular Sample',
  },
  {
    id: 'sandwich-grilled-club',
    name: 'Grilled Club Sandwich',
    description:
      'Hearty toasted sandwich stacked with savoury roast chicken, melted cheese, mustard mayo, and crisp greens.',
    price: 170,
    category: 'Burgers & Sandwiches',
    dietary: 'non-veg',
    image: '/images/paneer-sandwich.jpg',
  },

  // Fried Rice
  {
    id: 'rice-chicken-fried',
    name: 'Chicken Wok Fried Rice',
    description:
      'Aromatic long-grain rice wok-tossed over high flame with tender chicken, scrambled egg, vegetables, and spring onions.',
    price: 210,
    category: 'Fried Rice',
    dietary: 'non-veg',
    image: '/images/chicken-fried-rice.jpg',
  },
  {
    id: 'rice-veg-schezwan',
    name: 'Veg Schezwan Fried Rice',
    description:
      'Bold and fiery stir-fried rice tossed with crunchy bell peppers, carrots, cabbage, and our spicy schezwan glaze.',
    price: 180,
    category: 'Fried Rice',
    dietary: 'veg',
    image: '/images/veg-fried-rice.jpg',
  },

  // Noodles
  {
    id: 'noodles-chicken-hakka',
    name: 'Chicken Stir-Fry Noodles',
    description:
      'Springy noodles wok-tossed with seared protein strips, crisp greens, garlic, and savoury soy seasoning.',
    price: 210,
    category: 'Noodles',
    dietary: 'non-veg',
    image: '/images/chicken-noodles.jpg',
  },
  {
    id: 'noodles-garlic-flat',
    name: 'Chilli Garlic Flat Noodles',
    description:
      'Wide ribbon noodles tossed with bean sprouts, mushrooms, roasted sesame, fresh scallions, and red chilli.',
    price: 220,
    category: 'Noodles',
    dietary: 'non-veg',
    image: '/images/veg-noodles.jpg',
  },

  // Main Course
  {
    id: 'main-chicken-handi',
    name: 'Classic Chicken Handi',
    description:
      'Tender chicken simmered gently in a rich, aromatic tomato-onion masala with freshly ground spices and cream.',
    price: 280,
    category: 'Main Course',
    dietary: 'non-veg',
    image: '/images/butter-chicken.jpg',
  },
  {
    id: 'main-paneer-butter-masala',
    name: 'Paneer Butter Masala',
    description:
      'Soft cottage cheese cubes cooked in a velvety, mildly spiced tomato and cashew gravy finished with fresh coriander.',
    price: 240,
    category: 'Main Course',
    dietary: 'veg',
    image: '/images/paneer-butter-masala.jpg',
    badge: 'Popular Sample',
  },

  // Biryani
  {
    id: 'biryani-hyderabadi-dum',
    name: 'Royal Dum Biryani',
    description:
      'Fragrant saffron-tinted basmati rice slow-cooked with spiced meat, fresh mint, caramelized onions, and cool raita.',
    price: 270,
    category: 'Biryani',
    dietary: 'non-veg',
    image: '/images/chicken-biryani.jpg',
    badge: 'Signature Sample',
  },
  {
    id: 'biryani-spiced-pilaf',
    name: 'Aromatic Spice Pilaf Biryani',
    description:
      'Fluffy long-grain rice layered with warm whole spices, roasted nuts, sweet raisins, and comforting slow-cooked flavour.',
    price: 230,
    category: 'Biryani',
    dietary: 'non-veg',
    image: '/images/veg-biryani.jpg',
  },

  // Beverages
  {
    id: 'bev-iced-orange-coffee',
    name: 'Citrus Iced Cold Coffee',
    description:
      'Chilled house-brewed coffee poured over ice with a refreshing hint of citrus for a crisp, energizing sip.',
    price: 120,
    category: 'Beverages',
    dietary: 'veg',
    image: '/images/cold-coffee.jpg',
  },
  {
    id: 'bev-mint-lime-cooler',
    name: 'Mint Lime Cooler',
    description:
      'Sparkling lime mocktail muddled with fresh garden mint leaves, crushed ice, and a light touch of sweetness.',
    price: 90,
    category: 'Beverages',
    dietary: 'veg',
    image: '/images/mint-lime-cooler.jpg',
  },

  // Desserts
  {
    id: 'dessert-walnut-brownie',
    name: 'Warm Walnut Chocolate Brownie',
    description:
      'Rich, fudgy dark chocolate brownie studded with roasted walnuts, baked fresh for a decadent finish.',
    price: 160,
    category: 'Desserts',
    dietary: 'veg',
    image: '/images/chocolate-brownie.jpg',
  },
  {
    id: 'dessert-gulab-jamun',
    name: 'Cream-Filled Gulab Jamun',
    description:
      'Soft golden milk dumplings lightly soaked in aromatic cardamom syrup with a smooth creamy filling.',
    price: 110,
    category: 'Desserts',
    dietary: 'veg',
    image: '/images/gulab-jamun.jpg',
  },
];

/**
 * Editable sample promotional offers.
 * Clearly labeled as sample offers until FRYDRO's real promotions are confirmed.
 */
export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'offer-combo-meal',
    title: 'Combo Meals',
    tag: 'Sample Offer',
    description:
      'Pair a satisfying burger or fried rice bowl with a crispy starter and a chilled beverage for an easy, filling meal.',
    samplePrice: 'Sample from ₹299',
    highlights: [
      '1 Main or Crispy Burger',
      '1 Half Starter Portion',
      '1 Mint Lime Cooler',
    ],
    image: '/images/chicken-burger.jpg',
    whatsappMessage:
      'Hello FRYDRO! I would like to enquire about the Combo Meals offer (sample promotion).',
  },
  {
    id: 'offer-family-special',
    title: 'Family Specials',
    tag: 'Sample Offer',
    description:
      'Share hearty portions of biryani, flavourful starters, and rich curries together around the table.',
    samplePrice: 'Sample from ₹899',
    highlights: [
      '2 Signature Biryani Portions',
      '1 Sharing Starter Platter',
      '2 Desserts or Beverages',
    ],
    image: '/images/chicken-biryani.jpg',
    whatsappMessage:
      'Hello FRYDRO! I would like to enquire about the Family Specials offer (sample promotion).',
  },
  {
    id: 'offer-weekend-special',
    title: 'Weekend Offers',
    tag: 'Sample Offer',
    description:
      'Make weekends extra memorable with curated platters of freshly wok-tossed noodles, sizzling starters, and cool drinks.',
    samplePrice: 'Sample from ₹499',
    highlights: [
      '1 Crispy Chicken 65 Starter',
      '1 Wok Fried Rice or Noodles',
      '2 Refreshing Coolers',
    ],
    image: '/images/chicken-65.jpg',
    whatsappMessage:
      'Hello FRYDRO! I would like to enquire about the Weekend Offers (sample promotion).',
  },
];
