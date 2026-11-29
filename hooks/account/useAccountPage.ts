'use client';

import { type FormEvent, useCallback, useEffect, useState } from 'react';
import { withLoading } from '@/helpers/alerts';
import { useStore } from '@/hooks/useStore';
import { useSubmitLock } from '@/hooks/useSubmitLock';
import {
  postLogin,
  postLogout,
  postRegister,
} from '@/services/auth/auth.api';
import { fetchOrders } from '@/services/orders/orders.api';
import type { OrderRecord } from '@/types/domain';

/** Coordinates sign-in, registration, logout, and order history retrieval. */
export function useAccountPage() {
  const { user, setUser, mode } = useStore();
  const { isLocked, exclusive } = useSubmitLock();

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [error, setError] = useState('');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    if (!user) return;
    let active = true;
    setLoadingOrders(true);

    fetchOrders()
      .then((data) => {
        if (!active) return;
        setOrders(data.orders);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(
          err instanceof Error
            ? err.message
            : 'Could not load your orders.',
        );
      })
      .finally(() => {
        if (active) setLoadingOrders(false);
      });

    return () => {
      active = false;
    };
  }, [user]);

  const handleAuthSubmit = exclusive(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setError('');

      const formData = new FormData(event.currentTarget);
      const email = String(formData.get('email') ?? '');
      const password = String(formData.get('password') ?? '');
      const name = String(formData.get('name') ?? '');

      try {
        const response = await withLoading(
          isRegisterMode ? 'Creating your account…' : 'Signing you in…',
          () =>
            isRegisterMode
              ? postRegister({ name, email, password })
              : postLogin({ email, password }),
        );
        setUser(response.user);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong. Please try again.',
        );
      }
    },
  );

  const handleLogout = exclusive(async () => {
    setError('');
    try {
      await withLoading('Signing out…', () => postLogout());
      setUser(null);
      setOrders([]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.',
      );
    }
  });

  const toggleAuthMode = useCallback(() => {
    setIsRegisterMode((prev) => !prev);
    setError('');
  }, []);

  return {
    user,
    mode,
    isRegisterMode,
    error,
    busy: isLocked,
    orders,
    loadingOrders,
    handleAuthSubmit,
    handleLogout,
    toggleAuthMode,
  };
}
