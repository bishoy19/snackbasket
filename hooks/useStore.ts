'use client';

import { createContext, useContext } from 'react';
import type {
  CartItem,
  CatalogMode,
  Product,
  SessionUser,
} from '@/types/domain';

export interface StoreContextValue {
  products: readonly Product[];
  cart: readonly CartItem[];
  wishlist: readonly number[];
  ready: boolean;
  mode: CatalogMode;
  user: SessionUser | null;
  toast: string;
  cartCount: number;
  addToCart: (productId: number) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  setUser: (user: SessionUser | null) => void;
  dismissToast: () => void;
  pauseToast: () => void;
  resumeToast: () => void;
}

export const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used inside StoreProvider.');
  }
  return context;
}
