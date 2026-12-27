export type MenuCategory =
  | 'Starters'
  | 'Burgers & Sandwiches'
  | 'Fried Rice'
  | 'Noodles'
  | 'Main Course'
  | 'Biryani'
  | 'Beverages'
  | 'Desserts';

export type DietaryType = 'veg' | 'non-veg';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  dietary: DietaryType;
  image: string;
  badge?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface SpecialOffer {
  id: string;
  title: string;
  tag: string;
  description: string;
  samplePrice: string;
  highlights: string[];
  image: string;
  whatsappMessage: string;
}
