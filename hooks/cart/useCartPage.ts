'use client';

import { useCallback, useMemo } from 'react';
import {
  calculateTotals,
  FREE_SHIPPING_THRESHOLD_CENTS,
  hydrateCartLines,
} from '@/helpers/catalog/catalog.schema';
import { useStore } from '@/hooks/useStore';

/** Derives cart line items, shipping thresholds, and quantity handlers. */
export function useCartPage() {
  const {
    ready,
    cart,
    products,
    removeFromCart,
    updateCartQuantity,
  } = useStore();

  const lines = useMemo(
    () => hydrateCartLines(cart, products),
    [cart, products],
  );

  const totals = useMemo(() => calculateTotals(lines), [lines]);

  const remainingForFreeShippingCents = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_CENTS - totals.subtotalCents,
  );

  const handleRemove = useCallback(
    (productId: number) => {
      removeFromCart(productId);
    },
    [removeFromCart],
  );

  const handleQuantityChange = useCallback(
    (productId: number, value: string) => {
      const parsed = Number(value);
      if (Number.isInteger(parsed) && parsed > 0) {
        updateCartQuantity(productId, parsed);
      }
    },
    [updateCartQuantity],
  );

  return {
    ready,
    lines,
    totals,
    remainingForFreeShippingCents,
    handleRemove,
    handleQuantityChange,
  };
}
