export interface Burger {
  id: string;
  name: string;
  price: number;
  rating: number;
  time: string;
  image: string;
  description: string;
  category: 'all' | 'combos' | 'sliders' | 'classic';
}

export interface Topping {
  id: string;
  name: string;
  image: string;
}

export interface SideOption {
  id: string;
  name: string;
  image: string;
}

export interface CartItem {
  burger: Burger;
  quantity: number;
  spicyLevel: number;
  toppings: string[];
  sides: string[];
}


