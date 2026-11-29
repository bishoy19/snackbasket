export type CatalogCategory =
  | 'All snacks'
  | 'Nuts & seeds'
  | 'Dried fruit'
  | 'Chocolate'
  | 'Snack bars';

export type SortOption = 'popular' | 'price-low' | 'price-high' | 'name';

export type CatalogMode = 'loading' | 'database' | 'preview' | 'offline';

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: Exclude<CatalogCategory, 'All snacks'>;
  priceCents: number;
  weight: string;
  emoji: string;
  color: string;
  badge: string;
  stock: number;
  description: string;
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  date: string;
  emoji: string;
  color: string;
  excerpt: string;
  body: readonly string[];
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface CartLine extends CartItem {
  slug: string;
  name: string;
  priceCents: number;
  weight: string;
  emoji: string;
  color: string;
  stock: number;
}

export interface OrderTotals {
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
}

export interface SessionUser {
  id: number;
  name: string;
  email: string;
}

export interface ShippingAddress {
  name: string;
  line1: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface OrderItemRecord {
  id: number;
  orderId: string;
  productId: number;
  name: string;
  priceCents: number;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  userId: number;
  idempotencyKey: string;
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  status: string;
  shippingAddress: ShippingAddress;
  createdAt: string;
  items: OrderItemRecord[];
}
