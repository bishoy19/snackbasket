'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MAX_ITEM_QUANTITY } from '@/helpers/catalog/catalog.schema';
import { PRODUCTS } from '@/helpers/catalog/catalog.seed';
import type { StoreContextValue } from '@/hooks/useStore';
import { fetchSessionUser } from '@/services/auth/auth.api';
import {
  fetchCatalogProducts,
  readStoredBasketState,
  writeStoredBasketState,
} from '@/services/store/store.api';
import type {
  CartItem,
  CatalogMode,
  Product,
  SessionUser,
} from '@/types/domain';

const TOAST_DURATION_MS = 3500;

/** Root storefront state hook managing catalog hydration, cart, wishlist, and toast notifications. */
export function useStoreState(): StoreContextValue {
  const [products, setProducts] = useState<readonly Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<CatalogMode>('loading');
  const [user, setUser] = useState<SessionUser | null>(null);
  const [toast, setToast] = useState('');
  const [toastPaused, setToastPaused] = useState(false);
  const lastFocusedBeforeToastRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const saved = readStoredBasketState();
    setCart(saved.cart);
    setWishlist(saved.wishlist);
    setReady(true);

    let active = true;
    fetchCatalogProducts()
      .then((data) => {
        if (!active) return;
        setProducts(data.products);
        setMode(data.mode);
      })
      .catch(() => {
        if (!active) return;
        setMode('offline');
      });

    fetchSessionUser()
      .then((data) => {
        if (!active) return;
        setUser(data.user);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    writeStoredBasketState({ cart, wishlist });
  }, [cart, wishlist, ready]);

  useEffect(() => {
    if (!toast || toastPaused) return;
    const timer = setTimeout(() => {
      setToast('');
    }, TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [toast, toastPaused]);

  const showToast = useCallback((message: string) => {
    if (typeof document !== 'undefined') {
      const active = document.activeElement;
      if (active instanceof HTMLElement) {
        lastFocusedBeforeToastRef.current = active;
      }
    }
    setToastPaused(false);
    setToast(message);
  }, []);

  const dismissToast = useCallback(() => {
    setToast('');
    setToastPaused(false);
    const target = lastFocusedBeforeToastRef.current;
    if (target && target.isConnected) {
      target.focus();
    }
  }, []);

  const pauseToast = useCallback(() => {
    setToastPaused(true);
  }, []);

  const resumeToast = useCallback(() => {
    setToastPaused(false);
  }, []);

  const addToCart = useCallback(
    (productId: number) => {
      const product = products.find((item) => item.id === productId);
      if (!product || product.stock < 1) return;

      setCart((previous) => {
        const existing = previous.find((item) => item.productId === productId);
        if (existing) {
          return previous.map((item) =>
            item.productId === productId
              ? {
                  ...item,
                  quantity: Math.min(
                    item.quantity + 1,
                    MAX_ITEM_QUANTITY,
                    product.stock,
                  ),
                }
              : item,
          );
        }
        return [...previous, { productId, quantity: 1 }];
      });

      showToast('Added to your basket');
    },
    [products, showToast],
  );

  const removeFromCart = useCallback((productId: number) => {
    setCart((previous) =>
      previous.filter((item) => item.productId !== productId),
    );
  }, []);

  const updateCartQuantity = useCallback(
    (productId: number, quantity: number) => {
      const clamped = Math.max(1, Math.min(quantity, MAX_ITEM_QUANTITY));
      setCart((previous) =>
        previous.map((item) =>
          item.productId === productId ? { ...item, quantity: clamped } : item,
        ),
      );
    },
    [],
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback((productId: number) => {
    setWishlist((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId],
    );
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );

  return useMemo(
    () => ({
      products,
      cart,
      wishlist,
      ready,
      mode,
      user,
      toast,
      cartCount,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      setUser,
      dismissToast,
      pauseToast,
      resumeToast,
    }),
    [
      products,
      cart,
      wishlist,
      ready,
      mode,
      user,
      toast,
      cartCount,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      dismissToast,
      pauseToast,
      resumeToast,
    ],
  );
}
