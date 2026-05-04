export const ROUTE_PATHS = {
  HOME: '/',
  SERVICES: '/services',
  SHOP: '/shop',
  BLOG: '/blog',
  BLOG_DETAIL: '/blog/:id',
  ABOUT: '/about',
} as const;

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  inStock: boolean;
  rating: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  icon: string;
  features: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const PRODUCT_CATEGORIES = [
  { value: 'all', label: 'Tất cả' },
  { value: 'food', label: 'Thức ăn' },
  { value: 'accessories', label: 'Phụ kiện' },
  { value: 'hygiene', label: 'Vệ sinh' },
  { value: 'clothing', label: 'Quần áo' },
  { value: 'vitamins', label: 'Vitamin' },
] as const;

export const PRICE_RANGES = [
  { value: 'all', label: 'Tất cả mức giá' },
  { value: '0-200000', label: 'Dưới 200.000đ' },
  { value: '200000-500000', label: '200.000đ - 500.000đ' },
  { value: '500000-1000000', label: '500.000đ - 1.000.000đ' },
  { value: '1000000-999999999', label: 'Trên 1.000.000đ' },
] as const;
