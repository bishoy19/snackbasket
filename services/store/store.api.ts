import {
  parseStoredBasket,
  STORE_STORAGE_KEY,
  type StoredBasket,
} from '@/helpers/store/store.schema';
import { getJson } from '@/services/apiClient';
import type { CatalogMode, Product } from '@/types/domain';

export interface ProductsResponse {
  products: Product[];
  mode: Exclude<CatalogMode, 'loading' | 'offline'>;
}

export function fetchCatalogProducts(): Promise<ProductsResponse> {
  return getJson<ProductsResponse>(
    '/api/products',
    'Could not load snack catalog.',
  );
}

export function readStoredBasketState(): StoredBasket {
  try {
    return parseStoredBasket(localStorage.getItem(STORE_STORAGE_KEY));
  } catch {
    return { cart: [], wishlist: [] };
  }
}

export function writeStoredBasketState(state: StoredBasket): void {
  try {
    localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors gracefully.
  }
}
