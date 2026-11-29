'use client';

import { useCallback, useMemo } from 'react';
import { useStore } from '@/hooks/useStore';

/** Derives product detail state and actions for a given product slug. */
export function useProductDetail(slug: string) {
  const { products, wishlist, addToCart, toggleWishlist } = useStore();

  const product = useMemo(
    () => products.find((item) => item.slug === slug) ?? null,
    [products, slug],
  );

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products.filter((item) => item.id !== product.id).slice(0, 4);
  }, [products, product]);

  const isSaved = product ? wishlist.includes(product.id) : false;

  const handleAddToCart = useCallback(() => {
    if (!product) return;
    addToCart(product.id);
  }, [product, addToCart]);

  const handleToggleWishlist = useCallback(() => {
    if (!product) return;
    toggleWishlist(product.id);
  }, [product, toggleWishlist]);

  return {
    product,
    relatedProducts,
    isSaved,
    handleAddToCart,
    handleToggleWishlist,
  };
}
