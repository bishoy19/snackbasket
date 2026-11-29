'use client';

import { useMemo } from 'react';
import { useStore } from '@/hooks/useStore';

/** Derives saved wishlist products from the storefront store. */
export function useWishlistPage() {
  const { products, wishlist } = useStore();

  const savedProducts = useMemo(
    () => products.filter((product) => wishlist.includes(product.id)),
    [products, wishlist],
  );

  return { savedProducts };
}
