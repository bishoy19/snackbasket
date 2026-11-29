import { MAX_ITEM_QUANTITY } from '../catalog/catalog.schema.ts';
import type { CartItem } from '@/types/domain';

export const STORE_STORAGE_KEY = 'snackbasket-v1';

export interface StoredBasket {
  cart: CartItem[];
  wishlist: number[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/** Safely parses and clamps persisted cart and wishlist IDs from localStorage. */
export function parseStoredBasket(raw: string | null): StoredBasket {
  if (!raw) {
    return { cart: [], wishlist: [] };
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) {
      return { cart: [], wishlist: [] };
    }

    const cart: CartItem[] = [];
    if (Array.isArray(parsed.cart)) {
      for (const entry of parsed.cart) {
        if (!isRecord(entry)) continue;
        const productId = entry.productId;
        const quantity = entry.quantity;
        if (
          typeof productId === 'number' &&
          Number.isInteger(productId) &&
          productId > 0 &&
          typeof quantity === 'number' &&
          Number.isInteger(quantity) &&
          quantity > 0
        ) {
          cart.push({
            productId,
            quantity: Math.min(quantity, MAX_ITEM_QUANTITY),
          });
        }
      }
    }

    const wishlist: number[] = [];
    if (Array.isArray(parsed.wishlist)) {
      for (const id of parsed.wishlist) {
        if (typeof id === 'number' && Number.isInteger(id) && id > 0) {
          wishlist.push(id);
        }
      }
    }

    return { cart, wishlist };
  } catch {
    return { cart: [], wishlist: [] };
  }
}
