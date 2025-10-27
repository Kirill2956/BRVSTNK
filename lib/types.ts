// Типы данных для всего приложения

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  longDescription: string;
  price: number;
  images: string[];
  colors: Color[];
  sizes: string[];
  features: string[];
  inStock: boolean;
  featured: boolean;
  createdAt: string;
}

export interface Color {
  name: string;
  hex: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  icon: string;
  description: string;
  subcategories: string[];
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed';
  deliveryAddress?: string;
  notes?: string;
  createdAt: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email?: string;
  message?: string;
  agreed: boolean;
}

