export type Category = 'all' | 'smash-burgers' | 'fried-chicken' | 'poutines' | 'combos' | 'drinks-shakes';

export interface CustomizationOptions {
  pattyCount?: 'single' | 'double' | 'triple';
  cheese?: boolean;
  extraSauce?: boolean;
  addHalalBacon?: boolean;
  caramelizedOnions?: boolean;
  spiceLevel?: 'Mild' | 'Medium' | 'Hot' | 'Extra Hot (Jerk/Buffalo)';
  comboDrink?: string;
  notes?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  image: string;
  popular?: boolean;
  halal: boolean;
  spiceLevel?: 0 | 1 | 2 | 3; // 0: None, 1: Mild, 2: Medium, 3: Hot
  calories?: string;
  tags?: string[];
  allowCustomization?: boolean;
}

export interface CartItem {
  id: string; // unique cart item id
  menuItemId: string;
  item: MenuItem;
  quantity: number;
  price: number;
  customization?: CustomizationOptions;
}

export interface OrderDetails {
  customerName: string;
  phone: string;
  email: string;
  orderType: 'pickup' | 'delivery';
  address?: string;
  paymentMethod: 'counter' | 'card' | 'applepay';
  notes?: string;
  estimatedTimeMinutes: number;
  orderNumber: string;
}
